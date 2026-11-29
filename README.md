# Published repository layout

This repository serves China Policy Compass from `main` / root using GitHub Pages. The JavaScript modules, CSS, and datasets are editable here at the root; portraits are embedded in `portraits.js`. `China_Policy_Compass_Source.zip` contains the organized development project, tests, build scripts, and separate image files. The documentation below describes that development layout.

To update this root deployment, edit the root modules directly (and regenerate CSVs when answers or wording change), or unpack the source ZIP, edit it, run `npm test`, `npm run build`, then `node scripts/build-github-flat.mjs`, and upload the contents of `publish/`. Do not upload the ZIP contents over the root deployment without adjusting Pages to use its generated `dist/`.

# China Policy Compass

Justin Diamond’s static China-policy quiz: 50 core questions or 90 questions across nine axes. Questions can affect multiple dimensions. Published at https://justin-diamond.github.io/china-policy-compass/.

## Version 5

Red/yellow theme, individual unclustered map points, outside axis labels, any pair of nine axes, and overlapping occupation filters. Generic landing-page sections removed. The origin has no centrist circle or special region.

All 32 active figures have nine editorial axis estimates with confidence and reasoning. Four online commentators have been added: Noah Smith, Kyle Chan, Arnaud Bertrand, and Jordan Schneider. Zhang Weiwei remains active. Yan Xuetong and Zheng Yongnian are archived with their original evidence. See CALIBRATION_REVIEW.md for all placements and changes. Estimates are not measured beliefs or fabricated question answers.

The 198 source-linked question estimates remain intact in `data/evidence.js`. Unsupported answers stay null. The new estimates never fabricate additional question answers. Review pages show up to three exact sourced matches, with portraits and access to evidence.

## Scoring

User axis score = 100 × sum(answer × signed weight) / (2 × sum(abs(answered weight))). Neutral is zero; unsure is excluded. Coverage is answered weight divided by available weight.

Headline profile similarity = 100 − mean absolute axis distance / 2, using equal weights across the same available dimensions for every figure. At least four user axes with 35% coverage are required. Exact ties share a rank. Small numerical differences are not reliable distinctions. Individual-question agreement is retained separately and labelled accordingly.

The default map is security horizontally and economy vertically. Other axis pairs do not change classification or ranking. Points use actual coordinates with no grouping, averaging, or jitter; the accessible figure list resolves overlapping targets. Dot colors retain the original family meaning: engagement/integration red, containment/separation blue, containment/integration green, engagement/separation yellow. The main-axis signs determine family, with zero assigned to the positive side as a display convention. There is no centrist region. Secondary scores select 14 subtypes.

Security describes preferences for US policy toward China, not a figure’s universal willingness to use force. Chinese figures’ opposition to US containment does not imply opposition to Chinese military coercion. Domestic-governance approval is distinct from cultural outlook and foreign-policy preferences.

## Calibration

Every profile contains nine separate rationales. Automated ordering checks cover all nine dimensions, including Pottinger > Rubio > Biden > Rudd > Trump > Allison > Bessent > Mahbubani on security; Navarro > Vance > Trump > Sullivan > Yellen > Huang on economic separation. These are editorial hypotheses, not empirical ground truth. Mearsheimer’s containment view is separated from his opposition to rights intervention; Huang’s commercial openness does not establish a military doctrine.

## Run and deploy

No runtime dependencies or backend. Run `npm test`, `npm run build`, then `node scripts/build-github-flat.mjs`. Serve `dist/` for the organized project or `publish/` for the flat GitHub Pages layout. The current repo serves `main` / root. Published module URLs carry a version parameter to avoid stale mixed releases.

`China_Policy_Compass_Source.zip` contains the organized editable source. `responsive-check.html` is an unlinked developer fixture; its buttons explicitly generate synthetic answers. No analytics or answer collection. Progress and result downloads stay in the browser; optional Substack signup is separate.

## Editing

- `data/questions.js`: wording, weights, core question IDs.
- `data/axis-estimates.js`: broad estimates, confidence, occupation groups, reasoning and context source references.
- `data/evidence.js`: preserved per-question evidence. Do not overwrite with axis guesses.
- `data/figures.js`: joins these independent data layers.
- `assets/scoring.js`: scores, ranking, exact question matches and classification.
- `assets/app.js`, `assets/style.css`: UI.
- `scripts/export-data.mjs`: generates question, estimate and evidence CSVs. Editing CSV files alone does not modify the application.
- `PHOTO_CREDITS.md`: portrait licenses and attribution.

Automated tests cover scoring and data integrity. Earlier browser checks covered both test lengths, incomplete results, the previous 26 map points and ranking rows, axis swaps, occupation filtering, profile reasoning, and question badges. Responsive layouts checked from 320 to 1280 pixels; physical iOS and Android devices were not tested.

Security calibration update (November 29, 2026): Trump −12 and Bessent −26, with economics unchanged at +68 and +25. Both classify as Transactional Nationalists. Added October CRS Taiwan review and November Treasury gala remarks as context. These are editorial estimates, with lower confidence on Bessent’s military stance; the scale and user scoring are unchanged. Surname map labels use nearby collision-free positions, suppressing crowded labels until hover/focus.

Current update: 32 profiles. Vance security +48; Rudd is +35. Broad commerce preferences no longer imply extreme military accommodation. Ideological disagreement is separated from cultural incompatibility. New profiles carry explicit lower confidence where evidence is thin. 

Roster update: Tanner Greer archived; Mark Carney, Emmanuel Macron, Friedrich Merz and Sanae Takaichi added. Trump and Bessent remain engagement/protectionist on the same scale used by every figure and user.

Latest review: Macron (-34, +18), Bessent unchanged (-26, +25), Rudd (+35, -40), Merz (+26, -30), Shambaugh (+36, -8). Four commentator profiles checked against direct statements; see CALIBRATION_REVIEW.md for individual revisions.

The map defaults to 16 prominent figures across professions. Choose All figures for the complete 32-person roster. Quiz comparisons always use all 32. Root files are authoritative; the source ZIP is the prior development snapshot.
