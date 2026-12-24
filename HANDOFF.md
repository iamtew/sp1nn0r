# Handoff

## Goal

sp1nn0r is a web app that animates images. The foundation is the image-spinner page. Implement that foundation first, then expand.

## Current state

The image-spinner foundation is in `docs/app/`: Three.js r188, silhouette extrusion of a PNG, default `smiley.png`, hideable settings, iro.js color pickers. Three.js r188 is vendored in `docs/vendor/three/` (`three.module.js`, `three.core.js`, LICENSE). iro.js 5.5.2 is vendored in `docs/vendor/iro/` (`iro.min.js`, LICENSE.txt). Landing links to the app and the manual. The repo is https://github.com/iamtew/sp1nn0r and Pages is https://iamtew.github.io/sp1nn0r/.

The panel hides with Hide, the H key, or `?ui=0`. Axis speeds are bipolar sliders; rotation presets set those sliders and restore origin orientation. Color chips unfold the iro.js pickers; each picker also has a hex field.

## Next

- Expand after this foundation, when asked.
