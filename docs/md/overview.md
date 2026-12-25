# Overview

sp1nn0r turns a picture into a thick silhouette and spins it.

Open the app from the landing page, or go to `app/` on the docs site. `just docs` serves http://localhost:8000/app/.

The landing is brass. Open, Manual, and GitHub keep their words and show an icon beside each. The manual chrome has icons. The manual body is unchanged.

## Picture

The page starts with `smiley.png`. Pick another image in the panel, or drop a file on the page.

## Block

Thickness sets how deep the silhouette is extruded. Alpha cutoff decides which pixels count as opaque.

The front is the picture. The back is the same picture, mirrored, with one of Mirror, Cardboard, Faded print, or Dark wash. The sides use one color, sampled from the silhouette edge until you lock a color.

## Motion

X, Y, and Z speeds are bipolar: negative is the other direction, zero is still. Presets set those speeds and restore the starting orientation. Moving a slider off a preset shows Custom.

## Panel

The spinning preview sits in the middle. The controls sit in a sidebar, grouped as Picture, Motion, Surface, and Export: Image, Thickness, Rotation, X/Y/Z speed, Back, Side color, Background, Alpha cutoff, Reset, and Hide. Each group folds on its own. All four start open. The sidebar remembers which groups you shut. On a narrow portrait screen the controls stack above the preview. On a short landscape screen the sidebar stays.

Thickness and Alpha cutoff fill from the left. X, Y, and Z speed fill from zero. Click a slider value to type a number. Double-click a slider track to reset that knob. Reset still works.

Hide sits at the left of the sidebar. Hide the panel with Hide, the H key, or `?ui=0`. The panel slides away and back; the preview fills the window while it is hidden. A round cog in the upper left brings the panel back. It fades after 6 seconds, shows again on hover, and stays clickable while faded. On a phone it fades to a dim mark so it stays findable. The first hide shows a short hint about that button. Color chips unfold the pickers. Each color also has a hex field. Background paints the page. Labels and buttons show an icon beside the words.

## Export

Pick a size and a frame rate, then Export. The size is the file resolution. Default is 1920×1080 at 60 fps. Custom sizes must be even, from 256 to 3840. A duration sits next to Export and follows the spin. Still cannot export. Export asks you to confirm that length, then records one loop from the starting orientation. The file is an opaque WebM of the spinning block only.

Transparent WebM uses the same size, frame rate, duration, and confirm. It records empty pixels around the block. Background is not treated as transparency. If this browser cannot record that alpha, the page says so and keeps the control visible.
