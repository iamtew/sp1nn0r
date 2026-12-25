# Overview

sp1nn0r turns a picture into a thick silhouette and spins it.

Open the app from the landing page, or go to `app/` on the docs site. `just docs` serves http://localhost:8000/app/.

The landing is brass. Open, Manual, and GitHub keep their words and show an icon beside each. The manual chrome has icons. The manual body is unchanged.

## Picture

The page starts with `smiley.png`. Pick another image with the labeled Image control on the Picture tab, or drop a file on the page.

## Block

Thickness sets how deep the silhouette is extruded. Alpha cutoff decides which pixels count as opaque. Edge softness blurs the rim so it is less jagged. Outline width draws a rim around the picture in the side color. Front brightness and Front contrast grade the front picture. Crop or fit keeps the whole upload, or crops it to the center square. These sit on the Block tab, with their Resets. Defaults: softness 0, outline 0, brightness 1, contrast 1, Fit.

The front is the picture. The back is the same picture, mirrored, with one of Mirror, Cardboard, Faded print, or Dark wash. The sides use one color, sampled from the silhouette edge until you lock a color.

## Motion

X, Y, and Z speeds are bipolar: negative is the other direction, zero is still. Presets set those speeds and restore the starting orientation. Moving a slider off a preset shows Custom.

## Panel

The spinning block sits in a framed canvas. The frame matches the export size. Fit scales that frame into the stage. Changing Size reshapes the frame. Letterbox bars around the frame are only on screen; they are not in the WebM.

The controls sit in a dock. Picture, Block, Motion, Surface, and Export share one tab bar, open or folded: Image, Thickness, Rotation, X/Y/Z speed, Back, Side color, Background, Alpha cutoff, Edge softness, Outline width, Front brightness, Front contrast, Crop or fit, Reset, and Fold. Picture holds only the image upload. Block holds Thickness, Alpha cutoff, Edge softness, Outline width, Front brightness, Front contrast, Crop or fit, and their Resets. The tabs keep the same icons, labels, spacing, and brass selected state. Fold and Unfold are quiet chevrons on that bar. One tab shows at a time. The dock remembers the tab you last used. Fold collapses the dock to a slim rail that stays on screen, with those five sections and Unfold. Clicking a rail section unfolds onto that tab. On a narrow portrait screen the canvas comes first and the controls sit in a bottom sheet with the same tab bar. Fold collapses that sheet to the five sections and Unfold. On a short landscape screen the sidebar stays.

Thickness, Alpha cutoff, Edge softness, Outline width, Front brightness, and Front contrast fill from the left. X, Y, and Z speed fill from zero. Click a slider value to type a number. Double-click a slider track to reset that knob. Reset still works.

Color chips unfold the pickers. Each color also has a hex field. Background paints the page and the frame. Labels and buttons show an icon beside the words. Fold and Unfold are quiet chevrons on the bar.

## Export

Pick a size and a frame rate, then Export. The size is the file resolution, and the live frame uses that same aspect. Default is 1920×1080 at 60 fps. Custom sizes must be even, from 256 to 3840. A duration sits next to Export and follows the spin. Still cannot export. Export asks you to confirm that length, then records one loop from the starting orientation. The file is an opaque WebM of the spinning block only.

Transparent WebM uses the same size, frame rate, duration, and confirm. It records empty pixels around the block. Background is not treated as transparency. If this browser cannot record that alpha, the page says so and keeps the control visible.
