import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CameraStage } from "./components/CameraStage";
import { FramePicker } from "./components/FramePicker";
import { Heart, ScallopEdge, Star } from "./components/Icons";
import kittyUrl from "./icons8-hello-kitty.svg";
import { ShotTray } from "./components/ShotTray";
import { FRAMES, NOTE, RECIPIENT, type FrameId } from "./config/site";
import { useCamera } from "./hooks/useCamera";
import { captureShot } from "./lib/capture";
import { SHOT_COUNT, STRIP_H, STRIP_W, loadStickerArt, renderStrip } from "./lib/strip";

const emptyShots = (): (HTMLCanvasElement | null)[] =>
  Array.from({ length: SHOT_COUNT }, () => null);

const BURST_COLORS = ["#e8325c", "#ffd166", "#7cc4f5", "#6fd6b8", "#b9a3f2", "#ff8fb8"];
const BURST = Array.from({ length: 16 }, (_, i) => {
  const angle = (i / 16) * Math.PI * 2;
  const dist = 88 + (i % 4) * 30;
  return {
    dx: Math.round(Math.cos(angle) * dist),
    dy: Math.round(Math.sin(angle) * dist),
    color: BURST_COLORS[i % BURST_COLORS.length],
    square: i % 3 === 0,
  };
});

export default function App() {
  const camera = useCamera();
  const [shots, setShots] = useState<(HTMLCanvasElement | null)[]>(emptyShots);
  const [frameId, setFrameId] = useState<FrameId>(FRAMES[0].id);
  const [count, setCount] = useState<number | null>(null);
  const [flash, setFlash] = useState(false);
  const [fontsReady, setFontsReady] = useState(false);
  const [artReady, setArtReady] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const urlRef = useRef<string | null>(null);

  const frame = useMemo(
    () => FRAMES.find((f) => f.id === frameId) ?? FRAMES[0],
    [frameId],
  );
  const allDone = shots.every(Boolean);
  const taken = shots.filter(Boolean).length;

  // Canvas text needs the webfont; redraw once it is loaded.
  useEffect(() => {
    let live = true;
    const ready = document.fonts?.ready;
    if (!ready) {
      setFontsReady(true);
      return;
    }
    void ready.then(() => {
      if (live) setFontsReady(true);
    });
    return () => {
      live = false;
    };
  }, []);

  // The sticker picture goes into the strip too, so the saved file has it.
  useEffect(() => {
    let live = true;
    loadStickerArt(kittyUrl).then(
      () => {
        if (live) setArtReady(true);
      },
      () => {
        // The strip still works without it.
      },
    );
    return () => {
      live = false;
    };
  }, []);

  // One draw call for the preview.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    renderStrip(canvas, shots, frame, RECIPIENT, NOTE);
  }, [shots, frame, fontsReady, artReady]);

  // Countdown: 3, 2, 1, then capture into the first empty slot.
  useEffect(() => {
    if (count === null) return;
    if (count > 0) {
      const timer = window.setTimeout(() => setCount(count - 1), 900);
      return () => window.clearTimeout(timer);
    }
    const video = camera.videoRef.current;
    const shot = video ? captureShot(video) : null;
    if (shot) {
      setShots((prev) => {
        const next = [...prev];
        const slot = next.findIndex((s) => s === null);
        if (slot >= 0) next[slot] = shot;
        return next;
      });
      setFlash(true);
      setSaved(false);
      setCount(null);
      return;
    }
    setCount(null);
    return;
  }, [count, camera.videoRef]);

  // The flash ends on its own. A timer inside the countdown effect would be
  // cancelled when that effect cleans up, and the white flash would stay.
  useEffect(() => {
    if (!flash) return;
    const timer = window.setTimeout(() => setFlash(false), 260);
    return () => window.clearTimeout(timer);
  }, [flash]);

  // The one authored moment: a little burst when the fourth photo lands.
  useEffect(() => {
    if (!allDone) return;
    setCelebrate(true);
    const timer = window.setTimeout(() => setCelebrate(false), 1400);
    return () => window.clearTimeout(timer);
  }, [allDone]);

  useEffect(
    () => () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    },
    [],
  );

  const takePhoto = useCallback(() => {
    if (camera.status !== "ready" || allDone || count !== null) return;
    setSaveError(null);
    setCount(3);
  }, [allDone, camera.status, count]);

  const clearShot = useCallback((index: number) => {
    setShots((prev) => prev.map((s, i) => (i === index ? null : s)));
    setSaved(false);
  }, []);

  const startOver = useCallback(() => {
    setShots(emptyShots());
    setSaved(false);
    setSaveError(null);
  }, []);

  const download = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) {
        setSaveError("Could not make the picture. Try again.");
        return;
      }
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      const url = URL.createObjectURL(blob);
      urlRef.current = url;
      const link = document.createElement("a");
      link.href = url;
      link.download = `jesse-photobooth-${new Date().toISOString().slice(0, 10)}.png`;
      link.click();
      setSaved(true);
      setSaveError(null);
    }, "image/png");
  }, []);

  return (
    <div className="app">
      <div className="awning" aria-hidden="true">
        <ScallopEdge className="awning-edge" />
      </div>
      <div className="page">
        <header className="hero">
          <div className="arch" aria-hidden="true">
            <Star className="arch-star arch-star-left" />
            <Star className="arch-star arch-star-right" />
            <ScallopEdge className="arch-edge" />
          </div>
          <div className="hero-sticker">
            <img className="mascot" src={kittyUrl} alt="Hello Kitty" />
          </div>
          <h1>
            Hi <span className="script">{RECIPIENT}</span>
          </h1>
        </header>

        <main className="grid">
          <section className="card card-camera" aria-label="Camera">
            <span className="tape tape-left" aria-hidden="true" />
            <span className="tape tape-right" aria-hidden="true" />
            <CameraStage
              videoRef={camera.videoRef}
              status={camera.status}
              error={camera.error}
              count={count}
              flash={flash}
              allDone={allDone}
              onTake={takePhoto}
              onRetry={() => void camera.start()}
            />
            <ShotTray shots={shots} onClear={clearShot} />
          </section>

          <section className="card card-strip" aria-label="Your strip">
            <span className="tape tape-center" aria-hidden="true" />
            <div className="strip-layout">
              <div className="strip-wrap">
                <canvas
                  ref={canvasRef}
                  width={STRIP_W}
                  height={STRIP_H}
                  className="strip-canvas"
                  role="img"
                  aria-label={`Photo strip for ${RECIPIENT}, ${taken} of ${SHOT_COUNT} photos taken.`}
                />
                {celebrate && (
                  <div className="burst" aria-hidden="true">
                    {BURST.map((piece, i) => (
                      <span
                        key={i}
                        style={{
                          background: piece.color,
                          borderRadius: piece.square ? "3px" : "50%",
                          ["--dx" as string]: `${piece.dx}px`,
                          ["--dy" as string]: `${piece.dy}px`,
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
              <div className="strip-side">
                <h2 className="tag">Your strip</h2>
                <p className="side-note">{NOTE}</p>
                <FramePicker value={frameId} onChange={setFrameId} />
                <div className="strip-actions">
                  <button
                    type="button"
                    className="btn btn-main"
                    onClick={download}
                    disabled={taken === 0}
                  >
                    <Heart className="btn-icon" />
                    {saved ? "Saved. Save again" : "Save my strip"}
                  </button>
                  {taken > 0 && (
                    <button type="button" className="btn btn-link" onClick={startOver}>
                      Start over
                    </button>
                  )}
                  {saveError && (
                    <p className="save-error" role="alert">
                      {saveError}
                    </p>
                  )}
                  <p className="fine">
                    On iPhone it opens in a new tab. Press and hold the picture to save it.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="foot">
          <p className="fine">
            Your camera stays on your{" "}
            {/iPhone|iPad|Android/i.test(navigator.userAgent) ? "phone" : "computer"}. Nothing is
            uploaded.
          </p>
        </footer>
      </div>
      <div className="ground" aria-hidden="true" />
    </div>
  );
}
