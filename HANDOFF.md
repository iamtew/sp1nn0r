# Handoff

Read this file at the start of a session. A unit is not done until this file matches the tree. When a unit lands: take it off **Open** when that list exists, rewrite the top index when this file has one, mark **Landed**, and leave a short live-check line when the item named one. Mark **Live-checked** only after Meat Bag says the check passed. When Meat Bag asks for the open list, and again before the next item, name any landed unit whose live check is still unconfirmed and wait for passed, failed, or skip for now. Rule: `.cursor/rules/handoff.mdc`.

## Goal

Spimage is a web app that animates images. The repo stays sp1nn0r. The foundation is the image-spinner page. Implement that foundation first, then expand.

## Current state

The image-spinner foundation is in `docs/app/`: Three.js r188, silhouette extrusion of a PNG, default `smiley.png`, hideable settings, iro.js color pickers. Three.js r188 is vendored in `docs/vendor/three/` (`three.module.js`, `three.core.js`, LICENSE). iro.js 5.5.2 is vendored in `docs/vendor/iro/` (`iro.min.js`, LICENSE.txt). Tabler Icons 3.62.0 is vendored in `docs/vendor/tabler/` (`LICENSE`, `dist/tabler-icons-outline.min.css`, `dist/fonts/`). gifenc 1.0.3 is vendored in `docs/vendor/gifenc/` (`gifenc.esm.js`, LICENSE.md). Landing links to the app and the manual. Landing UI and the remaining ui icons are built: the landing is gold; the landing card and Open and Manual buttons have rounded corners; the Spimage mark sits beside the landing name; Open, Manual, and GitHub keep their words and now have Tabler outline icons; manual chrome has icons and the manual body was not restyled. The mark is `docs/mark.svg`, Tabler rotate-3d paths. The favicon is `docs/favicon.svg`. PixiJS 8.24.0 is vendored in `docs/vendor/pixi/` (`pixi.min.js`, LICENSE). Gold sparkle is page chrome on the landing and the app. The product a person sees is Spimage. The repo is https://github.com/iamtew/sp1nn0r and Pages is https://spimage.stupid.systems/. `docs/CNAME` holds that host. Internal names, storage keys, and file paths stay sp1nn0r. Download filenames a person sees use spimage.

A work branch is fine while the work is in flight. When the work is done, converge it back to master, push master, and delete the leftover branch. See AGENTS.md.

The app is a composer: spinning block in a framed canvas, controls in dock `#panel`. Every former overlay control is still there, with the same ids. Picture, Block, Motion, Surface, and Export share one tab bar. Open, that bar is a slim strip with a gold underline on the selected tab. Folded, the rail keeps the stacked tab buttons and the filled gold selected state. Both keep the same icons and labels. Picture holds only the image upload. Block holds Thickness, Alpha cutoff, Edge softness, Smoothness, Front brightness, Front contrast, Scale, and their Resets. Surface holds Back, Side color, Outline width, Outline color, Link outline and side colors, and Background. Defaults: softness 0, smoothness 0, outline 0, outline color matches the side color, link outline and side colors on, brightness 1, contrast 1, scale 1. Color chips are twice as wide as they are tall. Fold (`#hide`) and Unfold (`#menu`) are quiet chevrons, with those accessible names. They have no button fill and no heavy border. Fold sits on the open bar. Unfold sits at the top of the folded desktop rail. On a narrow portrait screen Unfold stays in the same slot as Fold. One section body shows at a time. The chosen tab lives in `localStorage` key `sp1nn0r-folds`. Image uses `#file` behind a labeled control. Reload keeps the current setup. Small settings live in `localStorage` key `sp1nn0r-setup`. Picture files live in IndexedDB database `sp1nn0r`. The dock header shows the Spimage mark and the word Spimage as a logo badge that links to the landing page. Manual sits between that badge and Projects and opens the manual. Projects in the dock header opens a view to create, save, load, rename, and delete named projects. That view says the projects stay in this browser, and that clearing site data or a cache wipe deletes them. Panel controls and the Projects view keep enough padding and spacing for labels, values, Reset, sliders, inputs, and buttons. Chrome is rich gold on warm graphite: gold `#d4af37`, lit `#f3e0a0`, shade `#8a6d1f`, ink `#f7efd4`. Gold sparkle sits on that chrome and stays off the live frame. Sparkle is not baked into the WebM, the MP4, the GIF, or the PNG sequence. Reduced motion keeps the gold look and holds the sparkle still. The live frame uses the current export aspect. Fit scales that frame on a graphite pasteboard. Letterbox from Fit is view chrome only and is not baked into the WebM, the MP4, the GIF, or the PNG sequence. Export writes an opaque canvas-only WebM. MP4 writes that same opaque clip. GIF writes that same opaque clip as a GIF. PNG sequence writes that same clip as a zip of PNG frames. Transparent WebM writes the same loop with empty pixels around the block. Transparent GIF writes that same loop as a GIF. GIF alpha is 1-bit, so the edges are hard. Transparent PNG sequence writes that same loop as a zip of PNG frames with empty pixels around the block. Those frames keep alpha. One size picker writes width and height, default 1920×1080. Fps default 30. Format is a radio list of WebM, Transparent WebM, MP4, GIF, Transparent GIF, PNG sequence, Transparent PNG sequence, Still PNG, and Transparent PNG. Default WebM. One Export button names the chosen format. Still disables the clip formats. If a clip format is chosen when the spin becomes Still, the choice moves to Still PNG. Still PNG and Transparent PNG write the current frame, including while Still. Live duration sits next to Export. The Export tab estimates duration, frame count, and a rough WebM or MP4 size. GIF and PNG sequence size cannot be estimated. During a clip write, a progress bar and counter stay at the bottom of the side panel. Confirm repeats that length. If this browser cannot record alpha, the page says so and keeps the control. If this browser cannot record MP4, the page says so and keeps the control. MP4 cannot carry alpha. Transparent export stays WebM. Desktop: dock beside the canvas. Fold collapses the dock to a slim rail that stays on screen, with Unfold at the top, then Picture, Block, Motion, Surface, and Export. Dock fold lives in `localStorage` key `sp1nn0r-dock`. `?ui=0` is ignored; first visit starts open. Phone portrait: canvas first, inspector as a bottom sheet with the same tab bar, folding to the five sections and Unfold. Short landscape keeps the sidebar. The page uses `100dvh` and safe-area padding. The canvas follows `visualViewport` resize. Fold, Unfold, Reset, chips, sliders, inspector tabs, and rail icons are thumb-sized on a coarse pointer. Thickness, Alpha cutoff, Edge softness, Smoothness, Outline width, Front brightness, Front contrast, and Scale fill from the left. X, Y, and Z speed fill from zero. A slider value can be typed. Double-click a track resets that knob. Panel labels, each Reset, the color chips, the inspector tabs, the rail sections, and the drop overlay show Tabler outline icons beside the words. Fold and Unfold are Tabler outline chevrons. Axis speeds are bipolar sliders; rotation presets set those sliders and restore origin orientation. Intro is None, Coin flip, Float, or Rock. A chosen intro plays once from origin, then the current spin loop. Color chips unfold the iro.js pickers; each picker also has a hex field. Surface Fill is the section heading: Color, Gradient Linear, Gradient Radial, or Image. Fill options sit under that dropdown. Background colour stays its own control. Gradient Linear runs from the Background colour to a second colour. Gradient Radial lights from that second colour toward Background, with Stage, Spotlight, or Footlights. Image covers the frame. Transparent WebM, Transparent GIF, Transparent PNG sequence, and Transparent PNG still do not treat Background as transparency.

## Next

Implementation order. Build one item at a time when asked. `ui icons` is not its own step: each UI item ships its Tabler outline icons in the same pass. Tabler 3.62.0 is already in `docs/vendor/tabler/`.

Decided, not built: none.

Open items stay open and unbuilt. Landing UI, remaining ui icons, Export WebM, Export fps, Transparent WebM, still PNG, background image or gradient, intro then loop, MP4 export, GIF export, PNG sequence, the composer canvas with dock fold, the tabbed inspector, the Picture / Block split, the Block picture settings, remember setup, Smoothness, Outline color, Scale, Surface outline, wider color chips, linked outline and side colors, the Spimage logo and top bar, Fill as the Surface heading, Gradient Linear, Gradient Radial, and the Export format radio list are built.

No test suite. `just docs` serves http://localhost:8000/ with python3. If python3 is missing, run `python -m http.server 8000 --directory docs`. Do not start a second server. Product copy that ships goes in `spec/spec.md` and `docs/md/`. The manual overview walks a Meat Bag through the composer canvas, tab bar, Fold and Unfold quiet chevrons, Picture, Projects, the landing logo badge, Manual in the dock header, Block picture settings, Smoothness, Scale, Motion, Intro, Surface, Outline color, linked outline and side colors, Background Fill, Export, Transparent WebM, MP4, GIF, Transparent GIF, PNG sequence, Transparent PNG sequence, Still PNG, and Transparent PNG.

Work-check fixes on master: manual page loads ignore a stale fetch; Export refuses a second record and freezes the panel for the confirmed loop; transparent alpha check waits for a decoded frame; Still PNG clears a leftover fail note; a picture load waits until a still finishes; Background fill clears a leftover image fail note; Fill stays put when a background file finishes decoding late; overview says a chosen intro plays once from origin; MP4 clears a leftover fail note; Fit letterbox copy says the bars are not recorded; GIF clears a leftover fail note; PNG sequence clears a leftover fail note; WebM and MP4 keep the chosen fps frame count or say so and do not download a short-frame file; a dropped 1080p60 record retries at the same size and fps with a longer encoder wait; Export tab estimates duration, frames, and WebM or MP4 size; clip writes show a progress bar at the bottom of the side panel; Intro None and Intro Reset restore origin; a long loop or a 4K GIF or PNG sequence warns before confirm and can be cancelled during the write; a picture with no clear pixels becomes a rectangle; Transparent WebM and Still clear a leftover fail note; opaque WebM says so before confirm when this browser cannot record it; a failed picture keeps the old filename; a drop during confirm is ignored and a drop during record says so; portrait Export says GIF, PNG sequence, and Still PNG are below; `just docs` uses python3; a download URL stays until the next download; the silhouette trace cap is 256 at Smoothness 0, and Smoothness can raise that cap to 1024; bipolar sliders use the gold fills; signed speed values fit the value box; a picture drop during setup restore is ignored; a later project Load wins; restore waits for the background image decode; a failed IndexedDB open can retry; a failed Pixi init drops the sparkle canvas; sparkle keeps one ticker callback; the sparkle hole follows visual viewport resize; Projects Close stays on screen; picture and background save in one IndexedDB write; named Load holds restore from the click; a stale restore does not paint its background over a later picture; Projects writes wait during restore; Create and Save ignore a second click; Load waits while a project write runs; a hidden tab flushes the current setup.

GitHub Pages sends `cache-control: max-age=600` for `/app/`. A fix on master can sit unseen for ten minutes. Pages source stays `master` `/docs`. Custom domain is `spimage.stupid.systems` via `docs/CNAME`. HTTPS for that host is approved. Enforce HTTPS was still off after the domain was added; turning it on needs repo admin on the Pages settings.

No test suite. Checks so far used one Chrome. Firefox, Safari, and a real phone GPU were not run. A phone GPU with a 2048 or 4096 renderbuffer cap was not tested; 4K Still PNG on this VM wrote 3840×2160 with a WebGL max renderbuffer of 8192.

UI controls use Tabler Icons, outline, from `docs/vendor/`. A new UI feature gets an icon in the same pass. Do not load Tabler from a CDN. See ui icons.

Export WebM, Transparent WebM, still PNG, background image or gradient, intro then loop, MP4 export, GIF export, and PNG sequence are built. Export frame rate is a panel picker; default 30. Export format is a radio list; the Export button names the chosen format.

## export webm

Built.

The app in `docs/app/index.html` draws the spinning block on a Three.js canvas. Opaque Export lives in the Export tab of `#panel`. One size picker writes width and height. Default 1920×1080. Presets: YouTube 1280×720, 1920×1080, 2560×1440, 3840×2160; Shorts / Reels / TikTok 720×1280, 1080×1920, 1440×2560, 2160×3840; Square 1080×1080; Custom 256 to 3840, even only, odds rejected, not rounded. Fps picker default 30. Format is a radio list; default WebM. The Export button names the chosen format. Still disables clip formats. Live duration sits next to Export. The Export tab estimates duration, frame count, and a rough WebM or MP4 size from the recorder bitrate. GIF and PNG sequence size cannot be estimated. Confirm repeats that length. Confirm calls `resetOrientation`, then records one full loop at the chosen pixel size and fps. Camera aspect follows the export size. The file is canvas only. Chrome MediaRecorder may omit fps metadata; export writes WebM DefaultDuration for the chosen rate. If the recorder leaves the Segment size unknown, that marker stays unknown. Recording waits for each canvas capture, then restamps timestamps to the chosen fps. A fast 1080p machine can still drop frames if MediaRecorder cannot encode as fast as capture. The page then records again at the same size and fps with a longer wait. If the file is still short of the promised frames, the page says how many frames it kept, the size, and the fps, and does not download it. During the write, a progress bar and counter stay at the bottom of the side panel. If this browser cannot record WebM, the page says so before confirm and keeps the control.

Rejected. Do not bring these back:

- Record until Stop, or a fixed length that ignores the loop.
- Capturing the settings panel in the video.
- Exporting while Still, including a one-frame or timed still clip.
- Capping, cutting, or refusing a long loop.
- Recording from the pose on screen instead of `resetOrientation`.
- Rounding an odd custom size, or allowing a custom side below 256 or above 3840.
- A duration that appears only after the click, with no live length next to Export.

## transparent webm

Built.

`#export-alpha` is the Transparent WebM radio in the Export tab. The renderer uses `alpha: true`. Live preview still clears with the Background color at alpha 1. Transparent export clears with alpha 0; Background is not treated as transparency. Same Still, loop, origin, duration, confirm, size, and fps rules as opaque Export. After record, the page checks a decoded frame for clear pixels. If this browser cannot record alpha, it says so, keeps the control, and does not download an opaque file. The control has a Tabler outline icon.

Rejected. Do not bring these back:

- Hiding the transparent control instead of saying the browser cannot record it.
- Treating the current Background color as transparency.

## app editor ui

Built.

`docs/app/index.html` is a composer: spinning block in framed canvas `#frame` on pasteboard `#stage`, controls in dock `#panel`. The dock holds Image (`#file`), Thickness, Rotation (`#preset`), X/Y/Z speed, Back, Side color, Background, Alpha cutoff, Edge softness, Smoothness, Outline width, Outline color, Link outline and side colors (`#link-colors`), Front brightness, Front contrast, Scale (`#scale`), per-control Reset, and Fold (`#hide`). Picture, Block, Motion, Surface, and Export share one tab bar. Open, that bar is a slim strip with a gold underline on the selected tab. Folded, the rail keeps the stacked tab buttons and the filled gold selected state. Both keep the same icons and labels. Picture holds only the image upload. Block holds Thickness, Alpha cutoff, Edge softness, Smoothness, Front brightness, Front contrast, Scale, and their Resets. Surface holds Back, Side color, Outline width, Outline color, Link outline and side colors (`#link-colors`), and Background. Color chips are twice as wide as they are tall. Fold and Unfold (`#menu`) are quiet chevrons, with accessible names Fold and Unfold. They have no button fill and no heavy border. Fold sits on the open bar. Unfold sits at the top of the folded desktop rail. On a narrow portrait screen Unfold stays in the same slot as Fold. One section body shows at a time. The chosen tab lives in `localStorage` key `sp1nn0r-folds`. `#file` stays the file input; a labeled control is the visible chrome. Dock fold lives in `localStorage` key `sp1nn0r-dock`. Chrome is rich gold on warm graphite. Gold sparkle sits on that chrome. The frame aspect is the current export size. Fit scales that frame in the pasteboard. Changing size reshapes the frame. Letterbox from Fit is view chrome only. Desktop: dock or slim rail beside the canvas. Folded rail keeps Unfold at the top, then the same five tabs. Clicking a rail section unfolds onto that tab. Phone portrait: canvas first, inspector as a bottom sheet with the same tab bar, folding to the five sections and Unfold. A short landscape screen keeps the sidebar. The page height is `100dvh`, with safe-area padding on `body`. The canvas also resizes on `visualViewport` resize. On `pointer: coarse`, Fold, Unfold, Reset, chips, sliders, inspector tabs, and rail icons are at least 44px. Panel controls and the Projects view keep enough padding and spacing. Thickness, Alpha cutoff, Edge softness, Smoothness, Outline width, Front brightness, Front contrast, and Scale fill from the left. X, Y, and Z speed fill from zero. Slider values are typeable. Double-click a track resets that knob. Fold and Unfold slide `#panel` with a CSS transition; the frame refits during that slide. `?ui=0` is ignored. First visit starts open. Drop still loads an image. iro.js pickers stay on the color chips. Panel labels, each Reset, the color chips, the inspector tabs, the rail sections, and the drop overlay show Tabler outline icons beside the words. Fold and Unfold are Tabler outline chevrons.

Rejected. Do not bring these back:

- Keeping the floating overlay panel as the main layout.
- Removing controls to make the sidebar shorter.
- A docs-site restyle as part of this item.
- Shipping the sidebar with text-only controls.
- A long scrolling form that shows every section at once on the open inspector.
- The stock file-input chrome.
- Painting the stage brass. Chrome only.
- Hide, the H key, `?ui=0` as hide, the fading cog, and `#menu-hint`.
- Stretching the live canvas to the window, or baking Fit letterbox into the WebM.

## landing ui

Built.

`docs/index.html` is a short splash: heading Spimage with the mark beside the name, the lede "A web app that spins images.", and links Open (`app/`), Manual (`manual.html`), and GitHub (`https://github.com/iamtew/sp1nn0r`). Styles are `docs/css/site.css`. The landing is gold. The landing card and the Open and Manual buttons have rounded corners, scoped to `body.landing` so the manual stays square. Open, Manual, and GitHub keep their words and show Tabler outline icons. Gold sparkle sits on the landing. Manual chrome (`.brand`, `.topbar-label`, `#nav`) has icons. The brand uses `docs/mark.svg`. The manual body was not restyled.

Rejected. Do not bring these back:

- Dropping Open, Manual, or GitHub.
- Turning the landing into the spinner itself.
- Restyling the manual as part of this item.
- Shipping the landing links with text only.

## export fps

Built with Export WebM.

`#export-fps` lists 23.976, 24, 25, 29.97, 30, 59.94, and 60. Default 30. Opaque and transparent export record at that rate. Live preview stays the existing `frame` loop. 60 stays in the list.

Rejected. Do not bring these back:

- Locking export at 30 fps.
- 48 or 50, unless asked later.
- A free-typed fps with no named list.
- Changing the live preview to a fixed fps as part of this item.

## ui icons

Built for the app panel, landing links, manual chrome, opaque Export, Transparent WebM, MP4, GIF, PNG sequence, still PNG, Background Fill, and Intro.

The app panel in `docs/app/index.html` already shows Tabler outline icons on Fold (`#hide`), Unfold (`#menu`), each Reset (`button.reset`), the control names, color chips (`#side-chip`, `#outline-chip`, `#bg-chip`), inspector tabs, rail sections, Export controls, Transparent WebM, MP4, GIF, Transparent GIF, PNG sequence, Transparent PNG sequence, Still PNG, Transparent PNG, and `#drop`. Fold and Unfold are quiet chevrons, with accessible names Fold and Unfold. Landing Open, Manual, and GitHub keep their words and show Tabler outline icons. Manual `.brand`, `.topbar-label`, and `#nav` have icons. Tabler Icons 3.62.0 lives in `docs/vendor/tabler/` with LICENSE. Three.js r188 lives in `docs/vendor/three/` with LICENSE. iro.js 5.5.2 lives in `docs/vendor/iro/` with LICENSE.txt. gifenc 1.0.3 lives in `docs/vendor/gifenc/` with LICENSE.md. marked lives in `docs/vendor/marked/`. The site has no package manifest and no build step. Graphics libraries stay in the repo, not on a CDN.

**Tabler outline icons on the UI**

- Tabler Icons 3.62.0 is vendored from https://tabler.io/icons into `docs/vendor/tabler/`, with the MIT license beside the copy. Official webfont (`@tabler/icons-webfont`): `dist` CSS and `dist/fonts` layout, outline stylesheet. `.gitignore` ignores only a root `/dist/`, so that vendored layout stays in git.
- Use outline icons, Tabler's default 2px stroke. Filled icons stay unused unless asked later.
- A Meat Bag sees a Tabler outline icon on as many UI places as the set can mark: landing Open, Manual, and GitHub; manual `.brand`, `.topbar-label`, and `#nav` links. Keep the existing words. The icon sits with the label. App panel icons already shipped with App editor UI.
- Landing UI ships its icons in the same pass. Do not restyle that surface first and add icons later.
- Export WebM, Export fps, and Transparent WebM add panel controls later. Those controls get Tabler outline icons in the same pass.
- A later UI feature gets a Tabler outline icon in the same pass. Do not wait to be reminded.
- Reuse `#panel`, the existing control ids, the landing links, and the manual chrome. The trap is a second set of controls, a CDN stylesheet, or icon-only buttons that drop Fold, Reset, Open, Manual, or GitHub.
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

Questions from market-gap research, in research rank. Rank is not a backlog. Meat Bag decided seven of these: MP4 export, GIF export, still PNG, PNG sequence, intro then loop, background image or gradient, and remember setup. Still PNG, background image or gradient, intro then loop, MP4 export, GIF export, PNG sequence, and remember setup are built. No decided items remain. The other questions stay Open. Meat Bag has not decided those. The Rejected lists on `## export webm` and `## transparent webm` drop only the MP4, GIF, and PNG sequence lines those decisions override. Unrelated rejections stay, including recording a clip while Still.

## mp4 export

Built.

`#export-mp4` is the MP4 radio in the Export tab. The page tests `MediaRecorder.isTypeSupported` through `mp4Mime`. Confirm uses the same duration path as WebM, then `recordWebM` records the intro and one full loop from `resetOrientation` at the chosen size and fps. The file is an opaque canvas-only MP4. Same Still, intro, loop, origin, duration, confirm, size, and fps rules as the current video export. If this browser cannot record MP4, the page says so and keeps the control. MP4 cannot carry alpha. Transparent export stays WebM. The page does not download an opaque MP4 as a transparent file. The control has a Tabler outline icon.

The built `## export webm` Rejected line "MP4, GIF, or a PNG sequence as the opaque export" is reversed for MP4. Remaining Export rejections stay, including recording a clip while Still.

Rejected. Do not bring these back:

- Hiding the MP4 control when this browser cannot record MP4.
- Downloading an opaque MP4 as a transparent file.
- Recording a clip while Still, including a one-frame or timed still clip.

## gif export

Built.

`#export-gif` and `#export-gif-alpha` are radios in the Export tab. gifenc 1.0.3 lives in `docs/vendor/gifenc/` with LICENSE.md. Confirm uses the same duration path as WebM, then `recordGif` records the intro and one full loop from `resetOrientation` at the chosen size. GIF delay is hundredths of a second, so the chosen fps becomes the nearest delay GIF can store. Frame count follows that delay so the file still lasts the confirmed length. A long loop or a 4K size warns before confirm. Cancel during the write stops it and downloads nothing. The loop is not capped. 4K is not refused. Opaque GIF bakes the Background fill. Transparent GIF clears with alpha 0; Background is not transparency. After encode, the page checks a decoded frame for clear pixels. GIF alpha is 1-bit, so the page says the edges are hard. Same Still, intro, loop, origin, duration, confirm, size, and fps rules as the current video export where GIF can follow them. The controls have Tabler outline icons.

The built `## export webm` Rejected line "MP4, GIF, or a PNG sequence as the opaque export" is reversed for GIF. Remaining Export rejections stay, including recording a clip while Still.

Rejected. Do not bring these back:

- Shipping only opaque GIF or only transparent GIF.
- Hiding the 1-bit edge fact.
- Recording a clip while Still, including a one-frame or timed still clip.
- Treating the current Background fill as transparency.

## still png

Built.

`#export-still` and `#export-still-alpha` are radios in the Export tab. Choosing one and clicking `#export` writes the current frame as a PNG at the chosen export size. Opaque still uses the Background color. Transparent still clears with alpha 0; Background is not transparency. Still PNG stays available when `currentLoopSeconds()` is 0. `#export-webm`, `#export-alpha`, `#export-mp4`, `#export-gif`, `#export-gif-alpha`, `#export-pngseq`, and `#export-pngseq-alpha` stay disabled while Still. If a clip format is chosen when the spin becomes Still, the choice moves to Still PNG. `askExport` still returns when duration is not greater than 0. The still uses the pose on screen. It does not call `resetOrientation`. The controls have Tabler outline icons.

The built `## export webm` Rejected line "Exporting while Still, including a one-frame or timed still clip" stays. That line is about recording a clip while Still. A still PNG download is a different decision. Do not reverse the clip rejection.

Rejected. Do not bring these back:

- Recording a clip while Still, including a one-frame or timed still clip.
- Disabling Still PNG while Still.
- Resetting origin before a still, instead of writing the current frame.
- Treating the current Background color as transparency.

## svg upload

Open. Meat Bag has not decided.

Today `#file` accepts `image/png,image/webp,image/gif,image/jpeg,image/*`. `loadFile` loads the file as an `Image` from a blob URL. `rebuild` traces the raster with `contoursFromImage` from alpha, cutoff, softness, and smoothness, then builds `THREE.ExtrudeGeometry`. Smoothness 0 keeps the trace mask capped at `MASK_MAX` 256. Smoothness 8 raises that cap to `MASK_FINE` 1024. `#drop` says "Drop an image". A picture with no clear pixels becomes a rectangle. An animated GIF becomes one still, the first frame. Default picture is `smiley.png`. `spec/spec.md` traces the opaque silhouette from alpha.

Open: whether a Meat Bag can upload SVG and extrude from paths instead of a traced raster silhouette.

## camera pose

Open. Meat Bag has not decided.

Today the camera is `THREE.PerspectiveCamera(40, 1, 0.1, 20)` at `camera.position.set(0, 0, 2.6)`. `rebuild` then sets `camera.position.z` from the block bounds. Scale (`#scale`) sets `camera.zoom`. `recordWebM` sets `camera.aspect` from the export size. There is no orbit, tilt, or drag-to-pose control. Live `#frame` uses the current export aspect. Phone portrait is canvas first.

Open: whether a Meat Bag can zoom, tilt, or drag to pose the view, including to fill a 9:16 frame and check the widest point of the turn.

## bevel

Open. Meat Bag has not decided.

Today Outline width (`#outline`) is a 2D rim: `composeOutline` draws around the picture. The picture stays the same size. The rim grows outward. World scale follows the picture, not the padded outline canvas. The camera fits the picture, so a wider rim does not shrink the face. Outline color (`#outline-chip`) paints that rim. Default outline color matches the side color. Link outline and side colors keeps those two the same unless the box is unchecked. The mesh is `THREE.ExtrudeGeometry` with `bevelEnabled: false`. Sides use `THREE.MeshLambertMaterial`. Front and back use `THREE.MeshBasicMaterial`. `spec/spec.md` says Outline width draws a rim around the picture, the picture stays the same size, the rim grows outward, and Outline color paints that rim.

Open: whether the extrusion should have a bevel or rounded rim. Outline width is not that bevel.

## second picture on the back

Open. Meat Bag has not decided.

Today Back is `#back` with Mirror, Cardboard, Faded print, or Dark wash. `applyBackTexture` and `makeBackTexture` paint the same prepared picture (`sourceImage`) with `settings.back`. `spec/spec.md` says Back is the same picture, mirrored, with one of those four.

Open: whether a Meat Bag can put a second, different picture on the back. That would change the current same-picture model.

## remember setup

Built.

A reload keeps the current setup: picture, knobs, Background fill, export size, and frame rate. Small settings live in `localStorage` key `sp1nn0r-setup`. Pictures are often too big for `localStorage`, so project files live in IndexedDB database `sp1nn0r`, stores `files` and `projects`. `#project-open` in the dock header opens `#projects`. That view creates, saves, loads, renames, and deletes named projects. The view says the projects stay in this browser, and that clearing site data or a cache wipe deletes them. The view also says small settings can live in localStorage, and that pictures are often too big for localStorage, so project files are stored in IndexedDB. Dock fold and the chosen tab stay in `sp1nn0r-dock` and `sp1nn0r-folds`. New controls have Tabler outline icons.

Rejected. Do not bring these back:

- An account, a server, or a cloud copy of a project.
- Storing picture bytes in localStorage.
- Hiding that a cache wipe or clearing site data deletes the projects.
- Shipping Projects with text-only controls.

## studio cues

Open. Meat Bag has not decided.

Today the scene has `THREE.AmbientLight` and one `THREE.DirectionalLight` (`key` at `(1.4, 1.8, 2.2)`). `applyBackground` paints the Background fill on the page, `#frame`, and the canvas: solid `settings.bg`, a gradient, or an image. Transparent export clears with alpha 0; Background is not transparency. There is no contact shadow and no floor.

Open: whether opaque exports should show a contact shadow, a floor, or a light-direction control. Transparent overlays often want the shadow off. That pairing is part of the open question.

## metal or gloss materials

Open. Meat Bag has not decided.

Today front and back stay unlit (`THREE.MeshBasicMaterial`) so the picture keeps its colours. Sides are one `THREE.MeshLambertMaterial` colour (`settings.side`, `#side-chip`). `spec/spec.md` keeps the picture on the front.

Open: whether optional metal or gloss materials belong on this picture-on-a-block tool. The unlit front is a current product difference.

## intro then loop

Built.

Motion Intro (`#intro`) is None, Coin flip, Float, or Rock. Default None. A chosen intro plays once from origin on the live preview, then the current spin loop (`#preset`, `PRESETS`, the existing speed path). None keeps the current loop. Choosing None, or Reset on Intro, restores origin so a mid-flip pose does not stay on screen. Video export starts from `resetOrientation`, records the intro, then one full spin loop through `recordWebM`. GIF export uses that same intro and loop through `recordGif`. PNG sequence uses that same intro and loop through `recordPngSeq`. Live duration and confirm include the intro. Still disables the clip formats. Still PNG stays a still of the current frame. The control has a Tabler outline icon.

The built `## export webm` Rejected line "Exporting while Still, including a one-frame or timed still clip" stays. Do not record a clip while Still. Do not replace the current spin loop with the intro.

Rejected. Do not bring these back:

- Replacing the current spin loop with the intro.
- Recording a clip while Still, including a one-frame or timed still clip.
- Recording from the pose on screen instead of `resetOrientation`.
- An intro that never returns to the spin loop.

## png sequence

Built.

`#export-pngseq` and `#export-pngseq-alpha` are radios in the Export tab. Confirm uses the same duration path as WebM, then `recordPngSeq` writes the intro and one full loop from `resetOrientation` at the chosen size and fps. Each frame is a PNG. The download is a store-only zip of those frames, written in the app. A long loop or a 4K size warns before confirm. Cancel during the write stops it and downloads nothing. The loop is not capped. 4K is not refused. Opaque frames bake the Background fill. Transparent frames clear with alpha 0 and keep that alpha; Background is not transparency. Same Still, intro, loop, origin, duration, confirm, size, and fps rules as the current video export. Recording a clip while Still stays rejected. The controls have Tabler outline icons.

The built `## export webm` Rejected line "MP4, GIF, or a PNG sequence as the opaque export" and the built `## transparent webm` Rejected line "A PNG sequence fallback" are reversed. Remaining rejections stay: hiding the transparent control instead of saying the browser cannot record it, and treating the current Background color as transparency. Recording a clip while Still stays rejected.

Rejected. Do not bring these back:

- Recording a clip while Still, including a one-frame or timed still clip.
- Treating the current Background fill as transparency.
- Shipping only opaque PNG sequence or only transparent PNG sequence.

## background image or gradient

Built.

Surface Fill (`#bg-mode`) is the section heading: Color, Gradient Linear, Gradient Radial, or Image. Fill options sit under that dropdown. Color keeps `#bg-chip`, `#bg-hex`, `settings.bg`, and `applyBackground`. Background colour stays its own control. Gradient Linear runs from `settings.bg` to `#bg2-chip` / `#bg2-hex` / `settings.bg2`, with Direction `#bg-dir`: Top to bottom, Left to right, or Diagonal. Stored fill value stays `gradient`. Gradient Radial uses `#bg-radial`: Stage, Spotlight, or Footlights. Stage is the landing radial `90% 70% at 50% -10%`. Spotlight is a tighter pool at `50% 42%`. Footlights light from `50% 110%`. Radial lights from `settings.bg2` toward `settings.bg`. Image uses `#bg-file` behind a labeled control and covers the frame. Opaque Export, MP4, GIF, PNG sequence, and Still PNG bake that fill. Transparent WebM, Transparent GIF, Transparent PNG sequence, and Transparent PNG clear with alpha 0; a colour, gradient, or image is not transparency. Fill Reset restores Color, `#111111`, and the default gradient end. New controls have Tabler outline icons.

The built `## transparent webm` Rejected line "Treating the current Background color as transparency" stays. Do not treat a background image or gradient as transparency.

Rejected. Do not bring these back:

- Treating a background image or gradient as transparency.
- Dropping the solid Background colour chip or hex field.
- A background fill that live preview shows and opaque export omits.

## smoothness

Built.

Block Smoothness (`#smoothness`) is a slider from 0 to 8. Default 0. Smoothness 0 keeps the existing trace cap `MASK_MAX` 256, so current setups keep today's chunky outline. Higher smoothness raises the longest-side mask toward `MASK_FINE` 1024 and the silhouette edge is smoother. The control reuses `contoursFromImage` and `maskFromImage`. The choice lives in the current setup and in named projects. The control has a Tabler outline icon.

Rejected. Do not bring these back:

- Changing the default outline so existing setups suddenly look different.
- A second trace path beside `contoursFromImage`.
- Raising the cap without naming the new cap in the spec.

## outline color

Built.

Surface Outline color (`#outline-chip`, `#outline-hex`) paints the rim that Outline width draws. Default matches the side color, so existing setups keep today's outline. Link outline and side colors (`#link-colors`) is on by default: changing the outline color also sets the side color, and changing the side color also sets the outline color. Unchecking the box lets those colors differ. An older setup that already locked a different outline color stays unlinked. Reset restores the linked default. Outline width stays the thickness control and also sits on Surface. Raising Outline width keeps the picture the same size and grows the rim outward. The choice lives in the current setup and in named projects. The controls have Tabler outline icons.

Rejected. Do not bring these back:

- Changing the default outline so existing setups suddenly look different.
- A second thickness control beside Outline width.
- Painting the rim with a color the Meat Bag cannot reset.

## scale

Built.

Block Scale (`#scale`) sets how large the spinning block sits in the canvas. Default 1 keeps today's size. The slider runs from 0.25 to 2.5. Lower fills less of the frame. Higher fills more. The live canvas and export use the same `camera.zoom`. Reset restores 1. The choice lives in the current setup and in named projects. Old setups that stored Crop or fit have no scale, so they keep today's size and the whole picture. The control has a Tabler outline icon.

Crop or fit used to place the upload: Fit kept the whole picture, Crop took the center square. That crop changed the silhouette, so it changed both the live block and the export. Scale does not crop the picture. It scales the animation on the canvas.

Rejected. Do not bring these back:

- Crop or fit as a Block control.
- A scale that live preview shows and export omits.
- Changing the default size so existing setups suddenly look different.

## logo and top bar

Built.

The product mark is `docs/mark.svg`: a box with a rotation arrow on the top right. Paths are Tabler Icons rotate-3d, MIT, already vendored. `docs/favicon.svg` is that same mark on a graphite tile. Landing, app, and manual point the tab icon at that file. The landing heading shows the mark beside Spimage. The gold fill stays on the word. The app dock header shows the mark and Spimage as a larger logo badge. That badge links to the landing page. Manual (`#manual-open`) sits between the badge and Projects, keeps the word Manual, shows a Tabler outline book icon, and opens `manual.html`. Manual chrome uses the same mark on the Spimage brand link.

Rejected. Do not bring these back:

- A Help label on that header control.
- A logo that does not return to the landing page.
- Loading the mark from a CDN.
- Replacing Tabler outline icons on the other controls with this mark.

## export format

Built.

The Export tab lists every format as a radio choice with its Tabler outline icon. Default WebM. One `#export` button names the chosen format. Size, frame rate, duration, estimate, format notes, and the progress bar stay. Clip radios stay disabled while Still. If a clip format is chosen when the spin becomes Still, the choice moves to Still PNG. Notes follow the chosen format.

Rejected. Do not bring these back:

- A stack of one Export button per format.
- A select that hides the format list.
- An Export button that does not name the chosen format.
- Dropping any existing export format.

## typed word as the block

Open. Meat Bag has not decided.

Today a picture becomes a silhouette: `#file`, drop, default `smiley.png`, `contoursFromImage`. `spec/spec.md` says a picture becomes a thick silhouette and spins.

Open: whether a typed word can become the block. That is different from a picture becoming a silhouette.
