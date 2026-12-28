# Spimage

Spimage is a web app that animates images. The foundation is the image-spinner page: a picture becomes a thick silhouette and spins.

## Page

The app is a static page at `docs/app/`. It needs no package manifest and no build step. GitHub Pages serves the site from `docs/` at https://spimage.stupid.systems/.

The default picture is `smiley.png` next to the app page. A person can replace it with the file picker or by dropping an image on the page. The picker and the drop overlay accept an image, including JPEG, WebP, and GIF.

The landing is gold. The landing card and the Open and Manual buttons have rounded corners. The Spimage mark sits beside the landing name. That mark is a box with a rotation arrow on the top right, drawn as SVG from Tabler rotate-3d. The same mark is the favicon. Open, Manual, and GitHub keep their words and show Tabler outline icons. Gold sparkle sits on the landing and the app chrome. Sparkle is page chrome. It is not baked into the WebM, the MP4, the GIF, the PNG, or the spinning block. When the visitor asks for reduced motion, the gold look stays and the sparkle holds still. Manual chrome has icons, including that same mark on the Spimage brand link. The manual body was not restyled.

## Block

The opaque silhouette of the picture is traced from alpha, extruded through a thickness, and drawn as a block. Smoothness sets how fine that trace is. Default 0 keeps a mask no larger than 256 pixels on the longest side, so existing setups keep today's outline. Higher smoothness uses a finer mask, up to 1024 pixels on the longest side, and the silhouette edge is smoother. Lower keeps the current chunky look. A large upload still gets a coarser outline than a small one. A picture with no clear pixels becomes a rectangle. An animated GIF becomes one still, the first frame.

- Front: the picture.
- Back: the same picture, mirrored, with one of Mirror, Cardboard, Faded print, or Dark wash.
- Sides: a single color, sampled from the silhouette edge unless a person locks a color.

Alpha cutoff decides which pixels count as opaque. Thickness is a slider.

Edge softness blurs the silhouette before the cutoff, so the rim is less jagged. Default 0. Smoothness raises the trace resolution. Default 0. Outline width draws a rim around the picture. Default 0. The picture stays the same size. The rim grows outward. Outline color paints that rim. Default matches the side color, so existing setups keep today's outline. A Link outline and side colors checkbox keeps those two colors the same. Default linked. While linked, changing the outline color also sets the side color, and changing the side color also sets the outline color. Unchecking the box lets a person set those colors one by one. An older setup that already locked a different outline color stays unlinked, so that rim keeps its look. Front brightness and front contrast grade the front picture. Default 1 and 1. Scale sets how large the spinning block sits in the canvas. Default 1 keeps today's size. Lower fills less of the frame. Higher fills more. Scale runs from 0.25 to 2.5. The live canvas and export use the same scale. Each of those controls has a Reset.

## Motion

Each axis has a bipolar speed. Negative is the other direction. Zero is still.

Presets: Spin Y, Spin X, Spin Z, Reverse Y, Tumble, Slow tumble, Roll, Still. Choosing a preset sets the three speeds and restores origin orientation. Moving a speed slider that no longer matches a preset shows Custom.

Intro is None, Coin flip, Float, or Rock. Default None. A chosen intro plays once from origin, then the current spin loop. None keeps the current loop. Choosing None, or Reset on Intro, restores origin so a mid-flip pose does not stay on screen. The intro does not replace that loop.

## Panel

The app is a composer: the spinning block sits in a framed canvas, and the controls sit in a dock. The dock is `#panel`. It holds Image, Thickness, Intro, Rotation, X/Y/Z speed, Back, Side color, Background, Alpha cutoff, Edge softness, Smoothness, Outline width, Outline color, Link outline and side colors, Front brightness, Front contrast, Scale, per-control Reset, Fold, and Projects. Those controls keep their existing ids. Scale is `#scale`. Link outline and side colors is `#link-colors`. The dock groups them as Picture, Block, Motion, Surface, and Export on one tab bar. Open, that bar is a slim strip: smaller padding, quieter weight, and a gold underline on the selected tab. Folded, the rail keeps the stacked tab buttons and the filled gold selected state. Both keep the same icons and labels. Fold and Unfold are quiet chevrons, with accessible names Fold and Unfold. They have no button fill and no heavy border. Fold sits on the open bar. Unfold sits at the top of the folded desktop rail. On a narrow portrait screen Unfold stays in the same slot as Fold, at the end of the bar. One section body shows at a time. Picture is the first tab and holds only the image upload. Block holds Thickness, Alpha cutoff, Edge softness, Smoothness, Front brightness, Front contrast, Scale, and their Resets. Surface holds Back, Side color, Outline width, Outline color, Link outline and side colors, Background, and their Resets. The chosen tab is remembered. Image uses `#file` behind a labeled control. Dock chrome is rich gold on warm graphite. Gold sparkle sits on that chrome. The dock header shows the Spimage mark and the word Spimage as a logo badge. That badge is a bit larger than the old heading. The mark and the word are one link back to the landing page. Manual sits between that badge and Projects, with a book icon, and opens the manual. Projects sits in the dock header and opens the project management view. Panel controls and the Projects view keep enough padding and spacing for labels, values, Reset, sliders, inputs, and buttons.

The canvas frame uses the current export width and height. Fit scales that frame to the largest size that sits in the pasteboard stage. Changing Size or Custom width and height reshapes the frame at once. When the pasteboard aspect differs from the export aspect, Fit leaves letterbox or pillarbox bars on the pasteboard. Those bars are view chrome. They are not recorded. The frame interior is the Background fill. The pasteboard is quiet graphite, with a gold hairline on the frame. Sparkle stays off the live frame.

On a desktop screen the dock sits beside the canvas. Fold collapses the dock to a slim rail that stays on screen. The rail is that same tab bar: Picture, Block, Motion, Surface, and Export, plus Unfold at the top. Clicking a section on the rail unfolds the dock onto that tab. Fold state of the dock is remembered. First visit starts with the dock open. `?ui=0` is ignored.

On a narrow portrait screen the canvas comes first. The inspector is a bottom sheet with the same tab bar. Fold collapses that sheet to the five sections and Unfold. On a short landscape screen the sidebar stays. The page uses the visible viewport height. Fold, Unfold, Reset, chips, sliders, rail icons, and inspector tabs keep a thumb-sized hit target on a coarse pointer. On that portrait Export sheet, later formats may sit below the first screen. The first screen says those formats are below. Scrolling reaches them.

Thickness, Alpha cutoff, Edge softness, Smoothness, Outline width, Front brightness, Front contrast, and Scale sliders fill from the left. X, Y, and Z speed sliders fill from zero: left is reverse, right is forward. Click a slider value to type a number. Double-click a slider track to reset that knob. The Reset buttons stay.

Color chips unfold pickers. Each chip is twice as wide as it is tall. Each color also has a hex field, and that field shrinks so the wider chip still fits the row. Background paints the page, the frame, and the clear color. Fill is the section heading: a dropdown of Color, Gradient Linear, Gradient Radial, or Image. The options that belong to that fill sit underneath it. Background colour stays its own control. Color is the solid Background colour. Gradient Linear runs from that colour to a second colour, Top to bottom, Left to right, or Diagonal. Gradient Radial lights from that second colour toward the Background colour. Stage matches the landing radial, a wide pool from above. Spotlight is a tighter pool near the middle. Footlights light from below. Image covers the frame. A Background image or gradient is not transparency.

Panel labels, each Reset, the color chips, the inspector tabs, the rail sections, and the drop overlay show Tabler outline icons beside the existing words. Fold and Unfold are Tabler outline chevrons.

## Projects

A reload keeps the current setup on this device: the picture, the knobs, the Background fill, and the export size and frame rate. Small settings live in localStorage. Pictures are often too big for localStorage, so project files live in IndexedDB.

Projects opens a management view. A person can create, save, load, rename, and delete named projects. The view says the projects stay in this browser, and that clearing site data or a cache wipe deletes them. The view also says small settings can live in localStorage, and that pictures are often too big for localStorage, so project files are stored in IndexedDB. There is no account and no server. New controls show Tabler outline icons beside the words.

## Export

Export writes an opaque WebM of the canvas only. MP4 writes that same opaque clip. GIF writes that same opaque clip as a GIF. PNG sequence writes that same clip as a zip of PNG frames. Transparent WebM writes the same canvas with empty pixels around the block, so the spinning block can sit on other footage. Transparent GIF writes that same loop as a GIF. GIF alpha is 1-bit, so the edges are hard. Transparent PNG sequence writes that same loop as a zip of PNG frames with empty pixels around the block. Those frames keep alpha. The Background fill is not transparency. One size picker writes the export width and height. Default is 1920×1080. Presets: YouTube 1280×720, 1920×1080, 2560×1440, 3840×2160; Shorts / Reels / TikTok 720×1280, 1080×1920, 1440×2560, 2160×3840; Square 1080×1080; Custom. Custom width and height each run from 256 to 3840. An odd size is rejected. The size is not rounded.

Frame rate is a named list: 23.976, 24, 25, 29.97, 30, 59.94, 60. Default 60.

The Export tab lists every format as a radio choice with its Tabler outline icon: WebM, Transparent WebM, MP4, GIF, Transparent GIF, PNG sequence, Transparent PNG sequence, Still PNG, and Transparent PNG. Default is WebM. One Export button names the chosen format. A live duration sits next to that button. It follows the current spin, plus the chosen intro. Size and fps do not change that time. The Export tab also shows the expected duration, the frame count, and a rough WebM or MP4 file size for the chosen size and fps. GIF and PNG sequence size cannot be estimated. A still has no clip to estimate. Format notes follow the chosen format. Still disables the clip formats. If a clip format is chosen when the spin becomes Still, the choice moves to Still PNG. Still PNG and Transparent PNG stay available. Clicking Export for a clip asks to confirm that same length. Cancel downloads nothing. Confirm restores origin orientation, then records the intro, then one full loop, at the chosen pixel size and fps. If no intro is chosen, it records one full loop. During the write, a progress bar and counter stay at the bottom of the side panel. The WebM or MP4 keeps the frames for that length at the chosen fps. Recording waits for each canvas capture. If a fast machine drops frames, the page records again at the same size and fps and waits longer for the encoder. If this browser still cannot keep those frames, the page says how many frames it kept, the size, and the fps, and does not download the file. The camera aspect follows the export size, so a 9:16 file is tall. The live frame already uses that same aspect. Scale sets how large the block sits in that frame, on the live canvas and in the file. Fit letterbox on the pasteboard is not recorded. GIF delay is hundredths of a second, so a chosen rate becomes the nearest delay GIF can store. The frame count follows that delay, so the file still lasts the confirmed length. PNG sequence uses the chosen fps. Each frame is a PNG at the chosen size.

Still PNG writes the current frame as a PNG at the chosen pixel size. Transparent PNG writes that same frame with empty pixels around the block. The Background fill is not transparency. Still PNG and Transparent PNG stay available while Still. They do not record a clip. Frame rate does not change a still. The pose is the frame on screen.

If this browser cannot record WebM, the page says so before confirm. The WebM choice stays visible. The page does not open confirm for a clip this browser cannot record.

If this browser cannot record transparent WebM, the page says so. The Transparent WebM choice stays visible. The page does not download an opaque file in its place.

If this browser cannot record MP4, the page says so. The MP4 choice stays visible. MP4 cannot carry alpha. Transparent export stays WebM. The page does not download an opaque MP4 as a transparent file.

GIF and Transparent GIF use the same size, frame rate, duration, and confirm. The page says GIF edges are hard because GIF alpha is 1-bit. A long loop or a 4K size warns before confirm. Cancel during the write stops it and downloads nothing. The loop is not capped. 4K is not refused.

PNG sequence and Transparent PNG sequence use the same size, frame rate, duration, and confirm. The download is a zip of numbered PNG frames. Transparent frames keep alpha. The Background fill is not transparency. A long loop or a 4K size warns before confirm. Cancel during the write stops it and downloads nothing. The loop is not capped. 4K is not refused.

Export format choices and the Export button show Tabler outline icons beside the words.

## Libraries

Three.js, iro.js, Tabler Icons, gifenc, and PixiJS live in the repo under `docs/vendor/`, with each license beside the copy. The page loads those files. It does not load them from a CDN. Tabler Icons is the official webfont, outline stylesheet, version 3.62.0, in `docs/vendor/tabler/`. gifenc 1.0.3 is the GIF encoder in `docs/vendor/gifenc/`. PixiJS 8.24.0 is the browser build in `docs/vendor/pixi/`, global `PIXI`. The landing and the app load it for chrome sparkle.
