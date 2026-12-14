---
id: smartui-mcp-server
title: Introducing SmartUI MCP Tool
hide_title: false
sidebar_label: SmartUI
description: Debug visual regressions with SmartUI MCP Tool. Find changed screenshots, summarize comparisons, and approve or reject them from your AI client.
keywords:
  - smartui
  - visual testing
  - visual regression testing
  - testmu ai
  - MCP
  - MCP server
url: https://www.testmuai.com/support/docs/smartui-mcp-server/
site_name: TestMu AI
slug: smartui-mcp-server/
canonical: https://www.testmuai.com/support/docs/smartui-mcp-server/

---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import NewTag from '../src/component/newTag';
import CodeBlock from '@theme/CodeBlock';
import {YOUR_LAMBDATEST_USERNAME, YOUR_LAMBDATEST_ACCESS_KEY} from "@site/src/component/keys";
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
      "@id": "https://www.testmuai.com/support/docs/smartui-mcp-server/"
    },
    "headline": "Introducing SmartUI MCP Tool",
    "description": "Debug visual regressions with SmartUI MCP Tool. Find changed screenshots, summarize comparisons, and approve or reject them from your AI client.",
    "url": "https://www.testmuai.com/support/docs/smartui-mcp-server/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "TestMu AI MCP Server",
    "keywords": [
      "smartui",
      "visual testing",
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

# Getting Started with SmartUI MCP Tool
---

SmartUI MCP Tool is part of the [TestMu AI MCP Server](/support/docs/testmu-mcp-server/). It lets you debug visual regressions from SmartUI builds: find the screenshots that changed, summarize each comparison, and approve or reject the result.

:::info Two ways to use SmartUI from an AI agent
This page covers the 13 SmartUI tools of the hosted <BrandName /> MCP Server. There is also a separate SmartUI MCP server with 23 tools that runs on your machine; see the [SmartUI MCP Guide](/support/docs/smartui-mcp-guide/).

| | SmartUI tools in <BrandName /> MCP Server | SmartUI MCP server |
|---|---|---|
| Where it runs | Hosted by <BrandName />; nothing to install | On your machine, as the npm package [`@lambdatest/smartui-mcp`](https://www.npmjs.com/package/@lambdatest/smartui-mcp) |
| Tools | 13 | 23 |
| Works with | Any MCP client, including claude.ai and ChatGPT | Clients that can run a local command: Claude Code, Codex, Gemini CLI, Cursor, Claude Desktop |
| Best for | Checking builds, CI pass or fail gates, approving or rejecting screenshots, uploading screenshots, merging baselines | Reviewing a build: what changed in each screenshot and why (page changes, image crops, history), ignore regions, approving or rejecting screenshots |

Both use the same <BrandName /> username and access key, and you can add both to the same agent.
:::


<div className="ytframe"> 
<div className="youtube" data-embed="2Z5F52XxSxQ" data-loading-attribute="eager">
  <div className="play-button"></div>
</div>
</div>

## How Does It Work?

---

The SmartUI MCP Tool reads your SmartUI projects, builds and comparisons, and can act on them: approve or reject screenshots, merge baselines and upload screenshots as a new build. A typical flow:

1. List your projects and builds with `smartui_list_projects` and `smartui_list_builds`.
2. Check a build with `smartui_get_build_verdict`, or list its screenshots with `smartui_list_comparisons`.
3. Summarize one comparison with `smartui_analyze_comparison` and its `comparison_id`. Pass `include_assets=inline` to attach the baseline, current and compared images so your AI client can look at them and describe what changed.
4. Approve or reject a screenshot by its `ss_id`.

## Available Tools

---

The SmartUI MCP Tool in the hosted <BrandName /> MCP Server provides 13 tools. For the 23 tools of the SmartUI MCP server that runs on your machine, see the [SmartUI MCP Guide](/support/docs/smartui-mcp-guide/#available-tools).

| Tool | What it does | Access |
|---|---|---|
| `smartui_list_projects` | List the SmartUI visual testing projects in the TestMu AI account: project_id, name, platform, project_type, approver, build_count and latest_build_status for each. | Read-only |
| `smartui_get_project` | Get one SmartUI project with its settings: baseline_branch, approvers, smart_baseline, auto_approval_branch, overwrite_screenshot and project_category, alongside platform and project_type. | Read-only |
| `smartui_list_builds` | List the builds in a SmartUI project, newest first: build_id, number, name, status, branch, baseline flag, commit and screenshot count. | Read-only |
| `smartui_get_build` | Get one SmartUI build by build_id or exact build_name: status, branch, baseline flag, commit and screenshot count. | Read-only |
| `smartui_get_build_verdict` | Gets a pass or fail verdict for a SmartUI build, for use as a CI gate. | Read-only |
| `smartui_list_comparisons` | Lists the screenshots in a SmartUI build with their comparison against the baseline: mismatch percentage, status and image URLs. | Read-only |
| `smartui_get_comparison` | Get one SmartUI comparison: mismatch %, status, and the baseline, current and compared image URLs, labelled by role. | Read-only |
| `smartui_analyze_comparison` | Summarizes one SmartUI comparison: mismatch percentage, a mismatch band, status and the baseline, current and compared images. | Read-only |
| `smartui_upload_screenshots` | Uploads PNG or JPEG screenshots to a SmartUI project as a new build. | Changes data (destructive) |
| `smartui_approve_screenshot` | Approve screenshots in a SmartUI build. | Changes data (destructive) |
| `smartui_reject_screenshot` | Reject screenshots in a SmartUI build. | Changes data (destructive) |
| `smartui_merge_branch_baseline` | Merge the latest approved build of one branch into the latest approved build of another branch in the same SmartUI project, creating a build named merged-branch/&lt;source&gt;-&lt;target&gt;-&lt;id&gt; on the target branch. | Changes data (destructive) |
| `smartui_merge_build_baseline` | Merges one SmartUI build into another in the same project and marks the result as the project baseline. This cannot be undone through the MCP server. | Changes data (destructive) |

**Access** shows what a tool can do to your account: *Read-only* tools only read data; *Changes data* tools create or edit something; *destructive* tools overwrite, delete, stop, approve, merge, spend credits or place calls, so your AI client may ask you to confirm before it runs them.

## How to Invoke

---

Once your MCP client is connected, use natural language to interact with the SmartUI tool. Example prompts:

- "Did the latest SmartUI build of my Checkout project pass?"
- "Which screenshots changed in build `<build name>` and by how much?"
- "Analyze comparison `<comparison_id>` and show me the images."
- "Approve the header screenshot in that build."

Your AI client will route the request to the appropriate tool.

## Error Handling

---

If a project, build or comparison id is wrong, or the comparison has no images yet, the tool returns a plain message saying what is missing. Use the list tools to find the right id and retry.

<nav aria-label='breadcrumbs'>
  <ul className='breadcrumbs'>
    <li className='breadcrumbs__item'>
      <a className='breadcrumbs__link' href={BRAND_URL}>
        Home
      </a>
    </li>
    <li className='breadcrumbs__item'>
      <a className='breadcrumbs__link' target="_self" href={`${BRAND_URL}/support/docs/`}>
        Support
      </a>
    </li>
    <li className='breadcrumbs__item breadcrumbs__item--active'>
      <span className='breadcrumbs__link'>
        SmartUI MCP Tool
      </span>
    </li>
  </ul>
</nav>
