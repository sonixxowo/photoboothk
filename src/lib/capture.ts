import { SHOT_H, SHOT_W } from "./strip";

/** The middle 4:3 area of a video frame, in pixels. */
export function cropRect(width: number, height: number) {
  let sw = width;
  let sh = (width * 3) / 4;
  if (sh > height) {
    sh = height;
    sw = (height * 4) / 3;
  }
  return { sx: (width - sw) / 2, sy: (height - sh) / 2, sw, sh };
}

/**
 * Copy the middle 4:3 area of the video into a canvas at shot size.
 * The image is mirrored so it matches the preview she sees.
 */
export function captureShot(video: HTMLVideoElement): HTMLCanvasElement | null {
  const canvas = document.createElement("canvas");
  canvas.width = SHOT_W;
  canvas.height = SHOT_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const vw = video.videoWidth;
  const vh = video.videoHeight;
  if (!vw || !vh) return null;

  const { sx, sy, sw, sh } = cropRect(vw, vh);

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, SHOT_W, SHOT_H);
  ctx.translate(SHOT_W, 0);
  ctx.scale(-1, 1);
  ctx.drawImage(video, sx, sy, sw, sh, 0, 0, SHOT_W, SHOT_H);
  return canvas;
}
