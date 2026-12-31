# One-Liner Scrape, Screenshot, and PDF

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Scrape content, take screenshots, or generate PDFs from any URL - without managing sessions, browsers, or cleanup yourself. You provide
a URL, you get back the result. The TestMu AI Browser SDK handles everything behind
the scenes.

This is useful when your agent needs data from a page but doesn't need to
interact with it beyond extraction.

## Scrape

Extract content from any webpage in your choice of format.

**Simplest form - just pass a URL:**

```typescript
const result = await client.scrape('https://example.com');
console.log(result.content);
```

**With options - control format, timing, and selectors:**

```typescript
const result = await client.scrape({
url: 'https://example.com',
format: 'markdown',     // 'html' | 'markdown' | 'text' | 'readability'
delay: 3000,             // Wait 3 seconds for JS-heavy pages
waitFor: '#content',     // Wait for this CSS selector before extracting
});
```

**Response:**

```typescript
interface ScrapeResponse {
title: string;           // Page title
content: string;         // Extracted content in requested format
url: string;             // The URL you passed in
markdown?: string;       // Set only for format: 'markdown'
html?: string;           // Raw HTML, set only for format: 'html'
metadata?: Record<string, string>; // Meta tags
}
```

**Choosing a format:**

| Format | What You Get | When To Use It |
|--------|-------------|----------------|
| `html` | Raw HTML of the page | When your agent needs to parse the DOM |
| `text` | Plain text, tags stripped | When you want minimal tokens for LLM input |
| `readability` | Text of the page's ``, `` or `.content` element, or of the whole body when it has none | When the page has an article you want to extract |
| `markdown` | In SDK 1.0.1, the page's visible text, the same as `text`, also returned in the `markdown` field. The SDK does not convert the HTML to Markdown | When your code reads the `markdown` field |

## Screenshot

Capture a visual snapshot of any webpage.

```typescript
// Simple: pass a URL string and get the image as a Buffer
const image = await client.screenshot('https://example.com');
fs.writeFileSync('screenshot.png', image);

// With options: get an object with the image in `data`
const result = await client.screenshot({
url: 'https://example.com',
fullPage: true,          // Capture entire scrollable page
format: 'jpeg',          // 'png' | 'jpeg' | 'webp'
quality: 80,             // JPEG quality (1-100), used only when format is 'jpeg'
delay: 2000,             // Wait before capturing
});
fs.writeFileSync('screenshot.jpg', result.data);
```

**Response:** a `Buffer` when you pass a URL string, and `{ data: Buffer, format: string, width: number, height: number }` when you pass options.

## PDF

Generate a PDF document from any webpage.

```typescript
// Simple: pass a URL string and get the PDF as a Buffer
const pdf = await client.pdf('https://example.com');
fs.writeFileSync('page.pdf', pdf);

// With options: get an object with the PDF in `data`
const result = await client.pdf({
url: 'https://example.com',
format: 'A4',            // 'A4' | 'Letter' | 'Legal'
landscape: false,
printBackground: true,
margin: { top: '1cm', right: '1cm', bottom: '1cm', left: '1cm' },
});
fs.writeFileSync('page.pdf', result.data);
```

**Response:** a `Buffer` when you pass a URL string, and `{ data: Buffer, pageCount: number }` when you pass options. In SDK 1.0.1 `pageCount` is always `1`: the SDK does not count the pages.

Called this way, `client.pdf()` runs in standalone mode, on a Chrome installed on your own machine. To create the PDF in a cloud session, see [Standalone vs Session Mode](#standalone-vs-session-mode).

## Standalone vs Session Mode

Quick Actions operate in two modes:

**Standalone mode (default).** The SDK creates a temporary headless browser
with stealth enabled, navigates to the URL, performs the operation, and closes
the browser. Fully automatic. No session management needed.

In standalone mode the browser is not a Browser Cloud session. The SDK starts
the Chrome that is installed on the machine running your script, which it finds
with `chrome-launcher`, and throws a `Chrome not found` error when there is
none. The run uses that machine's network and has no cloud video or logs.

**Session mode.** If your agent already has a session running and you want the
Quick Action to use that session's browser (with its cookies, tunnel, or
extensions), register the page first:

```typescript
const session = await client.sessions.create({ ... });
const browser = await client.puppeteer.connect(session);
const page = (await browser.pages())[0];

// Register the page for Quick Actions
client.quick.registerSessionPage(session.id, page);

// Now Quick Actions use the existing session
const result = await client.scrape({
url: 'https://example.com',
sessionId: session.id,
});
```

This is useful when the page requires authentication, a tunnel connection, or
specific extensions to access.

Session mode works only for a page you registered yourself. The SDK does not
register pages for you, so a Quick Action whose `sessionId` has no registered
page runs in standalone mode. Register a Puppeteer page: `registerSessionPage()`
takes a `puppeteer-core` `Page`. The Quick Action then navigates that page to
the `url` you pass.

To create a PDF in the cloud session, pass the same `sessionId` to
`client.pdf()`:

```typescript
const result = await client.pdf({
url: 'https://example.com',
sessionId: session.id,   // the page you registered above
format: 'A4',
});
fs.writeFileSync('page.pdf', result.data);
```

You can also call Puppeteer's or Playwright's own `page.pdf()` on a connected
session. See [Save a Page as PDF](/support/docs/connect-to-session/#save-a-page-as-pdf).
