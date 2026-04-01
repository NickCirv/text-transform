![Banner](banner.svg)

# text-transform

Swiss-army knife for text transformations from the command line. Zero external dependencies — built-in Node.js modules only.

```
echo "Hello World" | tx slug
# → hello-world
```

## Install

```bash
npm install -g text-transform
```

Or run without installing:

```bash
npx text-transform upper "hello world"
```

## Usage

```
text-transform <transform> [input] [options]
echo "text" | tx <transform>
```

Both `text-transform` and `tx` (short alias) are available after install.

### Input Sources

| Method | Example |
|--------|---------|
| Inline argument | `tx upper "hello world"` |
| Pipe / stdin | `echo "hello" \| tx upper` |
| File | `tx upper --file input.txt` |

### Output

By default, output goes to stdout. Use `--output <path>` to write to a file:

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

### Naming Conventions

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

tx truncate --length 20 --ellipsis " [more]" "This is a very long string"
# → This is a  [more]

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

### String Manipulation

```bash
tx reverse "hello"
# → olleh

tx reverse-lines "line1\nline2\nline3"
# → line3
# → line2
# → line1
```

### Line Operations

```bash
printf "banana\napple\ncherry\napple" | tx sort-lines
# → apple
# → apple
# → banana
# → cherry

printf "banana\napple\ncherry\napple" | tx sort-lines --unique
# → apple
# → banana
# → cherry

printf "banana\napple\ncherry\napple" | tx sort-lines --reverse
# → cherry
# → banana
# → apple
# → apple

tx sort-lines --numeric "10\n2\n20\n1"
# → 1
# → 2
# → 10
# → 20

printf "apple\nbanana\napple\ncherry" | tx dedupe-lines
# → apple
# → banana
# → cherry

tx lines 2-4 --file input.txt
# → (lines 2 through 4)
```

### Encoding / Decoding

```bash
tx base64 "hello world"
# → aGVsbG8gd29ybGQ=

tx base64 --decode "aGVsbG8gd29ybGQ="
# → hello world

tx hex "hello"
# → 68656c6c6f

tx hex --decode "68656c6c6f"
# → hello

tx url-encode "hello world & foo=bar"
# → hello%20world%20%26%20foo%3Dbar

tx url-decode "hello%20world"
# → hello world

tx html-encode '<script>alert("xss")</script>'
# → &lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;

tx html-decode "&lt;b&gt;bold&lt;/b&gt;"
# → <b>bold</b>

tx json-escape 'say "hello" and use \backslash'
# → say \"hello\" and use \\backslash

tx json-unescape 'say \"hello\"'
# → say "hello"
```

### Analysis

```bash
tx count "hello world"
# → Characters : 11
# → Words      : 2
# → Lines      : 1
# → Bytes      : 11

tx hash "my text"
# → (sha256 by default)

tx hash --algo md5 "my text"
tx hash --algo sha1 "my text"
tx hash --algo sha512 "my text"
```

### Extraction / Replacement

```bash
tx extract --regex "[0-9]+" "abc123def456ghi789"
# → 123
# → 456
# → 789

tx replace --find "foo" --with "bar" "foo and foo again"
# → bar and bar again

tx replace --find "\b\w{4}\b" --with "****" "four word five letter"
# → **** word five ******
```

---

## Chaining (shell pipes)

```bash
echo "  Hello   World  " | tx trim | tx slug
# → hello-world

cat file.txt | tx sort-lines --unique | tx upper
```

---

## Options Reference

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

## Security

- Zero external npm dependencies — built-in Node.js modules only (`crypto`, `fs`, `path`, `readline`, `buffer`)
- No shell execution — pure JavaScript string processing
- All crypto via Node.js `crypto` module (`createHash`)
- Regex patterns are user-supplied — validate patterns for your use case

## Requirements

- Node.js >= 18

## License

MIT
