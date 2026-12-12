# Jesse photobooth — build plan

Design: `docs/superpowers/specs/2026-12-12-jesse-photobooth-design.md` (approved 2026-12-12).

## Steps

1. Scaffold Vite + React + TypeScript by hand (no template download). `package.json`,
   `tsconfig.json`, `vite.config.ts`, `index.html`.
2. `src/config/site.ts` — her name, the note (one constant), the two frames as data.
3. `src/lib/strip.ts` — `STRIP_W/H` and `renderStrip()`. One function for preview and
   export. Frame motifs (bow, strawberry) and empty-slot art live here.
4. `src/lib/capture.ts` — `captureShot(video)` crops the frame to 4:3, mirrors it, and
   returns a canvas at shot size.
5. `src/hooks/useCamera.ts` — start, stop, permission errors, cleanup on unmount.
6. Components: `CameraStage` (preview, countdown, flash, error card, take button),
   `ShotTray` (four slots, tap to retake), `FramePicker`, `Mascot`.
7. `src/App.tsx` — state for the four shots, countdown timers, redraw on change,
   download with `toBlob`, object URL cleanup.
8. `src/styles.css` — one stylesheet, pink and cream, responsive, reduced motion.
9. Check: `npm install`, `npm run build`, start the dev server, view the page.

## Limits

Four shots, two frames, one page. No sticker editor, no share sheet, no server.
