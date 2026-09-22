# Command reference

Use `node index.js` from the pinned source checkout described in the [README](../README.md). The entries below describe the inspected implementation.

| Command or argument | Behavior |
| --- | --- |
| `TRANSFORM [TEXT]` | Transform positional text, an input file or stdin. |
| `--file PATH` | Read text from a file. |
| `--output PATH` | Write transformed text to a file instead of stdout. |
| `upper / lower / title / sentence` | Change text capitalization. |
| `slug / camel / pascal / snake / kebab / const` | Convert naming or identifier style. |
| `truncate --length N --ellipsis TEXT` | Shorten text with a selected suffix. |
| `pad --width N --char C --align DIRECTION` | Pad to a width; direction is left, right or center. |
| `wrap --width N` | Wrap lines to the selected width. |
| `trim / collapse` | Trim surrounding whitespace or collapse whitespace. |
| `reverse / reverse-lines` | Reverse text or line order. |
| `sort-lines [--numeric] [--reverse] [--unique]` | Sort input lines with optional numeric order, reversal or deduplication. |
| `dedupe-lines` | Remove duplicate lines. |
| `base64 / hex [--decode]` | Encode text or decode encoded input. |
| `url-encode / url-decode` | Convert URL component escaping. |
| `html-encode / html-decode` | Convert supported HTML entities. |
| `json-escape / json-unescape` | Convert JSON string escaping. |
| `count` | Print text statistics. |
| `hash --algo NAME` | Hash input using md5, sha1, sha256 or sha512; defaults to sha256. |
| `extract --regex PATTERN` | Extract matches of a JavaScript regular expression. |
| `replace --find PATTERN --with TEXT` | Replace regex matches; replacement defaults to empty text. |

For prerequisites, file writes, external services and known limitations, see [Behavior and limits](../README.md#behavior-and-limits).

Implementation: [index.js](https://github.com/NickCirv/text-transform/blob/fe3dfe94390afe10c0da59a6c20bf1d1ec70e3be/index.js); [review evidence](RESEARCH.md).
