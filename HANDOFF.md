# Handoff

## Goal

sp1nn0r is a web app that animates images. The foundation is the image-spinner page. Implement that foundation first, then expand.

## Current state

The image-spinner foundation is in `docs/app/`: Three.js r188, silhouette extrusion of a PNG, default `smiley.png`, hideable settings, iro.js color pickers. Three.js r188 is vendored in `docs/vendor/three/` (`three.module.js`, `three.core.js`, LICENSE). iro.js 5.5.2 is vendored in `docs/vendor/iro/` (`iro.min.js`, LICENSE.txt). Landing links to the app and the manual. The repo is https://github.com/iamtew/sp1nn0r and Pages is https://iamtew.github.io/sp1nn0r/.

The panel hides with Hide, the H key, or `?ui=0`. Axis speeds are bipolar sliders; rotation presets set those sliders and restore origin orientation. Color chips unfold the iro.js pickers; each picker also has a hex field.

## Next

Proposed order. Do not implement an item until asked.

1. App editor UI. Decided. Settles the sidebar that export controls will later join. Reuse `#panel` and the existing control ids.
2. Landing UI. Decided, independent files. The later session still picks the modern look. Keep Open, Manual, and GitHub. Scope CSS to the landing so the manual stays as it is.
3. Meat Bag decides the Export WebM leftovers: Still, a cap for long loops, and custom width/height bounds.
4. Export WebM, with the Export fps picker in the same pass. Opaque canvas-only WebM. Length is one full loop. Size picker default 1920×1080. Fps default 60. Do not add a dead fps control before export exists.
5. Transparent WebM. Same size, fps, and loop rules. If this browser cannot record alpha, say so.

No test suite. `just docs` serves http://localhost:8000/. Do not start a second server. Product copy that ships goes in `spec/spec.md` and `docs/md/`.

App UI and landing UI can ship on their own, in either order. Export WebM waits on the open loop question. Transparent WebM waits on Export WebM. Export frame rate is a panel picker; default 60.

## export webm

Question. Not built.

The app in `docs/app/index.html` draws the spinning block on a Three.js canvas. `renderer` is `new THREE.WebGLRenderer({ antialias: true, alpha: false })`. `applyBackground` paints `settings.bg` and `renderer.setClearColor(settings.bg, 1)`. `frame` advances `block.rotation` from `settings.spinX`, `settings.spinY`, and `settings.spinZ`, then `renderer.render(scene, camera)`. There is no export control. `#preset` includes Still. Speeds are bipolar; zero on an axis is still.

Yes, a browser can record that canvas to a video file. The decided export is an opaque WebM of the canvas only, not the panel.

Already decided:

- Download WebM only. No MP4.
- Length is one full loop of the current spin, when that motion returns to the start pose.
- The panel picks the size: 1280×720, 1920×1080, or custom width and height. Default 1920×1080.
- Frame rate is the export fps picker. Default 60. See export fps.
- Opaque export keeps the current background color.

Still open. Do not build export until these are decided:

- Still (`settings.spinX`, `settings.spinY`, and `settings.spinZ` all 0): Export has nothing that loops.
- A tumble or custom spin whose axes do not meet again quickly: one full loop can be very long. No cap was named.
- Custom width and height: no minimum or maximum was named.

Rejected. Do not bring these back:

- MP4, GIF, or a PNG sequence as the opaque export.
- Record until Stop, or a fixed length that ignores the loop.
- Capturing the settings panel in the video.

## transparent webm

Question. Not built.

Transparent WebM is possible in Chromium: VP8/VP9 can carry alpha. Safari and many players will not show that alpha. Today the renderer is created with `alpha: false`, and `applyBackground` always clears with alpha 1, so the canvas has no transparent pixels to record.

Already decided:

- A second export: WebM with a transparent background, so the spinning block can sit on other footage.
- If this browser cannot record transparent WebM, say so. Do not silently download an opaque file.

Still open. Do not build this until Export WebM is decided and built:

- Same open loop, Still, and custom-size questions as Export WebM.
- Transparent export uses the same size picker, default 1920×1080, and the same fps picker, default 60, once those exist.

Rejected. Do not bring these back:

- A PNG sequence fallback.
- Hiding the transparent control instead of saying the browser cannot record it.
- Treating the current Background color as transparency.

## app editor ui

Decided. Not built.

`docs/app/index.html` is a fullscreen canvas with a fixed overlay `#panel`. The panel holds Image (`#file`), Thickness, Rotation (`#preset`), X/Y/Z speed, Back, Side color, Background, Alpha cutoff, per-control Reset, and Hide (`#hide`). Hide, the H key, and `?ui=0` still hide the panel. Drop still loads an image. iro.js pickers stay on the color chips.

**Editor layout**

- A Meat Bag opens the app and sees the spinning preview in the middle and the controls in a sidebar.
- Every current control stays. Restyle and regroup them. Do not drop a slider, preset, picker, reset, drop target, or hide path.
- Reuse `#panel` and the existing control ids. The trap is a second set of inputs that drift from `settings`.

**Files:** `docs/app/index.html` (layout, styles, and the same controls). When it ships, `spec/spec.md` and `docs/md/overview.md` (how the panel is laid out). Not `docs/vendor/`. Not `docs/index.html` (that is the landing item). Not the image-spinner source outside this repo.

**Tests:** No test suite. With `just docs` already running, load http://localhost:8000/app/ and confirm the preview is in the middle, the controls are in a sidebar, and Image, Thickness, Rotation, speeds, Back, colors, Alpha cutoff, Hide, H, `?ui=0`, and drop still work.

Rejected. Do not bring these back:

- Keeping the floating overlay panel as the main layout.
- Removing controls to make the sidebar shorter.
- A docs-site restyle as part of this item.

## landing ui

Decided. Not built.

`docs/index.html` is a short splash: heading sp1nn0r, the lede "A web app that animates images.", and links Open (`app/`), Manual (`manual.html`), and GitHub (`https://github.com/iamtew/sp1nn0r`). Styles are `docs/css/site.css`.

**Modern landing**

- A Meat Bag opens the site and can still reach Open, Manual, and GitHub.
- The later session picks the modern look. Keep those three links and the product name. Do not invent a new product pitch.

**Files:** `docs/index.html` and `docs/css/site.css` (landing look). Not `docs/app/index.html`. Not `docs/manual.html` or `docs/md/` unless a landing style change forces a shared CSS fix. Not `docs/js/manual.js`.

**Tests:** No test suite. With `just docs` already running, load http://localhost:8000/ and confirm Open, Manual, and GitHub still work.

Rejected. Do not bring these back:

- Dropping Open, Manual, or GitHub.
- Turning the landing into the spinner itself.
- Restyling the manual as part of this item.

## export fps

Decided. Not built.

Export is not in the tree. `docs/app/index.html` has no fps control. Live motion is `frame`: `requestAnimationFrame`, `block.rotation` from `settings.spinX`, `settings.spinY`, and `settings.spinZ`, then `renderer.render(scene, camera)`. The earlier export notes said 30 fps. That is replaced. Exports are meant to drop into editor projects, so the file's frame rate must be able to match the project.

**Match the project frame rate**

- A Meat Bag picks the export frame rate in the panel, then exports. The WebM uses that rate.
- Rates: 23.976, 24, 25, 29.97, 30, 59.94, 60. Default 60.
- Opaque WebM and transparent WebM use this same picker. Live preview stays the existing `frame` loop.
- The trap is recording at whatever `requestAnimationFrame` happens to run, then labeling the file 60.

**Files:** `docs/app/index.html` (fps picker, and the export path once Export WebM is built). When it ships, `spec/spec.md` and `docs/md/overview.md`. Not `docs/vendor/`. Not `docs/index.html`. Not the image-spinner source outside this repo.

**Tests:** No test suite. With `just docs` already running, load http://localhost:8000/app/, confirm the picker lists 23.976, 24, 25, 29.97, 30, 59.94, and 60, default 60, and that an exported WebM reports the chosen rate.

**Tests** wait on Export WebM. Do not build export from this item while Export WebM is still a question.

Rejected. Do not bring these back:

- Locking export at 30 fps.
- 48 or 50, unless asked later.
- A free-typed fps with no named list.
- Changing the live preview to a fixed fps as part of this item.
