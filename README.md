# Published repository layout

This repository serves China Policy Compass from `main` / root using GitHub Pages. The JavaScript modules, CSS, and datasets are editable here at the root; portraits are embedded in `portraits.js`. `China_Policy_Compass_Source.zip` contains the organized development project, tests, build scripts, and separate image files. The documentation below describes that development layout.

To update this root deployment, edit the root modules directly (and regenerate CSVs when answers or wording change), or unpack the source ZIP, edit it, run `npm test`, `npm run build`, then `node scripts/build-github-flat.mjs`, and upload the contents of `publish/`. Do not upload the ZIP contents over the root deployment without adjusting Pages to use its generated `dist/`.

# China Policy Compass

A complete static China-policy quiz and interactive public-figure comparison, built for Justin Diamond. Runs on GitHub Pages without API keys, a database, dependencies, or a backend.

## Included

- 50-question standard test of broad policy positions and optional 90-question full test with 40 additional questions (10 anchored to each of nine axes), across five sections. Concrete scenarios cover EV imports, students, Xinjiang, Taiwan and chip controls.
- Multi-axis question weights; distinct neutral and missing responses.
- Four quadrant families and fifteen policy subtypes, including a Mixed-position Centrist.
- Interactive 40-person map, including David Shambaugh and exactly ten Chinese/China-born voices.
- Portraits, axis icons, 90 simulated answers per figure, profile notes, per-answer confidence, and source links.
- Local progress saving, nine-axis results, most/least agreement cards, all 40 figures ranked by answer agreement, question-by-question comparisons, JSON export, and answer reset.
- Responsive layout, keyboard controls, accessible profile list and dialog.
- Optional Substack integration, with profile-link fallback.

## Publish on GitHub Pages

1. Create a GitHub repository. Use a public repository for free GitHub Pages hosting.
2. Upload the contents of this folder to its root on the `main` branch. Include `.github/workflows/pages.yml` and `.nojekyll` (these hidden files can be missed by manual drag-and-drop).
3. In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
4. In **Actions**, select **Deploy GitHub Pages → Run workflow** (or push another commit to `main`).
5. After the deployment succeeds, GitHub displays the site URL in Settings → Pages and in the deployment job.

The workflow runs the scoring and dataset tests, builds `dist/`, and deploys that directory. Every local URL is relative, and routes use hash navigation, so repository subpaths work without configuring a base URL. No npm install is required.

Alternative: for branch-based publishing, publish the root of `main` in Settings → Pages and remove the Actions workflow. The source root itself is a functional static site.

Example initial Git commands, after creating your repository:

```sh
git init -b main
git add .
git commit -m "Build China Policy Compass"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

## Local use

Requires Node 20 or later for tests and the optional build. The browser site itself has no runtime dependencies.

```sh
npm test
npm run build
python3 -m http.server 8080 --directory dist
```

Open `http://localhost:8080`. Serve it over HTTP rather than opening `index.html` directly, because browsers restrict ES modules on `file:` URLs. Google Fonts are optional; local sans-serif fallbacks are provided.

## Substack email signup

The publication URL confirmed by Justin is `https://justindiamondhq.substack.com/`. The results page embeds Substack’s native email signup form and offers a direct `/subscribe` fallback. Signup is entirely optional and never gates quiz results. No quiz answers are sent to Substack.

The publication origin and profile link are configurable in `data/config.js`. Actual signup submission requires a visitor email and is handled by Substack; no test subscriptions were submitted.

Substack documentation: https://support.substack.com/hc/en-us/articles/360041759232-Can-I-embed-a-signup-form-for-my-Substack-publication

## Data and editorial methodology

`data/questions.js` contains every question and its signed weights. `data/figures.js` contains manually inferred answers, sources, qualitative confidence, and profile notes. Scores are calculated from answers using `assets/scoring.js`; no figure receives manually fixed coordinates.

The compact answer strings in `figures.js` contain nine ten-character blocks, in this order: security, international order, economy, technology, values, diplomacy, threat, civilization, domestic politics. `0` means strongly disagree; `1` disagree; `2` neutral; `3` agree; `4` strongly agree. User unsure answers are excluded from both numerator and denominator. Every figure has a simulated answer; unsupported specific scenarios are marked Speculative.

Every figure response is an editorial estimate, not a quotation or a survey response. Sources establish broad positions, not direct answers to every item. Public-figure confidence is qualitative and applies to the profile overall. Dataset limitations are disclosed in the site, including sparse evidence and older source material. Kissinger is a historical comparison. The comparison roster includes policymakers, business leaders, scholars, and a historical figure.

Foreign-policy questions use a US-policy frame; the separate domestic-politics section asks about China’s own governance. Chinese figures are mapped by their inferred recommendations for US policy, not by whether they are hawkish toward the United States. Thus, Chinese nationalism and opposition to US containment can coexist with a left-side placement. This makes shared positions interpretable as preferred policies, not shared motives, ideology, or national loyalty. The ten-voice Chinese grouping includes China-born scholars abroad; it is not a citizenship classification.

The site explains the normalization formula, coverage, all classification thresholds, missing-data behavior, and answer-agreement algorithm. This is an interpretive tool, not a validated psychometric instrument or a live assessment of officials’ positions. Review the evidence before making stronger claims about accuracy.

## Validation completed

- 17 Node tests cover scoring, normalization, missing data, cross-axis weights, both question lengths, 40 complete answer matrices, question agreement and ranking.
- Browser checks completed both test lengths, preserved answers when switching lengths, and verified full rankings and question comparison filters.
- Published repository uses branch-based GitHub Pages deployment from main / root.

GitHub documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

## File guide

- `index.html`: accessible application shell and metadata.
- `assets/app.js`: routing, quiz, map, results, profiles, exports, signup.
- `assets/style.css`: responsive visual design.
- `assets/scoring.js`: scoring, classification, matching, validation.
- `data/questions.js`: questions, dimensions, sections.
- `data/figures.js`: public-figure response matrix and evidence.
- `data/config.js`: Substack settings.
- `tests/scoring.test.mjs`: scoring and dataset verification.
- `build.mjs`: copies public files into `dist/`.
- `.github/workflows/pages.yml`: Pages deployment.

No secrets or environment variables are required. No external data is fetched to calculate results.

## Portraits and editing

See PHOTO_CREDITS.md for image provenance and licenses. Portraits are bundled locally.

The workshop CSV keeps stable question IDs and identifies the 50-question subset. Wording changes should be applied to data/questions.js. If a change alters the proposition or its direction, also review signed weights and simulated figure answers; do not silently reuse the old meaning.

Agreement is 100 × (1 − mean absolute answer difference / 4), using only answered questions in the selected test. Each question counts once in agreement, even when it contributes to multiple axes.

Within each broad section, the full test presents main-test questions first and additional scenarios afterward. The workshop and CSV use the same order. The Taiwan independence scenario is included in the main 50.

## Domestic politics axis

Ten questions assess CCP performance, one-party rule, Tiananmen comparisons, presidential term limits, electoral competition, censorship, official selection, political freedom, anti-corruption, and surveillance. Six are in the main 50. Scores run from Critical of CCP governance to Supportive of CCP governance. This axis is separate from US foreign-policy preferences and does not change the two-axis map or subgroup rules. It appears in all profiles and contributes to question-level agreement. Every domestic answer assigned to a public figure is marked Speculative. Survey statements are propositions to evaluate, not endorsed factual findings.

## Editable figure simulations

The build regenerates data/figure-answer-matrix.csv (40 rows × 90 question columns), data/figure-answers.csv (3,600 answer records with wording, confidence and profile source links), data/figure-scores.csv (both test lengths), and data/questions.csv. These are downloadable from the methodology page. Values range from −2 (strongly disagree) to +2 (strongly agree); zero is neutral/mixed. Sources supply profile context and should not be read as evidence for every simulated answer. Edit the source data to change the live test; CSV edits are not automatically imported.

Archetype labels describe the measured policy combination, not a whole ideology. Rights-focused does not imply support for regime change or military intervention. Domestic-governance scores do not determine foreign-policy subtypes. Figures and users receive labels from the same rules in both test modes. Colors: engagement/integration red; containment/separation blue; containment/integration green; engagement/separation yellow.
