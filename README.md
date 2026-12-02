# ASCII Studio

A polished browser-based creative utility for converting still images and live camera frames into customizable ASCII art. All rendering happens locally in your browser—no uploads, account, or server are required.

## Screenshots

_Add product screenshots here after running the app locally._

## Features

- Drag-and-drop JPG, PNG, and WebP conversion
- Continuous real-time camera conversion using `MediaDevices` and `requestAnimationFrame`
- Pause/resume, camera selection, camera-off cleanup, and friendly error handling
- Brightness, contrast, gamma, inversion, output width, type size, and spacing controls
- Standard, dense, minimal, binary, block, and custom character palettes
- Monochrome, grayscale, and source-color ASCII modes
- Copy, TXT, self-contained HTML, and PNG exports
- Responsive dark and light themes with persisted preference

## Tech stack

React, TypeScript, Vite, Canvas API, MediaDevices API, CSS custom properties, and Vitest.

## Run locally

```bash
npm install
npm run dev
```

Open the address Vite prints (normally `http://localhost:5173`).

## Commands

```bash
npm run dev       # development server
npm test          # conversion-engine test suite
npm run build     # type check and production bundle
```

## Using image mode

Drop an image into the source panel or choose one from disk. The ASCII preview updates immediately as you change controls. Use the footer actions to copy text or export TXT, HTML, or PNG.

## Using live camera mode

Select **Live camera**, then choose **Enable camera**. Grant the browser camera permission when prompted. The renderer processes frames locally at the selected frame rate. Choose another camera from the selector, pause the renderer without disabling the camera, or use the power control to stop all media tracks.

Camera capture requires a secure origin (`https://`) or localhost and a browser that supports `navigator.mediaDevices.getUserMedia`.

## Architecture

```
src/
  components/       Interface panels and controls
  engine/           Testable palette, luminance, conversion, and export logic
  hooks/            Camera lifecycle handling
  styles/           Theme tokens and responsive product styling
  types/            Shared render models
```

## Future improvements

- Worker-backed conversion for very large image sources
- Preset saving and sharing
- Animated GIF/WebM export
- Additional accessibility preferences and keyboard shortcuts
