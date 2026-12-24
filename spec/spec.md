# sp1nn0r

sp1nn0r is a web app that animates images. The foundation is the image-spinner page: a picture becomes a thick silhouette and spins.

## Page

The app is a static page at `docs/app/`. It needs no package manifest and no build step. GitHub Pages serves the site from `docs/`.

The default picture is `smiley.png` next to the app page. A person can replace it with the file picker or by dropping an image on the page.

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

The settings panel can hide with the Hide button, the H key, or `?ui=0`.

Color chips unfold pickers. Each color also has a hex field. Background paints the page and the clear color.

## Libraries

Three.js and iro.js live in the repo under `docs/vendor/`, with each license beside the copy. The page loads those files. It does not load them from a CDN.
