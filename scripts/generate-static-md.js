/**
 * Generates a plain-Markdown copy of every doc for the "View as Markdown" /
 * "Copy page as Markdown for LLMs" feature (see CopyPageButton).
 *
 * For each source doc in /docs, this:
 *   1. Reads the YAML frontmatter to resolve the public slug.
 *   2. Strips frontmatter, MDX imports/exports, JSX/HTML tags and Docusaurus
 *      admonition fences to produce clean, LLM-friendly Markdown.
 *   3. Inserts an llms.txt blockquote directive after the H1 so AI agents can
 *      discover the site index.
 *   4. Writes the result to /static/docs/<slug>.md so it is served at
 *      <baseUrl>/docs/<slug>.md alongside the rendered page.
 *
 * The output files are gitignored and regenerated on every build (wired into
 * the `prestart` / `prebuild` npm scripts), so adding a new doc automatically
 * produces its Markdown export — no manual step required.
 *
 * Usage:
 *   node scripts/generate-static-md.js                 # all docs
 *   node scripts/generate-static-md.js docs/foo.md ... # only the given files
 */

const fs = require('fs');
const path = require('path');

const DOCS_DIR = path.join(__dirname, '..', 'docs');
const OUT_DIR = path.join(__dirname, '..', 'static', 'docs');

// llms.txt is served by this docs site under the /support/ baseUrl.
const LLMS_TXT_URL = 'https://www.testmuai.com/support/docs/llms.txt';

// Agent-facing directive inserted near the top of every generated Markdown file
// so LLMs/crawlers can discover the machine-readable index.
// Origin that host-less /support/docs/ links in the export are resolved against.
const SITE_ORIGIN = new URL(LLMS_TXT_URL).origin;

const MD_DIRECTIVE = `> For the full site index for AI agents, see [llms.txt](${LLMS_TXT_URL}).`;

/** Parse the leading `--- ... ---` YAML frontmatter block (shallow key: value). */
function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { data: {}, body: raw };

  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!kv) continue; // skip nested / list lines — we only need top-level keys
    let value = kv[2].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[kv[1]] = value;
  }
  return { data, body: raw.slice(match[0].length) };
}

/** Resolve the on-disk output name (matching the URL slug) for a doc. */
function resolveSlug(data, fileName) {
  const fileBase = fileName.replace(/\.mdx?$/, '');
  const base = data.slug || data.id || fileBase;
  const name = base
    .replace(/^\//, '')
    .replace(/\/$/, '')
    .split('/')
    .pop();
  // Root slugs (e.g. "/") collapse to an empty name — fall back to the filename.
  return name || fileBase;
}

/**
 * Remove `indent` from the start of every line of a fenced block that begins
 * with it. Lines indented less (or blank lines) are left as they are, so the
 * code's own relative indentation is preserved exactly.
 */
function dedentBy(block, indent) {
  if (!indent) return block;
  return block
    .split('\n')
    .map((line) => (line.startsWith(indent) ? line.slice(indent.length) : line.replace(/^[ \t]+$/, '')))
    .join('\n');
}

const BRAND_NAME = 'TestMu AI';
const BRAND_URL = 'https://testmuai.com';

/** Convert MDX/Docusaurus-flavoured Markdown into clean, portable Markdown. */
function toPlainMarkdown(body) {
  // 1. Shield fenced code blocks (with any leading indent) so later transforms
  //    never touch their content.
  //    A fence nested in a list is indented as a whole; remove only that shared
  //    prefix (the opening fence's indent) so YAML, Groovy, JSON, and Bash keep
  //    their own indentation and stay valid when copied from the export.
  const codeBlocks = [];
  //    Tilde fences (~~~) are shielded too: the CLI Reference uses them for
  //    syntax blocks whose `<name>` arguments the tag stripper would delete.
  body = body.replace(/^([ \t]*)(```|~~~)[\s\S]*?\2/gm, (block, fenceIndent) => {
    codeBlocks.push(dedentBy(block, fenceIndent));
    return `\u0000CODE${codeBlocks.length - 1}\u0000`;
  });

  // 1a. Shield inline code spans too: placeholders such as `<run-id>` or
  //     `rook report <run-id>` must survive the JSX/HTML tag stripping below.
  const inlineCode = [];
  body = body.replace(/(`+)(?!`)([^\n]*?[^`\n])\1(?!`)/g, (span) => {
    inlineCode.push(span);
    return `\u0000INLINE${inlineCode.length - 1}\u0000`;
  });

  // 1c. JSON-LD blocks use a self-closing <script dangerouslySetInnerHTML={{…}} />.
  //     Their payload can contain `>` (for example a YAML `>-` scalar), which ends
  //     the generic tag match early and leaks the JSON into the export.
  body = body.replace(
    /<script\b[\s\S]*?dangerouslySetInnerHTML=\{\{[\s\S]*?\}\)\s*\}\}\s*\/>/g,
    ''
  );

  // 1b. Remove HTML/MDX comments (code blocks are already shielded).
  body = body.replace(/<!--[\s\S]*?-->/g, '');

  // 2. Resolve inline brand components before any tag stripping so nested tags
  //    inside attributes (e.g. alt="... <BrandName /> ...") don't break parsing.
  body = body.replace(/<BrandName\s*\/>/g, BRAND_NAME);
  body = body.replace(/<BrandName\s*>[\s\S]*?<\/BrandName>/g, BRAND_NAME);
  body = body.replace(/\{`?\$\{BRAND_URL\}`?\}/g, BRAND_URL);
  body = body.replace(/\{BRAND_URL\}/g, BRAND_URL);

  // 3. Drop structural JSX/HTML blocks together with their content.
  body = body.replace(/<(script|style|head|nav)\b[\s\S]*?<\/\1>/gi, '');
  body = body.replace(/<(script|style|head|nav)\b[^>]*\/>/gi, '');

  // 4. Turn "card" components (multi-line, self-closing) into heading + text.
  body = body.replace(/<([A-Za-z][\w]*[Cc]ard)\b([\s\S]*?)\/>/g, (full, name, attrs) => {
    const heading =
      (attrs.match(/(?:heading|title|label)\s*=\s*"([^"]*)"/) || [])[1];
    const description =
      (attrs.match(/description\s*=\s*"([^"]*)"/) || [])[1];
    const parts = [];
    if (heading) parts.push(`### ${heading}`);
    if (description) parts.push(description);
    return parts.length ? `\n${parts.join('\n\n')}\n` : '';
  });

  // 4b. Keep each FAQ question, which lives in an attribute, as a heading.
  body = body.replace(/<FAQItem\s+question="([^"]*)"\s*>/g, '\n### $1\n');

  // 5. Remove MDX import/export statements.
  body = body.replace(/^[ \t]*import\s[\s\S]*?from\s+['"][^'"]+['"];?[ \t]*$/gm, '');
  body = body.replace(/^[ \t]*export\s+(?:default|const|function|let|var)\b.*$/gm, '');

  // 6. Flatten Docusaurus admonition fences (:::note Title ... :::).
  body = body.replace(/^[ \t]*:::[a-zA-Z]+[ \t]*(.*)$/gm, (m, title) =>
    title.trim() ? `**${title.trim()}**` : ''
  );
  body = body.replace(/^[ \t]*:::[ \t]*$/gm, '');

  // 7. Strip remaining JSX/HTML tags (incl. multi-line and JSX expression
  //    attributes such as onClick={() => ...} or style={{ ... }}), keeping the
  //    inner text. Iterate to a fixed point to unwind nested markup.
  const TAG = /<\/?[A-Za-z][A-Za-z0-9]*(?:"[^"]*"|'[^']*'|\{(?:[^{}]|\{[^{}]*\})*\}|[^"'{}>])*>/g;
  let prev;
  do {
    prev = body;
    body = body.replace(TAG, '');
  } while (body !== prev);
  // Safety net for any malformed tag the structured pass could not match.
  body = body.replace(/<\/?[A-Za-z][\s\S]*?>/g, '');

  // 8. Drop images (local screenshot paths don't resolve in a standalone file)
  //    but keep real Markdown links intact for portable, faithful output.
  body = body.replace(/!\[[^\]]*\]\([^)]*\)/g, '');
  body = body.replace(/\[\s*\]\([^)]*\)/g, ''); // links emptied by image removal
  // Remove list markers left empty once their only content (an image) is gone.
  body = body.replace(/^[ \t]*[-*+][ \t]*$/gm, '');
  body = body.replace(/^[ \t]*\d+[.)][ \t]*$/gm, '');

  // Static downloads use Docusaurus' pathname:// escape to avoid route rewriting.
  // Plain Markdown readers need an ordinary path, not that framework protocol.
  body = body.replace(/\]\(pathname:\/\/(\/[^)]+)\)/g, ']($1)');

  // 8b. Site links are written host-less (/support/docs/<slug>/, /support/resources/...) so Docusaurus can
  //     check them. A reader of the standalone export has no site to resolve them
  //     against, so give each one its host.
  body = body.replace(/\]\((\/support\/[^)\s]*)\)/g, `](${SITE_ORIGIN}$1)`);

  // 9. Remove standalone thematic-break lines (redundant under ATX headings).
  body = body.replace(/^[ \t]*([-*_])(?:[ \t]*\1){2,}[ \t]*$/gm, '');

  // 9b. Prose may spell placeholders as HTML entities (`&lt;id&gt;`), which MDX
  //     renders as `<id>`. Decode them now that tag stripping is finished.
  body = body
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');

  // 10. Restore the shielded inline code, then the fenced code blocks.
  body = body.replace(/\u0000INLINE(\d+)\u0000/g, (m, i) => inlineCode[Number(i)]);
  body = body.replace(/\u0000CODE(\d+)\u0000/g, (m, i) => codeBlocks[Number(i)]);

  // 11. Tidy whitespace.
  return (
    body
      .replace(/[ \t]+$/gm, '')
      .replace(/\n{3,}/g, '\n\n')
      .trim() + '\n'
  );
}

/**
 * Insert the llms.txt directive as a blockquote just after the leading H1
 * heading (or at the very top if the document has no heading).
 * Idempotent: updates an existing directive instead of duplicating it.
 */
function insertLlmsDirective(markdown) {
  const directivePattern =
    /^>\s*For the full site index for AI agents, see \[llms\.txt\]\([^)]+\)\.\s*$/m;
  if (directivePattern.test(markdown)) {
    return markdown.replace(directivePattern, MD_DIRECTIVE);
  }

  const lines = markdown.split('\n');
  const headingIdx = lines.findIndex((l) => /^#\s/.test(l));
  if (headingIdx === -1) {
    return `${MD_DIRECTIVE}\n\n${markdown}`;
  }
  const before = lines.slice(0, headingIdx + 1);
  const after = lines.slice(headingIdx + 1);
  while (after.length && after[0].trim() === '') after.shift();
  return [...before, '', MD_DIRECTIVE, '', ...after].join('\n');
}

function generateForFile(absPath) {
  const raw = fs.readFileSync(absPath, 'utf8').replace(/^\uFEFF/, '');
  const { data, body } = parseFrontmatter(raw);

  if (String(data.draft).toLowerCase() === 'true') return null; // skip drafts

  const slug = resolveSlug(data, path.basename(absPath));
  let markdown = toPlainMarkdown(body);

  // Prepend the frontmatter title as an H1 when the body has no top-level heading.
  const firstLine = markdown.split('\n').find((l) => l.trim()) || '';
  if (data.title && !/^#\s/.test(firstLine)) {
    markdown = `# ${data.title}\n\n${markdown}`;
  }

  markdown = insertLlmsDirective(markdown);

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, `${slug}.md`), markdown, 'utf8');
  return slug;
}

function main() {
  const args = process.argv.slice(2);
  const targets = args.length
    ? args.map((p) => path.resolve(p))
    : fs
        .readdirSync(DOCS_DIR)
        .filter((f) => /\.mdx?$/.test(f))
        .map((f) => path.join(DOCS_DIR, f));

  let count = 0;
  const seen = new Map();

  for (const file of targets) {
    if (!fs.existsSync(file)) {
      console.warn(`⚠️  Skipped missing file: ${file}`);
      continue;
    }
    const slug = generateForFile(file);
    if (!slug) continue;
    if (seen.has(slug)) {
      console.warn(
        `⚠️  Duplicate slug "${slug}" — ${path.basename(file)} overwrote ${seen.get(slug)}`
      );
    }
    seen.set(slug, path.basename(file));
    count++;
  }

  console.log(`✅ Generated ${count} static Markdown file(s) in static/docs/.`);
}

main();
