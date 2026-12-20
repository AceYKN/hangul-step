# Versioned Stage 0 and Stage 1 course assets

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

## Phase B · prepare a private candidate shell, not a deployment

Before initial activation the ordinary build remains legacy. To prepare an explicitly immutable
candidate, copy the frozen legacy `curriculum/` and `stages/` directories
into the isolated Phase A preview beside `curriculum-assets/`; do not replace
the legacy files at their public URLs. Then run:

```sh
node prepare-curriculum-shell.mjs "$preview"
node tests/curriculum-archive-browser.mjs
```

The candidate command checks exact bytes for both immutable files and all
legacy JSON dependencies present in the preview, then writes only
`index.next.html`. To test under `/hangul-step/`, use that file as the
HTML response of your private preview. This is a staging filename, never
a second public UI. A later deployment must switch the existing canonical
`index.html` only after Phase A's exact same-site probes pass. Before
making immutable mode the production default, update build and deployment
configuration together so verification regenerates the serving HTML. Avoid
committing an alternate public HTML path or quietly changing deploy mode.

The browser in immutable mode fetches only same-origin full-digest URLs
under the current book directory. It still checks every digest and stage
packet length, schema, published scope, and lesson projection. There is
no retry through legacy files or newer data. Missing, unverifiable or
corrupt resources show an explicit reload action without clearing progress;
a verified but unopened stage remains a separate state.

## The tracked publication policy · private validation until enabled

`curriculum-publication.json` selects the build mode explicitly. The regular `node build.mjs` and
release checks read the same policy. Legacy builds retain the original
generation paths. Immutable builds require the current archive to already
exist and match the canonical source. They verify the four frozen legacy
aliases, and write only the one canonical HTML. Neither ordinary build nor
the manifest-only script can refresh the old aliases in immutable mode.
While Stage 0 still uses aliases, any source change that disagrees with
those frozen bytes stops the build. The tracked policy now selects full-digest
archives for both Stage 0 volumes and Stage 1. Activation does not change scope.

The policy's `active` is the verified manifest SHA-256, not a path. In legacy
mode it is null. In immutable mode `frozenAliases` maps the four original
paths (`curriculum/manifest.json` and the three `stages/stage-*.json` files)
to their exact preceding alias SHA-256 values. `companion`, when present,
records one additional verified manifest's `sha` and `role`. Before a
pointer change it can be `prepared`. Afterwards it is normally the
`previous` snapshot. A manifest and packet must both match their names,
length, allowed scope and canonical bytes. Do not hand-edit archived files
under existing names. The namespace admits only the files of the selected
snapshot set. Retained identical packet addresses are deduplicated.

Prepare and fully test new lesson bytes off the production tree. In a later
rollover, deploy the active and explicitly prepared snapshots first, with
the original active source and pointer still serving. Under a two-snapshot
ceiling this can retire the older inactive generation; do not claim that
arbitrarily old tabs still work. After checking exact same-site availability,
switch the one canonical pointer and change the other retained snapshot's
role to `previous`. Keep the original legacy aliases unchanged. On a failed
switch, restore the last verified authoring sources, canonical HTML and matching
policy, without deleting working archives or changing saved data. No public branch, Pages source or
cache configuration needs to change for the initial additive rollout.

Activation is not part of private code preparation. Before enabling it,
make all production browser checks resolve the actual active addresses and
make synthetic tests explicitly construct legacy fixtures where required.
Preserve each old assertion and verify both cold and previously-open tabs
against the deployed subpath before retiring any compatibility resource.
Do not warm an archive for a content revision that has already been
superseded. Both stages of deployment are
separate from the private preparation commands above.


## Stage 0 · full-digest foundation archives

The Stage 0 schema, lesson IDs, progress and original routes do not change.
The sole canonical HTML already embeds the answer-free v1 table of contents.
When selected, it embeds full-digest paths for both Stage 0 volumes instead
of asking a second remote manifest. The legacy loader and four frozen alias
paths still serve their exact prior bytes to the last legacy generation.
Browsers with earlier incompatible alias pins can recover by refreshing;
retention never promises that every earlier legacy shell can cold-load.

For the first warm step, generate from the exact independently reviewed
legacy source in a new outside directory:

```sh
preview="$(mktemp -d)"
node stage-foundation-assets.mjs "$preview"
node tests/stage0-archive.mjs
```

The helper emits only the two candidate Stage 0 JSONs into the preview. It
does not check or touch the live site. Stage and verify these files in a
separate delivery without replacing the canonical HTML, then compare actual
same-site HTTP bytes, stable aliases and the active Stage 1 pair. In a private
build of the planned activation, set publication policy version 2 and add
an explicit `stage0: {active, companion}`. The `active` field is null
until the HTML selects the hashes; when set, it is the ordered pair of
`stage-0a` / `stage-0b` SHA-256 pins. The companion is null or
`{role: "prepared" | "previous", pins: {...}}`. Stage 0 activation requires
Stage 1 immutable mode and the four frozen alias pins. Stage 0 and Stage 1
retention choices are independent; identical filenames count only once.
Advance current source and Stage 0 pins together. Compare all aliases and
retained paths against the last deployed commit before each rotation: a valid
new policy alone cannot detect an alias that was deliberately re-pinned or a
companion removed together with its file. Never silently evict a generation.
Test a future source revision with real differing current versus old
bytes. Once the immutable Stage 0 pins are selected, build writes only the
canonical HTML; missing, incorrect or expired packets do not retry a legacy
path or clear progress. “重试当前版本” re-requests the same pin;
“刷新到新版教材” reloads the canonical entry.

In general Stage 0 permits only step headings and step prose to differ
between retained generations. For the reviewed #49–52 correction, the
compatibility check also accepts one exact five-text delta against the
original frozen 0A packet: a wrong-choice explanation each in #49 and
#52, and the caption and two leading labels of the #52 step 3 diagram.
These exact old/new text digests must match together. All prompt and
answer strings, choices and positions, scoring, question/variant order,
metadata, diagrams' structure, illustrations and audio selectors stay
locked. Other feedback, prompt or hint changes still require an explicit
reviewed profile and before/after grading evidence. This is not a
browser constraint or a learner/audio acceptance claim.
