# sp1nn0r

sp1nn0r is a web app that animates images. The foundation is the image-spinner page: a picture becomes a thick silhouette and spins.

## Page

The app is a static page at `docs/app/`. It needs no package manifest and no build step. GitHub Pages serves the site from `docs/`.

The default picture is `smiley.png` next to the app page. A person can replace it with the file picker or by dropping an image on the page.

The landing is brass, not teal. Open, Manual, and GitHub keep their words and show Tabler outline icons. Manual chrome has icons. The manual body was not restyled.

## Block

The opaque silhouette of the picture is traced from alpha, extruded through a thickness, and drawn as a block.

- Front: the picture.
- Back: the same picture, mirrored, with one of Mirror, Cardboard, Faded print, or Dark wash.
- Sides: a single color, sampled from the silhouette edge unless a person locks a color.

Alpha cutoff decides which pixels count as opaque. Thickness is a slider.

## Motion

Each axis has a bipolar speed. Negative is the other direction. Zero is still.

Presets: Spin Y, Spin X, Spin Z, Reverse Y, Tumble, Slow tumble, Roll, Still. Choosing a preset sets the three speeds and restores origin orientation. Moving a speed slider that no longer matches a preset shows Custom.

## Panel

The app is an editor: the spinning preview sits in the middle, and the controls sit in a sidebar. The sidebar is `#panel`. It holds Image, Thickness, Rotation, X/Y/Z speed, Back, Side color, Background, Alpha cutoff, per-control Reset, and Hide. Those controls keep their existing ids. The sidebar groups them as Picture, Motion, Surface, and Export. Each group is an independent fold: a native details/summary section. All four start open on the first visit. Fold state is remembered. Folding a section hides its body and keeps every control. Sidebar chrome is bold brass on warm graphite. The stage stays the background color.

On a narrow portrait screen the panel stacks above the preview and scrolls. On a short landscape screen the sidebar stays. The page uses the visible viewport height. Hide, Reset, chips, sliders, and the cog keep a thumb-sized hit target on a coarse pointer. The faded cog stays dimly visible when the device has no hover.

Thickness and Alpha cutoff sliders fill from the left. X, Y, and Z speed sliders fill from zero: left is reverse, right is forward. Click a slider value to type a number. Double-click a slider track to reset that knob. The Reset buttons stay.

The settings panel can hide with the Hide button, the H key, or `?ui=0`. Hide sits at the left of the sidebar, where the cog appears after the panel hides. Hide and unhide slide the panel; the preview grows and shrinks with it. When it hides, the preview fills the window, and a round cog button sits in the upper left. That button fades after 6 seconds. Hovering it shows it again. On a device with no hover it fades to a dim mark and stays clickable. The first time the panel hides, a short hint points at that button.

Color chips unfold pickers. Each color also has a hex field. Background paints the page and the clear color.

Panel labels, Hide, each Reset, the color chips, the fold headers, and the drop overlay show Tabler outline icons beside the existing words. The cog that restores the panel is icon-only.

## Export

Export writes an opaque WebM of the canvas only. Transparent WebM writes the same canvas with empty pixels around the block, so the spinning block can sit on other footage. The Background color is not transparency. One size picker writes the export width and height. Default is 1920×1080. Presets: YouTube 1280×720, 1920×1080, 2560×1440, 3840×2160; Shorts / Reels / TikTok 720×1280, 1080×1920, 1440×2560, 2160×3840; Square 1080×1080; Custom. Custom width and height each run from 256 to 3840. An odd size is rejected. The size is not rounded.

Frame rate is a named list: 23.976, 24, 25, 29.97, 30, 59.94, 60. Default 60.

A live duration sits next to Export. It follows the current spin. Size and fps do not change that time. Still disables Export and Transparent WebM. Clicking either control asks to confirm that same length. Cancel downloads nothing. Confirm restores origin orientation, then records one full loop at the chosen pixel size and fps. The camera aspect follows the export size, so a 9:16 file is tall.

If this browser cannot record transparent WebM, the page says so. The Transparent WebM control stays visible. The page does not download an opaque file in its place.

Export controls show Tabler outline icons beside the words.

## Libraries

Three.js, iro.js, and Tabler Icons live in the repo under `docs/vendor/`, with each license beside the copy. The page loads those files. It does not load them from a CDN. Tabler Icons is the official webfont, outline stylesheet, version 3.62.0, in `docs/vendor/tabler/`.
