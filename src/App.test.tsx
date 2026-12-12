// @vitest-environment jsdom
import { act, render } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

// The strip and the camera need a real canvas, which jsdom does not have.
vi.mock("./lib/capture", () => ({ captureShot: () => ({ fake: "shot" }) }));
vi.mock("./lib/strip", () => ({
  SHOT_COUNT: 4,
  STRIP_W: 800,
  STRIP_H: 2416,
  renderStrip: () => undefined,
  loadStickerArt: () => Promise.resolve(),
}));

import App from "./App";

function fakeCamera() {
  Object.defineProperty(navigator, "mediaDevices", {
    configurable: true,
    value: { getUserMedia: async () => ({ getTracks: () => [] }) },
  });
  Object.defineProperty(navigator, "permissions", {
    configurable: true,
    value: { query: async () => ({ state: "granted" }) },
  });
  Object.defineProperty(HTMLMediaElement.prototype, "play", {
    configurable: true,
    value: async () => undefined,
  });
  Object.defineProperty(HTMLVideoElement.prototype, "srcObject", {
    configurable: true,
    writable: true,
    value: null,
  });
  // jsdom has no canvas. The photo thumbnails just stay blank.
  Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
    configurable: true,
    value: () => null,
  });
}

function takePhotoButton(root: HTMLElement) {
  return Array.from(root.querySelectorAll("button")).find((b) =>
    b.textContent?.includes("Take photo"),
  );
}

describe("App", () => {
  beforeEach(() => {
    fakeCamera();
  });

  it("clears the shutter flash after the photo is taken", async () => {
    vi.useFakeTimers();
    const { container } = render(<App />);
    await act(async () => {
      await Promise.resolve();
    });

    const take = takePhotoButton(container);
    expect(take?.disabled).toBe(false);

    await act(async () => {
      take?.click();
    });
    // 3 - 2 - 1, then the shot. Each tick needs a render before the next timer.
    for (let tick = 0; tick < 3; tick += 1) {
      await act(async () => {
        vi.advanceTimersByTime(900);
      });
    }
    const viewport = container.querySelector(".viewport");
    expect(viewport?.classList.contains("is-flashing")).toBe(true);

    await act(async () => {
      vi.advanceTimersByTime(400);
    });
    expect(viewport?.classList.contains("is-flashing")).toBe(false);
    vi.useRealTimers();
  });
});
