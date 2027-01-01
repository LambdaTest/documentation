---
id: browser-cloud-connect
title: Connect to a Session - TestMu AI Browser Cloud
hide_title: true
sidebar_label: Connect to a Session
description: Drive TestMu AI Browser Cloud sessions using Puppeteer, Playwright, or Selenium.
keywords:
  - browser cloud connect
  - puppeteer cloud browser
  - playwright cloud browser
  - selenium cloud browser
  - browser automation adapter
url: https://www.testmuai.com/support/docs/connect-to-session/
site_name: TestMu AI
slug: connect-to-session/
canonical: https://www.testmuai.com/support/docs/connect-to-session/
---

import BrandName, { BRAND_URL } from '@site/src/component/BrandName';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import VerifiedTag from '@site/src/component/verifiedTag';


<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/connect-to-session/"
    },
    "headline": "Connect to a Session - TestMu AI Browser Cloud",
    "description": "Drive TestMu AI Browser Cloud sessions using Puppeteer, Playwright, or Selenium.",
    "url": "https://www.testmuai.com/support/docs/connect-to-session/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Browser Cloud",
    "keywords": [
      "browser cloud connect",
      "puppeteer cloud browser",
      "playwright cloud browser"
    ],
    "proficiencyLevel": "Beginner",
    "dependencies": "TestMu AI Browser SDK installed - Run npm install @testmuai/browser-cloud if you have not already.; Session credentials configured - Set your LT_USERNAME and LT_ACCESS_KEY environment variables.; Quickstart completed - If this is your first time using TestMu AI Browser Cloud, launch your first session first..",
    "author": {
      "@type": "Organization",
      "@id": "https://www.testmuai.com/#organization",
      "name": "TestMu AI",
      "url": "https://www.testmuai.com/"
    },
    "publisher": {
      "@type": "Organization",
      "@id": "https://www.testmuai.com/#organization",
      "name": "TestMu AI",
      "alternateName": [
        "TestMuAI",
        "TestMu",
        "LambdaTest"
      ],
      "url": "https://www.testmuai.com/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.testmuai.com/logo.png"
      },
      "sameAs": [
        "https://www.linkedin.com/company/testmu-ai/",
        "https://x.com/testmuai",
        "https://www.youtube.com/@TestMuAI"
      ]
    },
    "hasPart": [
      {
        "@type": "SoftwareSourceCode",
        "name": "Puppeteer",
        "codeSampleType": "code snippet",
        "programmingLanguage": "TypeScript",
        "text": "import { Browser } from '@testmuai/browser-cloud';\n\nconst client = new Browser();\n\n// 1. Create a cloud session\nconst session = await client.sessions.create({\n    adapter: 'puppeteer',\n    lambdatestOptions: {\n        build: 'My Agent',\n        name: 'Puppeteer Session',\n        'LT:Options': {\n            username: process.env.LT_USERNAME,\n            accessKey: process.env.LT_ACCESS_KEY,\n        }\n    }\n});\n\n// 2. Connect - returns a standard Puppeteer Browser object\nconst browser = await client.puppeteer.connect(session);\nconst page = (await browser.pages())[0];\n\n// 3. Use Puppeteer as normal\nawait page.goto('https://example.com');\nawait page.screenshot({ path: 'screenshot.png' });\n\n// 4. Clean up\nawait browser.close();\nawait client.sessions.release(session.id);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Playwright",
        "codeSampleType": "code snippet",
        "programmingLanguage": "TypeScript",
        "text": "import { Browser } from '@testmuai/browser-cloud';\n\nconst client = new Browser();\n\nconst session = await client.sessions.create({\n    adapter: 'playwright',\n    lambdatestOptions: {\n        build: 'My Agent',\n        name: 'Playwright Session',\n        'LT:Options': {\n            username: process.env.LT_USERNAME,\n            accessKey: process.env.LT_ACCESS_KEY,\n        }\n    }\n});\n\n// Returns browser, context, AND page - all three ready to use\nconst { browser, context, page } = await client.playwright.connect(session);\n\nawait page.goto('https://example.com');\nawait page.screenshot({ path: 'screenshot.png' });\n\nawait browser.close();\nawait client.sessions.release(session.id);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Selenium",
        "codeSampleType": "code snippet",
        "programmingLanguage": "TypeScript",
        "text": "import { Browser } from '@testmuai/browser-cloud';\n\nconst client = new Browser();\n\nconst session = await client.sessions.create({\n    adapter: 'selenium',\n    lambdatestOptions: {\n        build: 'My Agent',\n        name: 'Selenium Session',\n        'LT:Options': {\n            username: process.env.LT_USERNAME,\n            accessKey: process.env.LT_ACCESS_KEY,\n        }\n    }\n});\n\n// Returns a standard Selenium WebDriver\nconst driver = await client.selenium.connect(session);\n\nawait driver.get('https://example.com');\nconst title = await driver.getTitle();\nconsole.log('Title:', title);\n\nawait driver.quit();\nawait client.sessions.release(session.id);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Adding Session Features",
        "codeSampleType": "code snippet",
        "programmingLanguage": "TypeScript",
        "text": "const session = await client.sessions.create({\n    adapter: 'puppeteer',   // or 'playwright' or 'selenium'\n    stealthConfig: {                   // Anti-bot detection\n        humanizeInteractions: true,\n        randomizeUserAgent: true,\n    },\n    profileId: 'my-app-login',         // Persist auth state\n    tunnel: true,                      // Access localhost\n    timeout: 600000,                   // 10-minute timeout\n    lambdatestOptions: { ... }\n});"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "with proper error handling",
        "codeSampleType": "code snippet",
        "programmingLanguage": "TypeScript",
        "text": "import { Browser } from '@testmuai/browser-cloud';\n\nconst client = new Browser();\n\nasync function main() {\n    const session = await client.sessions.create({\n        adapter: 'puppeteer',\n        lambdatestOptions: {\n            build: 'Agent Scripts',\n            name: 'Scrape Example',\n            'LT:Options': {\n                username: process.env.LT_USERNAME,\n                accessKey: process.env.LT_ACCESS_KEY,\n            }\n        }\n    });\n\n    console.log(`View session: ${session.sessionViewerUrl}`);\n\n    try {\n        const browser = await client.puppeteer.connect(session);\n        const page = (await browser.pages())[0];\n\n        await page.goto('https://news.ycombinator.com');\n        const title = await page.title();\n        console.log('Page title:', title);\n\n        await browser.close();\n    } finally {\n        await client.sessions.release(session.id);\n    }\n}\n\nmain().catch(console.error);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "with proper error handling",
        "codeSampleType": "code snippet",
        "programmingLanguage": "TypeScript",
        "text": "import { Browser } from '@testmuai/browser-cloud';\n\nconst client = new Browser();\n\nasync function main() {\n    const session = await client.sessions.create({\n        adapter: 'playwright',\n        lambdatestOptions: {\n            build: 'Agent Scripts',\n            name: 'Scrape Example',\n            'LT:Options': {\n                username: process.env.LT_USERNAME,\n                accessKey: process.env.LT_ACCESS_KEY,\n            }\n        }\n    });\n\n    console.log(`View session: ${session.sessionViewerUrl}`);\n\n    try {\n        const { browser, context, page } = await client.playwright.connect(session);\n\n        await page.goto('https://news.ycombinator.com');\n        const title = await page.title();\n        console.log('Page title:', title);\n\n        await browser.close();\n    } finally {\n        await client.sessions.release(session.id);\n    }\n}\n\nmain().catch(console.error);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "with proper error handling",
        "codeSampleType": "code snippet",
        "programmingLanguage": "TypeScript",
        "text": "import { Browser } from '@testmuai/browser-cloud';\n\nconst client = new Browser();\n\nasync function main() {\n    const session = await client.sessions.create({\n        adapter: 'selenium',\n        lambdatestOptions: {\n            build: 'Agent Scripts',\n            name: 'Scrape Example',\n            'LT:Options': {\n                username: process.env.LT_USERNAME,\n                accessKey: process.env.LT_ACCESS_KEY,\n            }\n        }\n    });\n\n    console.log(`View session: ${session.sessionViewerUrl}`);\n\n    try {\n        const driver = await client.selenium.connect(session);\n\n        await driver.get('https://news.ycombinator.com');\n        const title = await driver.getTitle();\n        console.log('Page title:', title);\n\n        await driver.quit();\n    } finally {\n        await client.sessions.release(session.id);\n    }\n}\n\nmain().catch(console.error);"
      }
    ],
    "dateModified": "2026-12-26T12:00:00+05:30"
  }) }}
/>

# Connect to a Session

Connect to a cloud browser session and control it with Puppeteer, Playwright, or Selenium. All three adapters connect to the same <BrandName /> Browser Cloud infrastructure - pick the one that matches your existing test framework.

| | Puppeteer | Playwright | Selenium |
|---|---|---|---|
| **Connection** | WebSocket (CDP) | WebSocket (CDP) | HTTP (WebDriver) |
| **Stealth** | Best | Good | Coming Soon |
| **Return type** | `Browser` | `{ browser, context, page }` | `WebDriver` |
| **Humanized interactions** | `click`, `type` | `click`, `type`, `fill` | Coming Soon |
| **Auto-waiting** | Manual | Built-in | Manual |
| **Profile persistence** | Yes | Yes | Yes |

**Our recommendation:** Start with **Puppeteer** for most agent use cases. It
has the best stealth support and the simplest return type. Switch to
**Playwright** if you need auto-waiting or `page.fill()`. Use **Selenium** if
you have an existing Selenium test suite you want to run on the cloud.

## Before You Begin

Make sure you have completed the following before connecting to a session:

- **TestMu AI Browser SDK installed** - Run `npm install @testmuai/browser-cloud` if you have not already.
- **Session credentials configured** - Set your `LT_USERNAME` and `LT_ACCESS_KEY` environment variables.
- **Quickstart completed** - If this is your first time using <BrandName /> Browser Cloud, [launch your first session](/support/docs/launch-first-session/) first.

---

## Basic Usage

### Puppeteer

Most Puppeteer scripts start with `puppeteer.launch()` to launch a local
browser. With the TestMu AI Browser SDK, you replace that with
`client.puppeteer.connect()` to connect to a cloud browser instead. Your
subsequent Puppeteer calls work exactly the same as before.

<VerifiedTag value="Verified" />

```typescript
import { Browser } from '@testmuai/browser-cloud';

const client = new Browser();

// 1. Create a cloud session
const session = await client.sessions.create({
    adapter: 'puppeteer',
    lambdatestOptions: {
        build: 'My Agent',
        name: 'Puppeteer Session',
        'LT:Options': {
            username: process.env.LT_USERNAME,
            accessKey: process.env.LT_ACCESS_KEY,
        }
    }
});

// 2. Connect - returns a standard Puppeteer Browser object
const browser = await client.puppeteer.connect(session);
const page = (await browser.pages())[0];

// 3. Use Puppeteer as normal
await page.goto('https://example.com');
await page.screenshot({ path: 'screenshot.png' });

// 4. Clean up
await browser.close();
await client.sessions.release(session.id);
```

The SDK connects through `puppeteer-core`, the Puppeteer package that does not download a browser of its own; to see how the two packages differ, read [puppeteer vs puppeteer-core](https://www.testmuai.com/blog/puppeteer-core/).

The `browser` object returned by `client.puppeteer.connect()` is a standard
Puppeteer `Browser`. Use it exactly as you would with plain Puppeteer - all
existing Puppeteer knowledge applies.

### Playwright

Like Puppeteer, the main change is how you connect - replacing
`chromium.launch()` with `client.playwright.connect()`.

:::note
The current Playwright release requires **Node.js 20 or later**, and the current Puppeteer release
requires 22.12 or later. If you see a version error, upgrade with `nvm install 22 && nvm use 22`.
:::

<VerifiedTag value="Verified" />

```typescript
import { Browser } from '@testmuai/browser-cloud';

const client = new Browser();

const session = await client.sessions.create({
    adapter: 'playwright',
    lambdatestOptions: {
        build: 'My Agent',
        name: 'Playwright Session',
        'LT:Options': {
            username: process.env.LT_USERNAME,
            accessKey: process.env.LT_ACCESS_KEY,
        }
    }
});

// Returns browser, context, AND page - all three ready to use
const { browser, context, page } = await client.playwright.connect(session);

await page.goto('https://example.com');
await page.screenshot({ path: 'screenshot.png' });

await browser.close();
await client.sessions.release(session.id);
```

Notice the key difference from Puppeteer: `client.playwright.connect()` returns
three objects - `browser`, `context`, and `page` - instead of just a browser.
These are standard Playwright objects. Use them exactly as you would with plain
Playwright.

### Selenium

Selenium connects to <BrandName /> differently from Puppeteer and Playwright.
Instead of WebSocket, it uses the standard **WebDriver protocol over HTTP**,
connecting to <BrandName />'s Selenium Hub.

<VerifiedTag value="Verified" />

```typescript
import { Browser } from '@testmuai/browser-cloud';

const client = new Browser();

const session = await client.sessions.create({
    adapter: 'selenium',
    lambdatestOptions: {
        build: 'My Agent',
        name: 'Selenium Session',
        'LT:Options': {
            username: process.env.LT_USERNAME,
            accessKey: process.env.LT_ACCESS_KEY,
        }
    }
});

// Returns a standard Selenium WebDriver
const driver = await client.selenium.connect(session);

await driver.get('https://example.com');
const title = await driver.getTitle();
console.log('Title:', title);

await driver.quit();
await client.sessions.release(session.id);
```

The `driver` object is a standard Selenium `WebDriver`. Use it exactly as you
would with plain `selenium-webdriver`.

---

## What the SDK Does for You

<Tabs>
  <TabItem value="puppeteer" label="Puppeteer" default>

When you call `client.puppeteer.connect(session)`, the SDK handles several
things automatically based on your session configuration:

1. **Stealth check.** If `stealthConfig` is present and `skipFingerprintInjection` is not set, the SDK connects via `puppeteer-extra` with the stealth plugin - which patches 15+ browser fingerprints automatically.

2. **User-agent.** If `randomizeUserAgent` is enabled, a random realistic user-agent is set on the page.

3. **Viewport.** If `randomizeViewport` is enabled, ±20px random jitter is added to the viewport dimensions.

4. **Humanized interactions.** If `humanizeInteractions` is true, `page.click()` and `page.type()` are monkey-patched to add random delays that mimic human behavior.

5. **Profile loading.** If `profileId` is set, saved cookies are loaded from disk. And when you call `browser.close()`, the profile is automatically saved with the current cookies.

  </TabItem>
  <TabItem value="playwright" label="Playwright">

When you call `client.playwright.connect(session)`:

1. **Connects** to <BrandName /> cloud via `chromium.connect`
2. **Gets or creates** a `BrowserContext` and `Page`
3. **Injects stealth scripts** (if enabled) via `page.addInitScript()` - these run before any page JavaScript:
   - Hides `navigator.webdriver`
   - Fakes `chrome.runtime` (simulates extensions presence)
   - Fakes `navigator.plugins` (3 standard Chrome plugins)
   - Sets `navigator.languages = ['en-US', 'en']`
   - Patches `permissions.query` for notifications
   - Spoofs WebGL vendor/renderer
4. **Auto-applies stealth** to new pages via `context.on('page')`
5. **Patches interactions** (if humanize enabled) - `page.click()`, `page.type()`, and `page.fill()` get random delays
6. **Loads/saves profile** (if `profileId` set)

  </TabItem>
  <TabItem value="selenium" label="Selenium">

When you call `client.selenium.connect(session)`:

1. **Connects** to the <BrandName /> Selenium Hub at `https://hub.lambdatest.com/wd/hub` via HTTP
2. **Reads** `LT_USERNAME` and `LT_ACCESS_KEY` from your environment variables
3. **Builds** W3C capabilities from your session config
4. **Connects** over the standard WebDriver protocol

The Selenium adapter **ignores** `session.websocketUrl` and builds its own connection.

  </TabItem>
</Tabs>

---

## Adding Session Features

<VerifiedTag value="Verified" />

```typescript
const session = await client.sessions.create({
    adapter: 'puppeteer',   // or 'playwright' or 'selenium'
    stealthConfig: {                   // Anti-bot detection
        humanizeInteractions: true,
        randomizeUserAgent: true,
    },
    profileId: 'my-app-login',         // Persist auth state
    tunnel: true,                      // Access localhost
    timeout: 600000,                   // 10-minute timeout
    lambdatestOptions: { ... }
});
```

---

## Save a Page as PDF

`client.puppeteer.connect()` and `client.playwright.connect()` return standard Puppeteer and Playwright objects, so you save a page as a PDF with each library's own `page.pdf()`. The cloud browser renders the PDF, and `path` writes the file on the machine that runs your script.

```typescript
// Puppeteer: `page` comes from client.puppeteer.connect(session)
await page.goto('https://example.com', { waitUntil: 'networkidle2' });
await page.pdf({ path: 'page.pdf', format: 'A4', printBackground: true });
```

```typescript
// Playwright: `page` comes from client.playwright.connect(session)
await page.goto('https://example.com');
await page.pdf({ path: 'page.pdf', format: 'A4', printBackground: true });
```

`page.pdf()` renders the page with its print styles. To keep the on-screen styles, call `page.emulateMediaType('screen')` in Puppeteer or `page.emulateMedia({ media: 'screen' })` in Playwright before `page.pdf()`.

The one-line `client.pdf()` Quick Action is a different path: unless you register a session page for it, it opens a Chrome installed on your own machine, not a cloud session. See [Standalone vs Session Mode](/support/docs/browser-cloud-quick-actions/#standalone-vs-session-mode).

---

## Full Working Example

<VerifiedTag value="Verified" />

<Tabs>
  <TabItem value="puppeteer" label="Puppeteer" default>

A complete script that creates a session, scrapes a page title, and cleans up
with proper error handling:

```typescript
import { Browser } from '@testmuai/browser-cloud';

const client = new Browser();

async function main() {
    const session = await client.sessions.create({
        adapter: 'puppeteer',
        lambdatestOptions: {
            build: 'Agent Scripts',
            name: 'Scrape Example',
            'LT:Options': {
                username: process.env.LT_USERNAME,
                accessKey: process.env.LT_ACCESS_KEY,
            }
        }
    });

    console.log(`View session: ${session.sessionViewerUrl}`);

    try {
        const browser = await client.puppeteer.connect(session);
        const page = (await browser.pages())[0];

        await page.goto('https://news.ycombinator.com');
        const title = await page.title();
        console.log('Page title:', title);

        await browser.close();
    } finally {
        await client.sessions.release(session.id);
    }
}

main().catch(console.error);
```

  </TabItem>
  <TabItem value="playwright" label="Playwright">

A complete script that creates a session, scrapes a page title, and cleans up
with proper error handling:

```typescript
import { Browser } from '@testmuai/browser-cloud';

const client = new Browser();

async function main() {
    const session = await client.sessions.create({
        adapter: 'playwright',
        lambdatestOptions: {
            build: 'Agent Scripts',
            name: 'Scrape Example',
            'LT:Options': {
                username: process.env.LT_USERNAME,
                accessKey: process.env.LT_ACCESS_KEY,
            }
        }
    });

    console.log(`View session: ${session.sessionViewerUrl}`);

    try {
        const { browser, context, page } = await client.playwright.connect(session);

        await page.goto('https://news.ycombinator.com');
        const title = await page.title();
        console.log('Page title:', title);

        await browser.close();
    } finally {
        await client.sessions.release(session.id);
    }
}

main().catch(console.error);
```

  </TabItem>
  <TabItem value="selenium" label="Selenium">

A complete script that creates a session, scrapes a page title, and cleans up
with proper error handling:

```typescript
import { Browser } from '@testmuai/browser-cloud';

const client = new Browser();

async function main() {
    const session = await client.sessions.create({
        adapter: 'selenium',
        lambdatestOptions: {
            build: 'Agent Scripts',
            name: 'Scrape Example',
            'LT:Options': {
                username: process.env.LT_USERNAME,
                accessKey: process.env.LT_ACCESS_KEY,
            }
        }
    });

    console.log(`View session: ${session.sessionViewerUrl}`);

    try {
        const driver = await client.selenium.connect(session);

        await driver.get('https://news.ycombinator.com');
        const title = await driver.getTitle();
        console.log('Page title:', title);

        await driver.quit();
    } finally {
        await client.sessions.release(session.id);
    }
}

main().catch(console.error);
```

  </TabItem>
</Tabs>

:::warning
Sessions remain active until explicitly released or timed out.
Always call `client.sessions.release()` when finished instead of waiting for
the timeout.
:::

---

## Keep Your Access Key Out of Logs

Browser Cloud signs each connection in with your username and access key. With the Puppeteer and Playwright adapters, the SDK puts both into the WebSocket URL it connects to, `session.websocketUrl`, in the form `wss://<username>:<access key>@cdp.lambdatest.com/...`, so that URL works like a password. The Selenium adapter sends them in the session capabilities to the Selenium Hub over HTTPS instead. SDK 1.0.1 has no option to send them another way, such as a header or a short-lived token.

- **Load the key from environment variables.** Set `LT_USERNAME` and `LT_ACCESS_KEY` as [Before You Begin](#before-you-begin) describes, and read them with `process.env` as the examples on this page do. Never write the key into your code or commit it.
- **Never print, log or share the connection URL.** That covers `session.websocketUrl`, the `wsUrl` field that `client.sessions.liveDetails()` returns, and the whole `session` object, which holds the URL and the options you passed. To point someone at a run, share `session.sessionViewerUrl`.
- **Treat your script's output as sensitive.** The SDK prints connection messages to stdout, and Playwright's debug logging (`DEBUG=pw:*`) prints the full connection URL. Keep build logs private and leave debug logging off in shared environments.
- **Mask the key in CI.** Store both values as secrets in your CI tool, for example GitHub Actions secrets or Jenkins credentials, so the tool can mask the access key when it appears in a build log.
- **Rotate the key if a URL leaks.** If a connection URL or a log that contains one reaches a place you do not control, regenerate your access key from your <BrandName /> account settings and update `LT_ACCESS_KEY` wherever you set it.

---

## When to Choose

| Use Case | Recommended | Why |
|----------|-------------|-----|
| General agent automation | Puppeteer | Mature, well-documented, large ecosystem |
| Stealth-heavy tasks | Puppeteer | Best stealth plugin support (`puppeteer-extra-plugin-stealth`) |
| Complex form interactions | Playwright | Built-in `page.fill()` method |
| Auto-waiting | Playwright | Automatically waits for elements before interacting |
| Multi-page workflows | Playwright | Better context management for complex navigation |
| Existing Selenium test suite | Selenium | Minimal migration - same WebDriver API |
| Simple return type | Puppeteer | Returns a single `Browser` object (vs Playwright's 3 objects) |

---




## Related guides

- [Browser Cloud Sessions Overview](/support/docs/browser-cloud-sessions-overview/) — view and manage your Browser Cloud sessions and their details.
- [Browser Cloud Tunnel](/support/docs/browser-cloud-tunnel/) — reach locally hosted or private environments from a Browser Cloud session.
- [Bypass Proxy Domains](/support/docs/bypass-proxy-domains/) — exclude specific domains from the tunnel proxy during a session.
- [Run Stagehand on Browser Cloud](/support/docs/browser-cloud-stagehand/): attach Stagehand 3 to a session through its CDP URL.
- [Run Kane CLI Tests on Browser Cloud](/support/docs/browser-cloud-kane-cli/): point `kane-cli run` at a session with `--ws-endpoint`.
- [Daily usage limit per organization](/support/docs/shared-cloud-usage/): how much test time an organization can use in a day.
