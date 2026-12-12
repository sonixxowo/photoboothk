import type { Frame } from "../config/site";

export const SHOT_COUNT = 4;

export const STRIP_W = 800;
const PAD = 44;
export const SHOT_W = STRIP_W - PAD * 2;
export const SHOT_H = Math.round(SHOT_W * 0.75);
const GAP = 20;
const MAT = 12;
const HEAD = 196;
const FOOT = 132;

/** The sticker at the top of the strip. Drawn only after its picture has loaded. */
const STICKER_Y = 72;
const STICKER_R = 50;
const STICKER_ART = 76;

let stickerArt: HTMLImageElement | null = null;

/** Load the picture for the top sticker once, then keep it for every redraw. */
export function loadStickerArt(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      stickerArt = image;
      resolve();
    };
    image.onerror = () => reject(new Error("Could not load the sticker picture."));
    image.src = src;
  });
}

export const STRIP_H = HEAD + SHOT_COUNT * SHOT_H + (SHOT_COUNT - 1) * GAP + FOOT;

const INK = "#3b2340";

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function drawBow(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  color: string,
) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(cx - r * 0.62, cy, r * 0.6, r * 0.44, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx + r * 0.62, cy, r * 0.6, r * 0.44, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff7ec";
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.3, 0, Math.PI * 2);
  ctx.fill();
}

function drawBerry(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  color: string,
) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(cx, cy + r);
  ctx.bezierCurveTo(cx - r, cy + r * 0.25, cx - r * 0.92, cy - r * 0.62, cx, cy - r * 0.62);
  ctx.bezierCurveTo(cx + r * 0.92, cy - r * 0.62, cx + r, cy + r * 0.25, cx, cy + r);
  ctx.fill();
  ctx.fillStyle = "#6fd6b8";
  ctx.beginPath();
  ctx.ellipse(cx, cy - r * 0.74, r * 0.56, r * 0.22, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawPaw(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  color: string,
) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(cx, cy + r * 0.3, r * 0.6, r * 0.48, 0, 0, Math.PI * 2);
  ctx.fill();
  const toes: [number, number, number][] = [
    [-0.62, -0.4, 0.25],
    [-0.21, -0.7, 0.27],
    [0.21, -0.7, 0.27],
    [0.62, -0.4, 0.25],
  ];
  for (const [x, y, size] of toes) {
    ctx.beginPath();
    ctx.ellipse(cx + x * r, cy + y * r, r * size, r * size * 1.15, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  color: string,
) {
  const k = r * 0.18;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.quadraticCurveTo(cx + k, cy - k, cx + r, cy);
  ctx.quadraticCurveTo(cx + k, cy + k, cx, cy + r);
  ctx.quadraticCurveTo(cx - k, cy + k, cx - r, cy);
  ctx.quadraticCurveTo(cx - k, cy - k, cx, cy - r);
  ctx.fill();
}

function drawMotif(
  ctx: CanvasRenderingContext2D,
  frame: Frame,
  cx: number,
  cy: number,
  r: number,
) {
  const color = frame.accent;
  if (frame.motif === "bow") drawBow(ctx, cx, cy, r, color);
  else if (frame.motif === "berry") drawBerry(ctx, cx, cy, r, color);
  else if (frame.motif === "paw") drawPaw(ctx, cx, cy, r, color);
  else drawStar(ctx, cx, cy, r, color);
}

function drawHeart(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  color: string,
) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(cx, cy + r);
  ctx.bezierCurveTo(cx - r * 1.5, cy - r * 0.2, cx - r * 0.7, cy - r * 1.2, cx, cy - r * 0.35);
  ctx.bezierCurveTo(cx + r * 0.7, cy - r * 1.2, cx + r * 1.5, cy - r * 0.2, cx, cy + r);
  ctx.fill();
}

function drawEmpty(
  ctx: CanvasRenderingContext2D,
  frame: Frame,
  x: number,
  y: number,
  index: number,
) {
  ctx.save();
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(x, y, SHOT_W, SHOT_H);
  ctx.strokeStyle = frame.accent;
  ctx.globalAlpha = 0.45;
  ctx.lineWidth = 3;
  ctx.setLineDash([14, 12]);
  roundRect(ctx, x + 16, y + 16, SHOT_W - 32, SHOT_H - 32, 14);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = 0.4;
  ctx.fillStyle = frame.ink;
  ctx.font = '600 54px "Baloo 2", "Trebuchet MS", sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(String(index), x + SHOT_W / 2, y + SHOT_H / 2);
  ctx.restore();
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/** Draw the whole strip. The live preview and the download use this same call. */
export function renderStrip(
  canvas: HTMLCanvasElement,
  shots: (HTMLCanvasElement | null)[],
  frame: Frame,
  name: string,
  note: string,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  if (canvas.width !== STRIP_W) canvas.width = STRIP_W;
  if (canvas.height !== STRIP_H) canvas.height = STRIP_H;

  ctx.clearRect(0, 0, STRIP_W, STRIP_H);
  ctx.fillStyle = frame.paper;
  ctx.fillRect(0, 0, STRIP_W, STRIP_H);

  // Scalloped band across the top, with her name on it.
  ctx.fillStyle = frame.band;
  ctx.fillRect(0, 0, STRIP_W, HEAD);
  const bump = 26;
  for (let x = 0; x < STRIP_W; x += bump * 2) {
    ctx.beginPath();
    ctx.arc(x + bump, HEAD, bump, 0, Math.PI);
    ctx.fill();
  }

  // A round sticker at the top, like the one on the page.
  if (stickerArt) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(STRIP_W / 2, STICKER_Y, STICKER_R, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.drawImage(
      stickerArt,
      STRIP_W / 2 - STICKER_ART / 2,
      STICKER_Y - STICKER_ART / 2,
      STICKER_ART,
      STICKER_ART,
    );
    ctx.restore();
  }

  ctx.fillStyle = frame.ink;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.font = '58px Pacifico, "Segoe Script", cursive';
  ctx.fillText(name, STRIP_W / 2, HEAD - 30);
  drawMotif(ctx, frame, 104, HEAD - 46, 20);
  drawMotif(ctx, frame, STRIP_W - 104, HEAD - 46, 20);

  // Shots on a white mat with a thin outline.
  for (let i = 0; i < SHOT_COUNT; i += 1) {
    const x = PAD;
    const y = HEAD + i * (SHOT_H + GAP);
    ctx.fillStyle = "#ffffff";
    roundRect(ctx, x - MAT, y - MAT, SHOT_W + MAT * 2, SHOT_H + MAT * 2, 14);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.stroke();

    const shot = shots[i];
    if (shot) {
      ctx.drawImage(shot, x, y, SHOT_W, SHOT_H);
    } else {
      drawEmpty(ctx, frame, x, y, i + 1);
    }
  }

  // Footer: a heart, then the note.
  const footTop = STRIP_H - FOOT;
  drawHeart(ctx, STRIP_W / 2, footTop + 30, 11, frame.accent);
  ctx.fillStyle = frame.ink;
  ctx.font = '600 25px "Baloo 2", "Trebuchet MS", sans-serif';
  ctx.textAlign = "center";
  const lines = wrap(ctx, note, STRIP_W - PAD * 2 - 60).slice(0, 2);
  lines.forEach((line, i) => {
    ctx.fillText(line, STRIP_W / 2, footTop + 78 + i * 32);
  });
}
