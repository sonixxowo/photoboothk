import type { Ref, RefObject } from "react";
import type { CameraStatus } from "../hooks/useCamera";

interface Props {
  videoRef: RefObject<HTMLVideoElement | null>;
  status: CameraStatus;
  error: string | null;
  count: number | null;
  flash: boolean;
  allDone: boolean;
  onTake: () => void;
  onRetry: () => void;
}

export function CameraStage({
  videoRef,
  status,
  error,
  count,
  flash,
  allDone,
  onTake,
  onRetry,
}: Props) {
  const counting = count !== null && count > 0;

  return (
    <div className="stage">
      <div className={`viewport${flash ? " is-flashing" : ""}`}>
        <video
          ref={videoRef as unknown as Ref<HTMLVideoElement>}
          className={`video${status === "ready" ? " is-live" : ""}`}
          playsInline
          muted
          autoPlay
          aria-label="Camera preview"
        />

        {status === "starting" && <p className="viewport-note">Starting the camera…</p>}

        {status === "error" && (
          <div className="error-card" role="alert">
            <p>{error}</p>
            <button type="button" className="btn btn-quiet" onClick={onRetry}>
              Try again
            </button>
          </div>
        )}

        {counting && (
          <span className="countdown" aria-hidden="true">
            {count}
          </span>
        )}
        <p className="sr-only" aria-live="polite">
          {counting ? `In ${count}` : ""}
        </p>
      </div>

      <button
        type="button"
        className="btn btn-main"
        onClick={onTake}
        disabled={status !== "ready" || counting || allDone}
      >
        {allDone ? "All four done" : counting ? "Hold still…" : "Take photo"}
      </button>
    </div>
  );
}
