---
id: smartui-agent-plugin
title: SmartUI Agent Plugin for Claude Code and Codex
sidebar_label: SmartUI Agent Plugin
description: "Install the SmartUI Agent Plugin in Claude Code or Codex so your coding agent can baseline pages, compare after a change and explain what changed."
keywords:
  - SmartUI Agent Plugin
  - Claude Code plugin
  - Codex plugin
  - Claude Code visual testing
  - Codex visual testing
  - AI coding agent
  - Visual regression testing
  - TestMu AI SmartUI
slug: smartui-agent-plugin/
url: https://www.testmuai.com/support/docs/smartui-agent-plugin/
site_name: TestMu AI
canonical: https://www.testmuai.com/support/docs/smartui-agent-plugin/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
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
      "@id": "https://www.testmuai.com/support/docs/smartui-agent-plugin/"
    },
    "headline": "SmartUI Agent Plugin for Claude Code and Codex",
    "description": "Install the SmartUI Agent Plugin in Claude Code or Codex so your coding agent can baseline pages, compare after a change and explain what changed.",
    "url": "https://www.testmuai.com/support/docs/smartui-agent-plugin/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "SmartUI",
    "keywords": [
      "SmartUI Agent Plugin",
      "Claude Code visual testing",
      "Codex visual testing"
    ],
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
    "dateModified": "2026-12-30T12:00:00+05:30"
  }) }}
/>

# SmartUI Agent Plugin for Claude Code and Codex

The [SmartUI Agent Plugin](https://github.com/LambdaTest/smartui-plugin) adds <BrandName /> SmartUI visual testing to Claude Code and Codex. Your agent can take a baseline of your pages, make the change you asked for, compare the result and tell you what changed, including anything you did not ask for.

One install gives your agent:

| Part | What it does |
|---|---|
| `setup` skill | Detects your test framework and adds SmartUI snapshots to your tests. Shows you every file before changing it |
| `capture` skill | Takes snapshots of a list of URLs, `localhost` included, with no test code. Keeps a baseline for each Git branch and compares against it |
| `check` skill | Reviews a build and reports unexpected changes first. Never approves or rejects on its own |
| `smartui-skill` | Reference for the install, config, snapshot call and run command of each framework |
| SmartUI MCP server | Lets the agent read projects, builds and changes, and make the account changes you approve |

:::info Plugin, MCP server or skill?
Use the plugin if you work in Claude Code or Codex. For other agents, add the [SmartUI MCP server](/support/docs/smartui-mcp-guide/) or the [SmartUI skill](/support/docs/smartui-agent-skills/) on its own. To move tests from Percy, Applitools Eyes or Lost Pixel, see [Migration Skills](/support/docs/smartui-agent-skills/#migration-skills).
:::

## Prerequisites

- Claude Code or Codex.
- Node.js 22 (22.23.4 or later), 24 (24.22.1 or later) or 26 (26.12.1 or later), with npm.
- A [<BrandName /> account](https://www.testmuai.com/register/) with SmartUI, and your **Username** and **Access Key** from your [profile](https://accounts.lambdatest.com/detail/profile).
- Network access to `api.lambdatest.com` and `smartui.lambdatest.com`. The first run also downloads packages from the npm registry, and the first capture downloads Chromium, Firefox and WebKit.

## Step 1: Install the plugin

<Tabs className="docs__val" groupId="agent">
<TabItem value="claude" label="Claude Code" default>

Run these commands in Claude Code:

```text
/plugin marketplace add LambdaTest/smartui-plugin
/plugin install smartui@testmu-smartui
```

Then restart Claude Code.

</TabItem>
<TabItem value="codex" label="Codex">

Run these commands in your terminal:

```bash
codex plugin marketplace add LambdaTest/smartui-plugin
codex plugin add smartui@testmu-smartui
```

Then start a new Codex session.

</TabItem>
</Tabs>

## Step 2: Log in once

Run this command in your own terminal, not in the agent's chat:

```bash
npx @lambdatest/smartui-cli@latest login
```

It asks for your username and access key, checks them with SmartUI and stores them in `~/.testmuai/smartui/credentials.json`, readable only by you. The SmartUI CLI and the MCP server both use this login. If your agent was already open, restart it.

- To see who is logged in, run `npx @lambdatest/smartui-cli@latest whoami`.
- To remove the stored login, run `npx @lambdatest/smartui-cli@latest logout`.
- In CI, set `LT_USERNAME` and `LT_ACCESS_KEY` instead. They take priority over the stored login.
- If `PROJECT_TOKEN` is set, the CLI ignores the stored login. Unset it before you use the plugin.

:::warning
Never paste your access key into the agent's chat. The plugin does not ask for it there.
:::

To check the connection, ask your agent: "Check the SmartUI setup".

## Step 3: Ask your agent

Pick the row that matches your project. In Codex, ask in words.

| Your project | In Claude Code | In words |
|---|---|---|
| Has Playwright, Selenium, Cypress, Puppeteer or WebdriverIO tests | `/smartui:setup` | "Set up SmartUI visual testing for this project" |
| Has pages but no visual tests | `/smartui:capture baseline http://localhost:3000` | "Use the SmartUI capture skill to baseline http://localhost:3000" |
| Already runs SmartUI builds | `/smartui:check` | "Review the latest SmartUI build" |

You can name the framework, as in `/smartui:setup playwright`, or the project or build, as in `/smartui:check <project name>` or `/smartui:check <build id>`.

## Check what your agent changed

This example uses a shop with a home page and a cart, running on `localhost`.

1. **Take a baseline.** Ask: "Baseline http://localhost:3000 and http://localhost:3000/cart in SmartUI". The agent shows the pages, project, browsers, widths and number of screenshots, and runs only after you agree. The build is named `baseline <branch>`.
2. **Approve the baseline if the agent asks.** SmartUI compares only against an approved build.
3. **Make the change.** Ask: "Make the price bigger and the buy button red".
4. **Compare.** Ask: "Compare after my change", or run `/smartui:capture compare`. The agent captures the same pages and compares them with the baseline of your branch. In a new session, it finds the baseline by its name and asks you for the pages again.
5. **Read the report.** The agent lists what changed, unexpected changes first. For example: price `font-size` 20px to 28px, button `background-color` blue to red.

### Capture defaults

- **Browsers and widths:** Chrome at 1920 and 375 pixels. To change them, say so in your request, for example "in Chrome and Firefox at 1440 and 390". You can use Chrome, Firefox, Safari and Edge, and up to 5 widths.
- **Project:** the name of your repository folder, unless you name a project.
- **Smart Ignore:** on. Content that only moved because something above it grew or shrank is not reported.
- **Localhost:** works without a tunnel. The CLI uploads the CSS, images and fonts from your machine.

:::note
Every capture creates a SmartUI build and counts toward your screenshot quota.
:::

## Changes to your SmartUI account

Reviewing a build does not change your account. These actions do:

| Action | How you are asked |
|---|---|
| Capture pages: creates a build, and a project if the name is new | The agent shows what will run and waits for your yes |
| Approve or reject screenshots, or move them to the baseline | The MCP server asks you to confirm |
| Add or remove a region, such as an ignore region | The MCP server asks you to confirm |
| Create a project with the MCP server | The MCP server asks you to confirm |
| Run Visual AI, or act on the AI summary of a build. Can spend AI credits | The MCP server asks you to confirm |

By default, the MCP server asks before every change and nothing changes unless you accept. In Claude Code, you answer the question yourself in a prompt. In a client that cannot show the prompt, the agent shows you the action and continues only after you agree. For details, see [Changes to Your Account](/support/docs/smartui-mcp-guide/#changes-to-your-account).

To stop a change from being flagged again, ask: "Propose ignore regions for this change". The agent shows its proposals and applies only the ones you approve.

## Files the plugin adds

| Location | What is stored |
|---|---|
| `~/.testmuai/smartui/credentials.json` | Your login, until you run `logout` |
| `~/.cache/testmu-smartui/` | The MCP server and the SmartUI CLI. Installed once per version. Browsers go to Playwright's own cache folder |
| `.smartui.log` in your repository folder | The log of a run. The agent deletes it after a capture that worked. After `setup` it can stay, so do not commit it |

Captures add no dependencies to your repository. The `setup` skill does: it adds the SmartUI CLI and the driver for your framework.

The MCP server also keeps downloaded screenshots on your machine. See [Files on Your Machine](/support/docs/smartui-mcp-guide/#files-on-your-machine).

## Try it on the demo shop

The plugin repository has a one-page sample store. Clone it and start the store:

```bash
git clone https://github.com/LambdaTest/smartui-plugin.git
cd smartui-plugin
npx serve examples/demo-shop -l 3000
```

Open your agent in the same folder and ask for a baseline of `http://localhost:3000`. Then ask it to change the **Add to cart** buttons from green to red, and to compare after the change.

## Update the plugin

<Tabs className="docs__val" groupId="agent">
<TabItem value="claude" label="Claude Code" default>

Run these commands in your terminal:

```bash
claude plugin marketplace update testmu-smartui
claude plugin update smartui@testmu-smartui
```

Then restart Claude Code.

</TabItem>
<TabItem value="codex" label="Codex">

Run this command in your terminal:

```bash
codex plugin marketplace upgrade testmu-smartui
```

Then start a new Codex session.

</TabItem>
</Tabs>

## Troubleshooting

| Problem | What to do |
|---|---|
| The agent does not see the SmartUI skills or tools | Restart Claude Code, or start a new Codex session. |
| The agent reports missing credentials | Run `npx @lambdatest/smartui-cli@latest login` in your terminal, then restart the agent. |
| SmartUI refuses your credentials | Log in again with your current access key. If `LT_USERNAME` and `LT_ACCESS_KEY` are set, check them too, because they take priority. If `PROJECT_TOKEN` is set, unset it. |
| The MCP server does not start | Check that `node -v` shows a version from the [Prerequisites](#prerequisites) and that npm is installed. The first start needs access to the npm registry. |
| Compare does not start | The branch has no baseline yet, or its baseline is not approved or still processing. Take or approve the baseline first. |
| The first build after `setup` fails | Playwright's browser may be missing. Run `npx playwright install chromium`, then run the tests again. |

If the problem continues, [open an issue](https://github.com/LambdaTest/smartui-plugin/issues) in the plugin repository.

## Related pages

- [SmartUI MCP Guide](/support/docs/smartui-mcp-guide/)
- [SmartUI Agent Skills](/support/docs/smartui-agent-skills/)
- [Baseline Management](/support/docs/smartui-baseline-management/)
- [Running Your First Project](/support/docs/smartui-running-your-first-project/)
