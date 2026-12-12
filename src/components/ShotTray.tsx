import { useEffect, useRef } from "react";
import { SHOT_COUNT } from "../lib/strip";

function Thumb({ shot }: { shot: HTMLCanvasElement }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.drawImage(shot, 0, 0, canvas.width, canvas.height);
  }, [shot]);

  return <canvas ref={ref} width={160} height={120} className="thumb" aria-hidden="true" />;
}

interface Props {
  shots: (HTMLCanvasElement | null)[];
  onClear: (index: number) => void;
}

export function ShotTray({ shots, onClear }: Props) {
  const taken = shots.filter(Boolean).length;

  return (
    <div className="tray">
      <div className="tray-row">
        {Array.from({ length: SHOT_COUNT }, (_, i) => {
          const shot = shots[i];
          return (
            <button
              type="button"
              key={i}
              className={`slot${shot ? " is-filled" : ""}`}
              onClick={() => onClear(i)}
              disabled={!shot}
              aria-label={shot ? `Retake photo ${i + 1}` : `Photo ${i + 1} is empty`}
              title={shot ? "Tap to retake this one" : undefined}
            >
              {shot ? <Thumb shot={shot} /> : <span className="slot-number">{i + 1}</span>}
            </button>
          );
        })}
      </div>
      {taken > 0 && (
        <p className="tray-hint">
          {taken < SHOT_COUNT
            ? `${taken} of ${SHOT_COUNT} done. Tap a photo to retake it.`
            : "Tap a photo to retake it, or start over."}
        </p>
      )}
    </div>
  );
}
