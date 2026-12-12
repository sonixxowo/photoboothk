# Jesse — a personal photobooth (design)

Date: 2026-12-12
Status: approved by the user on 2026-12-12. Build in progress.

## Intent and why

This is a gift for one person: Jesse. Not a product. She opens one link on
her own, takes four photos, and keeps a cute strip. The page should feel
like it was made for her: her name, a short note, and two frames chosen
with care. Small and finished beats big and general.

## Goals

- One page, no login, no setup. Open the link, allow the camera, take photos.
- Feel personal: her name on the page, a note from the person who gave it,
  and a strip she would want to keep.
- Work on her phone (front camera) and on a laptop.
- Look cute and calm: pastel pink, cream, a soft red bow.

## Non-goals

- No accounts, uploads, cloud storage, database or server code.
- No sharing to social apps, no gallery of other people's photos.
- No filters lab, no sticker editor, no frame marketplace.
- No analytics, no dark mode, no translations.

## Anti-goals

- It would be a failure if it looks like a generic template with her name
  pasted on.
- It would be a failure if the camera does not work on her phone.
- It would be a failure if the page copies the official Hello Kitty
  character, name or Sanrio artwork. The look is "cute cat with a bow",
  drawn by us: circle head, two ears, whiskers, red bow. No Sanrio assets.

## Constraints

- Client-side only. All image work happens in the browser.
- Browser camera access needs HTTPS or localhost.
- Files are the gift: the strip downloads as one PNG.

## Approaches

**A. One page, one canvas, plain React and CSS.** Capture frames from the
video into an offscreen canvas, then draw the whole strip (frames, border,
name, note) with the same function for preview and export. No photo
libraries. *Trade-off:* we write the drawing code. *This is the pick:* full
control over the strip, tiny dependency list, and the preview always equals
the downloaded file.

**B. Photo libraries** (`react-webcam` + `html2canvas`). Faster to start.
*Why not:* `html2canvas` re-renders the DOM and often shifts fonts and
borders, so the saved strip would not match what she saw.

**C. Server draws the strip** (Node + Sharp). Prettier text. *Why not:* it
needs hosting and uploads, and a gift should work from one static link.

## The design

**Stack:** Vite + React + TypeScript + plain CSS. No Tailwind, no UI kit,
no animation library. One page, one route.

**What she sees, top to bottom, on a phone:**

```
   ~~~  🎀  ~~~            <- small bow / dotted background
   Hi Jesse                 <- her name, hand-written style font
   [ live camera, rounded ]  <- mirrored preview, pink frame
   [ 3 . 2 . 1 ]             <- countdown over the preview
   ( Take photo )
   1 2 3 4                   <- four small slots, fill as she shoots
   Frame: ( Pink ) ( Cream )
   [ strip preview ]
   ( Download my strip )
   "a short note from you"   <- also printed on the strip
```

**Flow:** allow camera → tap Take photo → 3-2-1 with a soft flash → shot 1
saved → repeat until 4 shots → strip preview is live from shot 1 → she can
retake one shot or start over → Download.

**The strip:** white border, four shots stacked, her name at the top in a
script face, the note in small text at the bottom. Exported at 800 px wide.

**Frames, two, chosen together:**
1. **Classic Pink** — pink border, red bow at the top, her name.
2. **Strawberry Milk** — cream border, small strawberry motif, her name.

A frame changes color, motif and the caption block. It is data in one
config file, so a third frame later is a small edit.

**Failure states:** camera denied, no camera, camera busy. Each shows a
plain sentence and a Try again button. A note says the camera never leaves
her phone.

**Accessibility and motion:** every control is a real button with a name.
The countdown is announced with `aria-live="polite"`. No shake or flash
when the system asks for reduced motion.

**My calls (check these):**
- Plain CSS instead of Tailwind: one page does not need it.
- Four shots, vertical strip. It is the shape people know from a real
  photobooth.
- Line-art mascot in the header, no big illustration.
- Download only. No share sheet, no upload.
- On iPhone, the PNG opens in a new tab where she saves it. We say so in
  one small line, because Safari does not do a direct download.

## Left to you

- **The note.** Your words, one or two lines. Decided: a placeholder for
  now — "Made just for you, Jesse. Love you." — kept in one constant so the
  real words are a one-line change.
- **Which two frames**, if you want different ones than Pink and Cream.

## Left to the builder

Font choice for the script face, exact spacing, the dot background pattern,
and the strawberry/bow line art.
