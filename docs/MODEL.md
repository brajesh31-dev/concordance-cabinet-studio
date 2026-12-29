# Literal concordance model

## Contract

A token is a maximal run of Unicode letters or numerals, optionally followed by an apostrophe and another such run. Apostrophes at endpoints are punctuation boundaries. Every document is indexed independently; a phrase may not cross document boundaries. Matching uses the normalized token sequence, not substring matching, so paper does not match wallpaper. Case exact mode compares tokens directly; folded mode lowercases every token before comparing. Overlapping phrase occurrences remain distinct by start index.

The context window is an integer in [0,6]. Each row exposes left and right slices truncated at document boundaries and preserves original spelling. Sort by document traverses source position naturally. Left context compares reversed context tokens (nearest first) as space-joined strings; right context compares the forward slice. Both use simple deterministic string comparison and source position as a tie breaker. Empty/non-token queries produce no rows.

## State

`Cabinet.current` is immutable. Draft form values are serialized only on Apply, normalized and compared to the committed values. Exact no-ops do not change history. Undo history is capped at 32 previous configurations. Reset discards history. The application never writes query text to storage or HTML markup.

## Complexity

For D total tokens and P phrase tokens the simple sliding match scans at most D positions and compares at most P tokens each. Context slicing is bounded by six tokens per side. The optional stable sort costs O(R log R) for R matches. The tiny fixed corpus requires no background worker or index server. Generalized data ingestion is deliberately excluded.
