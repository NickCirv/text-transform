![text-transform — 32 text operations in one CLI: case, encode, hash, sort, extract, and more](assets/banner.png)

<div align="center">

**32 text transforms from the command line. Zero dependencies — built-in Node.js modules only.**

![license](https://img.shields.io/badge/license-MIT-blue?labelColor=0B0A09)
![dependencies](https://img.shields.io/badge/dependencies-0-brightgreen?labelColor=0B0A09)
![node](https://img.shields.io/badge/node-%3E%3D18-brightgreen?labelColor=0B0A09)
![transforms](https://img.shields.io/badge/transforms-32-8B92F6?labelColor=0B0A09)

</div>

---

`text-transform` is a zero-dependency CLI for everyday text wrangling — case conversion, naming conventions, encoding/decoding, hashing, line operations, and regex extract/replace. Pipe it, chain it, or run it against a file. Both `text-transform` and the short alias `tx` are available.

```
$ echo "Hello World!" | tx slug
hello-world

$ tx camel "user profile settings"
userProfileSettings

$ tx hash --algo sha256 "my secret"
2bb80d537b1da3e38bd30361aa855686bde0eacd7162fef6a25fe97bf527a25b

$ tx count "the quick brown fox"
Characters : 19
Words      : 4
Lines      : 1
Bytes      : 19
```

## Install

No npm account needed — run straight from GitHub:

```bash
npx github:NickCirv/text-transform
```

Or install globally for the `tx` short alias:

```bash
npm install -g github:NickCirv/text-transform
```

## Usage

```bash
text-transform <transform> [input] [options]
echo "text" | tx <transform>
tx <transform> --file input.txt
```

### Input sources

| Method | Example |
|--------|---------|
| Inline argument | `tx upper "hello world"` |
| Pipe / stdin | `echo "hello" \| tx upper` |
| File | `tx upper --file input.txt` |

### Output

Output goes to stdout by default. Use `--output <path>` to write to a file:

```bash
tx wrap --width 60 --file long.txt --output wrapped.txt
```

---

## Transforms

### Case

| Transform | Description | Example |
|-----------|-------------|---------|
| `upper` | UPPERCASE | `tx upper "hello"` → `HELLO` |
| `lower` | lowercase | `tx lower "HELLO"` → `hello` |
| `title` | Title Case | `tx title "the quick brown fox"` → `The Quick Brown Fox` |
| `sentence` | Sentence case | `tx sentence "HELLO WORLD"` → `Hello world` |

### Naming conventions

| Transform | Description | Example |
|-----------|-------------|---------|
| `slug` | URL-friendly slug | `tx slug "Hello World!"` → `hello-world` |
| `camel` | camelCase | `tx camel "hello world"` → `helloWorld` |
| `pascal` | PascalCase | `tx pascal "hello world"` → `HelloWorld` |
| `snake` | snake_case | `tx snake "Hello World"` → `hello_world` |
| `kebab` | kebab-case | `tx kebab "Hello World"` → `hello-world` |
| `const` | CONST_CASE | `tx const "hello world"` → `HELLO_WORLD` |

### Formatting

```bash
tx truncate --length 20 "This is a very long string"
# → This is a very lo...

tx pad --width 20 --align center "hi"
# →          hi

tx pad --width 20 --align right --char "." "hi"
# → ..................hi

tx wrap --width 40 "The quick brown fox jumped over the lazy dog near the river"
# → The quick brown fox jumped over the
# → lazy dog near the river

tx trim "   hello world   "
# → hello world

tx collapse "too   many    spaces"
# → too many spaces
```

### String manipulation

```bash
tx reverse "hello"
# → olleh

tx reverse-lines "line1
line2
line3"
# → line3
# → line2
# → line1
```

### Line operations

```bash
printf "banana\napple\ncherry\napple" | tx sort-lines
printf "banana\napple\ncherry\napple" | tx sort-lines --unique
printf "banana\napple\ncherry\napple" | tx sort-lines --reverse
tx sort-lines --numeric "10\n2\n20\n1"

printf "apple\nbanana\napple\ncherry" | tx dedupe-lines

tx lines 2-4 --file input.txt
```

### Encoding / decoding

```bash
tx base64 "hello world"           # → aGVsbG8gd29ybGQ=
tx base64 --decode "aGVsbG8gd29ybGQ="  # → hello world

tx hex "hello"                    # → 68656c6c6f
tx hex --decode "68656c6c6f"      # → hello

tx url-encode "hello world & foo=bar"   # → hello%20world%20%26%20foo%3Dbar
tx url-decode "hello%20world"           # → hello world

tx html-encode '<script>alert("xss")</script>'
# → &lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;

tx json-escape 'say "hello" and use \backslash'
# → say \"hello\" and use \\backslash
```

### Analysis

```bash
tx count "hello world"
# → Characters : 11
# → Words      : 2
# → Lines      : 1
# → Bytes      : 11

tx hash "my text"                  # sha256 by default
tx hash --algo md5 "my text"
tx hash --algo sha1 "my text"
tx hash --algo sha512 "my text"
```

### Extraction / replacement

```bash
tx extract --regex "[0-9]+" "abc123def456ghi789"
# → 123
# → 456
# → 789

tx replace --find "foo" --with "bar" "foo and foo again"
# → bar and bar again

tx lines 2-4 --file input.txt
# → (lines 2 through 4)
```

---

## Chaining

```bash
echo "  Hello   World  " | tx trim | tx slug
# → hello-world

cat file.txt | tx sort-lines --unique | tx upper
```

---

## Options reference

| Option | Description |
|--------|-------------|
| `--file <path>` | Read input from file |
| `--output <path>` | Write output to file |
| `--length <n>` | Used by `truncate` |
| `--ellipsis <str>` | Used by `truncate` (default: `...`) |
| `--width <n>` | Used by `pad` and `wrap` |
| `--char <c>` | Used by `pad` (default: space) |
| `--align left\|right\|center` | Used by `pad` (default: `left`) |
| `--numeric` | Flag for `sort-lines` |
| `--reverse` | Flag for `sort-lines` |
| `--unique` | Flag for `sort-lines` |
| `--decode` | Flag for `base64`, `hex` |
| `--algo <alg>` | Used by `hash` (md5/sha1/sha256/sha512) |
| `--regex <pat>` | Used by `extract` |
| `--find <pat>` | Used by `replace` |
| `--with <str>` | Used by `replace` |
| `--help, -h` | Show help |
| `--version, -v` | Show version |

---

## What it is NOT

- **Not a string library.** This is a CLI tool — for programmatic use in Node.js, pull in a dedicated string library.
- **Not a streaming processor.** Input is read fully into memory before transforming; not suited for multi-GB files.
- **Not a templating engine.** Transforms operate on plain text with no variable substitution or logic branching.

---

<div align="center">
<sub>Zero dependencies · Node 18+ · MIT · by <a href="https://github.com/NickCirv">NickCirv</a></sub>
</div>
