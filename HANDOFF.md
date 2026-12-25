# Handoff

## Goal

sp1nn0r is a web app that animates images. The foundation is the image-spinner page. Implement that foundation first, then expand.

## Current state

The image-spinner foundation is in `docs/app/`: Three.js r188, silhouette extrusion of a PNG, default `smiley.png`, hideable settings, iro.js color pickers. Three.js r188 is vendored in `docs/vendor/three/` (`three.module.js`, `three.core.js`, LICENSE). iro.js 5.5.2 is vendored in `docs/vendor/iro/` (`iro.min.js`, LICENSE.txt). Tabler Icons 3.62.0 is vendored in `docs/vendor/tabler/` (`LICENSE`, `dist/tabler-icons-outline.min.css`, `dist/fonts/`). Landing links to the app and the manual. The repo is https://github.com/iamtew/sp1nn0r and Pages is https://iamtew.github.io/sp1nn0r/.

The app is an editor: spinning preview in the middle, controls in sidebar `#panel`. Every former overlay control is still there, with the same ids. The sidebar groups them as Picture, Motion, and Surface. Chrome uses the Forge ramp: copper `#ff6a2a`, magenta `#e11d74`, violet `#6d5efc`. The stage stays the background color so the block stays the light. On a narrow portrait screen the panel stacks above the preview and scrolls. On a short landscape screen the sidebar stays. The page uses `100dvh` and safe-area padding. The canvas follows `visualViewport` resize. Hide, Reset, chips, sliders, and the cog are thumb-sized on a coarse pointer. Thickness and Alpha cutoff fill from the left. X, Y, and Z speed fill from zero. A slider value can be typed. Double-click a track resets that knob. Panel labels, Hide, each Reset, the color chips, and the drop overlay show Tabler outline icons beside the words. Hide sits at the left of the sidebar. The panel hides with Hide, the H key, or `?ui=0`; hide and unhide slide, and the preview fills the window while the panel is shut. A round cog button in the upper left brings the panel back, in the same corner as Hide. It fades after 6 seconds, shows again on hover, and stays clickable while faded. On a device with no hover it fades to a dim mark. The first hide shows a short hint about that button. Axis speeds are bipolar sliders; rotation presets set those sliders and restore origin orientation. Color chips unfold the iro.js pickers; each picker also has a hex field.

## Next

Implementation order. Build one item at a time when asked. `ui icons` is not its own step: each UI item ships its Tabler outline icons in the same pass. Tabler 3.62.0 is already in `docs/vendor/tabler/`.

1. Export WebM, with the Export fps picker in the same pass. Opaque canvas-only WebM. Still disables Export. `resetOrientation`, then one full loop. Live duration next to Export, then a confirm with that length. Size picker default 1920×1080; custom 256 to 3840, even only. Fps default 60. New export controls get Tabler outline icons. Put those controls in the sidebar. Export does not wait on Landing UI.
2. Transparent WebM. Same Still, loop, origin, duration, confirm, size, and fps rules. If this browser cannot record alpha, say so. The transparent control gets a Tabler outline icon.
3. Landing UI. Independent of export. The later session picks the modern look. Keep Open, Manual, and GitHub. Landing restyle stays on the landing. Ship Tabler outline icons on those links and on the manual chrome in this same pass. Do not restyle the manual body. Tabler is already vendored.

Landing UI may move earlier. Export fps is not its own step.

No test suite. `just docs` serves http://localhost:8000/. Do not start a second server. Product copy that ships goes in `spec/spec.md` and `docs/md/`.

UI controls use Tabler Icons, outline, from `docs/vendor/`. A new UI feature gets an icon in the same pass. Do not load Tabler from a CDN. See ui icons.

Export WebM is decided. Transparent WebM waits on Export WebM. Export frame rate is a panel picker; default 60.

## export webm

Decided. Not built.

The app in `docs/app/index.html` draws the spinning block on a Three.js canvas. `renderer` is `new THREE.WebGLRenderer({ antialias: true, alpha: false })`. `applyBackground` paints `settings.bg` and `renderer.setClearColor(settings.bg, 1)`. `frame` advances `block.rotation` from `settings.spinX`, `settings.spinY`, and `settings.spinZ`, then `renderer.render(scene, camera)`. There is no export control. `#preset` includes Still. Speeds are bipolar; zero on an axis is still. `#spin-x`, `#spin-y`, and `#spin-z` use `step="0.05"`. `applyPreset` and the preset path call `resetOrientation`, which sets `block.rotation` to `(0, 0, 0)`. `readSpinFromInputs` and `applySpinToInputs` keep the sliders, `#preset`, and `settings` together. `syncLabels` writes the speed labels.

Yes, a browser can record that canvas to a video file. The export is an opaque WebM of the canvas only, not the panel.

**One full loop, shown before download**

- A Meat Bag sees a live duration next to Export. It updates when `#spin-x`, `#spin-y`, `#spin-z`, or `#preset` changes the speeds. Size and fps do not change that time.
- Clicking Export opens a confirm that repeats the same length. Cancel does not download. Confirm starts the export.
- Still (`settings.spinX`, `settings.spinY`, and `settings.spinZ` all 0): Export stays disabled. There is no duration to confirm.
- Export calls `resetOrientation` first, then records until that origin pose returns. Length is one full loop of the current spin: the time until every moving axis has turned a whole number of revolutions. Always the full loop, even when it is long. On the current sliders the longest loop is about 126 seconds. Tumble is about 63 seconds. Roll is about 126 seconds. Spin Y at `0.7` is about 9 seconds.
- The panel picks the size: 1280×720, 1920×1080, or custom width and height. Default 1920×1080. Custom width and height each run from 256 to 3840. An odd width or height is rejected; say the size must be even.
- Frame rate is the export fps picker. Default 60. See export fps.
- Opaque export keeps the current background color.
- Download WebM only. No MP4.
- Reuse `#panel`, `settings.spinX` / `spinY` / `spinZ`, `resetOrientation`, and the existing speed inputs. The trap is a second set of speed controls, or a duration that does not follow `readSpinFromInputs` and `applyPreset`.
- Export, the live duration, the confirm, the size picker, and the fps picker get Tabler outline icons. See ui icons.

**Files:** `docs/app/index.html` (export control, live duration, confirm, size picker, and the record path). When it ships, `spec/spec.md` and `docs/md/overview.md`. Tabler is already in `docs/vendor/tabler/`. Not `docs/index.html`. Not the image-spinner source outside this repo.

**Tests:** No test suite. With `just docs` already running, load http://localhost:8000/app/. Confirm Still disables Export. Confirm Spin Y shows a duration of about 9 seconds, Roll about 126 seconds, and that changing a speed updates that duration. Confirm Export asks with that same length, Cancel downloads nothing, and Confirm downloads an opaque WebM of the canvas only, starting from origin, lasting one full loop, at the chosen size and fps. Confirm custom 255 or an odd size is rejected, and 256 and 3840 are allowed.

Rejected. Do not bring these back:

- MP4, GIF, or a PNG sequence as the opaque export.
- Record until Stop, or a fixed length that ignores the loop.
- Capturing the settings panel in the video.
- Exporting while Still, including a one-frame or timed still clip.
- Capping, cutting, or refusing a long loop.
- Recording from the pose on screen instead of `resetOrientation`.
- Rounding an odd custom size, or allowing a custom side below 256 or above 3840.
- A duration that appears only after the click, with no live length next to Export.

## transparent webm

Decided. Not built.

Transparent WebM is possible in Chromium: VP8/VP9 can carry alpha. Safari and many players will not show that alpha. Today the renderer is created with `alpha: false`, and `applyBackground` always clears with alpha 1, so the canvas has no transparent pixels to record.

Already decided:

- A second export: WebM with a transparent background, so the spinning block can sit on other footage.
- If this browser cannot record transparent WebM, say so. Do not silently download an opaque file.

Do not build this until Export WebM is built. Transparent export uses the same Still, loop, origin, duration, confirm, size, and fps rules as Export WebM. Size picker default 1920×1080. Fps picker default 60. The transparent control gets a Tabler outline icon. See ui icons.

Rejected. Do not bring these back:

- A PNG sequence fallback.
- Hiding the transparent control instead of saying the browser cannot record it.
- Treating the current Background color as transparency.

## app editor ui

Built.

`docs/app/index.html` is an editor: spinning preview in `#stage`, controls in sidebar `#panel`. The panel holds Image (`#file`), Thickness, Rotation (`#preset`), X/Y/Z speed, Back, Side color, Background, Alpha cutoff, per-control Reset, and Hide (`#hide`). Controls are grouped Picture, Motion, and Surface. Chrome uses the Forge ramp. A narrow portrait screen stacks `#panel` above `#stage`. A short landscape screen keeps the sidebar. The page height is `100dvh`, with safe-area padding on `body`. The canvas also resizes on `visualViewport` resize. On `pointer: coarse`, Hide, Reset, chips, sliders, and `#menu` are at least 44px. `#menu-hint` sits below that 44px cog. Thickness and Alpha cutoff fill from the left. X, Y, and Z speed fill from zero. Slider values are typeable. Double-click a track resets that knob. Hide, the H key, and `?ui=0` still hide the panel. Hide and unhide slide `#panel` with a CSS transition; the canvas resizes during that slide. `?ui=0` starts shut with no animation. When the panel is hidden, `#menu` sits in the upper left as a round icon-only cog, fades after 6 seconds, returns on hover, and stays clickable. On `hover: none` the faded cog stays at opacity 0.4. `#menu-hint` appears on the first hide only (`localStorage` key `sp1nn0r-menu-hint`). Drop still loads an image. iro.js pickers stay on the color chips. Panel labels, Hide, each Reset, the color chips, and the drop overlay show Tabler outline icons beside the words.

Rejected. Do not bring these back:

- Keeping the floating overlay panel as the main layout.
- Removing controls to make the sidebar shorter.
- A docs-site restyle as part of this item.
- Shipping the sidebar with text-only controls.

## landing ui

Decided. Not built.

`docs/index.html` is a short splash: heading sp1nn0r, the lede "A web app that animates images.", and links Open (`app/`), Manual (`manual.html`), and GitHub (`https://github.com/iamtew/sp1nn0r`). Styles are `docs/css/site.css`.

**Modern landing**

- A Meat Bag opens the site and can still reach Open, Manual, and GitHub.
- The later session picks the modern look. Keep those three links and the product name. Do not invent a new product pitch.
- Ship Tabler outline icons on Open, Manual, and GitHub in this same pass. See ui icons. Manual chrome icons are part of ui icons, not a manual restyle. Landing restyle stays on the landing. Manual chrome still gets those icons.

**Files:** `docs/index.html` and `docs/css/site.css` (landing look and icons). `docs/manual.html` and `docs/js/manual.js` only for the manual chrome icons named in ui icons. Tabler is already in `docs/vendor/tabler/`. Not `docs/app/index.html`. Not `docs/md/` unless a landing style change forces a shared CSS fix.

**Tests:** No test suite. With `just docs` already running, load http://localhost:8000/ and confirm Open, Manual, and GitHub still work and show Tabler outline icons beside those words. Load http://localhost:8000/manual.html and confirm the manual chrome shows Tabler outline icons.

Rejected. Do not bring these back:

- Dropping Open, Manual, or GitHub.
- Turning the landing into the spinner itself.
- Restyling the manual as part of this item.
- Shipping the landing links with text only.

## export fps

Decided. Not built.

Export is not in the tree. `docs/app/index.html` has no fps control. Live motion is `frame`: `requestAnimationFrame`, `block.rotation` from `settings.spinX`, `settings.spinY`, and `settings.spinZ`, then `renderer.render(scene, camera)`. The earlier export notes said 30 fps. That is replaced. Exports are meant to drop into editor projects, so the file's frame rate must be able to match the project.

**Match the project frame rate**

- A Meat Bag picks the export frame rate in the panel, then exports. The WebM uses that rate.
- Rates: 23.976, 24, 25, 29.97, 30, 59.94, 60. Default 60.
- Opaque WebM and transparent WebM use this same picker. Live preview stays the existing `frame` loop.
- The trap is recording at whatever `requestAnimationFrame` happens to run, then labeling the file 60.
- The fps picker gets a Tabler outline icon. See ui icons.

**Files:** `docs/app/index.html` (fps picker, and the export path once Export WebM is built). When it ships, `spec/spec.md` and `docs/md/overview.md`. Tabler is already in `docs/vendor/tabler/`. Not `docs/index.html`. Not the image-spinner source outside this repo.

**Tests:** No test suite. With `just docs` already running, load http://localhost:8000/app/, confirm the picker lists 23.976, 24, 25, 29.97, 30, 59.94, and 60, default 60, and that an exported WebM reports the chosen rate.

**Tests** wait on Export WebM. Do not build export from this item alone. The fps picker ships in the Export WebM pass.

Rejected. Do not bring these back:

- Locking export at 30 fps.
- 48 or 50, unless asked later.
- A free-typed fps with no named list.
- Changing the live preview to a fixed fps as part of this item.

## ui icons

Partly built. App panel icons and the Tabler vendor copy shipped with App editor UI. Landing links and manual chrome still need icons.

The app panel in `docs/app/index.html` already shows Tabler outline icons on Hide (`#hide`), each Reset (`button.reset`), the control names, color chips (`#side-chip`, `#bg-chip`), and `#drop`. Landing `docs/index.html` is still text links Open (`app/`), Manual (`manual.html`), and GitHub. The manual `docs/manual.html` is still text: `.brand`, `.topbar-label`, and `#nav`, whose links `docs/js/manual.js` writes from `pages`. Tabler Icons 3.62.0 lives in `docs/vendor/tabler/` with LICENSE. Three.js r188 lives in `docs/vendor/three/` with LICENSE. iro.js 5.5.2 lives in `docs/vendor/iro/` with LICENSE.txt. marked lives in `docs/vendor/marked/`. The site has no package manifest and no build step. Graphics libraries stay in the repo, not on a CDN.

**Tabler outline icons on the UI**

- Tabler Icons 3.62.0 is vendored from https://tabler.io/icons into `docs/vendor/tabler/`, with the MIT license beside the copy. Official webfont (`@tabler/icons-webfont`): `dist` CSS and `dist/fonts` layout, outline stylesheet. `.gitignore` ignores only a root `/dist/`, so that vendored layout stays in git.
- Use outline icons, Tabler's default 2px stroke. Filled icons stay unused unless asked later.
- A Meat Bag sees a Tabler outline icon on as many UI places as the set can mark: landing Open, Manual, and GitHub; manual `.brand`, `.topbar-label`, and `#nav` links. Keep the existing words. The icon sits with the label. App panel icons already shipped with App editor UI.
- Landing UI ships its icons in the same pass. Do not restyle that surface first and add icons later.
- Export WebM, Export fps, and Transparent WebM add panel controls later. Those controls get Tabler outline icons in the same pass.
- A later UI feature gets a Tabler outline icon in the same pass. Do not wait to be reminded.
- Reuse `#panel`, the existing control ids, the landing links, and the manual chrome. The trap is a second set of controls, a CDN stylesheet, or icon-only buttons that drop Hide, Reset, Open, Manual, or GitHub.
- The later session picks which Tabler outline glyph marks each remaining control.

**Files:** `docs/index.html` and `docs/css/site.css` (landing icons). `docs/manual.html`, `docs/js/manual.js`, and `docs/css/site.css` (manual chrome icons). When landing icons ship, `spec/spec.md` and `docs/md/overview.md` if the copy needs them. Not a CDN. Not filled icons. Not `docs/md/` body copy. Not the image-spinner source outside this repo. Not another Tabler vendor copy.

**Tests:** No test suite. With `just docs` already running, load http://localhost:8000/ and http://localhost:8000/manual.html. Confirm Tabler outline icons show on the landing links and manual chrome, the existing words are still there, and the icon files come from `docs/vendor/tabler/`, not a CDN. App panel icons are already on http://localhost:8000/app/.

Rejected. Do not bring these back:

- Loading Tabler Icons from a CDN.
- A second icon set, emoji, or custom-drawn icons in place of Tabler.
- Filled Tabler icons, unless asked later.
- Shipping App editor UI or Landing UI with text-only controls.
- Adding a new UI control later with no icon.
- Dropping the current labels and leaving icon-only buttons.
- A package manifest or build step to use the icons.
- Restyling the manual body as part of adding chrome icons.
