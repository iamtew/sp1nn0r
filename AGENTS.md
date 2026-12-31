# AGENTS.md

Read `HANDOFF.md` at the start of a session. Close each unit in that file: off **Open** when that list exists, top index matches when that file has an index, **Landed**, and a live-check line when the item named one. Mark **Live-checked** only after Meat Bag says the check passed. When Meat Bag asks for the open list, and again before the next item, pause on any unconfirmed live check. Rule: [`.cursor/rules/handoff.mdc`](.cursor/rules/handoff.mdc).

## Source of truth

`spec/` is the source of truth. Do not invent features that are not in the spec.

Human manual: `docs/md/`. Landing: `docs/index.html`.

License: SPL-1.0.

## Readers

Meat Bags and Clankers both read and change this repo. Write so either can maintain it without the session that created it.

Use this language's ordinary layout, the one its own tooling creates. Do not invent another structure.

Names, files, and comments should be clear without a chat transcript.

No package manifest and no build step. The site is static files under `docs/`. The app is `docs/app/index.html` plus `smiley.png` beside it. Shared files stay in `docs/css`, `docs/js`, and `docs/vendor`. Graphics libraries are vendored files in `docs/vendor/`.

## Constraints

Static site on GitHub Pages. The foundation is the image-spinner page; do not edit that source. Graphics libraries stay in the repo, not on a CDN.

## Branches

A new branch for work is fine. When the work is done, converge it back to master, push master, and delete the leftover branch. Do not leave old branches around.
