#!/usr/bin/env node
import { createHash } from 'crypto';
import { readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';
import { createInterface } from 'readline';

const VERSION = '1.0.0';

const HELP = `
text-transform v${VERSION} — Swiss-army knife for text transformations
Zero dependencies. Built-in modules only.

USAGE
  text-transform <transform> [input] [options]
  echo "text" | text-transform <transform>
  tx <transform> [input] [options]

OPTIONS
  --file <path>      Read input from file
  --output <path>    Write output to file instead of stdout
  --help, -h         Show help
  --version, -v      Show version

TRANSFORMS

  Case
    upper              UPPERCASE
    lower              lowercase
    title              Title Case
    sentence           Sentence case

  Naming Conventions
    slug               url-friendly-slug
    camel              camelCase
    pascal             PascalCase
    snake              snake_case
    kebab              kebab-case
    const              CONST_CASE

  Formatting
    truncate           Truncate text
      --length <n>     Max length (default: 80)
      --ellipsis <str> Ellipsis string (default: "...")
    pad                Pad/align text
      --width <n>      Target width (default: 80)
      --char <c>       Pad character (default: " ")
      --align <dir>    left|right|center (default: left)
    wrap               Word-wrap text
      --width <n>      Max line width (default: 80)
    trim               Trim leading/trailing whitespace
    collapse           Collapse multiple spaces to one

  String Manipulation
    reverse            Reverse string characters
    reverse-lines      Reverse line order

  Line Operations
    sort-lines         Sort lines alphabetically
      --numeric        Numeric sort
      --reverse        Reverse sort order
      --unique         Remove duplicates during sort
    dedupe-lines       Remove duplicate lines

  Encoding / Decoding
    base64             Encode to base64
      --decode         Decode from base64
    hex                Encode to hexadecimal
      --decode         Decode from hexadecimal
    url-encode         Percent-encode URL characters
    url-decode         Decode percent-encoded URL
    html-encode        Encode HTML entities
    html-decode        Decode HTML entities
    json-escape        Escape string for JSON
    json-unescape      Unescape JSON string

  Analysis
    count              Count chars, words, lines, bytes
    hash               Hash the text
      --algo <alg>     md5|sha1|sha256|sha512 (default: sha256)

  Extraction / Replacement
    extract            Extract regex matches
      --regex <pat>    Regex pattern (required)
    replace            Regex find/replace
      --find <pat>     Find pattern (required)
      --with <str>     Replacement string (default: "")
    lines <n>-<m>      Extract line range (e.g. lines 2-5)

EXAMPLES
  text-transform upper "hello world"
  echo "Hello World" | tx slug
  tx truncate --length 20 "This is a long string"
  tx hash --algo sha256 "my secret"
  tx base64 "encode me"
  tx base64 --decode "ZW5jb2RlIG1l"
  tx replace --find "\\bfoo\\b" --with "bar" "foo fighters"
  tx extract --regex "[0-9]+" "abc123def456"
  tx sort-lines --unique --reverse --file input.txt
  tx lines 2-5 --file input.txt
  tx wrap --width 60 --file longtext.txt --output wrapped.txt
`;

// Transforms

function transformUpper(text) {
  return text.toUpperCase();
}

function transformLower(text) {
  return text.toLowerCase();
}

function transformTitle(text) {
  return text.replace(/\w\S*/g, (word) =>
    word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
  );
}

function transformSentence(text) {
  return text
    .split(/([.!?]\s+)/)
    .map((part, i) => {
      if (i % 2 === 0 && part.length > 0) {
        return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
      }
      return part;
    })
    .join('');
}

function transformSlug(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/[\s]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function toWords(text) {
  return text
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1_$2')
    .replace(/([a-z\d])([A-Z])/g, '$1_$2')
    .replace(/[-\s]+/g, '_')
    .split(/[_\s-]+/)
    .filter(Boolean);
}

function transformCamel(text) {
  const words = toWords(text);
  return words
    .map((w, i) =>
      i === 0
        ? w.toLowerCase()
        : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
    )
    .join('');
}

function transformPascal(text) {
  return toWords(text)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join('');
}

function transformSnake(text) {
  return toWords(text).map((w) => w.toLowerCase()).join('_');
}

function transformKebab(text) {
  return toWords(text).map((w) => w.toLowerCase()).join('-');
}

function transformConst(text) {
  return toWords(text).map((w) => w.toUpperCase()).join('_');
}

function transformTruncate(text, opts) {
  const len = parseInt(opts.length || '80', 10);
  const ellipsis = opts.ellipsis || '...';
  if (text.length <= len) return text;
  const cutAt = len - ellipsis.length;
  if (cutAt <= 0) return ellipsis.slice(0, len);
  return text.slice(0, cutAt) + ellipsis;
}

function transformPad(text, opts) {
  const width = parseInt(opts.width || '80', 10);
  const char = (opts.char || ' ').charAt(0) || ' ';
  const align = opts.align || 'left';
  const len = text.length;
  if (len >= width) return text;
  const total = width - len;
  if (align === 'right') {
    return char.repeat(total) + text;
  }
  if (align === 'center') {
    const left = Math.floor(total / 2);
    const right = total - left;
    return char.repeat(left) + text + char.repeat(right);
  }
  return text + char.repeat(total);
}

function transformWrap(text, opts) {
  const width = parseInt(opts.width || '80', 10);
  const lines = text.split('\n');
  return lines
    .map((line) => {
      if (line.length <= width) return line;
      const words = line.split(' ');
      const result = [];
      let current = '';
      for (const word of words) {
        if (!current) {
          current = word;
        } else if (current.length + 1 + word.length <= width) {
          current += ' ' + word;
        } else {
          result.push(current);
          current = word;
        }
      }
      if (current) result.push(current);
      return result.join('\n');
    })
    .join('\n');
}

function transformTrim(text) {
  return text
    .split('\n')
    .map((line) => line.trim())
    .join('\n')
    .trim();
}

function transformCollapse(text) {
  return text.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
}

function transformReverse(text) {
  return [...text].reverse().join('');
}

function transformReverseLines(text) {
  return text.split('\n').reverse().join('\n');
}

function transformSortLines(text, opts) {
  let lines = text.split('\n');
  const numeric = opts.numeric !== undefined;
  const reverse = opts.reverse !== undefined;
  const unique = opts.unique !== undefined;

  if (unique) {
    lines = [...new Set(lines)];
  }

  lines.sort((a, b) => {
    if (numeric) {
      const na = parseFloat(a);
      const nb = parseFloat(b);
      if (!isNaN(na) && !isNaN(nb)) return na - nb;
    }
    return a.localeCompare(b);
  });

  if (reverse) lines.reverse();
  return lines.join('\n');
}

function transformDedupeLines(text) {
  const seen = new Set();
  return text
    .split('\n')
    .filter((line) => {
      if (seen.has(line)) return false;
      seen.add(line);
      return true;
    })
    .join('\n');
}

function transformBase64(text, opts) {
  if (opts.decode !== undefined) {
    return Buffer.from(text.trim(), 'base64').toString('utf8');
  }
  return Buffer.from(text, 'utf8').toString('base64');
}

function transformHex(text, opts) {
  if (opts.decode !== undefined) {
    return Buffer.from(text.trim().replace(/\s/g, ''), 'hex').toString('utf8');
  }
  return Buffer.from(text, 'utf8').toString('hex');
}

function transformUrlEncode(text) {
  return encodeURIComponent(text);
}

function transformUrlDecode(text) {
  return decodeURIComponent(text);
}

const HTML_ENTITIES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};
const HTML_ENTITIES_REVERSE = Object.fromEntries(
  Object.entries(HTML_ENTITIES).map(([k, v]) => [v, k])
);

function transformHtmlEncode(text) {
  return text.replace(/[&<>"']/g, (ch) => HTML_ENTITIES[ch]);
}

function transformHtmlDecode(text) {
  return text.replace(
    /&(?:amp|lt|gt|quot|#39);/g,
    (entity) => HTML_ENTITIES_REVERSE[entity] || entity
  );
}

function transformJsonEscape(text) {
  return JSON.stringify(text).slice(1, -1);
}

function transformJsonUnescape(text) {
  try {
    return JSON.parse('"' + text + '"');
  } catch {
    throw new Error('Invalid JSON-escaped string');
  }
}

function transformCount(text) {
  const chars = text.length;
  const bytes = Buffer.byteLength(text, 'utf8');
  const lines = text.split('\n').length;
  const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
  return [
    'Characters : ' + chars,
    'Words      : ' + words,
    'Lines      : ' + lines,
    'Bytes      : ' + bytes,
  ].join('\n');
}

function transformHash(text, opts) {
  const algo = opts.algo || 'sha256';
  const supported = ['md5', 'sha1', 'sha256', 'sha512'];
  if (!supported.includes(algo)) {
    throw new Error('Unsupported hash algorithm: ' + algo + '. Use: ' + supported.join(', '));
  }
  return createHash(algo).update(text, 'utf8').digest('hex');
}

function transformExtract(text, opts) {
  if (!opts.regex) throw new Error('--regex <pattern> is required for extract');
  const pattern = new RegExp(opts.regex, 'g');
  const matches = [];
  let m;
  while ((m = pattern.exec(text)) !== null) {
    matches.push(m[0]);
  }
  return matches.join('\n');
}

function transformReplace(text, opts) {
  if (!opts.find) throw new Error('--find <pattern> is required for replace');
  const replacement = opts.with || '';
  const pattern = new RegExp(opts.find, 'g');
  return text.replace(pattern, replacement);
}

function transformLines(text, range) {
  const match = range.match(/^(\d+)-(\d+)$/);
  if (!match) throw new Error('Invalid line range: "' + range + '". Use format: 2-5');
  const start = parseInt(match[1], 10);
  const end = parseInt(match[2], 10);
  if (start < 1) throw new Error('Line range start must be >= 1');
  if (end < start) throw new Error('Line range end must be >= start');
  const lines = text.split('\n');
  return lines.slice(start - 1, end).join('\n');
}

// Arg parsing

function parseArgs(argv) {
  const args = argv.slice(2);
  const opts = {};
  const positional = [];
  let i = 0;

  while (i < args.length) {
    const arg = args[i];
    if (arg === '--help' || arg === '-h') {
      opts.help = true;
    } else if (arg === '--version' || arg === '-v') {
      opts.version = true;
    } else if (arg.startsWith('--')) {
      const key = arg.slice(2);
      const next = args[i + 1];
      if (next !== undefined && !next.startsWith('--')) {
        opts[key] = next;
        i++;
      } else {
        opts[key] = true;
      }
    } else {
      positional.push(arg);
    }
    i++;
  }

  return { opts, positional };
}

// I/O helpers

function readStdin() {
  return new Promise((resolve) => {
    const rl = createInterface({ input: process.stdin });
    const chunks = [];
    rl.on('line', (line) => chunks.push(line));
    rl.on('close', () => resolve(chunks.join('\n')));
  });
}

function readInput(opts, positional, afterTransform) {
  if (opts.file) {
    const filePath = resolve(opts.file);
    return Promise.resolve(readFileSync(filePath, 'utf8'));
  }
  if (positional.length > afterTransform) {
    return Promise.resolve(positional.slice(afterTransform).join(' '));
  }
  return readStdin();
}

function writeOutput(text, opts) {
  if (opts.output) {
    writeFileSync(resolve(opts.output), text, 'utf8');
    process.stderr.write('Written to ' + opts.output + '\n');
  } else {
    process.stdout.write(text + '\n');
  }
}

// Main

async function main() {
  const { opts, positional } = parseArgs(process.argv);

  if (opts.version) {
    process.stdout.write('text-transform v' + VERSION + '\n');
    process.exit(0);
  }

  if (opts.help || positional.length === 0) {
    process.stdout.write(HELP);
    process.exit(0);
  }

  const transform = positional[0].toLowerCase();

  if (transform === 'lines') {
    const range = positional[1];
    if (!range) {
      process.stderr.write('Error: lines requires a range argument, e.g. lines 2-5\n');
      process.exit(1);
    }
    const input = await readInput(opts, positional, 2);
    const output = transformLines(input, range);
    writeOutput(output, opts);
    return;
  }

  const input = await readInput(opts, positional, 1);

  let output;
  try {
    switch (transform) {
      case 'upper':          output = transformUpper(input); break;
      case 'lower':          output = transformLower(input); break;
      case 'title':          output = transformTitle(input); break;
      case 'sentence':       output = transformSentence(input); break;
      case 'slug':           output = transformSlug(input); break;
      case 'camel':          output = transformCamel(input); break;
      case 'pascal':         output = transformPascal(input); break;
      case 'snake':          output = transformSnake(input); break;
      case 'kebab':          output = transformKebab(input); break;
      case 'const':          output = transformConst(input); break;
      case 'truncate':       output = transformTruncate(input, opts); break;
      case 'pad':            output = transformPad(input, opts); break;
      case 'wrap':           output = transformWrap(input, opts); break;
      case 'trim':           output = transformTrim(input); break;
      case 'collapse':       output = transformCollapse(input); break;
      case 'reverse':        output = transformReverse(input); break;
      case 'reverse-lines':  output = transformReverseLines(input); break;
      case 'sort-lines':     output = transformSortLines(input, opts); break;
      case 'dedupe-lines':   output = transformDedupeLines(input); break;
      case 'base64':         output = transformBase64(input, opts); break;
      case 'hex':            output = transformHex(input, opts); break;
      case 'url-encode':     output = transformUrlEncode(input); break;
      case 'url-decode':     output = transformUrlDecode(input); break;
      case 'html-encode':    output = transformHtmlEncode(input); break;
      case 'html-decode':    output = transformHtmlDecode(input); break;
      case 'json-escape':    output = transformJsonEscape(input); break;
      case 'json-unescape':  output = transformJsonUnescape(input); break;
      case 'count':          output = transformCount(input); break;
      case 'hash':           output = transformHash(input, opts); break;
      case 'extract':        output = transformExtract(input, opts); break;
      case 'replace':        output = transformReplace(input, opts); break;
      default:
        process.stderr.write('Unknown transform: "' + transform + '"\nRun text-transform --help for a list of transforms.\n');
        process.exit(1);
    }
  } catch (err) {
    process.stderr.write('Error: ' + err.message + '\n');
    process.exit(1);
  }

  writeOutput(output, opts);
}

main().catch((err) => {
  process.stderr.write('Fatal: ' + err.message + '\n');
  process.exit(1);
});
