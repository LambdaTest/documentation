---
id: hyperexecute-mcp-server
title: Introducing HyperExecute MCP Tool
hide_title: false
sidebar_label: HyperExecute
description: HyperExecute MCP Tool lets you set up test jobs, generate YAML configurations, and monitor HyperExecute runs directly from your IDE using natural language prompts.
keywords:
  - hyperexecute performance testing
  - hyperexecute
  - testmu ai
  - MCP
  - MCP server
url: https://www.testmuai.com/support/docs/hyperexecute-mcp-server/
site_name: TestMu AI
slug: hyperexecute-mcp-server/
canonical: https://www.testmuai.com/support/docs/hyperexecute-mcp-server/
---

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
      "@id": "https://www.testmuai.com/support/docs/hyperexecute-mcp-server/"
    },
    "headline": "Introducing HyperExecute MCP Tool",
    "description": "HyperExecute MCP Tool lets you set up test jobs, generate YAML configurations, and monitor HyperExecute runs directly from your IDE using natural language prompts.",
    "url": "https://www.testmuai.com/support/docs/hyperexecute-mcp-server/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "TestMu AI MCP Server",
    "keywords": [
      "hyperexecute performance testing",
      "hyperexecute",
      "testmu ai"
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
    "dateModified": "2026-05-12T15:56:11+05:30"
  }) }}
/>

# Getting Started with HyperExecute MCP Tool
---

HyperExecute MCP Tool is part of the [TestMu AI MCP Server](/support/docs/testmu-mcp-server/). It lets you set up HyperExecute test jobs, generate YAML configurations, and monitor runs directly from your IDE using natural language prompts.

<div className="ytframe"> 
<div className="youtube" data-embed="tLe5VPcGDxs">
    <div className="play-button"></div>
</div>
</div>

## Key Benefits

---

Here are the key benefits of using the HyperExecute tool:

- **Automated Setup:** Reduce configuration time from hours to seconds
- **Smart Analysis:** Automatically identify project types, frameworks, and test structures
- **Dynamic Commands:** Generate precise test commands tailored to your project
- **Auto-Configuration:** Create accurate YAML configuration files without manual intervention
- **Real-Time Monitoring:** Track test executions with immediate updates
- **Efficient Debugging:** Inspect test results with comprehensive recordings
- **Instant Documentation:** Access relevant documentation through integrated AI agents

## Available Tools

---

The HyperExecute MCP Tool provides 14 tools to generate YAML, search the documentation, and inspect jobs, tasks, stages, logs and artifacts.

| Tool | What it does | Access |
|---|---|---|
| `hyperexecute_generate_yaml` | Generates a HyperExecute YAML file for running tests on TestMu AI HyperExecute. | Read-only |
| `hyperexecute_search_docs` | Searches the public HyperExecute documentation on testmuai.com and returns the most relevant passages, each with its page title and source URL. | Read-only |
| `hyperexecute_get_job` | Gets one HyperExecute job: status, label, job number, start and end time, wall-clock duration, task list and test counts. | Read-only |
| `hyperexecute_list_job_sessions` | Lists the test sessions of one HyperExecute job, one page at a time (default 10, at most 20 per page), with each session's id, scenario name, task id, status and duration. | Read-only |
| `hyperexecute_list_jobs` | Lists HyperExecute jobs of the signed-in user's organization that the user may see (team and project permissions apply), newest first, 10 per page by default and at most 50. | Read-only |
| `hyperexecute_list_job_artifacts` | Lists the artifacts a HyperExecute job uploaded, with each artifact's id, name, size in bytes, status and expiry. | Read-only |
| `hyperexecute_get_task_errors` | Gets the categorized errors (AI root-cause analysis: error type, file and line, error text, root cause and suggested fix) that HyperExecute recorded for the failed stages of a job. | Read-only |
| `hyperexecute_get_artifact_download_url` | Checks that a HyperExecute job has an artifact of this name (artifact names from hyperexecute_list_job_artifacts) and returns its size, status and expiry, with the link to the job's page on the HyperExecute dashboard, where the signed-in user downloads it. | Read-only |
| `hyperexecute_get_artifact` | Gets one artifact of a HyperExecute job by artifact id or name: id, name, size in bytes, status and expiry. | Read-only |
| `hyperexecute_list_task_stages` | Lists the stages of one HyperExecute task (cache download, setup, pre steps, one stage per scenario and per retry, post steps) with each stage's id, type, name, status, order, iteration (retry number) and timing. | Read-only |
| `hyperexecute_get_stage_logs` | Gets a download link for the log file of one HyperExecute stage (stage ids from hyperexecute_list_task_stages). | Read-only |
| `hyperexecute_list_stage_tests` | Lists the ids of the tests (browser or device sessions) one HyperExecute scenario stage ran (stage ids from hyperexecute_list_task_stages). | Read-only |
| `hyperexecute_get_task_logs` | Gets a download link for the log file of every stage of one HyperExecute task (task ids from hyperexecute_get_job), with each stage's name, type and status. | Read-only |
| `hyperexecute_analyze_job` | Builds a failure report for one HyperExecute job: job status, duration and scenario counts, then one row per scenario stage (retries included) with its status, task, and the session that ran it. | Read-only |

**Access** shows what a tool can do to your account: *Read-only* tools only read data; *Changes data* tools create or edit something; *destructive* tools overwrite, delete, stop, approve, merge, spend credits or place calls, so your AI client may ask you to confirm before it runs them.

## How to Invoke

---

Once your MCP client is connected, use natural language to interact with the HyperExecute tool. Example prompts:

- "Analyze this project and create a HyperExecute YAML file."
- "What does `failFast` mean in HyperExecute?"
- "Get the status of HyperExecute job `<jobID>`."
- "Show me session details for the last failed run."
- "Generate the test runner command for this Selenium project."

Your AI client will route the request to the appropriate tool and return the results inline.
