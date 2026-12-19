---
id: browser-cloud-skyvern
title: Run Skyvern on a Cloud Browser over CDP
hide_title: true
sidebar_label: Skyvern (Python)
description: Connect Skyvern to TestMu AI Browser Cloud over CDP. Build the endpoint from env vars, run a task on your staging app, then replay the session.
keywords:
  - skyvern cdp
  - skyvern remote browser
  - skyvern cloud browser
  - skyvern python
  - skyvern playwright
url: https://www.testmuai.com/support/docs/browser-cloud-skyvern/
site_name: TestMu AI
slug: browser-cloud-skyvern/
canonical: https://www.testmuai.com/support/docs/browser-cloud-skyvern/
---

import BrandName, { BRAND_URL } from '@site/src/component/BrandName';


<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/browser-cloud-skyvern/"
    },
    "headline": "Run Skyvern on TestMu AI Browser Cloud",
    "description": "Connect Skyvern to TestMu AI Browser Cloud over CDP. Build the endpoint from env vars, run a task on your staging app, then replay the session.",
    "url": "https://www.testmuai.com/support/docs/browser-cloud-skyvern/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Browser Cloud",
    "keywords": [
      "skyvern cdp",
      "skyvern remote browser",
      "skyvern cloud browser"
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
      "url": "https://www.testmuai.com/",
      "alternateName": [
        "TestMuAI",
        "TestMu",
        "LambdaTest"
      ],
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
    "datePublished": "2026-12-18T12:00:00+05:30",
    "dateModified": "2026-12-18T12:00:00+05:30"
  }) }}
/>

# Run Skyvern on TestMu AI Browser Cloud

[Skyvern](https://github.com/Skyvern-AI/skyvern) can attach to a browser that is already running, through its `connect_to_browser_over_cdp()` SDK method. Point that method at a <BrandName /> (formerly LambdaTest) Browser Cloud CDP endpoint, and your Skyvern agent works in a cloud browser that records video, console and network logs.

Skyvern decides what to do; Browser Cloud is where the browser runs.

:::note
Live-tested on December 18, 2026 with Skyvern 1.0.58 on Python 3.13: Skyvern connected to a Windows 10 Chrome session, opened a page, read its title, and the session ended when the run returned. The full task run in `run_signup.py` and the dashboard logs are still being confirmed. This note is removed when those checks pass.
:::

## Prerequisites

1. A <BrandName /> account. Your **Username** and **Access Key** are under **Settings** > **Account Settings**.
2. Python 3.11 or newer. Skyvern's sources differ on the upper bound: the quickstart lists 3.11 to 3.14, the README 3.11 to 3.13.
3. An LLM key that Skyvern supports, set in a `.env` file in your working folder. Skyvern reads `LLM_KEY` from `.env` in local mode. See Skyvern's [configuration reference](https://www.skyvern.com/docs/reference/configuration) for OpenAI and other providers.
4. A web app you own, such as a staging site with a signup form.

```bash title=".env (Anthropic example)"
ENABLE_ANTHROPIC=true
ANTHROPIC_API_KEY=sk-ant-...
LLM_KEY=ANTHROPIC_CLAUDE4.7_OPUS
```

Install the Skyvern SDK with its local extra, then set your <BrandName /> credentials and staging URL:

```bash
pip install "skyvern[local]"

export LT_USERNAME="your-username"
export LT_ACCESS_KEY="your-access-key"
export STAGING_SIGNUP_URL="https://staging.example.com/signup"
```


## Build the Browser Cloud CDP URL

Browser Cloud takes a WebSocket endpoint with your capabilities as URL-encoded JSON: `wss://USERNAME:ACCESS_KEY@cdp.lambdatest.com/puppeteer?capabilities=<URL-encoded JSON>`. Save this helper as `testmu_cdp.py`. It reads credentials from environment variables, so no key lives in your code.

```python title="testmu_cdp.py"
import json
import os
from urllib.parse import quote


def testmu_cdp_url(name: str) -> str:
    user = os.environ["LT_USERNAME"]
    key = os.environ["LT_ACCESS_KEY"]
    capabilities = {
        "browserName": "Chrome",
        "browserVersion": "latest",
        "LT:Options": {
            "platformName": "Windows 10",
            "build": "Skyvern",
            "name": name,
            "username": user,
            "accessKey": key,
            "video": True,
            "console": True,
            "network": True,
        },
    }
    return (
        f"wss://{quote(user, safe='')}:{quote(key, safe='')}"
        "@cdp.lambdatest.com/puppeteer?capabilities="
        + quote(json.dumps(capabilities), safe="")
    )
```

:::warning
The endpoint contains your access key. Never print it, log it or commit it. Do not turn on Playwright debug logging (`DEBUG=pw:*`): it prints the full connection URL, including your access key. Print errors only through the `mask()` helper in the example below.
:::


## Run a Skyvern Task on Your Staging App

This example opens your staging signup page, asks Skyvern to fill and submit the form, then checks for the success message.

```python title="run_signup.py"
import asyncio
import os
from urllib.parse import quote

from skyvern import Skyvern

from testmu_cdp import testmu_cdp_url


def mask(text: str) -> str:
    key = os.environ.get("LT_ACCESS_KEY", "")
    if not key:
        return text
    return text.replace(key, "****").replace(quote(key, safe=""), "****")


async def main() -> None:
    skyvern = Skyvern.local()
    browser = None
    try:
        browser = await skyvern.connect_to_browser_over_cdp(
            cdp_url=testmu_cdp_url("Skyvern signup check")
        )
        page = await browser.get_working_page()
        await page.goto(os.environ["STAGING_SIGNUP_URL"])
        task = await page.agent.run_task(
            prompt=(
                "Fill the signup form with the name Test User and the email "
                "qa+skyvern@example.com, then submit the form."
            )
        )
        print("Task status:", mask(str(task.status)))
        passed = await page.validate(prompt="The page shows a signup success message")
        print("PASS" if passed else "FAIL")
        if not passed:
            raise SystemExit(1)
    except Exception as exc:
        print("Run failed:", mask(str(exc)))
        raise SystemExit(1)
    finally:
        if browser is not None:
            try:
                await browser.close()
            except Exception as exc:
                print("Browser close failed:", mask(str(exc)))
        try:
            await skyvern.aclose()
        except Exception as exc:
            print("Client close failed:", mask(str(exc)))


asyncio.run(main())
```

Run it with `python run_signup.py`. Use a test email address that your staging app accepts, and run this against sites you own.


## What You Should See

- The terminal prints `Task status:` with the status Skyvern reports, then `PASS` when Skyvern finds the success message. On `FAIL` or an error, the script exits with code 1, so a CI job fails.
- In the [Web Automation Dashboard](https://automation.lambdatest.com/logs/), the session appears under the build **Skyvern** with the name `Skyvern signup check`. When the run returns, its status is **Completed**.
- Open the session to replay the video and read the console and network logs. See [Replay and debug sessions](/support/docs/browser-cloud-debugging/).


## Troubleshooting

| Symptom | Likely cause and fix |
|---|---|
| Connection error with HTTP 401 | Browser Cloud rejected the username or access key. Check `LT_USERNAME` and `LT_ACCESS_KEY` in the shell that runs the script. |
| Connection error without HTTP 401 | The script never reached Browser Cloud. Allow outbound WebSocket traffic to `cdp.lambdatest.com` on port 443. |
| No session in the dashboard, but a browser opened on your machine | Skyvern launched a local browser instead. Check that your code calls `connect_to_browser_over_cdp()` with the Browser Cloud URL. |
| Skyvern stops before it acts, with a model or key error | Skyvern could not find an LLM. Check `LLM_KEY` and the provider key in `.env`. |
| Session ends partway through a long task | No commands reached the browser for `idleTimeout` seconds (default 300). Add `"idleTimeout": 1800` to `LT:Options`; 1800 is the maximum. |
| Staging page does not load | Your staging site is not reachable from the internet. Start a TestMu AI tunnel and add `"tunnel": True` and `"tunnelName": "<your-tunnel>"` to `LT:Options`. See [Test locally hosted pages](/support/docs/testing-locally-hosted-pages/). |


## Next Steps

- [Set up Browser Cloud in your coding agent](https://www.testmuai.com/browser-cloud/agents/)
- [Browser Cloud overview](https://www.testmuai.com/browser-cloud/)
- [Run tests with Chrome DevTools Protocol](/support/docs/run-tests-with-chrome-devtools-protocol/)
- [Test locally hosted pages (tunnel)](/support/docs/testing-locally-hosted-pages/)
- [Replay and debug sessions](/support/docs/browser-cloud-debugging/)
