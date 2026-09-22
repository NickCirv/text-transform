![text-transform — Nicholas Ashkar editorial artwork](assets/nicholas-ashkar/banner.png)

# text-transform

Apply common text transformations from a command line or shell pipeline.

Includes case/naming conversion, line operations, encoding/decoding, hashing, regex extraction and replacement. Reads arguments, a file or stdin and normally writes stdout.


<a id="install"></a>

## Quickstart

Package runtime requirement: Node.js `>=20`. Git is needed to obtain this pinned source checkout.

```bash
git clone https://github.com/NickCirv/text-transform.git
cd text-transform
git checkout fe3dfe94390afe10c0da59a6c20bf1d1ec70e3be
node index.js slug 'Hello World'
```

This source-derived example has not been executed in this review. The source-derived expected result is `hello-world`; this is an illustrative example, not a captured test.














<a id="input-sources"></a>

<a id="output"></a>

<a id="transforms"></a>

<a id="case"></a>

<a id="naming-conventions"></a>

<a id="formatting"></a>

<a id="string-manipulation"></a>

<a id="line-operations"></a>

<a id="encoding--decoding"></a>

<a id="analysis"></a>

<a id="extraction--replacement"></a>

<a id="chaining"></a>

<a id="options-reference"></a>

## Usage

```bash
printf '%s\n' 'Hello World' | node index.js lower
node index.js sort-lines --unique --file input.txt
node index.js replace --find foo --with bar 'foo example'
node index.js wrap --width 60 --file input.txt --output wrapped.txt
```

`--output` writes the transformed result to a file. Chain separate invocations with pipes for multiple transformations.

[Command reference](docs/REFERENCE.md) covers arguments, modes and output controls.


<a id="what-it-is-not"></a>

## Behavior and limits

Naming and case conversions use simple rules and may not preserve every language or Unicode convention. Regex operations use JavaScript semantics and can be expensive on hostile patterns. Hash output is not encryption or password storage. Input is processed in memory; no large-file streaming guarantee is made.

## Development

Declared package scripts:

| Script | Command |
| --- | --- |
| `test` | `node --test` |

The smoke test syntax-checks the entrypoint; it does not exercise CLI behavior or integrations.

## Research

[Source review and claim ledger](docs/RESEARCH.md) records revision `fe3dfe94390a`, inspected files and verification gaps.

## License and attribution

Protected license and attribution files remain unchanged: [LICENSE](https://github.com/NickCirv/text-transform/blob/fe3dfe94390afe10c0da59a6c20bf1d1ec70e3be/LICENSE).

[Artwork credits](assets/nicholas-ashkar/CREDITS.md) · [Nicholas Ashkar — consulting](https://nicholashkar.com/#oxblood-contact)
