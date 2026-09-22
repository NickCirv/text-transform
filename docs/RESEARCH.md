# Source review — text-transform

## Revision and method

Inspected public commit: [`fe3dfe94390afe10c0da59a6c20bf1d1ec70e3be`](https://github.com/NickCirv/text-transform/commit/fe3dfe94390afe10c0da59a6c20bf1d1ec70e3be). Source tree: `2e5dd3effaf3fd6808af8c37c9c35beea2c9c763`. Capture scope: all eligible text files; 6 of 6 eligible files.

This review read captured implementation and documentation. It did not install dependencies, execute project commands, call project APIs, check package publication or establish live CI status. Examples are source-derived, not captured execution transcripts.

## Claim ledger

| Claim | Evidence | Status |
| --- | --- | --- |
| Transformation functions, input precedence and output writes | [index.js](https://github.com/NickCirv/text-transform/blob/fe3dfe94390afe10c0da59a6c20bf1d1ec70e3be/index.js) | Verified in inspected source; execution unverified |

## Findings and verification gaps

Naming and case conversions use simple rules and may not preserve every language or Unicode convention. Regex operations use JavaScript semantics and can be expensive on hostile patterns. Hash output is not encryption or password storage. Input is processed in memory; no large-file streaming guarantee is made.

The captured smoke test only asks Node to syntax-check the entrypoint. It does not exercise behavior, integrations or failure paths. Neither that test nor installation was run in this review.

| Dimension | Result |
| --- | --- |
| Purpose and documented commands | Partially verified: static source inspection |
| Clean installation and examples | Unverified |
| Test suite and live CI | Unverified |
| Performance and security guarantees | Unverified |
| Publication | Local documentation only |

## Documentation inventory

- [README.md](https://github.com/NickCirv/text-transform/blob/fe3dfe94390afe10c0da59a6c20bf1d1ec70e3be/README.md) — Rewritten; historic section anchors retained where practical.
- [LICENSE](https://github.com/NickCirv/text-transform/blob/fe3dfe94390afe10c0da59a6c20bf1d1ec70e3be/LICENSE) — protected document preserved unchanged.

## Captured source inventory

- [LICENSE](https://github.com/NickCirv/text-transform/blob/fe3dfe94390afe10c0da59a6c20bf1d1ec70e3be/LICENSE) — Git blob `05b804beeec7d1a6c933d087387ba4adf6463d93`.
- [README.md](https://github.com/NickCirv/text-transform/blob/fe3dfe94390afe10c0da59a6c20bf1d1ec70e3be/README.md) — Git blob `3dc8aa9a9dd85a47254c28a95611018a350c720a`.
- [package.json](https://github.com/NickCirv/text-transform/blob/fe3dfe94390afe10c0da59a6c20bf1d1ec70e3be/package.json) — Git blob `f7526815ba1510591442bad126880de720525d31`.
- [.github/workflows/ci.yml](https://github.com/NickCirv/text-transform/blob/fe3dfe94390afe10c0da59a6c20bf1d1ec70e3be/.github/workflows/ci.yml) — Git blob `44515034a394670de44454a7a1bd2c7ef0c9836e`.
- [index.js](https://github.com/NickCirv/text-transform/blob/fe3dfe94390afe10c0da59a6c20bf1d1ec70e3be/index.js) — Git blob `d4250ddaece2c08b3c1eddc2f187d4e3a2277ff6`.
- [test/smoke.test.js](https://github.com/NickCirv/text-transform/blob/fe3dfe94390afe10c0da59a6c20bf1d1ec70e3be/test/smoke.test.js) — Git blob `ebbccaaf2583b4850575f835313e4b0afd21bff7`.

## Scope boundary

Capture excludes lockfiles, binary artwork, generated output, vendored dependencies and files above the acquisition size limit. The tree records their existence; no verification claim is made for omitted content. Protected documents and historical records are not replaced.

## Reference coverage

Added [command reference](REFERENCE.md) from the argument parser, command handlers and source-defined help at the pinned revision. README examples remain unexecuted.
