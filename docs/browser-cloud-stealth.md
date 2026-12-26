---
id: browser-cloud-stealth
title: Stealth Mode - TestMu AI Browser Cloud
hide_title: true
sidebar_label: Stealth Mode to Avoid Bot Detection
description: Make your agent's browser look like a real human user to bot-detection systems with TestMu AI Browser Cloud stealth mode.
keywords:
  - browser cloud stealth
  - bot detection evasion
  - fingerprint masking
  - humanize interactions
  - anti-detection browser
url: https://www.testmuai.com/support/docs/browser-cloud-stealth/
site_name: TestMu AI
slug: browser-cloud-stealth/
canonical: https://www.testmuai.com/support/docs/browser-cloud-stealth/
---

import BrandName, { BRAND_URL } from '@site/src/component/BrandName';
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
      "@id": "https://www.testmuai.com/support/docs/browser-cloud-stealth/"
    },
    "headline": "Stealth Mode - TestMu AI Browser Cloud",
    "description": "Make your agent's browser look like a real human user to bot-detection systems with TestMu AI Browser Cloud stealth mode.",
    "url": "https://www.testmuai.com/support/docs/browser-cloud-stealth/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Browser Cloud",
    "keywords": [
      "browser cloud stealth",
      "bot detection evasion",
      "fingerprint masking"
    ],
    "proficiencyLevel": "Beginner",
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
        "name": "everything else automatically",
        "codeSampleType": "code snippet",
        "programmingLanguage": "TypeScript",
        "text": "const session = await client.sessions.create({\n    adapter: 'puppeteer',\n    stealthConfig: {\n        humanizeInteractions: true,\n        randomizeUserAgent: true,\n        randomizeViewport: true,\n    },\n    lambdatestOptions: { ... }\n});"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "don't use bot detection)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "TypeScript",
        "text": "const session = await client.sessions.create({\n    adapter: 'puppeteer',\n    stealthConfig: {\n        skipFingerprintInjection: true,\n        randomizeUserAgent: false,\n        randomizeViewport: false,\n    },\n    lambdatestOptions: { ... }\n});"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "How Stealth Works",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "Session Creation\n    \u2502\n    \u251c\u2500 stealthConfig present?\n    \u2502   \u251c\u2500 Yes \u2192 pick random UA, store on session.userAgent\n    \u2502   \u2514\u2500 No  \u2192 skip\n    \u2502\n    \u25bc\nAdapter.connect()\n    \u2502\n    \u251c\u2500 Puppeteer:\n    \u2502   \u251c\u2500 skipFingerprintInjection? \u2192 raw puppeteer.connect()\n    \u2502   \u2514\u2500 else \u2192 puppeteerExtra.connect() with stealth plugin\n    \u2502       \u251c\u2500 Set random UA via page.setUserAgent()\n    \u2502       \u251c\u2500 Set random viewport via page.setViewport()\n    \u2502       \u2514\u2500 Humanize: monkey-patch click/type\n    \u2502\n    \u2514\u2500 Playwright:\n        \u251c\u2500 Inject stealth scripts via page.addInitScript()\n        \u251c\u2500 Auto-apply to new pages via context.on('page')\n        \u251c\u2500 Set random UA via page.evaluate()\n        \u251c\u2500 Set random viewport via page.setViewportSize()\n        \u2514\u2500 Humanize: monkey-patch click/type/fill"
      }
    ],
    "dateModified": "2026-12-26T12:00:00+05:30"
  }) }}
/>

# Configure Stealth Mode in Browser Cloud

Make your agent's browser look like a real human user to bot-detection systems. Stealth mode masks fingerprints, randomizes user-agents, and humanizes interactions automatically.


## Why Stealth Matters

If your automated browser is getting blocked, served CAPTCHAs, or shown
different content than a real user would see, it is likely because the target
site's bot detection is flagging your session. Automated browsers leave
detectable fingerprints that these systems check for:

- `navigator.webdriver` is set to `true`
- Missing Chrome plugins and runtime objects
- Exact, round viewport dimensions like `1920x1080`
- Identical user-agent strings across all sessions
- Inhuman interaction speeds - instant clicks, perfectly uniform typing

Stealth mode in the TestMu AI Browser SDK changes these values. It does not guarantee
that a site treats the session as a person's: some sites still detect automation. Use it
on sites you own or have permission to automate.


## Enabling Stealth

Add a `stealthConfig` to your session. That's it - the adapter handles
everything else automatically:

<VerifiedTag value="Verified" />

```typescript
const session = await client.sessions.create({
    adapter: 'puppeteer',
    stealthConfig: {
        humanizeInteractions: true,
        randomizeUserAgent: true,
        randomizeViewport: true,
    },
    lambdatestOptions: { ... }
});
```

### Stealth with the Playwright Adapter

The same `stealthConfig` works with the Playwright adapter. Set `adapter: 'playwright'` and connect with `client.playwright.connect()`:

```typescript
import { Browser } from '@testmuai/browser-cloud';

const client = new Browser();

const session = await client.sessions.create({
    adapter: 'playwright',
    stealthConfig: {
        humanizeInteractions: true,
        randomizeUserAgent: true,
        randomizeViewport: true,
    },
    lambdatestOptions: {
        build: 'My Agent',
        name: 'Playwright Stealth Session',
        'LT:Options': {
            username: process.env.LT_USERNAME,
            accessKey: process.env.LT_ACCESS_KEY,
        }
    }
});

// The adapter applies the stealth settings while it connects
const { browser, context, page } = await client.playwright.connect(session);

await page.goto('https://example.com');

await browser.close();
await client.sessions.release(session.id);
```

While it connects, the Playwright adapter adds its patch scripts to the first page with `page.addInitScript()` and to every page the context opens later, then sets the user agent and the viewport on the first page and adds the delays to `page.click()`, `page.type()` and `page.fill()`. [What Gets Patched](#what-gets-patched) lists the patches for each adapter.


## Configuration Reference

| Option | Type | Default | What It Does |
|--------|------|---------|----------------|
| `humanizeInteractions` | `boolean` | `false` | Adds random delays to clicks (50–150ms) and typing (30–130ms per character) |
| `randomizeUserAgent` | `boolean` | `true` | Picks one user-agent per session from the SDK's built-in pool of desktop Chrome and Firefox strings |
| `randomizeViewport` | `boolean` | `true` | Adds ±20px random jitter to viewport dimensions |
| `skipFingerprintInjection` | `boolean` | `false` | Disables all stealth entirely (Puppeteer only, useful for comparison testing) |


## What Gets Patched

The specific patches depend on which adapter you're using.

**Puppeteer** uses `puppeteer-extra` with its stealth plugin, which patches:

- `navigator.webdriver` (set to `undefined`)
- Chrome runtime objects
- WebGL vendor/renderer
- Permission queries
- Language and platform strings
- iframe contentWindow access
- Console.debug behavior
- About 15 more browser properties

**Playwright** uses custom scripts injected via `page.addInitScript()`. These
scripts run **before** any page JavaScript executes, so the page reads the
patched values from the start:

| Patch | What It Does |
|---------|----------------|
| `navigator.webdriver = false` | Hides the automation flag |
| Fake `chrome.runtime` | Makes it look like Chrome extensions are present |
| Fake `navigator.plugins` | Injects 3 standard Chrome plugins (PDF Plugin, PDF Viewer, Native Client) |
| `navigator.languages` | Set to `['en-US', 'en']` |
| `permissions.query` | Returns `'denied'` for notifications (matches real Chrome) |
| WebGL spoofing | Reports "Intel Inc." / "Intel Iris OpenGL Engine" as GPU |

> **Selenium** does not support stealth mode. Use Puppeteer or Playwright if
> you need these patches.


## User-Agent Randomization

When `randomizeUserAgent` is enabled (it is by default when any `stealthConfig`
is set), the SDK picks one user-agent for the session from a built-in pool of
desktop Chrome and Firefox user-agent strings for Windows, macOS, and Linux.

The pool is a fixed list that ships with each SDK release, so the browser
versions in it can be older than the current Chrome and Firefox releases. When
the version matters for the site you are testing, set your own user-agent as
shown below.

The user-agent is selected **once** at session creation and stays consistent for
the entire session. This is important - changing user-agent mid-session is a
detection signal.

The adapters apply it in different ways. The Puppeteer adapter calls
`page.setUserAgent()`. In SDK 1.0.1, the Playwright adapter overrides
`navigator.userAgent` on the first page with `page.evaluate()`, which changes
what scripts on that document read, not the `User-Agent` header the browser
sends.

### Set Your Own User-Agent

If you provide an explicit `userAgent` in the session config, it takes priority
over randomization:

```typescript
const session = await client.sessions.create({
    adapter: 'puppeteer',
    userAgent: '<your user-agent string>',
    stealthConfig: {
        randomizeUserAgent: true,   // leave on: the adapter then applies your userAgent
    },
    lambdatestOptions: { ... }
});
```

Keep `stealthConfig` in the call and leave `randomizeUserAgent` on. The Puppeteer
and Playwright adapters apply a user-agent only as part of stealth, so with
`randomizeUserAgent: false`, or with no `stealthConfig`, they leave the browser's
own user-agent in place.


## Viewport Randomization

When `randomizeViewport` is enabled, the SDK adds ±20 pixels of random jitter
to your base viewport dimensions. Instead of the perfectly round `1920x1080`
that bots typically fingerprint as, your session might run at `1907x1063` -
subtly different each time.


## Humanized Interactions

When `humanizeInteractions` is enabled, the SDK monkey-patches interaction
methods to add random delays:

| Method | Adapter | Delay |
|--------|---------|--------|
| `page.click(selector)` | Puppeteer, Playwright | Random 50–150ms before clicking |
| `page.type(selector, text)` | Puppeteer, Playwright | Random 30–130ms between each character |
| `page.fill(selector, value)` | Playwright only | Random 50–150ms before filling |

New pages created during the session automatically inherit the same humanized
behavior.


## Disabling Stealth

To explicitly disable stealth (useful for comparison testing or sites that
don't use bot detection):

<VerifiedTag value="Verified" />

```typescript
const session = await client.sessions.create({
    adapter: 'puppeteer',
    stealthConfig: {
        skipFingerprintInjection: true,
        randomizeUserAgent: false,
        randomizeViewport: false,
    },
    lambdatestOptions: { ... }
});
```


## Testing Your Stealth Setup

The TestMu AI Browser SDK includes a built-in test that visits the bot detection
site `bot.sannysoft.com` with stealth ON and OFF, saving screenshots for visual
comparison:

Screenshots are saved to `test-output/`. Stealth ON shows green checks; stealth
OFF shows red failures.

For what these checks look for and a CI-ready script, see [what browser fingerprinting checks](https://www.testmuai.com/blog/browser-fingerprinting/).

To compare Browser Cloud Stealth Mode with the open-source packages, see the [Playwright stealth setup guide](https://www.testmuai.com/blog/playwright-stealth/). For Patchright, the drop-in Playwright fork that hides common automation leaks, read [Patchright setup and limits](https://www.testmuai.com/blog/patchright/).


## How Stealth Works

<VerifiedTag value="Verified" />

```
Session Creation
    │
    ├─ stealthConfig present?
    │   ├─ Yes → pick random UA, store on session.userAgent
    │   └─ No  → skip
    │
    ▼
Adapter.connect()
    │
    ├─ Puppeteer:
    │   ├─ skipFingerprintInjection? → raw puppeteer.connect()
    │   └─ else → puppeteerExtra.connect() with stealth plugin
    │       ├─ Set random UA via page.setUserAgent()
    │       ├─ Set random viewport via page.setViewport()
    │       └─ Humanize: monkey-patch click/type
    │
    └─ Playwright:
        ├─ Inject stealth scripts via page.addInitScript()
        ├─ Auto-apply to new pages via context.on('page')
        ├─ Set random UA via page.evaluate()
        ├─ Set random viewport via page.setViewportSize()
        └─ Humanize: monkey-patch click/type/fill
```



