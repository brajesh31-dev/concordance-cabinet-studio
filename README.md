# Concordance Cabinet Studio

An original, fictional editorial microsite and literal keyword-in-context proof bench. The cabinet collects three brief prose fragments about paper, light and space, then makes their shared words inspectable rather than claiming to infer meaning.

[Open the studio](https://brajesh31-dev.github.io/concordance-cabinet-studio/) · [Source text](site/texts.html) · [Model guide](docs/MODEL.md) · [Verification](docs/TESTING.md)

![Original index plate](site/art/index.svg)

## Architecture and experience

The opening spread introduces original artwork, while the texts page retains a stable, human-readable corpus. The proof bench runs in the browser using native fields. Draft settings are distinct from the published proof; Apply recomputes matches, Undo restores settings, and Reset restores the opening proof. A receipt records the applied query, context window, document scope, exact-case toggle and ordering. Each row gives one-based token position, left context, original matched tokens and right context.

```mermaid
flowchart TD
  A[Local corpus] --> B[Unicode tokenization]
  C[Draft fields] --> D[Apply and validate]
  D --> E[Committed configuration]
  B --> F[Literal contiguous match]
  E --> F
  F --> G[Context slices and stable order]
  G --> H[DOM text nodes and receipt]
  E --> I[Bounded undo history]
  I --> E
```

## Table of contents

- [Model semantics](docs/MODEL.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Art direction](docs/DESIGN.md)
- [Testing](docs/TESTING.md)
- [External references and scope](docs/PROVENANCE.md)
- [Contributing](CONTRIBUTING.md)
- [Security](SECURITY.md)
- [Support](SUPPORT.md)

## Usage

Clone this repository and use a local static HTTP server rooted at `site`. No runtime packages, third-party scripts, remote fonts, analytics, accounts or persistence are required. Use Node 24 to run `npm test`. The GitHub Pages deployment runs the model and hosted-browser contract before posting the static files. The browser contract needs Playwright 1.62.1 and a compatible locally available Chromium executable. No package is published by this repository.

### Example

The opening query paper returns four rows (case folded). Exact case removes the capitalized opening occurrence and yields three. Query quiet press finds two occurrences, one in Paper and one in Room. Narrowing to Room and setting context to zero returns only the phrase and its source receipt. Source positions refer to Unicode token indices, not character offsets.

## Limits

The prose is original and fictional. Punctuation is discarded except qualifying internal apostrophes. Matching is literal, not stemming or semantic classification, and simple lowercase folding does not implement locale-sensitive full Unicode collation. The site neither submits nor stores the typed query. No rights or external affiliation are asserted by the design reference.

## Deployment and contribution

The Pages workflow pins action revisions and installs only the exact browser test dependency. The deployed payload is the site folder, not tests or contributor docs. CodeQL checks JavaScript/TypeScript and workflow syntax. Hosted results must be verified separately; local model verification does not assert hosted or release status. See governance files for change review and reporting expectations.

## Verified launch, 2026-12-29 UTC

**[Live editorial studio](https://brajesh31-dev.github.io/concordance-cabinet-studio/) · [Interactive proof bench](https://brajesh31-dev.github.io/concordance-cabinet-studio/lab.html)**

Initial verified source commit `6930098108474cf5bb5be718d5141aa3c81b6823` contained exactly 32 original files and 42,183 source bytes. The full manifest matched by path, file mode, size and Git blob hash.

| Evidence | Observed result |
| --- | --- |
| [Pages verification and deployment](https://github.com/brajesh31-dev/concordance-cabinet-studio/actions/runs/52567720293) | Six local-independent model tests and eight hosted Chromium width/motion journeys passed, then Pages deployed. |
| [CodeQL analysis](https://github.com/brajesh31-dev/concordance-cabinet-studio/actions/runs/52567720312) | JavaScript/TypeScript and Actions analyses passed, with 4/4 JS and 2/2 Actions files scanned. |
| Independent model comparisons | Source oracle: 113,568 exhaustive comparisons. Additional independently implemented lexical oracle: 100,472 configurations and 136,230 actual context rows. |
| Deployed interaction | Real case toggle, isolated draft, Apply/Undo, phrase query, source filter, keyboard range Home, empty state and Reset verified. |
| Repository management | Main only; zero open PRs and issues; zero open CodeQL, Dependabot, malware and secret-scanning alerts at verification time. |

### Proof bench walkthrough

The first receipt uses folded case, all three original texts, a three-word context window and document order. The query **paper** has four rows: positions 1 and 9 in Paper, 17 in Light, and 15 in Room. The opening capitalized Paper is preserved visually rather than replaced with its folded form. Checking exact case changes the draft control only; Apply removes that single capitalized occurrence and leaves three lowercase matches. Undo restores the opening four rows. Searching **quiet press** finds exactly two contiguous-token occurrences, with right context ordered from “folds paper into” to “learns to wait.” Choosing the Room source, exact lowercase **paper**, and zero context gives exactly one row at token 15 with empty context on both sides. An exact capitalized Room query across the text bodies gives no matches; document titles are not searched. Reset returns all settings, the original results and empty history.

Every row is generated from the actual matching original words at the reported token index. The left-context ordering uses the nearest preceding word first; right-context ordering uses the forward following words. Source ordering breaks ties deterministically. The reader stays local and does not send or retain the query; it also does not infer semantics, stem terms, evaluate supplied HTML or offer general web search. This is an original fictional editorial template with source and Pages availability, not an npm package or licensing grant.
