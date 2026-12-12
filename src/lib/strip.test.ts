import { describe, expect, it } from "vitest";
import { SHOT_COUNT, SHOT_H, SHOT_W, STRIP_H, STRIP_W } from "./strip";

// These guard the strip layout. She sees the photos at 4:3, and the strip must
// have room for every shot.
describe("strip layout", () => {
  it("keeps each shot at 4:3", () => {
    expect(SHOT_H).toBe(SHOT_W * 0.75);
  });

  it("is tall enough for four shots", () => {
    expect(STRIP_H).toBeGreaterThan(SHOT_COUNT * SHOT_H);
  });

  it("is wide enough for one shot", () => {
    expect(STRIP_W).toBeGreaterThan(SHOT_W);
  });
});
