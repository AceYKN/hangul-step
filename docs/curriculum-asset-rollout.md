# Stage 1 static asset rollout · Phase A only

Phase A stages a copy of the currently approved Stage 1 packet at a full
SHA-256 address. Its companion manifest changes only that packet's URL and
has its own full SHA-256 address. The site still loads the same legacy URLs.
This phase does not change the site HTML, any stage packet, audio, course
routes, or progress. It does not publish Stage 2.

## Prepare off the production tree

From the exact checked-out release (with its generated files unmodified):

```sh
node tests/curriculum-release.mjs
node tests/curriculum-archive.mjs
preview="$(mktemp -d)"
node stage-curriculum-assets.mjs "$preview"
```

The script checks that `index.html`, the legacy manifest and all legacy stage
packets exactly match a fresh in-memory build. It emits only
`curriculum-assets/manifest.<sha>.json` and
`curriculum-assets/stage-1.<sha>.json` beneath the specified existing directory,
which must be outside the checkout. It does not overwrite an existing
`curriculum-assets` directory, even when the same bytes are requested. Keep
this namespace separate from `curriculum/` and `stages/` so their original
file allowlists stay intact. To test on a private static copy, copy the
unchanged legacy site alongside the two files and serve under the
`/hangul-step/` base path.

At a later, separately reviewed Phase A rollout, only the two generated files
belong in the public snapshot. If storing them in Git, pin their LF bytes with
`/curriculum-assets/*.json text eol=lf` before committing them, then verify the
actual deployment bytes. Before considering a pointer switch, verify
successful HTTP GETs for both immutable files at the actual Pages subpath,
match full SHA-256 and lengths to the generated copies, and confirm the
unchanged live index and legacy manifest/packets still match the frozen
release. Availability at one edge does not prove global CDN convergence.
No deployment, pointer switch or old-asset deletion is performed by this
script.

## Later work, not implemented here

Phase B may point the single public HTML at the immutable manifest after
Phase A verification. It must require exact immutable same-origin URLs and
retain the current digest/schema checks; no fallback to a newer packet.
Keep the old aliases and bytes frozen for cached legacy tabs, including the
unchanged Stage 0 dependencies. A later explicit two-generation rollover can
evict expired immutable resources only after the still-serving generation
and the upcoming one are verified. An expired tab must fail closed with an
explicit reload action, without wiping progress. Test retained old and new
tabs, expired files, a missing or corrupt packet, and in-flight navigation
before a production pointer switch.
