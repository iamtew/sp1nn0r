# Overview

Spimage turns a picture into a thick silhouette and spins it.

Open the app from the landing page, or go to `app/` on the docs site. `just docs` serves http://localhost:8000/app/ with python3. If python3 is missing, run `python -m http.server 8000 --directory docs`.

The landing is gold. The Spimage mark sits beside the name. That mark is a box with a rotation arrow on the top right. The same mark is the favicon. Open, Manual, and GitHub keep their words and show an icon beside each. Gold sparkle sits on the landing and the app chrome. Sparkle stays on the page. It is not in the exported clip or still. If you ask for reduced motion, the gold look stays and the sparkle holds still. The manual chrome has icons, including that mark beside Spimage.

## Canvas

The spinning block sits in a framed canvas on a graphite stage. The frame matches the export size. The stage scales that frame to the largest size that fits. Changing Size reshapes the frame. Letterbox bars around the frame stay on screen; they are not recorded. The inside of the frame uses the Background fill. Gold sparkle stays on the chrome around that frame.

## Controls

The controls sit in a dock. Picture, Block, Motion, Surface, and Export share one tab bar. One tab shows at a time. The dock remembers the tab you last used. First visit opens Picture, with the dock open. The dock header shows the Spimage mark and the word Spimage as a logo badge. Click that badge to return to the landing page. Manual sits between the badge and Projects and opens this manual. Projects sits in the dock header. Labels, values, Reset, sliders, inputs, and buttons keep enough padding and spacing to use.

Fold and Unfold are quiet chevrons on that bar. On a desktop, Fold points left and Unfold points right. On a narrow portrait screen, Fold points down and Unfold points up.

Fold collapses the dock to a slim rail that stays on screen, with Picture, Block, Motion, Surface, Export, and Unfold. Clicking a rail section unfolds onto that tab. On a narrow portrait screen the canvas comes first and the controls sit in a bottom sheet with the same tab bar. Fold collapses that sheet to the five sections and Unfold. On a short landscape screen the sidebar stays. On a portrait Export sheet, later formats may sit below the first screen. The first screen says those formats are below. Scroll to reach them.

Thickness, Alpha cutoff, Edge softness, Smoothness, Outline width, Front brightness, Front contrast, and Scale fill from the left. X, Y, and Z speed fill from zero. Click a slider value to type a number. Double-click a slider track to reset that knob. Reset still works.

Labels and buttons show an icon beside the words. Fold and Unfold are quiet chevrons on the bar.

## Picture

The page starts with `smiley.png`. Pick another image with the labeled Image control on the Picture tab, or drop a file on the page. Reset on that tab restores `smiley.png`. The block is traced from clear pixels. A picture with no clear pixels, such as a JPEG photo, becomes a rectangle. An animated GIF becomes one still, the first frame. A reload keeps the picture and the knobs you last used.

## Projects

Projects sits in the dock header. It opens a view to create, save, load, rename, and delete named projects. The current setup is kept across reload even before you name a project.

Projects stay in this browser. Clearing site data or a cache wipe deletes them. Small settings can live in localStorage. Pictures are often too big for localStorage, so project files are stored in IndexedDB. There is no account and no server.

## Block

These sit on the Block tab, with their Resets.

Thickness sets how deep the silhouette is extruded. Alpha cutoff decides which pixels count as opaque. Edge softness blurs the silhouette before the cutoff, so the rim is less jagged. Smoothness sets how fine the silhouette trace is. Default 0 keeps the current chunky outline, with a mask no larger than 256 pixels on the longest side. Higher smoothness uses a finer mask, up to 1024 pixels on the longest side, so the silhouette edge is smoother. A large upload still gets a coarser outline than a small one. Front brightness and Front contrast grade the front picture. Scale sets how large the spinning block sits in the canvas. Default 1 keeps today's size. Lower fills less of the frame. Higher fills more.

Defaults: Thickness 0.18, Alpha cutoff 128, Edge softness 0, Smoothness 0, Front brightness 1, Front contrast 1, Scale 1.

The front is the picture. The back is the same picture, mirrored, until you change Back on the Surface tab. The sides use one color, sampled from the silhouette edge until you lock a color on the Surface tab. Outline width and Outline color sit on the Surface tab.

## Motion

Intro: None, Coin flip, Float, or Rock. A chosen intro plays once from origin, then the current spin. None keeps the spin loop. Choosing None, or Reset on Intro, restores the starting orientation.

Rotation presets: Spin Y, Spin X, Spin Z, Reverse Y, Tumble, Slow tumble, Roll, Still. Choosing a preset sets the X, Y, and Z speeds and restores the starting orientation. Moving a slider off a preset shows Custom.

X, Y, and Z speeds are bipolar: negative is the other direction, zero is still.

## Surface

Back, Side color, Outline width, Outline color, Link outline and side colors, and Background sit on the Surface tab.

Back is one of Mirror, Cardboard, Faded print, or Dark wash. Side color starts sampled from the silhouette edge; pick a chip or type a hex value to lock a color. Outline width draws a rim around the picture. Default 0. The picture stays the same size. The rim grows outward. Outline color paints that rim. Default matches the side color. Link outline and side colors is on by default: changing the outline color also sets the side color, and changing the side color also sets the outline color, so the edge stays one color. Uncheck the box to set those colors one by one. Fill is the dropdown at the top of that section: Color, Gradient Linear, Gradient Radial, or Image. The options for that fill sit underneath it. Background colour stays its own control and paints the page, the frame, and the clear color. Color is the solid Background colour. Gradient Linear runs from that colour to a second colour; pick Top to bottom, Left to right, or Diagonal. Gradient Radial lights from that second colour toward the Background colour. Stage matches the landing page, a wide pool from above. Spotlight is a tighter pool near the middle. Footlights light from below. Image covers the frame. A Background image or gradient is not transparency. Color chips unfold the pickers. Each chip is twice as wide as it is tall. Each color also has a hex field.

## Export

Size, Frame rate, and Format sit on the Export tab. Format is a list of radio choices: WebM, Transparent WebM, MP4, GIF, Transparent GIF, PNG sequence, Transparent PNG sequence, Still PNG, and Transparent PNG. Each choice keeps its icon. One Export button names the chosen format. Default is WebM.

Pick a size, a frame rate, and a format, then Export. The size is the file resolution, and the live frame uses that same aspect. Scale on the Block tab sets how large the block sits in that frame, on screen and in the file. Default is 1920×1080 at 60 fps. Custom sizes must be even, from 256 to 3840. A duration sits next to Export and follows the spin, plus the chosen intro. The Export tab also shows the expected duration, the frame count, and a rough WebM or MP4 file size. GIF and PNG sequence size cannot be estimated. A still has no clip to estimate. Notes follow the chosen format. Still cannot export a video, a GIF, or a PNG sequence. If a clip format is chosen when the spin becomes Still, the choice moves to Still PNG. Export for a clip asks you to confirm that length, then records from the starting orientation: the intro, then one loop. If no intro is chosen, it records one loop. During the write, a progress bar and counter stay at the bottom of the side panel. The WebM file is an opaque clip of the spinning block only. The WebM or MP4 keeps the frames for that length at the chosen fps. If this browser drops frames, it records again at the same size and fps. If it still cannot keep those frames, the page says how many frames it kept, the size, and the fps, and does not download the file.

If this browser cannot record WebM, the page says so and keeps the WebM choice visible. MP4 uses the same size, frame rate, duration, and confirm. It is an opaque file. If this browser cannot record MP4, the page says so and keeps the MP4 choice visible. MP4 cannot carry alpha. Transparent export stays WebM.

GIF uses the same size, frame rate, duration, and confirm. It is an opaque GIF of the spinning block. Transparent GIF does the same with empty pixels around the block. GIF edges are hard because GIF alpha is 1-bit. GIF delay is hundredths of a second, so the file uses the nearest delay GIF can store and still lasts the confirmed length. Background is not treated as transparency, including a gradient or image. A long loop or a 4K size warns before confirm. Cancel during the write stops it.

PNG sequence uses the same size, frame rate, duration, and confirm. It downloads a zip of numbered PNG frames of the spinning block. Transparent PNG sequence does the same with empty pixels around the block. Those frames keep alpha. Background is not treated as transparency, including a gradient or image. Use this when a browser or editor cannot take transparent WebM. A long loop or a 4K size warns before confirm. Cancel during the write stops it.

Transparent WebM uses the same size, frame rate, duration, and confirm. It records empty pixels around the block. Background is not treated as transparency, including a gradient or image. If this browser cannot record that alpha, the page says so and keeps the Transparent WebM choice visible.

Still PNG downloads the current frame as a PNG at the chosen size. Transparent PNG does the same with empty pixels around the block. Background is not treated as transparency, including a gradient or image. Both stay available while Still. Frame rate does not change a still.
