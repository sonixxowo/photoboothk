import { describe, expect, it } from "vitest";
import { cropRect } from "./capture";

describe("cropRect", () => {
  it("takes the middle 4:3 area of a wide picture", () => {
    expect(cropRect(1280, 720)).toEqual({ sx: 160, sy: 0, sw: 960, sh: 720 });
  });

  it("keeps the whole picture when it is already 4:3", () => {
    expect(cropRect(640, 480)).toEqual({ sx: 0, sy: 0, sw: 640, sh: 480 });
  });

  it("takes the middle 4:3 area of a tall picture", () => {
    expect(cropRect(480, 640)).toEqual({ sx: 0, sy: 140, sw: 480, sh: 360 });
  });
});
