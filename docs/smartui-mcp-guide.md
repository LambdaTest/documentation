---
id: smartui-mcp-guide
title: SmartUI MCP Guide
hide_title: false
sidebar_label: SmartUI MCP Guide
description: Install the SmartUI MCP server so your AI coding agent can find SmartUI builds, explain what changed in a screenshot, review a build, set ignore regions and approve or reject screenshots.
keywords:
  - smartui
  - smartui mcp
  - MCP server
  - visual testing
  - visual regression testing
  - agent skills
  - claude code
  - codex
  - cursor
url: https://www.testmuai.com/support/docs/smartui-mcp-guide/
site_name: TestMu AI
slug: smartui-mcp-guide/
canonical: https://www.testmuai.com/support/docs/smartui-mcp-guide/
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
      "@id": "https://www.testmuai.com/support/docs/smartui-mcp-guide/"
    },
    "headline": "SmartUI MCP Guide",
    "description": "Install the SmartUI MCP server so your AI coding agent can find SmartUI builds, explain what changed in a screenshot, review a build, set ignore regions and approve or reject screenshots.",
    "url": "https://www.testmuai.com/support/docs/smartui-mcp-guide/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "SmartUI",
    "keywords": [
      "smartui",
      "smartui mcp",
      "MCP server",
      "visual regression testing"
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
    "dateModified": "2026-12-14T12:00:00+05:30"
  }) }}
/>

The SmartUI MCP server, [`@lambdatest/smartui-mcp`](https://www.npmjs.com/package/@lambdatest/smartui-mcp), lets your AI coding agent work with SmartUI. With it, the agent can find builds, explain what changed in a screenshot and why, review a whole build, keep known noise out with ignore regions, and approve or reject screenshots. It works with Claude Code, Codex, Gemini CLI, Cursor and other MCP clients.

The server runs on your machine. Screenshots and page data are downloaded and processed locally, and only the results are sent to the agent.

:::info Two ways to use SmartUI from an AI agent
This page covers the SmartUI MCP server, which runs on your machine and has 23 tools. The hosted <BrandName /> MCP Server also has 13 SmartUI tools, with nothing to install; see [SmartUI MCP Tool](/support/docs/smartui-mcp-server/).

| | SmartUI tools in <BrandName /> MCP Server | SmartUI MCP server |
|---|---|---|
| Where it runs | Hosted by <BrandName />; nothing to install | On your machine, as the npm package [`@lambdatest/smartui-mcp`](https://www.npmjs.com/package/@lambdatest/smartui-mcp) |
| Tools | 13 | 23 |
| Works with | Any MCP client, including claude.ai and ChatGPT | Clients that can run a local command: Claude Code, Codex, Gemini CLI, Cursor, Claude Desktop |
| Best for | Checking builds, CI pass or fail gates, approving or rejecting screenshots, uploading screenshots, merging baselines | Reviewing a build: what changed in each screenshot and why (page changes, image crops, history), ignore regions, approving or rejecting screenshots |

Both use the same <BrandName /> username and access key, and you can add both to the same agent.
:::

## Prerequisites

- Node.js 22 (22.23.4 or later), 24 (24.22.1 or later) or 26 (26.12.1 or later).
- Your <BrandName /> **Username** and **Access Key**, from your [profile](https://accounts.lambdatest.com/detail/profile).
- An MCP client, such as Claude Code, Codex, Gemini CLI, Cursor, Windsurf or Claude Desktop.

## Set Up the SmartUI MCP Server

### Step 1: Install the package and set your credentials

<Tabs className="docs__val">
<TabItem value="bash" label="Linux / MacOS" default>

```bash
npm install -g @lambdatest/smartui-mcp
export LT_USERNAME='<username>'
export LT_ACCESS_KEY='<access key>'
```

</TabItem>
<TabItem value="powershell" label="Windows">

```powershell
npm install -g @lambdatest/smartui-mcp
$env:LT_USERNAME='<username>'
$env:LT_ACCESS_KEY='<access key>'
```

</TabItem>
</Tabs>

### Step 2: Add the server to your agent

Run the line for your agent in the same terminal. It saves your credentials in the agent's MCP config, so the server works in every new session. On Windows, write `$env:LT_USERNAME` and `$env:LT_ACCESS_KEY` in place of `$LT_USERNAME` and `$LT_ACCESS_KEY`.

<Tabs className="docs__val">
<TabItem value="claude" label="Claude Code" default>

```bash
claude mcp add smartui -s user -e LT_USERNAME=$LT_USERNAME -e LT_ACCESS_KEY=$LT_ACCESS_KEY -- smartui-mcp
```

</TabItem>
<TabItem value="codex" label="Codex">

```bash
codex mcp add smartui --env LT_USERNAME=$LT_USERNAME --env LT_ACCESS_KEY=$LT_ACCESS_KEY -- smartui-mcp
```

</TabItem>
<TabItem value="gemini" label="Gemini CLI">

```bash
gemini mcp add -s user -e LT_USERNAME=$LT_USERNAME -e LT_ACCESS_KEY=$LT_ACCESS_KEY smartui smartui-mcp
```

</TabItem>
<TabItem value="json" label="Cursor, Windsurf, Claude Desktop">

These apps have no add command. Add the server to their MCP config file: `~/.cursor/mcp.json` for Cursor, `~/.codeium/windsurf/mcp_config.json` for Windsurf, and **Settings > Developer > Edit Config** in Claude Desktop.

```json
{
  "mcpServers": {
    "smartui": {
      "command": "smartui-mcp",
      "env": { "LT_USERNAME": "<username>", "LT_ACCESS_KEY": "<access key>" }
    }
  }
}
```

</TabItem>
</Tabs>

### Step 3: Check the connection

Restart your agent and ask it to check the SmartUI MCP setup. It reports whether your credentials are accepted, the write mode and whether your Node.js version is supported. In Claude Code, `/mcp` lists `smartui` as connected.

To update the server later, run `npm install -g @lambdatest/smartui-mcp@latest` and restart your agent.

## Available Tools

The SmartUI MCP server provides 23 tools. The 13 SmartUI tools of the hosted <BrandName /> MCP Server are listed in [SmartUI MCP Tool](/support/docs/smartui-mcp-server/#available-tools).

| Tool | What it does | Access |
|---|---|---|
| **Find projects and builds** | | |
| `smartui_list_projects` | Lists the projects in your account, optionally filtered by name. | Read-only |
| `smartui_get_build` | Gets one build with its screenshot counts by status: the latest build by default, or a build by id, number or name. | Read-only |
| `smartui_list_screenshots` | Lists the screenshots of a build, filtered by status, name, browser or viewport. | Read-only |
| **See what changed** | | |
| `smartui_get_diff_areas` | Shows where a screenshot differs from its baseline, as numbered areas. | Read-only |
| `smartui_get_dom_changes` | Lists the page elements that changed inside each area: missing, new, text changed, moved, resized or restyled. | Read-only |
| `smartui_get_change_evidence` | Gives the page changes for each area, plus baseline, current and diff crops for areas the page changes do not explain. | Read-only |
| `smartui_get_crops` | Crops the same rectangle out of the baseline, current and diff images, at full resolution. | Read-only |
| `smartui_get_dom` | Lists or searches the page elements captured with a screenshot, by text, tag, id, class or position. | Read-only |
| `smartui_get_screenshot_history` | Shows how a screenshot and its elements looked in earlier builds, and whether an element changes in every build. | Read-only |
| **Review a build** | | |
| `smartui_get_review_next` | Starts or resumes a review of a build and returns the next group of changes. Uses the build's AI summary when one exists. | Read-only, keeps review progress locally |
| `smartui_submit_review_finding` | Records a verdict for a group of changes: bug, expected (with a reason) or dynamic. | Read-only, keeps review progress locally |
| `smartui_finish_review` | Gives the outcome of a review (pass, fail, or needs a person) and the actions it proposes. | Read-only |
| **Stop changes from being flagged again** | | |
| `smartui_get_screenshot_regions` | Lists the regions saved on a screenshot, with their type. | Read-only |
| `smartui_propose_regions` | Proposes regions, with element selectors, that would stop a change from being flagged again. | Read-only |
| `smartui_edit_region` | Adds or removes a region on a screenshot: ignore, select, ignore colors, layout or floating. A region drawn by coordinates can be saved on every browser at the same viewport. | Changes SmartUI |
| **Visual AI** | | |
| `smartui_get_ai_diff` | Reads the stored Visual AI description of a screenshot's changes. | Read-only |
| `smartui_run_ai_diff` | Asks Visual AI to describe a screenshot's changes. | Changes SmartUI, can spend AI credits |
| `smartui_ai_summary_action` | One action on a build's AI summary: generate it, approve or reject a group, create or delete an AI ignore rule, or undo. | Changes SmartUI, can spend AI credits |
| **Decide screenshots** | | |
| `smartui_set_screenshot_status` | Approves or rejects screenshots, or approves them and moves them to the baseline. | Changes SmartUI |
| **Set up and housekeeping** | | |
| `smartui_get_setup_guide` | Gives the steps to add SmartUI screenshots to Playwright, Selenium, Cypress, Puppeteer or WebdriverIO tests, or to a list of URLs. | Read-only |
| `smartui_check_setup` | Checks that the server is set up: credentials, environment, write mode and Node.js version, with what to fix. | Read-only |
| `smartui_create_project` | Creates a SmartUI project. | Changes SmartUI |
| `smartui_clean_local_files` | Deletes the crops, downloads and finished reviews the server keeps on your machine. | Local files only |

### Region types

`smartui_edit_region` adds the same region types as the SmartUI dashboard:

| Type | What it does inside the region |
|---|---|
| `ignore` | Changes are not compared. |
| `select` | Only changes inside select regions are compared. |
| `ignore_colors` | Color changes that keep the same light and dark pattern are not flagged. A change from light to dark, or a change that alters the shapes, still is. |
| `layout` | Only the structure is compared: elements added, removed or moved. For screenshots captured with their page structure, such as web pages and PDFs. |
| `floating` | The content may move by a number of pixels you choose without being flagged. |

`ignore_colors`, `layout` and `floating` regions take effect in builds compared with Smart Ignore. In a build compared pixel by pixel they are saved, and the server tells you they change nothing in that build.

## Changes to Your Account

Five tools change something in SmartUI: `smartui_set_screenshot_status`, `smartui_edit_region`, `smartui_run_ai_diff`, `smartui_ai_summary_action` and `smartui_create_project`. The `SMARTUI_MCP_WRITES` setting decides how they behave:

| Value | What happens |
|---|---|
| `confirm` (default) | You are asked before every change, with the action spelled out. Nothing changes unless you accept. |
| `auto` | Changes run as soon as the agent calls the tool. Use it for runs with nobody to answer, such as CI. |
| `off` | The five tools are not offered. The agent can review and report, but never change anything. |

Set it when you add the server, for example in Claude Code:

```bash
claude mcp add smartui -s user -e LT_USERNAME=$LT_USERNAME -e LT_ACCESS_KEY=$LT_ACCESS_KEY -e SMARTUI_MCP_WRITES=off -- smartui-mcp
```

Only your MCP config can change this setting. The agent has no tool for it, and the server reads no file from your project.

## Example Prompts

Once the server is connected, ask in plain language:

- "What changed in the latest build of my SmartUI project `<project name>`? Is any of it a real bug?"
- "Review build `<build name>` and tell me which changes are expected."
- "Has the banner text on the Home screenshot changed in earlier builds too?"
- "The time on the Account page changes on every run. Stop it from failing my builds."
- "Ignore color changes on the Sign in button in every browser."
- "Approve the screenshots in that build whose changes are expected."
- "Set up SmartUI screenshots for my Playwright tests in a new project called `demo-shop`."

## Agent Skills for SmartUI

Agent skills give your agent step-by-step instructions for a task. These skills set up SmartUI in your test code; use the SmartUI MCP server alongside them to check the builds they produce.

| Skill | Use it to |
|---|---|
| [`smartui-skill`](/support/docs/smartui-agent-skills/) | Add SmartUI visual tests to an existing test suite. |
| `percy-migration-skill` | Move a suite's Percy calls, config and CI to SmartUI. |
| `applitools-migration-skill` | Move a suite's Applitools Eyes calls, config and CI to SmartUI. |

To install the migration skills in Claude Code:

```bash
/plugin marketplace add LambdaTest/agent-skills
/plugin install testmu-migrations@testmu-agent-skills
```

In other agents:

```bash
npx agentskillsforall add https://github.com/LambdaTest/agent-skills.git --skill percy-migration-skill
```

Use `--skill applitools-migration-skill` for the Applitools skill. All skills are in the [Agent Skills repository](https://github.com/LambdaTest/agent-skills).

## Settings

Set these in the `env` of the server in your MCP config, as `-e NAME=value` in the add command.

| Variable | Default | What it does |
|---|---|---|
| `LT_USERNAME`, `LT_ACCESS_KEY` | none | Your <BrandName /> credentials. Tools return a setup error until both are set. |
| `SMARTUI_MCP_WRITES` | `confirm` | `confirm`, `auto` or `off`. See [Changes to Your Account](#changes-to-your-account). |
| `SMARTUI_MCP_HOME` | `~/.smartui-mcp` | Folder for downloaded files, image crops and review progress. |
| `SMARTUI_MCP_INLINE_IMAGES` | `auto` | `auto` sends image crops to clients that show images and file paths to the rest. `always` and `never` force one or the other. |
| `SMARTUI_MCP_LOG_LEVEL` | `info` | `debug`, `info`, `warn` or `error`. Logs go to stderr. |

## Files on Your Machine

The server keeps files only under `SMARTUI_MCP_HOME`, readable only by you:

- **Downloaded screenshots and page data:** up to 1 GB, kept for 7 days.
- **Image crops:** up to 512 MB, kept for 7 days.
- **Review progress:** finished reviews are kept for 30 days, open ones until you finish or delete them.

Old files are removed automatically. Ask your agent to clean up local SmartUI files to remove them sooner.

Your username and access key are sent only to the SmartUI API, over HTTPS.

## Troubleshooting

| Problem | What to do |
|---|---|
| Tools return a setup error about credentials | Ask your agent to check the SmartUI MCP setup; it says what is missing or refused. Then run the add command again with both `LT_USERNAME` and `LT_ACCESS_KEY`, and restart your agent. |
| `npm install -g` fails with a permission error | Use Node.js from a version manager such as nvm, or from Homebrew, rather than `sudo`. |
| npm prints an `EBADENGINE` warning | Your Node.js is older than the versions in [Prerequisites](#prerequisites). Update it. |
| The agent does not see the `smartui` tools | Restart the agent. Then run `smartui-mcp` in a terminal: it prints a `started` line and waits. Press Ctrl+C to stop it. |
| A project you expect is missing | Check that the access key belongs to the account that owns the project. |
