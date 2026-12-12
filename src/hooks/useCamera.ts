import { useEffect, useCallback, useRef, useState } from "react";

export type CameraStatus = "starting" | "ready" | "error";

export function useCamera() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [status, setStatus] = useState<CameraStatus>("starting");
  const [error, setError] = useState<string | null>(null);

  const stop = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  }, []);

  const start = useCallback(async () => {
    stop();
    setStatus("starting");
    setError(null);

    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus("error");
      setError("This browser cannot use a camera. Try Chrome or Safari.");
      return;
    }

    // If the camera is already blocked, say so at once instead of waiting.
    const permission = await navigator.permissions
      ?.query({ name: "camera" as PermissionName })
      .catch(() => null);
    if (permission?.state === "denied") {
      setStatus("error");
      setError("Your camera is blocked for this page. Allow the camera, then tap Try again.");
      return;
    }

    try {
      // A permission prompt left open would hang here, so give it 20 seconds.
      const stream = await withTimeout(
        navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: "user",
            width: { ideal: 1280 },
            height: { ideal: 960 },
          },
          audio: false,
        }),
        20000,
      );
      streamRef.current = stream;
      const video = videoRef.current;
      if (!video) {
        stop();
        return;
      }
      video.srcObject = stream;
      await video.play().catch(() => undefined);
      setStatus("ready");
    } catch (cause) {
      const name = cause instanceof DOMException ? cause.name : "";
      setStatus("error");
      setError(
        name === "TimeoutError"
          ? "The camera did not answer. Tap Try again and allow the camera."
          : name === "NotAllowedError"
            ? "Your camera is off. Allow the camera in your browser, then tap Try again."
          : name === "NotFoundError"
            ? "No camera was found on this device."
            : name === "NotReadableError"
              ? "Another app is using the camera. Close it, then tap Try again."
              : "The camera did not start. Tap Try again.",
      );
    }
  }, [stop]);

  useEffect(() => {
    void start();
    return () => stop();
  }, [start, stop]);

  return { videoRef, status, error, start };
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(
      () => reject(new DOMException("Camera timeout", "TimeoutError")),
      ms,
    );
    promise.then(
      (value) => {
        window.clearTimeout(timer);
        resolve(value);
      },
      (error: unknown) => {
        window.clearTimeout(timer);
        reject(error);
      },
    );
  });
}
