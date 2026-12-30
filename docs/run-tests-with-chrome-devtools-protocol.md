---
id: run-tests-with-chrome-devtools-protocol
title: Run Web Automation Tests With CDP on TestMu AI
hide_title: true
sidebar_label: CDP Testing
description: Run web automation over the Chrome DevTools Protocol on TestMu AI, and drive the same session from an AI agent with the Browser Cloud SDK.
keywords:
  - run web automation tests with cdp
  - chrome devtools protocol testmu ai
  - puppeteer cdp testmu ai
  - cdp browser automation for ai agents
  - puppeteer cloud browser
url: https://www.testmuai.com/support/docs/run-tests-with-chrome-devtools-protocol/
site_name: TestMu AI
slug: run-tests-with-chrome-devtools-protocol/
canonical: https://www.testmuai.com/support/docs/run-tests-with-chrome-devtools-protocol/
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
      "@id": "https://www.testmuai.com/support/docs/run-tests-with-chrome-devtools-protocol/"
    },
    "headline": "Run Web Automation Tests With CDP on TestMu AI",
    "description": "Run web automation over the Chrome DevTools Protocol on TestMu AI, and drive the same session from an AI agent with the Browser Cloud SDK.",
    "url": "https://www.testmuai.com/support/docs/run-tests-with-chrome-devtools-protocol/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Web Automation",
    "keywords": [
      "run web automation tests with cdp",
      "chrome devtools protocol testmu ai",
      "puppeteer cdp testmu ai"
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
        "name": "Running Web Automation Tests With CDP",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "npm install puppeteer-core"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "A successful install adds the package to your project",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "added 25 packages, and audited 26 packages in 5s\nfound 0 vulnerabilities"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "macOS / Linux",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "export LT_USERNAME=\"your_username\"\nexport LT_ACCESS_KEY=\"your_access_key\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Windows (PowerShell)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "PowerShell",
        "text": "$env:LT_USERNAME=\"your_username\"\n$env:LT_ACCESS_KEY=\"your_access_key\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Windows (CMD)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Batch",
        "text": "set LT_USERNAME=your_username\nset LT_ACCESS_KEY=your_access_key"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Windows (CMD)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "TypeScript",
        "text": "// cdp-test.ts\nimport puppeteer from 'puppeteer-core';\n\nconst capabilities = {\n  browserName: 'Chrome',\n  browserVersion: 'latest',\n  'LT:Options': {\n    platformName: 'Windows 10',\n    build: 'CDP Web Automation',\n    name: 'Product Listing',\n    username: process.env.LT_USERNAME,\n    accessKey: process.env.LT_ACCESS_KEY,\n  },\n};\n\nconst endpoint =\n  `wss://${process.env.LT_USERNAME}:${process.env.LT_ACCESS_KEY}` +\n  `@cdp.lambdatest.com/puppeteer?capabilities=${encodeURIComponent(JSON.stringify(capabilities))}`;\n\nconst BASE =\n  'https://ecommerce-playground.lambdatest.io/index.php?route=product/category&path=25';\n\nasync function run() {\n  const browser = await puppeteer.connect({ browserWSEndpoint: endpoint });\n  const products: Array<Record<string, string | null>> = [];\n  const page = (await browser.pages())[0];\n  try {\n    for (let pageNo = 1; pageNo <= 5; pageNo++) {\n      await page.goto(`${BASE}&page=${pageNo}`, { waitUntil: 'domcontentloaded' });\n      await page.waitForSelector('.product-thumb');\n\n      const pageProducts = await page.evaluate(() =>\n        Array.from(document.querySelectorAll('.product-thumb')).map((card) => {\n          const link = card.querySelector<HTMLAnchorElement>('.caption .title a');\n          const priceEl =\n            card.querySelector<HTMLElement>('.price-new') ??\n            card.querySelector<HTMLElement>('.price');\n          return {\n            name: link?.textContent?.trim() ?? null,\n            price: priceEl?.textContent?.trim() ?? null,\n            url: link?.href ?? null,\n          };\n        })\n      );\n\n      console.log(`Page ${pageNo}: ${pageProducts.length} products`);\n      products.push(...pageProducts);\n    }\n\n    // Mark the test as passed on the TestMu AI dashboard\n    await page.evaluate(\n      (_) => {},\n      `lambdatest_action: ${JSON.stringify({\n        action: 'setTestStatus',\n        arguments: { status: 'passed', remark: `Collected ${products.length} products` },\n      })}`\n    );\n  } catch (e) {\n    // Mark the test as failed so the dashboard reflects the real outcome\n    await page.evaluate(\n      (_) => {},\n      `lambdatest_action: ${JSON.stringify({\n        action: 'setTestStatus',\n        arguments: { status: 'failed', remark: (e as Error).message },\n      })}`\n    );\n    throw e;\n  } finally {\n    await browser.close();\n  }\n\n  console.log(`Collected ${products.length} products total`);\n  console.table(products.slice(0, 5));\n}\n\nrun().catch((e) => {\n  console.error('Run failed:', e.message);\n  process.exit(1);\n});"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Run it** with a TypeScript runner",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "npx tsx cdp-test.ts"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "The scan runs on the cloud browser and prints the products it collected",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "Page 1: 15 products\nPage 2: 15 products\nPage 3: 15 products\nPage 4: 15 products\nPage 5: 15 products\nCollected 75 products total\n\u250c\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u252c\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u252c\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510\n\u2502 (index) \u2502 name            \u2502 price     \u2502\n\u251c\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u253c\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u253c\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2524\n\u2502 0       \u2502 'HTC Touch HD'  \u2502 '$146.00' \u2502\n\u2502 1       \u2502 'Palm Treo Pro' \u2502 '$337.99' \u2502\n\u2502 2       \u2502 'Canon EOS 5D'  \u2502 '$134.00' \u2502\n\u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2534\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2534\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Run the Same CDP Test in Python With Playwright",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "pip install playwright"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "cdp_test.py",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Python",
        "text": "# cdp_test.py\nimport json\nimport os\nfrom urllib.parse import quote\n\nfrom playwright.sync_api import sync_playwright\n\nusername = os.environ[\"LT_USERNAME\"]\naccess_key = os.environ[\"LT_ACCESS_KEY\"]\n\ncapabilities = {\n    \"browserName\": \"Chrome\",\n    \"browserVersion\": \"latest\",\n    \"LT:Options\": {\n        \"platformName\": \"Windows 10\",\n        \"build\": \"CDP Web Automation\",\n        \"name\": \"Product Listing (Python)\",\n        \"username\": username,\n        \"accessKey\": access_key,\n    },\n}\n\nendpoint = (\n    f\"wss://{quote(username, safe='')}:{quote(access_key, safe='')}\"\n    f\"@cdp.lambdatest.com/puppeteer?capabilities={quote(json.dumps(capabilities), safe='')}\"\n)\n\nBASE = \"https://ecommerce-playground.lambdatest.io/index.php?route=product/category&path=25\"\n\n\ndef set_status(page, status, remark):\n    action = {\"action\": \"setTestStatus\", \"arguments\": {\"status\": status, \"remark\": remark}}\n    page.evaluate(\"_ => {}\", \"lambdatest_action: \" + json.dumps(action))\n\n\nwith sync_playwright() as p:\n    browser = p.chromium.connect_over_cdp(endpoint)\n    context = browser.contexts[0]\n    page = context.pages[0] if context.pages else context.new_page()\n    try:\n        page.goto(BASE, wait_until=\"domcontentloaded\")\n        page.wait_for_selector(\".product-thumb\")\n        names = page.locator(\".product-thumb .caption .title a\").all_inner_texts()\n        print(f\"Found {len(names)} products\")\n        for name in names[:3]:\n            print(name.strip())\n        # Mark the test as passed on the TestMu AI dashboard\n        set_status(page, \"passed\", f\"Found {len(names)} products\")\n    except Exception as e:\n        # Mark the test as failed so the dashboard reflects the real outcome\n        set_status(page, \"failed\", str(e))\n        raise\n    finally:\n        browser.close()"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Run the Same CDP Test in Python With Playwright",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "python cdp_test.py"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Running Web Automation With CDP From an AI Agent",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "npm install @testmuai/browser-cloud"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Running Web Automation With CDP From an AI Agent",
        "codeSampleType": "code snippet",
        "programmingLanguage": "TypeScript",
        "text": "// agent-scrape.ts\nimport { Browser } from '@testmuai/browser-cloud';\n\nconst BASE =\n  'https://ecommerce-playground.lambdatest.io/index.php?route=product/category&path=25';\n\nconst client = new Browser();\n\nasync function run() {\n  let session;\n  const products: Array<Record<string, string | null>> = [];\n  try {\n    session = await client.sessions.create({\n      adapter: 'puppeteer',\n      stealthConfig: { humanizeInteractions: true, randomizeUserAgent: true },\n      lambdatestOptions: {\n        build: 'CDP Web Automation',\n        name: 'Agent Product Listing',\n        'LT:Options': {\n          username: process.env.LT_USERNAME,\n          accessKey: process.env.LT_ACCESS_KEY,\n        },\n      },\n    });\n\n    console.log('Session created:', session.id);\n    console.log('View live session at:', session.sessionViewerUrl);\n\n    const browser = await client.puppeteer.connect(session);\n    const page = (await browser.pages())[0];\n\n    for (let pageNo = 1; pageNo <= 5; pageNo++) {\n      await page.goto(`${BASE}&page=${pageNo}`, { waitUntil: 'domcontentloaded' });\n      await page.waitForSelector('.product-thumb');\n\n      const pageProducts = await page.evaluate(() =>\n        Array.from(document.querySelectorAll('.product-thumb')).map((card) => {\n          const link = card.querySelector<HTMLAnchorElement>('.caption .title a');\n          const priceEl =\n            card.querySelector<HTMLElement>('.price-new') ??\n            card.querySelector<HTMLElement>('.price');\n          return {\n            name: link?.textContent?.trim() ?? null,\n            price: priceEl?.textContent?.trim() ?? null,\n            url: link?.href ?? null,\n          };\n        })\n      );\n\n      console.log(`Page ${pageNo}: ${pageProducts.length} products`);\n      products.push(...pageProducts);\n    }\n\n    // Mark the test as passed on the TestMu AI dashboard\n    await page.evaluate(\n      (_) => {},\n      `lambdatest_action: ${JSON.stringify({\n        action: 'setTestStatus',\n        arguments: { status: 'passed', remark: `Collected ${products.length} products` },\n      })}`\n    );\n\n    await browser.close();\n  } finally {\n    if (session) await client.sessions.release(session.id);\n  }\n\n  console.log(`Collected ${products.length} products total`);\n}\n\nrun().catch((e) => {\n  console.error('Run failed:', e.message);\n  process.exit(1);\n});"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 11",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "npx tsx agent-scrape.ts"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "The SDK creates a stealth session, prints a live-session link, and runs the same scan through Browser Cloud",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "Session created: session_1786903262009_f0ruuv\nView live session at: https://automation.lambdatest.com/logs/\nAdapter: Set stealth user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) ...\nAdapter: Set stealth viewport: 1928x1065\nPage 1: 15 products\nPage 2: 15 products\nPage 3: 15 products\nPage 4: 15 products\nPage 5: 15 products\nCollected 75 products total"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Scraping product images",
        "codeSampleType": "code snippet",
        "programmingLanguage": "TypeScript",
        "text": "// agent-image-scrape.ts\nimport { Browser } from '@testmuai/browser-cloud';\nimport { mkdir, writeFile } from 'node:fs/promises';\n\nconst BASE =\n  'https://ecommerce-playground.lambdatest.io/index.php?route=product/category&path=25';\n\nconst client = new Browser();\n\nasync function run() {\n  let session;\n  try {\n    session = await client.sessions.create({\n      adapter: 'puppeteer',\n      stealthConfig: { humanizeInteractions: true, randomizeUserAgent: true },\n      lambdatestOptions: {\n        build: 'CDP Web Automation',\n        name: 'Agent Image Scrape',\n        'LT:Options': {\n          username: process.env.LT_USERNAME,\n          accessKey: process.env.LT_ACCESS_KEY,\n        },\n      },\n    });\n\n    const browser = await client.puppeteer.connect(session);\n    const page = (await browser.pages())[0];\n\n    await page.goto(BASE, { waitUntil: 'domcontentloaded' });\n    await page.waitForSelector('.product-thumb');\n\n    // Collect the primary product image from each card on the listing\n    const images = await page.evaluate(() =>\n      Array.from(document.querySelectorAll('.product-thumb')).map((card) => {\n        const img = card.querySelector<HTMLImageElement>('.image img');\n        return { alt: img?.alt?.trim() ?? null, src: img?.src ?? null };\n      })\n    );\n\n    console.log(`Found ${images.length} product images`);\n\n    // Download the first five images to ./images\n    await mkdir('./images', { recursive: true });\n    const toDownload = images.filter((i) => i.src).slice(0, 5);\n    for (const [i, img] of toDownload.entries()) {\n      const res = await fetch(img.src as string);\n      const buf = Buffer.from(await res.arrayBuffer());\n      await writeFile(`./images/product-${i + 1}.jpg`, buf);\n      console.log(`Saved product-${i + 1}.jpg (${img.alt ?? 'no alt'})`);\n    }\n\n    // Mark the test as passed on the TestMu AI dashboard\n    await page.evaluate(\n      (_) => {},\n      `lambdatest_action: ${JSON.stringify({\n        action: 'setTestStatus',\n        arguments: { status: 'passed', remark: `Scraped ${toDownload.length} images` },\n      })}`\n    );\n\n    await browser.close();\n  } finally {\n    if (session) await client.sessions.release(session.id);\n  }\n}\n\nrun().catch((e) => {\n  console.error('Run failed:', e.message);\n  process.exit(1);\n});"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "It reads the images from the cloud browser and saves them locally",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "Found 15 product images\nSaved product-1.jpg (HTC Touch HD)\nSaved product-2.jpg (Palm Treo Pro)\nSaved product-3.jpg (Canon EOS 5D)\nSaved product-4.jpg (Nikon D300)\nSaved product-5.jpg (iPod Touch)"
      }
    ],
    "dateModified": "2026-12-04T19:05:00+05:30"
  }) }}
/>

# How to Run Web Automation Tests With Chrome DevTools Protocol (CDP)
***

The Chrome DevTools Protocol (CDP) is the interface Chrome and Chromium-based browsers expose for automation and inspection. A CDP client navigates pages, controls the DOM, intercepts network traffic, and reads performance data directly. 

On TestMu AI, you connect to a cloud Chrome browser over CDP and run your web automation there instead of on your local machine, and an AI agent can drive the same browser.

## Prerequisites
***

Before you start, make sure you have the following in place.

1. A TestMu AI account. [Sign up on TestMu AI](https://www.testmuai.com/register/?redirectTo=https://automation.lambdatest.com/build) if you do not have one.
2. Node.js 18 or later installed.

## Running Web Automation Tests With CDP
***

Puppeteer is a CDP client. It connects to a TestMu AI cloud browser over a CDP WebSocket, so no Browser SDK is required. The example opens a product listing on the [E-Commerce Playground](https://ecommerce-playground.lambdatest.io/) and reads it; swap the URL and selectors for your own target.

**Requirements**

- **Node.js 18 or later** (check with `node -v`).
- The **`puppeteer-core`** package (installed in step 1).
- Your TestMu AI **Username** and **Access Key** (set as environment variables in step 2).

:::note
These examples are written in TypeScript. You're free to use plain JavaScript instead (remove the type annotations and save the file as `.js`), or connect over CDP from any other language your stack supports. The connection flow is the same.
:::

Other CDP tools connect to the same `wss://cdp.lambdatest.com/puppeteer` endpoint: Playwright through `connect_over_cdp` ([Python example below](#run-the-same-cdp-test-in-python-with-playwright)), [Playwright CLI and Playwright MCP](/support/docs/browser-cloud-playwright-cli-mcp/), [Browser Use](/support/docs/browser-cloud-browser-use/), and the open-source agent-browser CLI from Vercel Labs, so you can also [run agent-browser over CDP](https://www.testmuai.com/agent-browser/#agent-browser-skill).

**1. Install the Puppeteer client.** `puppeteer-core` connects to a remote browser without downloading a local one.

<VerifiedTag value="Verified" />

```bash
npm install puppeteer-core
```

A successful install adds the package to your project:

<VerifiedTag value="Verified" />

```text
added 25 packages, and audited 26 packages in 5s
found 0 vulnerabilities
```

**2. Set your credentials.** Copy your **Username** and **Access Key** from **Settings → Account Settings**, then set them as environment variables.

<VerifiedTag value="Verified" />

<Tabs groupId="os">
  <TabItem value="unix" label="macOS / Linux" default>

```bash
export LT_USERNAME="your_username"
export LT_ACCESS_KEY="your_access_key"
```

  </TabItem>
  <TabItem value="powershell" label="Windows (PowerShell)">

```powershell
$env:LT_USERNAME="your_username"
$env:LT_ACCESS_KEY="your_access_key"
```

  </TabItem>
  <TabItem value="cmd" label="Windows (CMD)">

```batch
set LT_USERNAME=your_username
set LT_ACCESS_KEY=your_access_key
```

  </TabItem>
</Tabs>

**3. Create `cdp-test.ts`.** It builds the CDP endpoint from your credentials, connects Puppeteer to the cloud browser, pages through the listing, marks the test **passed** or **failed** on the dashboard, and disconnects.

<VerifiedTag value="Verified" />

```typescript
// cdp-test.ts
import puppeteer from 'puppeteer-core';

const capabilities = {
  browserName: 'Chrome',
  browserVersion: 'latest',
  'LT:Options': {
    platformName: 'Windows 10',
    build: 'CDP Web Automation',
    name: 'Product Listing',
    username: process.env.LT_USERNAME,
    accessKey: process.env.LT_ACCESS_KEY,
  },
};

const endpoint =
  `wss://${process.env.LT_USERNAME}:${process.env.LT_ACCESS_KEY}` +
  `@cdp.lambdatest.com/puppeteer?capabilities=${encodeURIComponent(JSON.stringify(capabilities))}`;

const BASE =
  'https://ecommerce-playground.lambdatest.io/index.php?route=product/category&path=25';

async function run() {
  const browser = await puppeteer.connect({ browserWSEndpoint: endpoint });
  const products: Array<Record<string, string | null>> = [];
  const page = (await browser.pages())[0];
  try {
    for (let pageNo = 1; pageNo <= 5; pageNo++) {
      await page.goto(`${BASE}&page=${pageNo}`, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('.product-thumb');

      const pageProducts = await page.evaluate(() =>
        Array.from(document.querySelectorAll('.product-thumb')).map((card) => {
          const link = card.querySelector<HTMLAnchorElement>('.caption .title a');
          const priceEl =
            card.querySelector<HTMLElement>('.price-new') ??
            card.querySelector<HTMLElement>('.price');
          return {
            name: link?.textContent?.trim() ?? null,
            price: priceEl?.textContent?.trim() ?? null,
            url: link?.href ?? null,
          };
        })
      );

      console.log(`Page ${pageNo}: ${pageProducts.length} products`);
      products.push(...pageProducts);
    }

    // Mark the test as passed on the TestMu AI dashboard
    await page.evaluate(
      (_) => {},
      `lambdatest_action: ${JSON.stringify({
        action: 'setTestStatus',
        arguments: { status: 'passed', remark: `Collected ${products.length} products` },
      })}`
    );
  } catch (e) {
    // Mark the test as failed so the dashboard reflects the real outcome
    await page.evaluate(
      (_) => {},
      `lambdatest_action: ${JSON.stringify({
        action: 'setTestStatus',
        arguments: { status: 'failed', remark: (e as Error).message },
      })}`
    );
    throw e;
  } finally {
    await browser.close();
  }

  console.log(`Collected ${products.length} products total`);
  console.table(products.slice(0, 5));
}

run().catch((e) => {
  console.error('Run failed:', e.message);
  process.exit(1);
});
```

**4. Run it** with a TypeScript runner:

<VerifiedTag value="Verified" />

```bash
npx tsx cdp-test.ts
```

The scan runs on the cloud browser and prints the products it collected:

<VerifiedTag value="Verified" />

```text
Page 1: 15 products
Page 2: 15 products
Page 3: 15 products
Page 4: 15 products
Page 5: 15 products
Collected 75 products total
┌─────────┬─────────────────┬───────────┐
│ (index) │ name            │ price     │
├─────────┼─────────────────┼───────────┤
│ 0       │ 'HTC Touch HD'  │ '$146.00' │
│ 1       │ 'Palm Treo Pro' │ '$337.99' │
│ 2       │ 'Canon EOS 5D'  │ '$134.00' │
└─────────┴─────────────────┴───────────┘
```

To view your test results, navigate to the TestMu AI Web Automation dashboard.

<img loading="lazy" src={require('../assets/images/cdp-tests-on-testmuai.webp').default} alt="CDP test execution on TestMu AI" width="1471" height="871" className="doc_img"/>


### Run the Same CDP Test in Python With Playwright

Playwright for Python connects to the same endpoint with `connect_over_cdp`. This script builds the endpoint the same way as `cdp-test.ts`, reads your credentials from the `LT_USERNAME` and `LT_ACCESS_KEY` environment variables you set in step 2, reads the first page of the product listing, and marks the test **passed** or **failed** on the dashboard.

**1. Install Playwright for Python.** It needs Python 3.10 or later.

```bash
pip install playwright
```

**2. Create `cdp_test.py`.**

```python title="cdp_test.py"
# cdp_test.py
import json
import os
from urllib.parse import quote

from playwright.sync_api import sync_playwright

username = os.environ["LT_USERNAME"]
access_key = os.environ["LT_ACCESS_KEY"]

capabilities = {
    "browserName": "Chrome",
    "browserVersion": "latest",
    "LT:Options": {
        "platformName": "Windows 10",
        "build": "CDP Web Automation",
        "name": "Product Listing (Python)",
        "username": username,
        "accessKey": access_key,
    },
}

endpoint = (
    f"wss://{quote(username, safe='')}:{quote(access_key, safe='')}"
    f"@cdp.lambdatest.com/puppeteer?capabilities={quote(json.dumps(capabilities), safe='')}"
)

BASE = "https://ecommerce-playground.lambdatest.io/index.php?route=product/category&path=25"


def set_status(page, status, remark):
    action = {"action": "setTestStatus", "arguments": {"status": status, "remark": remark}}
    page.evaluate("_ => {}", "lambdatest_action: " + json.dumps(action))


with sync_playwright() as p:
    browser = p.chromium.connect_over_cdp(endpoint)
    context = browser.contexts[0]
    page = context.pages[0] if context.pages else context.new_page()
    try:
        page.goto(BASE, wait_until="domcontentloaded")
        page.wait_for_selector(".product-thumb")
        names = page.locator(".product-thumb .caption .title a").all_inner_texts()
        print(f"Found {len(names)} products")
        for name in names[:3]:
            print(name.strip())
        # Mark the test as passed on the TestMu AI dashboard
        set_status(page, "passed", f"Found {len(names)} products")
    except Exception as e:
        # Mark the test as failed so the dashboard reflects the real outcome
        set_status(page, "failed", str(e))
        raise
    finally:
        browser.close()
```

:::warning
The endpoint contains your access key. Build it from environment variables when the script runs, and keep it out of logs and version control.
:::

**3. Run it:**

```bash
python cdp_test.py
```

The session appears on the TestMu AI Web Automation dashboard under the build **CDP Web Automation**.

## Running Web Automation With CDP From an AI Agent
***

AI agent workloads need more than a raw connection: stealth so a site does not flag the browser as automated, session persistence so a logged-in agent does not start cold, and managed cleanup. 

The TestMu AI Browser SDK wraps the same CDP connection and adds these, so it is the path to use for agents.

**1. Install the TestMu AI Browser SDK.** It includes the Puppeteer client and manages the CDP session for you. The package is published on the npm registry as [`@testmuai/browser-cloud`](https://www.npmjs.com/package/@testmuai/browser-cloud).

<VerifiedTag value="Verified" />

```bash
npm install @testmuai/browser-cloud
```

**2. Create `agent-scrape.ts`.** This is the same product-listing scan from the section above, ported to the Browser SDK: it creates a stealth session, connects over CDP, runs the scan, marks the test **passed** or **failed**, and releases the session.

<VerifiedTag value="Verified" />

```typescript
// agent-scrape.ts
import { Browser } from '@testmuai/browser-cloud';

const BASE =
  'https://ecommerce-playground.lambdatest.io/index.php?route=product/category&path=25';

const client = new Browser();

async function run() {
  let session;
  const products: Array<Record<string, string | null>> = [];
  try {
    session = await client.sessions.create({
      adapter: 'puppeteer',
      stealthConfig: { humanizeInteractions: true, randomizeUserAgent: true },
      lambdatestOptions: {
        build: 'CDP Web Automation',
        name: 'Agent Product Listing',
        'LT:Options': {
          username: process.env.LT_USERNAME,
          accessKey: process.env.LT_ACCESS_KEY,
        },
      },
    });

    console.log('Session created:', session.id);
    console.log('View live session at:', session.sessionViewerUrl);

    const browser = await client.puppeteer.connect(session);
    const page = (await browser.pages())[0];

    for (let pageNo = 1; pageNo <= 5; pageNo++) {
      await page.goto(`${BASE}&page=${pageNo}`, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('.product-thumb');

      const pageProducts = await page.evaluate(() =>
        Array.from(document.querySelectorAll('.product-thumb')).map((card) => {
          const link = card.querySelector<HTMLAnchorElement>('.caption .title a');
          const priceEl =
            card.querySelector<HTMLElement>('.price-new') ??
            card.querySelector<HTMLElement>('.price');
          return {
            name: link?.textContent?.trim() ?? null,
            price: priceEl?.textContent?.trim() ?? null,
            url: link?.href ?? null,
          };
        })
      );

      console.log(`Page ${pageNo}: ${pageProducts.length} products`);
      products.push(...pageProducts);
    }

    // Mark the test as passed on the TestMu AI dashboard
    await page.evaluate(
      (_) => {},
      `lambdatest_action: ${JSON.stringify({
        action: 'setTestStatus',
        arguments: { status: 'passed', remark: `Collected ${products.length} products` },
      })}`
    );

    await browser.close();
  } finally {
    if (session) await client.sessions.release(session.id);
  }

  console.log(`Collected ${products.length} products total`);
}

run().catch((e) => {
  console.error('Run failed:', e.message);
  process.exit(1);
});
```

**3. Run it:**

<VerifiedTag value="Verified" />

```bash
npx tsx agent-scrape.ts
```

The SDK creates a stealth session, prints a live-session link, and runs the same scan through Browser Cloud:

<VerifiedTag value="Verified" />

```text
Session created: session_1786903262009_f0ruuv
View live session at: https://automation.lambdatest.com/logs/
Adapter: Set stealth user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) ...
Adapter: Set stealth viewport: 1928x1065
Page 1: 15 products
Page 2: 15 products
Page 3: 15 products
Page 4: 15 products
Page 5: 15 products
Collected 75 products total
```

Open the TestMu AI Web Automation dashboard to watch the run and confirm it is marked **Passed**.

### Scraping product images

Because the SDK hands you a full Puppeteer `page`, an agent can do more than read text. This example scrapes the primary product image from each card on the [E-Commerce Playground](https://ecommerce-playground.lambdatest.io/) listing and downloads the first five to disk.

**Create `agent-image-scrape.ts`:**

<VerifiedTag value="Verified" />

```typescript
// agent-image-scrape.ts
import { Browser } from '@testmuai/browser-cloud';
import { mkdir, writeFile } from 'node:fs/promises';

const BASE =
  'https://ecommerce-playground.lambdatest.io/index.php?route=product/category&path=25';

const client = new Browser();

async function run() {
  let session;
  try {
    session = await client.sessions.create({
      adapter: 'puppeteer',
      stealthConfig: { humanizeInteractions: true, randomizeUserAgent: true },
      lambdatestOptions: {
        build: 'CDP Web Automation',
        name: 'Agent Image Scrape',
        'LT:Options': {
          username: process.env.LT_USERNAME,
          accessKey: process.env.LT_ACCESS_KEY,
        },
      },
    });

    const browser = await client.puppeteer.connect(session);
    const page = (await browser.pages())[0];

    await page.goto(BASE, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.product-thumb');

    // Collect the primary product image from each card on the listing
    const images = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.product-thumb')).map((card) => {
        const img = card.querySelector<HTMLImageElement>('.image img');
        return { alt: img?.alt?.trim() ?? null, src: img?.src ?? null };
      })
    );

    console.log(`Found ${images.length} product images`);

    // Download the first five images to ./images
    await mkdir('./images', { recursive: true });
    const toDownload = images.filter((i) => i.src).slice(0, 5);
    for (const [i, img] of toDownload.entries()) {
      const res = await fetch(img.src as string);
      const buf = Buffer.from(await res.arrayBuffer());
      await writeFile(`./images/product-${i + 1}.jpg`, buf);
      console.log(`Saved product-${i + 1}.jpg (${img.alt ?? 'no alt'})`);
    }

    // Mark the test as passed on the TestMu AI dashboard
    await page.evaluate(
      (_) => {},
      `lambdatest_action: ${JSON.stringify({
        action: 'setTestStatus',
        arguments: { status: 'passed', remark: `Scraped ${toDownload.length} images` },
      })}`
    );

    await browser.close();
  } finally {
    if (session) await client.sessions.release(session.id);
  }
}

run().catch((e) => {
  console.error('Run failed:', e.message);
  process.exit(1);
});
```

Run it with `npx tsx agent-image-scrape.ts`. It reads the images from the cloud browser and saves them locally:

<VerifiedTag value="Verified" />

```text
Found 15 product images
Saved product-1.jpg (HTC Touch HD)
Saved product-2.jpg (Palm Treo Pro)
Saved product-3.jpg (Canon EOS 5D)
Saved product-4.jpg (Nikon D300)
Saved product-5.jpg (iPod Touch)
```

With stealth on, the SDK sets a randomized user-agent and viewport. See [stealth configuration](/support/docs/browser-cloud-stealth/) for the full list of options. To keep an agent logged in across runs, add a `profileId` to persist cookies and session state; see [browser profiles](/support/docs/browser-cloud-profiles/).

Any AI agent that can call the SDK drives the browser this way, including Claude, Cursor, Gemini, OpenAI Computer Use, and custom agents. See [how to configure session options](/support/docs/browser-cloud-session-configuration/) for stealth, profiles, and tunnels.

To see your test results, open the TestMu AI Web Automation dashboard.

:::tip Get started faster with ready-made cookbooks
The [Browser Cloud agent skills](/support/docs/browser-cloud-skills/) are ready-made cookbooks that teach any AI agent (Claude, Cursor, and other LLM tools) to generate production-grade Browser Cloud automation for you. Drop the skill into your assistant and it writes integrations like the ones above, so you can get started with Browser Cloud at the earliest.
:::

## Related TestMu AI Guides
***

- [How to launch your first Browser Cloud session](/support/docs/launch-first-session/) to verify credentials before your first run.
- [How to connect Puppeteer, Playwright, or Selenium to a session](/support/docs/connect-to-session/) for the full SDK adapter reference.
- [How to install and use Browser Cloud agent skills](/support/docs/browser-cloud-skills/) to let a coding assistant write the integration.
- [How to get started with Kane CLI](https://www.testmuai.com/docs/kane-cli-introduction) to run browser tasks from natural language.

