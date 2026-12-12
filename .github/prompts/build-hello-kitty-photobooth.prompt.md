---
description: "Build a Hello Kitty inspired photobooth web app: camera capture, cute frames and stickers, photo strip, and download."
agent: "agent"
tools: ["codebase", "editFiles", "search", "runCommands", "problems", "openSimpleBrowser"]
---

# Hello Kitty Inspired Photobooth Web App

You are a senior front-end engineer with 10+ years of experience. You know React, TypeScript, Vite, Tailwind CSS, the browser MediaStream API and Canvas. You build small, polished, accessible single-page apps. You write clean, typed code with no dead code.

## Task

Create a photobooth web app in this workspace. The user takes photos with their webcam and gets a cute photo strip to download. The visual style is "Hello Kitty inspired": pastel pink, cream, soft red bow shapes and cute rounded typography.

Read the whole prompt before you start. Build only what is listed here.

## Brand and legal constraint

- Do not copy or reference the official Hello Kitty character, name, logo, or Sanrio artwork.
- Use an original cute cat mascot with a bow, drawn in CSS or inline SVG. Keep it simple: circle head, two ears, whiskers, a red bow.
- If you need image assets, use CSS gradients, inline SVG and emoji. Do not fetch remote images.

## Tech stack

- Vite + React + TypeScript.
- Tailwind CSS for styling. If Tailwind is not installed yet, install it and configure it.
- No backend, no database, no auth, no analytics.
- No extra state library. Use React state and refs.
- All processing happens in the browser.

## Features (required)

1. **Camera preview**
   - Ask for camera access with `navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false })`.
   - Show a live mirrored preview in a rounded, framed panel.
   - Show a clear error card with a retry button if permission is denied or no camera is found.

2. **Countdown and capture**
   - A big "Take photo" button starts a 3-2-1 countdown with a soft animated number and a shutter flash.
   - Capture the frame with `canvas.drawImage(video, ...)` at the video's real resolution.
   - Add a subtle "3... 2... 1... 😺" shake or pulse on the button while the countdown runs.

3. **Photo strip**
   - Collect 4 shots in a vertical strip with a white border and a caption line at the bottom, like a real photobooth strip.
   - Show thumbnails of the shots as they are taken, with the next empty slot visible.
   - Let the user retake a single shot or reset the whole strip.

4. **Frames and filters**
   - At least 3 frame themes: "Classic Pink", "Strawberry Milk", "Bow Sparkle". Each theme sets the strip border color, the background color and a small SVG decoration.
   - A filter row with 4 options: none, soft blush, bright, mono. Apply the filter with a canvas context `filter` value or a small pixel pass.
   - The selected theme and filter apply to the live preview and to the saved strip.

5. **Stickers (optional feature, keep it small)**
   - A row of 6 emoji or SVG stickers. The user clicks one to place it on the current shot, then drags it. Keep drag logic simple: pointer events and clamped coordinates.

6. **Save and share**
   - Render the final strip to an offscreen canvas at high resolution (width 800 px, 4 shots stacked).
   - "Download" saves it as `photobooth-<timestamp>.png` with `toBlob` and a temporary object URL.
   - Clean up object URLs and stop the media tracks when the component unmounts.

7. **Layout and polish**
   - One page, centered, max width about 960 px.
   - Responsive: preview and strip side by side on wide screens, stacked on narrow screens.
   - Cute details only where they help: soft shadows, rounded corners, a dotted background, a small mascot in the header.
   - Use a playful but readable font. Load it from Google Fonts only if the project already uses a font loader, otherwise use a system font stack with a rounded fallback.

## Accessibility and quality

- Every interactive control is a real `button` or input with an accessible name.
- The countdown is announced with `aria-live="polite"`.
- Keyboard works for all controls. Dragging a sticker is not required for keyboard users; also offer arrow-key nudging or a "place centered" button.
- Respect `prefers-reduced-motion`: no shake or flash animation when it is set.
- Handle these failures: camera denied, camera in use, canvas `toBlob` returns null, no video track.
- No `any` types. No console errors or warnings in a normal session.

## Instructions

1. Look at the current workspace. Reuse the existing setup when there is one. Create the Vite React TypeScript app only if the workspace is empty.
2. Plan the file layout and write it down in one short comment block or plan message before you code. Keep components small and single-purpose, for example `CameraStage`, `Countdown`, `PhotoStrip`, `ThemePicker`, `StickerLayer`, `useCamera`.
3. Implement the features in this order: camera, capture, strip, themes and filters, stickers, export, polish.
4. Put the theme and filter definitions in one config file so a new theme is a data change, not a code change.
5. Keep the canvas drawing code in one module, for example `src/lib/renderStrip.ts`. It draws a strip from an array of image sources plus a theme. The preview and the export use the same function.
6. Clean up: stop tracks, revoke URLs, remove event listeners.
7. Run `npm run build` and fix every error and warning that it reports. Start the dev server on `127.0.0.1` and confirm it serves the page.

## Constraints

- Do not add routing, a backend, tests, a README, analytics, dark mode or translations unless the user asks.
- Do not add animation libraries. Use CSS transitions and the Web Animations API.
- Do not move, rename or delete existing files unless the task needs it.
- Keep the total added code small enough to read in one sitting. Aim for under 700 lines, excluding config and boilerplate.

## Output

- Working code in this workspace, ready to run with `npm run dev`.
- A final message that lists: the files you created or changed, how to run the app, which features are done, and which parts you could not check in the browser.

## Validation

Before you report success, check all of these:

- `npm run build` passes with no TypeScript errors.
- The dev server starts and the page loads without console errors.
- Each required feature above exists and is wired to the UI.
- The camera failure path shows a visible message.
- The download produces a PNG with all 4 shots.
- No official Hello Kitty or Sanrio assets, names or logos appear in the code or UI.

If you cannot test something, say so in the final message. Do not claim that a feature works when you only read the code.
