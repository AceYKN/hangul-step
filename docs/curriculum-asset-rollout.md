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
the original active source and pointer still serving. If an older inactive
generation already exists, retain it using the temporary three-generation
procedure below. After checking exact same-site availability,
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


## Continuing rotations with an existing previous generation

When both an active Stage 1 generation A and a previous generation B are
already served, **do not replace B to prepare C**. For Stage 1, the temporary
version 3 transition is the top-level `transition: {role, sha}`. In this
Stage 1 transition the normal companion must be `previous` and all three
manifest SHA-256 pins must be distinct. Keep the Stage 0 policy (including any
independent nested transition) and all of its retained files unchanged
throughout the Stage 1 rotation.

| Step | Active | Previous | Transition | Changes to archive files |
| --- | --- | --- | --- | --- |
| Existing steady stage | A | B | — | None |
| Warm version 3 | A | B | C, `prepared` | Add C's verified pair only |
| Promote version 3 | C | A | B, `holdover` | None |
| Explicitly settle this stage | C | A | — | Only B-exclusive files |

Check the exact current canonical HTML, all four frozen legacy aliases, and
every retained archive at its plain same-origin HTTPS URL with redirects
rejected. Before warming, get the new lessons independently reviewed; an
unselected file staged in the Pages deployment is already public. Never warm
a packet with unapproved courses or one whose review has not finished.

After warming and before promoting, verify all three available pairs and the
still-active A HTML on the actual site. Advance C source and HTML together,
then check the switched HTML and C's exact files while confirming older cold
A and B tabs can still load their own packets. Never treat a successful build
or one CDN probe as proof that every reader has the latest HTML.

If promotion is bad, restore A's source, HTML and policy, with B previous and
C prepared again **without removing any archive**. The rollback verifier can
operate when the network still returns exact A HTML or C is unavailable,
provided both A and B archives and the unchanged foundation and aliases
are verified. A C tab which already obtained the new HTML still has its
own full-addressed pair once served. A rollback is not permission to delete C.

The default is to separately settle the existing rotation before advancing.
The bounded grace procedure below is an additive exception, not an eviction.
Retirement must identify the exact pin, be independently reviewed after live
observation, and remove only files unreferenced by the remaining snapshots.
If it is not yet safe, keep all three generations. Genuinely expired cold
tabs must fail closed and offer the canonical refresh; neither that failure nor
the refresh should rewrite the learner's saved data.

`node tests/stage1-rotation-contract.mjs` exercises the directed edges and
negative cases without changing or publishing any course. For a real release,
call `verifyStage1Rotation` with both independently built snapshots and exact
predecessor response bytes captured through the approved same-site HTTP
checks. The ordinary build validates only one snapshot. The deployer still
must bind the push to that expected predecessor commit and verify the
actual served candidate before moving to the next step. Local test fixture
bytes do not count as deployment evidence.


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


### Repeated Stage 0 rotations retain both earlier foundation pairs

Use the same warm, promote, and explicitly settle sequence for Stage 0, with
a nested `stage0.transition: {role, pins}`. In this state the current and
previous foundations must be selected, and the third pair must be distinct
from both. A pair always contains the full `stage-0a` and `stage-0b` pins.
For example, a new 0A can reuse exactly the same 0B address in all three
generations; stage only the missing validated file, and never remove the
shared file when retiring a generation.

Keep every Stage 1 selector, companion and transition byte unchanged during
a Stage 0 operation. This includes a Stage 1 holdover that is still needed by
older Foundation tabs. Likewise a Stage 1 operation may not change any
Foundation state. Version 3 is used while **either or both** stages have an
explicit transition. In version 3, a top-level `transition` belongs only to
Stage 1; the nested one belongs only to Stage 0. When neither remains, use
version 2. Do not switch both layers in one commit, and confirm the actual
result of one before changing the other.

With A current and B previous, warming C publishes A/B/C with the same
canonical A HTML. After all paths and that HTML match verified plain same-site
HTTP responses, promote C with A previous and B holdover. The only allowed
canonical HTML change in this Foundation edge is the selected Foundation
catalogue; unrelated UI changes need separate validation. If rollback is
needed, restore exact A course sources and B previous, keep C prepared,
and recompile using the *current unchanged* Stage 1 state. Shared 0B,
old aliases and all Stage 1 pins must still serve. C-only missing bytes
do not prevent safe rollback. Retire only after separate review identifying
the exact pin pair, not on a timer; leave active and previous unchanged.

Use `node tests/stage0-rotation-contract.mjs` for the local edge tests; on a
real release, `verifyStage0Rotation` additionally requires exact independent
builds of both states and the observed predecessor HTTP responses. Use the
expected published commit when making a normal update and independently
verify the serving result before moving to the next step. Neither this test
nor the verifier fetches, publishes, or retires anything by itself.

### One bounded grace bundle per track

If a reviewed correction is ready before the prior holdover is eligible to
retire, add one explicit older grace bundle instead of dropping that holdover.
This requires a separately reviewed release decision. Version 4 is used
when one or both tracks have grace; version 3 still applies if there is a
transition but no grace. No policy or learner-facing files change merely
by installing support for version 4.

| One track | Active | Previous | Transition | Grace | Archive change |
| --- | --- | --- | --- | --- | --- |
| Existing holdover | A | B | C, holdover | — | None |
| Warm D | A | B | D, prepared | C | Add D-exclusive files only |
| Promote D | D | A | B, holdover | C | None |
| Roll back D | A | B | D, prepared | C | None |
| Separately retire C after promotion | D | A | B, holdover | — | Remove only C-exclusive files |
| Alternatively: retire D after warm or rollback | A | B | C, holdover | — | Remove only D-exclusive files |

Use `grace: {sha}` at the top level for Stage 1, or `stage0.grace: {pins}`
for Foundation. It must describe the same exact previously verified C
snapshot; it is not a path, redirect, wildcard, alternate shell, or saved
progress fallback. All four pins (Foundation pairs) must be distinct. A
grace bundle may be at most 2 MiB of raw canonical JSON per track,
including any shared file in that bundle. Shared addresses are served
once and retained as long as any pinned snapshot needs them. Adding a fifth
bundle or changing the other track's pins/roles in the same edge is not
permitted. Neither warm nor promote deletes or replaces any retained file.
HTML must be identical on warm, and only that track's selector can change
on promote and rollback. The four frozen aliases never change.

Keep a review date and the exact live observation for each track, separately
from the policy. Treat 48 hours from exact activation and the measured cache
envelope as an initial observation floor, **not** a deletion timer or a
guarantee of cold-tab availability. Only a separate decision authorizes
retirement of the specified digest/pair; test old cold tabs, refresh with
saved progress and the opposite track before any retirement. Before warm
and again before promote, use actual redirect-rejected same-site HTTPS
responses for the canonical index, every retained archive and frozen
alias, as with ordinary rotations. Rollback can tolerate only missing
D-exclusive bytes, never a file shared with grace or the other track.
The verified A, B and C URLs stay exactly the same throughout. Use the
expected predecessor commit and verify the candidate actually served before
changing the other track. No expansion beyond the confirmed 206 lessons.

`node tests/retention-grace.mjs` checks the directed edges for the bounded
grace option, including documents invalid in isolation, separate fourth
slots, and normally disallowed mixed changes. Test fixture bytes are not
network or human-review evidence.
