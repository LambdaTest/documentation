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

SmartUI MCP Tool is part of the [TestMu AI MCP Server](/support/docs/testmu-mcp-server/). It lets you debug visual regressions from SmartUI builds: find the screenshots that changed, read SmartUI's Visual AI summary of a build, and approve or reject the result.

:::info For the full SmartUI toolset, use the SmartUI MCP server
This page covers the 24 SmartUI tools of the hosted <BrandName /> MCP Server. The [SmartUI MCP server](/support/docs/smartui-mcp-guide/) runs on your machine and adds the compute-heavy analysis, and is the recommended way to use SmartUI from an AI agent.

The hosted tools do not run compute-heavy analysis, such as page changes, image crops or proposing ignore regions. Use them when:

- your team cannot install npm packages, as in some enterprise environments, or
- you use Claude apps such as claude.ai, or ChatGPT, for everyday tasks such as checking a build or approving screenshots.
:::


<div className="ytframe"> 
<div className="youtube" data-embed="2Z5F52XxSxQ" data-loading-attribute="eager">
  <div className="play-button"></div>
</div>
</div>

## How Does It Work?

---

The SmartUI MCP Tool reads your SmartUI projects, builds, comparisons and Visual AI results, and can act on them: approve or reject screenshots, merge baselines, upload screenshots as a new build, and manage AI ignore rules. A typical flow:

1. List your projects and builds with `smartui_list_projects` and `smartui_list_builds`.
2. Check a build with `smartui_get_build_verdict`, or list its screenshots with `smartui_list_comparisons`.
3. Read what changed with `smartui_load_ai_summary`, which groups the build's changes across screenshots, or open one comparison with `smartui_get_comparison` and its `comparison_id` to get the baseline, current and compared images.
4. Approve or reject a screenshot by its `ss_id`.

## Available Tools

---

The SmartUI MCP Tool in the hosted <BrandName /> MCP Server provides 24 tools. For the 23 tools of the SmartUI MCP server that runs on your machine, see the [SmartUI MCP Guide](/support/docs/smartui-mcp-guide/#available-tools).

| Tool | What it does | Access |
|---|---|---|
| `smartui_list_projects` | List the SmartUI projects in the TestMu AI account, most recently updated first, with search by name: project_id, name, platform, project_type, approver, build_count and latest_build_status. | Read-only |
| `smartui_get_project` | Get one SmartUI project with its settings: baseline_strategy, baseline_branch, approvers, smart_baseline, auto_approval_branch, overwrite_screenshot and project_category. | Read-only |
| `smartui_create_project` | Create a SmartUI project for web or app screenshots, optionally with a baseline_strategy. Not needed before a first run: the SmartUI CLI creates the project from `PROJECT_NAME`. | Changes data |
| `smartui_list_builds` | List the builds in a SmartUI project, newest first: build_id, number, name, status, branch, baseline flag, commit and screenshot count. | Read-only |
| `smartui_get_build` | Get one SmartUI build by build_id or exact build_name: status, branch, baseline flag, commit, screenshot count, and the errors and warnings from its run, grouped with the screenshots each affected. | Read-only |
| `smartui_get_build_verdict` | Get a pass or fail verdict for a SmartUI build, for use as a CI gate: passed, failed, pending_approval, running or error, with per-status totals and the screenshots that block it. | Read-only |
| `smartui_list_comparisons` | List the screenshots in a SmartUI build with their comparison against the baseline: comparison_id, ss_id, name, browser, resolution, mismatch percentage, status and image URLs. | Read-only |
| `smartui_get_comparison` | Get one SmartUI comparison: mismatch %, status, and the baseline, current and compared image URLs, labelled by role. | Read-only |
| `smartui_get_screenshot_regions` | List the regions stored on one screenshot (ignore, select, ignore colors, layout and floating) and the ignore options set in the test code. | Read-only |
| `smartui_load_ai_summary` | Load the stored Visual AI summary of a build: overall text and risk, and the changes grouped across screenshots, likely bugs first. It never starts a new summary. | Changes data (destructive) |
| `smartui_load_ai_changes` | Load the changes the build's AI summary found on one screenshot, each with a title, description, box and change_id. | Changes data (destructive) |
| `smartui_generate_ai_summary` | Start the Visual AI summary of a build. Spends AI credits. | Changes data (destructive) |
| `smartui_get_ai_diff` | Read the stored Visual AI diff of one screenshot against its baseline: a title, description and box per change. It never starts one. | Read-only |
| `smartui_run_ai_diff` | Ask Visual AI to describe the changes of one screenshot against its baseline. Spends AI credits unless a result is already stored. | Changes data (destructive) |
| `smartui_list_ai_ignore_rules` | List the active AI ignore rules of a SmartUI project. An AI ignore rule only leaves matching changes out of later AI summaries; it is not an ignore region. | Read-only |
| `smartui_create_ai_ignore_rule` | Make an AI ignore rule from one change found by the AI summary (change_id from `smartui_load_ai_changes`). | Changes data |
| `smartui_ignore_ai_summary_group` | Ignore one group of a build's AI summary: SmartUI makes an AI ignore rule from it and can regroup the summary, which spends AI credits. | Changes data (destructive) |
| `smartui_delete_ai_ignore_rule` | Delete an AI ignore rule; later AI summaries include the changes it hid. | Changes data (destructive) |
| `smartui_upload_screenshots` | Upload PNG or JPEG screenshots to a SmartUI project as a new build, from public image URLs. | Changes data (destructive) |
| `smartui_approve_screenshot` | Approve screenshots in a SmartUI build by comparison_id or ss_id, or every screenshot that matches. | Changes data (destructive) |
| `smartui_reject_screenshot` | Reject screenshots in a SmartUI build by comparison_id or ss_id, or every screenshot that matches. | Changes data (destructive) |
| `smartui_merge_branch_baseline` | Merge the latest approved build of one branch into the latest approved build of another branch in the same SmartUI project, creating a build named merged-branch/&lt;source&gt;-&lt;target&gt;-&lt;id&gt; on the target branch. | Changes data (destructive) |
| `smartui_merge_build_baseline` | Merge one SmartUI build into another in the same project and mark the result as the project baseline. This cannot be undone through the MCP server. | Changes data (destructive) |
| `smartui_get_setup_guide` | Step-by-step setup for taking SmartUI screenshots from a test framework, or from a list of URLs with no test code. Changes nothing. | Read-only |

**Access** shows what a tool can do to your account: *Read-only* tools only read data; *Changes data* tools create or edit something; *destructive* tools overwrite, delete, stop, approve, merge, spend credits or place calls, so your AI client may ask you to confirm before it runs them.

## How to Invoke

---

Once your MCP client is connected, use natural language to interact with the SmartUI tool. Example prompts:

- "Did the latest SmartUI build of my Checkout project pass?"
- "Which screenshots changed in build `<build name>` and by how much?"
- "Summarize what changed in the latest build of my Checkout project."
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
