# Concordance Cabinet Studio

An original, fictional editorial microsite and literal keyword-in-context proof bench. The cabinet collects three brief prose fragments about paper, light and space, then makes their shared words inspectable rather than claiming to infer meaning.

[Open the intended studio](https://brajesh31-dev.github.io/concordance-cabinet-studio/) · [Source text](site/texts.html) · [Model guide](docs/MODEL.md) · [Verification](docs/TESTING.md)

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

Clone this repository and use a local static HTTP server rooted at `site`. No runtime packages, third-party scripts, remote fonts, analytics, accounts or persistence are required. Use Node 24 to run `npm test`. The intended GitHub Pages deployment runs the model and hosted-browser contract before posting the static files. The browser contract needs Playwright 1.62.1 and a compatible locally available Chromium executable. No package is published by this repository.

### Example

The opening query paper returns four rows (case folded). Exact case removes the capitalized opening occurrence and yields three. Query quiet press finds two occurrences, one in Paper and one in Room. Narrowing to Room and setting context to zero returns only the phrase and its source receipt. Source positions refer to Unicode token indices, not character offsets.

## Limits

The prose is original and fictional. Punctuation is discarded except qualifying internal apostrophes. Matching is literal, not stemming or semantic classification, and simple lowercase folding does not implement locale-sensitive full Unicode collation. The site neither submits nor stores the typed query. No rights or external affiliation are asserted by the design reference.

## Deployment and contribution

The Pages workflow pins action revisions and installs only the exact browser test dependency. The deployed payload is the site folder, not tests or contributor docs. CodeQL checks JavaScript/TypeScript and workflow syntax. Hosted results must be verified separately; local model verification does not assert hosted or release status. See governance files for change review and reporting expectations.
