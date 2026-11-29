# Published repository layout

This repository serves China Policy Compass from `main` / root using GitHub Pages. The JavaScript modules, CSS, and datasets are editable here at the root; portraits are embedded in `portraits.js`. `China_Policy_Compass_Source.zip` contains the organized development project, tests, build scripts, and separate image files. The documentation below describes that development layout.

To update this root deployment, edit the root modules directly (and regenerate CSVs when answers or wording change), or unpack the source ZIP, edit it, run `npm test`, `npm run build`, then `node scripts/build-github-flat.mjs`, and upload the contents of `publish/`. Do not upload the ZIP contents over the root deployment without adjusting Pages to use its generated `dist/`.

# China Policy Compass

Justin Diamond’s static China-policy quiz: 50 core questions or a full 90 (ten anchors for each of nine axes, including the added domestic-politics axis). Multi-axis weights let one question measure several dimensions.

## Run and publish

No runtime dependencies, backend, keys, or account required. Run `npm test`, `npm run build`, and serve `dist/` with any static HTTP server. For the current GitHub repository, `node scripts/build-github-flat.mjs` produces the flat `publish/` files served from `main` / root. Hash routes and relative URLs support GitHub Pages project paths.

## Evidence audit

Version 4 replaces the earlier complete speculative matrices. Twenty retained profiles have 198 question-specific editorial estimates; unsupported cells are explicitly unknown. Twenty other profiles were omitted after the reviewed material did not support sufficiently specific comparisons. Prominent limited profiles, including Trump, remain inspectable. This is a curated evidence sample, not an exhaustive biography or verified survey of any figure.

`data/evidence.js` is the authoritative editable evidence dataset. Every numeric estimate has a question ID, rationale, dated source, and source URL. `data/figures.js` expands remaining cells to null. Do not infer an answer from party, office, nationality, or commercial interests. A chip-license position does not establish a view on every advanced chip; a tariff is not an import ban; supporting Taiwan does not establish support after unilateral independence. In particular, proprietary AI distillation and the Tiananmen comparison remain unanswered for all figures in this audit.

Sources span different years. Their dates are shown in each question’s evidence link. An editorial estimate reflects the cited public position, not necessarily current private beliefs or conduct. Government claims are evidence of the speaker’s position, not independent verification of the claim.

## Scoring and comparisons

Axis score = 100 × sum(answer × signed weight) / (2 × sum(abs(answered weight))). Answers range from −2 to +2. Neutral is zero; unsure and unknown are excluded. Every question counts once in agreement even if it affects several axes.

Agreement = 100 × (1 − mean absolute answer difference / 4). Headline ranking requires at least ten shared answers across four primary dimensions. Each figure has a different evidenced subset, so ordering can reflect topic coverage as well as disagreement. Counts are displayed. This editorial threshold does not make the ranking statistically representative. Limited profiles remain accessible outside the ranking.

Map positions require 15% weighted coverage on both main axes; below 30% on either, placement is provisional. A subtype additionally requires 30% on order, rights, diplomacy, and technology. Unknown axes are never imputed as neutral. Nearby points are grouped; opening a group shows exact individual coordinates. Unplottable profiles remain in the accessible list.

The map uses US-policy preferences: engagement/integration red; containment/separation blue; containment/integration green; engagement/separation yellow. Opposition to US containment does not imply opposition to Chinese coercion. Domestic governance is a separate dimension and does not determine foreign-policy archetypes. Fifteen subtypes are interpretive descriptions, not validated psychological types.

## UI and privacy

Results put the strongest and weakest eligible matches first, followed by the map, nine icon-labelled axis charts, full ranking, limited profiles, and optional X/Substack links. Touch controls, responsive layouts, safe-area spacing, readable form fonts, keyboard navigation, and scrollable dialogs support narrow screens. Physical iOS/Android devices have not been tested.

Answers stay in local browser storage. JSON exports download locally. There is no analytics or answer-collection endpoint. Optional Substack signup is handled by Substack and does not receive quiz answers. Publication: https://justindiamondhq.substack.com/ ; X: https://x.com/Justindiamondhq . No test subscriptions are submitted.

## Files and editing

- `data/questions.js`: stable question IDs, wording, signed weights, core subset.
- `data/evidence.js`: sourced estimates and omitted roster.
- `assets/scoring.js`: normalization, coverage, classification, ranking.
- `assets/app.js`, `assets/style.css`: UI.
- `tests/scoring.test.mjs`: 19 tests for mathematical behavior, missing data, eligibility, both modes, and evidence integrity.
- `scripts/export-data.mjs`: regenerates question and figure CSVs. Blank cells mean unknown. CSV edits are not imported automatically.
- `PHOTO_CREDITS.md`: portrait provenance and licenses.
- `responsive-check.html`: developer-only layout fixture, not linked in the visitor flow; generates synthetic answers only when explicitly selected.

When changing question meaning, review its weights and every estimate attached to that ID. Do not reuse evidence for a materially different proposition. All public-figure answers are editorial simulations, not quotations. The site is an exploration tool and has not been psychometrically validated.
