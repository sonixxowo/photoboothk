export type FrameId = "pink" | "cream" | "teddy" | "night";

export interface Frame {
  id: FrameId;
  name: string;
  /** Strip background. */
  paper: string;
  /** Colour of the scalloped band at the top of the strip. */
  band: string;
  /** Text colour. */
  ink: string;
  /** Colour of the small mark on the strip. */
  accent: string;
  motif: "bow" | "berry" | "paw" | "star";
}

export const RECIPIENT = "Jesse";

/** Placeholder note. Replace this one line with your own words. */
export const NOTE = "Made just for you, Jesse. Love you.";

export const FRAMES: Frame[] = [
  {
    id: "pink",
    name: "Classic Pink",
    paper: "#fff7ec",
    band: "#ff8fb8",
    ink: "#3b2340",
    accent: "#e8325c",
    motif: "bow",
  },
  {
    id: "cream",
    name: "Strawberry Milk",
    paper: "#fffdf3",
    band: "#ffd166",
    ink: "#3b2340",
    accent: "#e8325c",
    motif: "berry",
  },
  {
    id: "teddy",
    name: "Teddy",
    paper: "#fff6ea",
    band: "#d9a06b",
    ink: "#3b2340",
    accent: "#8a5a2b",
    motif: "paw",
  },
  {
    id: "night",
    name: "Starry Night",
    paper: "#f8f5ff",
    band: "#8f7be8",
    ink: "#3b2340",
    accent: "#f0b429",
    motif: "star",
  },
];
