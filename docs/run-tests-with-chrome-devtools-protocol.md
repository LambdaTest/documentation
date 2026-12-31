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
        "name": "cdp-test.ts",
        "codeSampleType": "code snippet",
        "programmingLanguage": "TypeScript",
        "text": "// cdp-test.ts\nimport puppeteer from 'puppeteer-core';\n\nconst capabilities = {\n  browserName: 'Chrome',\n  browserVersion: 'latest',\n  'LT:Options': {\n    platformName: 'Windows 10',\n    build: 'CDP Web Automation',\n    name: 'Simple Form Checks',\n    username: process.env.LT_USERNAME,\n    accessKey: process.env.LT_ACCESS_KEY,\n  },\n};\n\nconst endpoint =\n  `wss://${process.env.LT_USERNAME}:${process.env.LT_ACCESS_KEY}` +\n  `@cdp.lambdatest.com/puppeteer?capabilities=${encodeURIComponent(JSON.stringify(capabilities))}`;\n\nconst FORM_URL = 'https://www.testmuai.com/selenium-playground/simple-form-demo/';\n\nasync function run() {\n  const browser = await puppeteer.connect({ browserWSEndpoint: endpoint });\n  const results: Array<{ check: string; expected: string; actual: string }> = [];\n  const page = (await browser.pages())[0];\n  try {\n    await page.goto(FORM_URL, { waitUntil: 'networkidle2' });\n\n    // Check 1: the single input field shows the message you enter\n    await page.type('input#user-message', 'Hello from CDP');\n    // Click from inside the page: under tsx, page.click() can throw \"__name is not defined\"\n    await page.$eval('#showInput', (button) => (button as HTMLElement).click());\n    results.push({\n      check: 'Show message',\n      expected: 'Hello from CDP',\n      actual: await page.$eval('#message', (el) => el.textContent?.trim() ?? ''),\n    });\n\n    // Check 2: the two input fields add up\n    await page.type('#sum1', '25');\n    await page.type('#sum2', '17');\n    await page.$eval('#gettotal button', (button) => (button as HTMLElement).click());\n    results.push({\n      check: 'Get sum',\n      expected: '42',\n      actual: await page.$eval('#addmessage', (el) => el.textContent?.trim() ?? ''),\n    });\n\n    console.table(results);\n    const failed = results.filter((r) => r.actual !== r.expected);\n    if (failed.length) {\n      throw new Error(`Failed checks: ${failed.map((r) => r.check).join(', ')}`);\n    }\n\n    // Mark the test as passed on the TestMu AI dashboard\n    await page.evaluate(\n      (_) => {},\n      `lambdatest_action: ${JSON.stringify({\n        action: 'setTestStatus',\n        arguments: { status: 'passed', remark: `${results.length} form checks passed` },\n      })}`\n    );\n    console.log(`${results.length} form checks passed`);\n  } catch (e) {\n    // Mark the test as failed so the dashboard reflects the real outcome\n    await page.evaluate(\n      (_) => {},\n      `lambdatest_action: ${JSON.stringify({\n        action: 'setTestStatus',\n        arguments: { status: 'failed', remark: (e as Error).message },\n      })}`\n    );\n    throw e;\n  } finally {\n    await browser.close();\n  }\n}\n\nrun().catch((e) => {\n  console.error('Run failed:', e.message);\n  process.exit(1);\n});"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Run it with a TypeScript runner",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "npx tsx cdp-test.ts"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "The checks run on the cloud browser and print their results",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "\u250c\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u252c\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u252c\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u252c\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510\n\u2502 (index) \u2502 check          \u2502 expected         \u2502 actual           \u2502\n\u251c\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u253c\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u253c\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u253c\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2524\n\u2502 0       \u2502 'Show message' \u2502 'Hello from CDP' \u2502 'Hello from CDP' \u2502\n\u2502 1       \u2502 'Get sum'      \u2502 '42'             \u2502 '42'             \u2502\n\u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2534\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2534\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2534\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518\n2 form checks passed"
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
        "text": "# cdp_test.py\nimport json\nimport os\nfrom urllib.parse import quote\n\nfrom playwright.sync_api import sync_playwright\n\nusername = os.environ[\"LT_USERNAME\"]\naccess_key = os.environ[\"LT_ACCESS_KEY\"]\n\ncapabilities = {\n    \"browserName\": \"Chrome\",\n    \"browserVersion\": \"latest\",\n    \"LT:Options\": {\n        \"platformName\": \"Windows 10\",\n        \"build\": \"CDP Web Automation\",\n        \"name\": \"Simple Form Checks (Python)\",\n        \"username\": username,\n        \"accessKey\": access_key,\n    },\n}\n\nendpoint = (\n    f\"wss://{quote(username, safe='')}:{quote(access_key, safe='')}\"\n    f\"@cdp.lambdatest.com/puppeteer?capabilities={quote(json.dumps(capabilities), safe='')}\"\n)\n\nFORM_URL = \"https://www.testmuai.com/selenium-playground/simple-form-demo/\"\n\n\ndef set_status(page, status, remark):\n    action = {\"action\": \"setTestStatus\", \"arguments\": {\"status\": status, \"remark\": remark}}\n    page.evaluate(\"_ => {}\", \"lambdatest_action: \" + json.dumps(action))\n\n\nwith sync_playwright() as p:\n    browser = p.chromium.connect_over_cdp(endpoint)\n    context = browser.contexts[0]\n    page = context.pages[0] if context.pages else context.new_page()\n    try:\n        page.goto(FORM_URL, wait_until=\"networkidle\")\n        page.fill(\"input#user-message\", \"Hello from CDP\")\n        page.click(\"#showInput\")\n        message = page.inner_text(\"#message\").strip()\n        print(f\"Message shown: {message}\")\n        assert message == \"Hello from CDP\", \"the message was not shown\"\n\n        page.fill(\"#sum1\", \"25\")\n        page.fill(\"#sum2\", \"17\")\n        page.click(\"#gettotal button\")\n        total = page.inner_text(\"#addmessage\").strip()\n        print(f\"Sum shown: {total}\")\n        assert total == \"42\", \"the sum is wrong\"\n\n        # Mark the test as passed on the TestMu AI dashboard\n        set_status(page, \"passed\", \"Form checks passed\")\n        print(\"Form checks passed\")\n    except Exception as e:\n        # Mark the test as failed so the dashboard reflects the real outcome\n        set_status(page, \"failed\", str(e))\n        raise\n    finally:\n        browser.close()"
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
        "text": "// agent-form-check.ts\nimport { Browser } from '@testmuai/browser-cloud';\n\nconst FORM_URL = 'https://www.testmuai.com/selenium-playground/simple-form-demo/';\n\nconst client = new Browser();\n\nasync function run() {\n  let session;\n  const results: Array<{ check: string; expected: string; actual: string }> = [];\n  try {\n    session = await client.sessions.create({\n      adapter: 'puppeteer',\n      stealthConfig: { humanizeInteractions: true, randomizeUserAgent: true },\n      lambdatestOptions: {\n        build: 'CDP Web Automation',\n        name: 'Agent Form Checks',\n        'LT:Options': {\n          username: process.env.LT_USERNAME,\n          accessKey: process.env.LT_ACCESS_KEY,\n        },\n      },\n    });\n\n    console.log('Session created:', session.id);\n\n    const browser = await client.puppeteer.connect(session);\n    const page = (await browser.pages())[0];\n\n    try {\n      await page.goto(FORM_URL, { waitUntil: 'networkidle2' });\n\n      // Check 1: the single input field shows the message you enter\n      await page.type('input#user-message', 'Hello from CDP');\n      // Click from inside the page: under tsx, page.click() can throw \"__name is not defined\"\n      await page.$eval('#showInput', (button) => (button as HTMLElement).click());\n      results.push({\n        check: 'Show message',\n        expected: 'Hello from CDP',\n        actual: await page.$eval('#message', (el) => el.textContent?.trim() ?? ''),\n      });\n\n      // Check 2: the two input fields add up\n      await page.type('#sum1', '25');\n      await page.type('#sum2', '17');\n      await page.$eval('#gettotal button', (button) => (button as HTMLElement).click());\n      results.push({\n        check: 'Get sum',\n        expected: '42',\n        actual: await page.$eval('#addmessage', (el) => el.textContent?.trim() ?? ''),\n      });\n\n      console.table(results);\n      const failed = results.filter((r) => r.actual !== r.expected);\n      if (failed.length) {\n        throw new Error(`Failed checks: ${failed.map((r) => r.check).join(', ')}`);\n      }\n\n      // Mark the test as passed on the TestMu AI dashboard\n      await page.evaluate(\n        (_) => {},\n        `lambdatest_action: ${JSON.stringify({\n          action: 'setTestStatus',\n          arguments: { status: 'passed', remark: `${results.length} form checks passed` },\n        })}`\n      );\n      console.log(`${results.length} form checks passed`);\n    } catch (e) {\n      // Mark the test as failed so the dashboard reflects the real outcome\n      await page.evaluate(\n        (_) => {},\n        `lambdatest_action: ${JSON.stringify({\n          action: 'setTestStatus',\n          arguments: { status: 'failed', remark: (e as Error).message },\n        })}`\n      );\n      throw e;\n    } finally {\n      await browser.close();\n    }\n  } finally {\n    if (session) await client.sessions.release(session.id);\n  }\n}\n\nrun().catch((e) => {\n  console.error('Run failed:', e.message);\n  process.exit(1);\n});"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 11",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "npx tsx agent-form-check.ts"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "The SDK creates a stealth session, prints a dashboard link, and runs the same checks through Browser Cloud",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "SessionManager: Auto-selected stealth user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWeb...\n[EventsService] Started recording for session session_1798714459746_4ixmzs\nSession created: session_1798714459746_4ixmzs\nAdapter: Connecting to session session_1798714459746_4ixmzs via Puppeteer...\nPuppeteer Adapter: LambdaTest Dashboard: https://automation.lambdatest.com/test?build=...&testID=...\nAdapter: Set stealth user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWeb...\nAdapter: Set stealth viewport: 1927x1077\nAdapter: Humanized interactions enabled\n\u250c\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u252c\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u252c\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u252c\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510\n\u2502 (index) \u2502 check          \u2502 expected         \u2502 actual           \u2502\n\u251c\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u253c\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u253c\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u253c\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2524\n\u2502 0       \u2502 'Show message' \u2502 'Hello from CDP' \u2502 'Hello from CDP' \u2502\n\u2502 1       \u2502 'Get sum'      \u2502 '42'             \u2502 '42'             \u2502\n\u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2534\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2534\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2534\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518\n2 form checks passed\nClosing session session_1798714459746_4ixmzs\n[EventsService] Stopped recording for session session_1798714459746_4ixmzs, captured 1 events"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Capturing a screenshot of the result",
        "codeSampleType": "code snippet",
        "programmingLanguage": "TypeScript",
        "text": "// agent-screenshot.ts\nimport { Browser } from '@testmuai/browser-cloud';\nimport { mkdir } from 'node:fs/promises';\n\nconst CHECKBOX_URL = 'https://www.testmuai.com/selenium-playground/checkbox-demo/';\n\nconst client = new Browser();\n\nasync function run() {\n  let session;\n  try {\n    session = await client.sessions.create({\n      adapter: 'puppeteer',\n      stealthConfig: { humanizeInteractions: true, randomizeUserAgent: true },\n      lambdatestOptions: {\n        build: 'CDP Web Automation',\n        name: 'Agent Checkbox Screenshot',\n        'LT:Options': {\n          username: process.env.LT_USERNAME,\n          accessKey: process.env.LT_ACCESS_KEY,\n        },\n      },\n    });\n\n    const browser = await client.puppeteer.connect(session);\n    const page = (await browser.pages())[0];\n\n    await page.goto(CHECKBOX_URL, { waitUntil: 'networkidle2' });\n    // Click from inside the page: under tsx, page.click() can throw \"__name is not defined\"\n    await page.$eval('button::-p-text(Check All)', (button) => (button as HTMLElement).click());\n\n    // Count the ticked boxes in the Multiple Checkbox Demo\n    const checked = await page.$$eval('input[name^=\"option\"]', (boxes) =>\n      boxes.filter((box) => (box as HTMLInputElement).checked).length\n    );\n    console.log(`Checked boxes: ${checked} of 4`);\n\n    // Save a screenshot of the result to ./screenshots\n    await mkdir('./screenshots', { recursive: true });\n    await page.$eval('input[name=\"option1\"]', (box) => box.scrollIntoView({ block: 'center' }));\n    await page.screenshot({ path: './screenshots/checkbox-demo.png' });\n    console.log('Saved screenshots/checkbox-demo.png');\n\n    // Mark the test on the TestMu AI dashboard\n    await page.evaluate(\n      (_) => {},\n      `lambdatest_action: ${JSON.stringify({\n        action: 'setTestStatus',\n        arguments: { status: checked === 4 ? 'passed' : 'failed', remark: `${checked} of 4 boxes checked` },\n      })}`\n    );\n\n    await browser.close();\n  } finally {\n    if (session) await client.sessions.release(session.id);\n  }\n}\n\nrun().catch((e) => {\n  console.error('Run failed:', e.message);\n  process.exit(1);\n});"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "It saves the screenshot from the cloud browser to your machine",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "Checked boxes: 4 of 4\nSaved screenshots/checkbox-demo.png"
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
2. Node.js 22.12 or later installed.

## Running Web Automation Tests With CDP
***

Puppeteer is a CDP client. It connects to a TestMu AI cloud browser over a CDP WebSocket, so no Browser SDK is required. The example fills in the forms on the [Simple Form Demo](https://www.testmuai.com/selenium-playground/simple-form-demo/) page and checks what the page shows back; swap the URL and selectors for your own target.

**Requirements**

- **Node.js 22.12 or later** (check with `node -v`).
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

**3. Create `cdp-test.ts`.** It builds the CDP endpoint from your credentials, connects Puppeteer to the cloud browser, runs two form checks (show a message and add two numbers), marks the test **passed** or **failed** on the dashboard, and disconnects.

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
    name: 'Simple Form Checks',
    username: process.env.LT_USERNAME,
    accessKey: process.env.LT_ACCESS_KEY,
  },
};

const endpoint =
  `wss://${process.env.LT_USERNAME}:${process.env.LT_ACCESS_KEY}` +
  `@cdp.lambdatest.com/puppeteer?capabilities=${encodeURIComponent(JSON.stringify(capabilities))}`;

const FORM_URL = 'https://www.testmuai.com/selenium-playground/simple-form-demo/';

async function run() {
  const browser = await puppeteer.connect({ browserWSEndpoint: endpoint });
  const results: Array<{ check: string; expected: string; actual: string }> = [];
  const page = (await browser.pages())[0];
  try {
    await page.goto(FORM_URL, { waitUntil: 'networkidle2' });

    // Check 1: the single input field shows the message you enter
    await page.type('input#user-message', 'Hello from CDP');
    // Click from inside the page: under tsx, page.click() can throw "__name is not defined"
    await page.$eval('#showInput', (button) => (button as HTMLElement).click());
    results.push({
      check: 'Show message',
      expected: 'Hello from CDP',
      actual: await page.$eval('#message', (el) => el.textContent?.trim() ?? ''),
    });

    // Check 2: the two input fields add up
    await page.type('#sum1', '25');
    await page.type('#sum2', '17');
    await page.$eval('#gettotal button', (button) => (button as HTMLElement).click());
    results.push({
      check: 'Get sum',
      expected: '42',
      actual: await page.$eval('#addmessage', (el) => el.textContent?.trim() ?? ''),
    });

    console.table(results);
    const failed = results.filter((r) => r.actual !== r.expected);
    if (failed.length) {
      throw new Error(`Failed checks: ${failed.map((r) => r.check).join(', ')}`);
    }

    // Mark the test as passed on the TestMu AI dashboard
    await page.evaluate(
      (_) => {},
      `lambdatest_action: ${JSON.stringify({
        action: 'setTestStatus',
        arguments: { status: 'passed', remark: `${results.length} form checks passed` },
      })}`
    );
    console.log(`${results.length} form checks passed`);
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

The checks run on the cloud browser and print their results:

<VerifiedTag value="Verified" />

```text
┌─────────┬────────────────┬──────────────────┬──────────────────┐
│ (index) │ check          │ expected         │ actual           │
├─────────┼────────────────┼──────────────────┼──────────────────┤
│ 0       │ 'Show message' │ 'Hello from CDP' │ 'Hello from CDP' │
│ 1       │ 'Get sum'      │ '42'             │ '42'             │
└─────────┴────────────────┴──────────────────┴──────────────────┘
2 form checks passed
```

To view your test results, navigate to the TestMu AI Web Automation dashboard.


### Run the Same CDP Test in Python With Playwright

Playwright for Python connects to the same endpoint with `connect_over_cdp`. This script builds the endpoint the same way as `cdp-test.ts`, reads your credentials from the `LT_USERNAME` and `LT_ACCESS_KEY` environment variables you set in step 2, runs the same two form checks, and marks the test **passed** or **failed** on the dashboard.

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
        "name": "Simple Form Checks (Python)",
        "username": username,
        "accessKey": access_key,
    },
}

endpoint = (
    f"wss://{quote(username, safe='')}:{quote(access_key, safe='')}"
    f"@cdp.lambdatest.com/puppeteer?capabilities={quote(json.dumps(capabilities), safe='')}"
)

FORM_URL = "https://www.testmuai.com/selenium-playground/simple-form-demo/"


def set_status(page, status, remark):
    action = {"action": "setTestStatus", "arguments": {"status": status, "remark": remark}}
    page.evaluate("_ => {}", "lambdatest_action: " + json.dumps(action))


with sync_playwright() as p:
    browser = p.chromium.connect_over_cdp(endpoint)
    context = browser.contexts[0]
    page = context.pages[0] if context.pages else context.new_page()
    try:
        page.goto(FORM_URL, wait_until="networkidle")
        page.fill("input#user-message", "Hello from CDP")
        page.click("#showInput")
        message = page.inner_text("#message").strip()
        print(f"Message shown: {message}")
        assert message == "Hello from CDP", "the message was not shown"

        page.fill("#sum1", "25")
        page.fill("#sum2", "17")
        page.click("#gettotal button")
        total = page.inner_text("#addmessage").strip()
        print(f"Sum shown: {total}")
        assert total == "42", "the sum is wrong"

        # Mark the test as passed on the TestMu AI dashboard
        set_status(page, "passed", "Form checks passed")
        print("Form checks passed")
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

**2. Create `agent-form-check.ts`.** These are the same form checks from the section above, ported to the Browser SDK: the script creates a stealth session, connects over CDP, runs the checks, marks the test **passed** or **failed**, and releases the session.

<VerifiedTag value="Verified" />

```typescript
// agent-form-check.ts
import { Browser } from '@testmuai/browser-cloud';

const FORM_URL = 'https://www.testmuai.com/selenium-playground/simple-form-demo/';

const client = new Browser();

async function run() {
  let session;
  const results: Array<{ check: string; expected: string; actual: string }> = [];
  try {
    session = await client.sessions.create({
      adapter: 'puppeteer',
      stealthConfig: { humanizeInteractions: true, randomizeUserAgent: true },
      lambdatestOptions: {
        build: 'CDP Web Automation',
        name: 'Agent Form Checks',
        'LT:Options': {
          username: process.env.LT_USERNAME,
          accessKey: process.env.LT_ACCESS_KEY,
        },
      },
    });

    console.log('Session created:', session.id);

    const browser = await client.puppeteer.connect(session);
    const page = (await browser.pages())[0];

    try {
      await page.goto(FORM_URL, { waitUntil: 'networkidle2' });

      // Check 1: the single input field shows the message you enter
      await page.type('input#user-message', 'Hello from CDP');
      // Click from inside the page: under tsx, page.click() can throw "__name is not defined"
      await page.$eval('#showInput', (button) => (button as HTMLElement).click());
      results.push({
        check: 'Show message',
        expected: 'Hello from CDP',
        actual: await page.$eval('#message', (el) => el.textContent?.trim() ?? ''),
      });

      // Check 2: the two input fields add up
      await page.type('#sum1', '25');
      await page.type('#sum2', '17');
      await page.$eval('#gettotal button', (button) => (button as HTMLElement).click());
      results.push({
        check: 'Get sum',
        expected: '42',
        actual: await page.$eval('#addmessage', (el) => el.textContent?.trim() ?? ''),
      });

      console.table(results);
      const failed = results.filter((r) => r.actual !== r.expected);
      if (failed.length) {
        throw new Error(`Failed checks: ${failed.map((r) => r.check).join(', ')}`);
      }

      // Mark the test as passed on the TestMu AI dashboard
      await page.evaluate(
        (_) => {},
        `lambdatest_action: ${JSON.stringify({
          action: 'setTestStatus',
          arguments: { status: 'passed', remark: `${results.length} form checks passed` },
        })}`
      );
      console.log(`${results.length} form checks passed`);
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
  } finally {
    if (session) await client.sessions.release(session.id);
  }
}

run().catch((e) => {
  console.error('Run failed:', e.message);
  process.exit(1);
});
```

**3. Run it:**

<VerifiedTag value="Verified" />

```bash
npx tsx agent-form-check.ts
```

The SDK creates a stealth session, prints a dashboard link, and runs the same checks through Browser Cloud:

<VerifiedTag value="Verified" />

```text
SessionManager: Auto-selected stealth user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWeb...
[EventsService] Started recording for session session_1798714459746_4ixmzs
Session created: session_1798714459746_4ixmzs
Adapter: Connecting to session session_1798714459746_4ixmzs via Puppeteer...
Puppeteer Adapter: LambdaTest Dashboard: https://automation.lambdatest.com/test?build=...&testID=...
Adapter: Set stealth user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWeb...
Adapter: Set stealth viewport: 1927x1077
Adapter: Humanized interactions enabled
┌─────────┬────────────────┬──────────────────┬──────────────────┐
│ (index) │ check          │ expected         │ actual           │
├─────────┼────────────────┼──────────────────┼──────────────────┤
│ 0       │ 'Show message' │ 'Hello from CDP' │ 'Hello from CDP' │
│ 1       │ 'Get sum'      │ '42'             │ '42'             │
└─────────┴────────────────┴──────────────────┴──────────────────┘
2 form checks passed
Closing session session_1798714459746_4ixmzs
[EventsService] Stopped recording for session session_1798714459746_4ixmzs, captured 1 events
```

Open the TestMu AI Web Automation dashboard to watch the run and confirm it is marked **Passed**.

### Capturing a screenshot of the result

Because the SDK hands you a full Puppeteer `page`, an agent can do more than read text. This example ticks every box in the Multiple Checkbox Demo on the [Checkbox Demo](https://www.testmuai.com/selenium-playground/checkbox-demo/) page, counts them, and saves a screenshot to disk.

**Create `agent-screenshot.ts`:**

<VerifiedTag value="Verified" />

```typescript
// agent-screenshot.ts
import { Browser } from '@testmuai/browser-cloud';
import { mkdir } from 'node:fs/promises';

const CHECKBOX_URL = 'https://www.testmuai.com/selenium-playground/checkbox-demo/';

const client = new Browser();

async function run() {
  let session;
  try {
    session = await client.sessions.create({
      adapter: 'puppeteer',
      stealthConfig: { humanizeInteractions: true, randomizeUserAgent: true },
      lambdatestOptions: {
        build: 'CDP Web Automation',
        name: 'Agent Checkbox Screenshot',
        'LT:Options': {
          username: process.env.LT_USERNAME,
          accessKey: process.env.LT_ACCESS_KEY,
        },
      },
    });

    const browser = await client.puppeteer.connect(session);
    const page = (await browser.pages())[0];

    await page.goto(CHECKBOX_URL, { waitUntil: 'networkidle2' });
    // Click from inside the page: under tsx, page.click() can throw "__name is not defined"
    await page.$eval('button::-p-text(Check All)', (button) => (button as HTMLElement).click());

    // Count the ticked boxes in the Multiple Checkbox Demo
    const checked = await page.$$eval('input[name^="option"]', (boxes) =>
      boxes.filter((box) => (box as HTMLInputElement).checked).length
    );
    console.log(`Checked boxes: ${checked} of 4`);

    // Save a screenshot of the result to ./screenshots
    await mkdir('./screenshots', { recursive: true });
    await page.$eval('input[name="option1"]', (box) => box.scrollIntoView({ block: 'center' }));
    await page.screenshot({ path: './screenshots/checkbox-demo.png' });
    console.log('Saved screenshots/checkbox-demo.png');

    // Mark the test on the TestMu AI dashboard
    await page.evaluate(
      (_) => {},
      `lambdatest_action: ${JSON.stringify({
        action: 'setTestStatus',
        arguments: { status: checked === 4 ? 'passed' : 'failed', remark: `${checked} of 4 boxes checked` },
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

Run it with `npx tsx agent-screenshot.ts`. It saves the screenshot from the cloud browser to your machine and, along with the SDK's log lines, prints:

<VerifiedTag value="Verified" />

```text
Checked boxes: 4 of 4
Saved screenshots/checkbox-demo.png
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

