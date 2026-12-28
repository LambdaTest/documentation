---
id: lambdatest-mcp-server
title: Introducing TestMu AI MCP Server
hide_title: False
sidebar_label: Set Up TestMu AI MCP Server
description: With TestMu AI MCP Server, explore all TestMu AI MCP Server tools in one place, from setup to usage.
keywords:
  - hyperexecute performance testing
  - hyperexecute
  - testmu ai
  - MCP
  - MCP server
url: https://www.testmuai.com/support/docs/testmu-mcp-server/
site_name: TestMu AI
slug: testmu-mcp-server/
canonical: https://www.testmuai.com/support/docs/testmu-mcp-server/
---

import CodeBlock from '@theme/CodeBlock';
import {YOUR_LAMBDATEST_USERNAME, YOUR_LAMBDATEST_ACCESS_KEY} from "@site/src/component/keys";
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
      "@id": "https://www.testmuai.com/support/docs/testmu-mcp-server/"
    },
    "headline": "Introducing TestMu AI MCP Server",
    "description": "With TestMu AI MCP Server, explore all TestMu AI MCP Server tools in one place, from setup to usage.",
    "url": "https://www.testmuai.com/support/docs/testmu-mcp-server/",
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
        "name": "Paste the configuration",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JSON",
        "text": "{\n  \"mcpServers\": {\n    \"mcp-lambdatest\": {\n      \"url\": \"https://mcp.lambdatest.com/mcp\"\n    }\n  }\n}"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Run this in your terminal",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "claude mcp add --transport http mcp-lambdatest https://mcp.lambdatest.com/mcp"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Click Add Custom Connector and enter the URL",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "https://mcp.lambdatest.com/mcp"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Or create .vscode/mcp.json manually",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JSON",
        "text": "{\n  \"servers\": {\n    \"mcp-lambdatest\": {\n      \"type\": \"http\",\n      \"url\": \"https://mcp.lambdatest.com/mcp\"\n    }\n  }\n}"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Click View raw config and add the configuration to mcp_config.json",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JSON",
        "text": "{\n  \"mcpServers\": {\n    \"mcp-lambdatest\": {\n      \"serverUrl\": \"https://mcp.lambdatest.com/mcp\"\n    }\n  }\n}"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Run this in your terminal",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "codex mcp add mcp-lambdatest --url https://mcp.lambdatest.com/mcp"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Then start an OAuth login",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "codex mcp login mcp-lambdatest"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Manual config: Add the following to ~/.codex/config.toml",
        "codeSampleType": "code snippet",
        "programmingLanguage": "TOML",
        "text": "[mcp_servers.mcp-lambdatest]\nurl = \"https://mcp.lambdatest.com/mcp\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Paste the configuration",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JSON",
        "text": "{\n  \"mcpServers\": {\n    \"mcp-lambdatest\": {\n      \"disabled\": false,\n      \"timeout\": 60,\n      \"command\": \"npx\",\n      \"args\": [\"mcp-remote@latest\", \"https://mcp.lambdatest.com/mcp\"],\n      \"alwaysAllow\": []\n    }\n  }\n}"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Create .continue/mcpServers/testmu-ai.yaml in your workspace and add",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "name: TestMu AI mcpServer\nversion: 0.0.1\nschema: v1\nmcpServers:\n  - name: TestMu AI\n    type: streamable-http\n    url: https://mcp.lambdatest.com/mcp"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Universal STDIO configuration for any client that accepts the standard mcpServers format",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JSON",
        "text": "{\n  \"mcpServers\": {\n    \"mcp-lambdatest\": {\n      \"command\": \"npx\",\n      \"args\": [\"-y\", \"mcp-remote@latest\", \"https://mcp.lambdatest.com/mcp\"]\n    }\n  }\n}"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Use the full path to npx",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "which npx   # macOS/Linux\nwhere npx   # Windows"
      }
    ],
    "dateModified": "2026-12-02T12:00:00+05:30"
  }) }}
/>

# Getting Started with TestMu AI MCP Server

TestMu AI MCP Server is a remote MCP server that connects MCP-compatible AI clients to your TestMu AI testing environment. It gives you access to tools for TestMu AI products - Automation, HyperExecute, SmartUI, Test Manager, mobile apps and devices, Accessibility, Analytics, Agent Testing, and Agent Assurance - which you can invoke through natural language prompts in your IDE or AI client.

## Available Tools

---

TestMu AI MCP Server provides 110 tools in nine product families. Each tool does one thing and is named `<product>_<verb>_<noun>`, for example `automation_get_test` or `smartui_list_builds`.

| Product | Tools | What you can do |
|---|---|---|
| [Automation](/support/docs/automation-mcp-server/) | 23 | Web and app automation builds, tests, command, network, console and Selenium logs, sessions, tunnels and concurrency. |
| [HyperExecute](/support/docs/hyperexecute-mcp-server/) | 13 | Generate HyperExecute YAML, search the docs, and inspect jobs, stages, logs and artifacts. |
| [SmartUI](/support/docs/smartui-mcp-server/) | 24 | Find changed screenshots, read Visual AI summaries and diffs, approve or reject screenshots, merge baselines and manage AI ignore rules. For the compute-heavy analysis, use the [SmartUI MCP server](/support/docs/smartui-mcp-guide/), which runs on your machine. |
| [Test Manager](/support/docs/test-manager-mcp-server/) | 28 | Generate test cases with AI, build test runs, record results, and track milestones and coverage. |
| [Mobile apps and devices](/support/docs/native-app-automation-mcp/) | 10 | Upload and list apps, find real devices, and list app builds and sessions. |
| [Accessibility](/support/docs/accessibility-mcp-server/) | 4 | Scan public URLs or a local app through a tunnel, and read scan reports. |
| [Analytics](#analytics) | 4 | Pass rates, trends, flaky tests and common errors for web automation. |
| [Agent Testing](#agent-testing) | 5 | Find and run scenarios for chat, voice, phone caller and image analyser agent projects, and read results. |
| [Agent Assurance](#agent-assurance) | 10 | Read Agent Assurance projects, agents, scenarios and runs. |

Every tool is marked read-only or not, and destructive or not, so your AI client knows which calls change your account and can ask you to confirm them first.

### Analytics

| Tool | What it does | Access |
|---|---|---|
| `analytics_get_summary` | Summarizes web automation test results in a date range: totals by status, pass rate, average duration and builds, grouped by status, browser, OS, build, device or day. | Read-only |
| `analytics_list_flaky_tests` | Lists tests that TestMu AI Test Intelligence marks as flaky in a date range, with each test's flake rate, build and environment. | Read-only |
| `analytics_get_trends` | Daily trend of web automation test results in a date range: total, passed and failed tests and pass rate per day. | Read-only |
| `analytics_get_errors` | Summarises failed and errored web automation tests in a date range: counts by failure category and by status, and the failing tests themselves with build and environment. | Read-only |

### Agent Testing

| Tool | What it does | Access |
|---|---|---|
| `agent_testing_overview` | Shows what is set up in Agent to Agent Testing: your projects with their type and suite and scenario counts, or one project with its suites and agents. | Read-only |
| `agent_testing_find_scenarios` | Shows what a chat, voice or phone caller project tests: its scenarios with title, persona, category, a short description and the suites each belongs to. | Read-only |
| `agent_testing_get_results` | Shows how the agent under test is doing: pass rates per suite, results by outcome across a project, or every scenario result in one suite. | Read-only |
| `agent_testing_explain_result` | Explains one test result in depth, from the result reference of a row returned by agent_testing_get_results. | Read-only |
| `agent_testing_run_suite` | Starts a test run of a chat, voice or phone caller suite exactly as it is configured in the product UI: every scenario of the suite, with its voices and personas. | Changes data (destructive) |

### Agent Assurance

| Tool | What it does | Access |
|---|---|---|
| `rook_list_projects` | List Agent Assurance projects with agent, run, user, and activity counts. | Read-only |
| `rook_list_agents` | List AI agents recorded for a Rook project, including versions, counts, findings, and latest verdict summaries. | Read-only |
| `rook_get_agent` | Get one AI agent and its selected or current version, topology, tracks, and invocation profiles. | Read-only |
| `rook_list_agent_versions` | List recorded versions of an AI agent with feature/scenario counts, model, creation time, and current-version marker. | Read-only |
| `rook_list_scenarios` | List assurance scenarios for an AI agent, including classification, criteria counts, executability, and latest result. | Read-only |
| `rook_get_scenario` | Get one assurance scenario, its bounded goal and criteria, execution limits, and recent verdict attempts. | Read-only |
| `rook_list_runs` | List recorded assurance runs for an AI agent with status, verdict counts, pass rate, credits, duration, and timestamps. | Read-only |
| `rook_get_run` | Get one recorded assurance run and the status and verdict summary for each scenario attempt. | Read-only |
| `rook_get_scenario_result` | Get one scenario verdict from a recorded run, including outcome, reason, metrics, and bounded per-criterion explanations/evidence. | Read-only |
| `rook_get_credit_balance` | Get the account's Agent Assurance credit balance, reservation, and validity. | Read-only |

**Access** shows what a tool can do to your account: *Read-only* tools only read data; *Changes data* tools create or edit something; *destructive* tools overwrite, delete, stop, approve, merge, spend credits or place calls, so your AI client may ask you to confirm before it runs them.

### Tool Names Changed in Version 1.1.0

Version 1.1.0 renamed every tool and split the tools that took an `action` or `resource` argument into one tool per operation. If you call tools by name (for example in a script or a saved prompt), update the names:

- The old names in the first table below keep working until **15 December 2026**. They are no longer listed, and each result carries a note with the new name.
- The tools in the second table were split or removed. Their old names, including `automationQuery`, no longer work: use the tools listed beside them.

<details>
<summary>Old and new tool names</summary>

| Old name | New name |
| --- | --- |
| `buildLocalAppForAnalysis` | `a11y_get_tunnel_setup_steps` |
| `analyzeAppViaTunnel` | `a11y_run_local_scan` |
| `getAnalyticsErrors` | `analytics_get_errors` |
| `getAnalyticsData` | `analytics_get_summary` |
| `getTestTrends` | `analytics_get_trends` |
| `getFlakyTests` | `analytics_list_flaky_tests` |
| `deleteUploadedApps` | `app_delete_apps` |
| `getMobileConcurrency` | `app_get_concurrency` |
| `listUploadedApps` | `app_list_apps` |
| `listMobileBuilds` | `app_list_builds` |
| `getMobileCapabilityGenerator` | `app_list_device_catalog` |
| `listDevicesForTesting` | `app_list_devices` |
| `listMobileSessions` | `app_list_sessions` |
| `checkAppProcessingStatus` | `app_prepare_real_device_features` |
| `upload_app` | `app_upload_real_device` |
| `uploadAppVirtualDevice` | `app_upload_virtual_device` |
| `postSessionExceptions` | `automation_add_session_exceptions` |
| `postTestExceptions` | `automation_add_test_exceptions` |
| `deleteBuild` | `automation_delete_build` |
| `deletePrerunFile` | `automation_delete_prerun_file` |
| `deleteSession` | `automation_delete_session` |
| `deleteUserFile` | `automation_delete_user_file` |
| `getAutomationTestCommandLogs` | `automation_get_command_logs` |
| `getOrgConcurrency` | `automation_get_concurrency` |
| `getAutomationTestBrowserConsoleLogs` | `automation_get_console_logs` |
| `getAutomationTestNetworkLogs` | `automation_get_network_logs` |
| `getAutomationTestSeleniumLogs` | `automation_get_selenium_logs` |
| `getSessionScreenshots` | `automation_get_session_screenshots` |
| `getSessionVideo` | `automation_get_session_video` |
| `getAutomationTestDetails` | `automation_get_test` |
| `getSupportedPlatforms` | `automation_list_platforms` |
| `listTunnels` | `automation_list_tunnels` |
| `stopBuild` | `automation_stop_build` |
| `stopSession` | `automation_stop_session` |
| `stopTunnel` | `automation_stop_tunnel` |
| `updateBuild` | `automation_update_build` |
| `updateSession` | `automation_update_session` |
| `analyzeHyperExecuteJob` | `hyperexecute_analyze_job` |
| `generateHyperExecuteYAML` | `hyperexecute_generate_yaml` |
| `getJobArtifactDetail` | `hyperexecute_get_artifact` |
| `downloadJobArtifact` | `hyperexecute_get_artifact` (`artefactName` is passed as `artifactId`) |
| `getHyperExecuteJobInfo` | `hyperexecute_get_job` |
| `getHyperExecuteStageLogs` | `hyperexecute_get_stage_logs` |
| `getHyperExecuteTaskLogs` | `hyperexecute_get_task_logs` |
| `getHyperExecuteJobArtifacts` | `hyperexecute_list_job_artifacts` |
| `getHyperExecuteJobSessions` | `hyperexecute_list_job_sessions` |
| `listHyperExecuteJobs` | `hyperexecute_list_jobs` |
| `getHyperExecuteStageTasks` | `hyperexecute_list_stage_tests` |
| `getHyperExecuteStage` | `hyperexecute_list_task_stages` |
| `answerHyperExecuteQuery` | `hyperexecute_search_docs` |
| `smartui_screenshot_upload` | `smartui_upload_screenshots` |

</details>

<details>
<summary>Split or removed tools</summary>

| Old name | Now |
| --- | --- |
| `automationQuery` | `automation_list_builds`, `automation_get_build`, `automation_list_sessions`, `automation_get_session`, `automation_get_test` and the `automation_get_*_logs` tools |
| `smartui_project_query` | `smartui_list_projects`, `smartui_get_project` |
| `smartui_build_query` | `smartui_list_builds`, `smartui_get_build`, `smartui_get_build_verdict` |
| `smartui_comparison_query` | `smartui_list_comparisons`, `smartui_get_comparison` |
| `smartui_screenshot_review` | `smartui_approve_screenshot`, `smartui_reject_screenshot` |
| `smartui_baseline_manage` | `smartui_merge_branch_baseline`, `smartui_merge_build_baseline` |
| `smartui_comparison_analyze`, `smartui_analyze_comparison` | Removed: `smartui_get_comparison` returns the mismatch and image URLs, and `smartui_load_ai_summary` describes what changed |
| `getAccessibilityReport` | `a11y_run_scan` (new scan), `a11y_get_report` (read a scan by `testId`) |
| `tm_get_test_cases` | `tm_list_test_cases`, `tm_get_test_case` |
| `tm_get_test_runs` | `tm_list_test_runs`, `tm_get_test_run` |
| `tm_get_milestone` (list mode) | `tm_list_milestones`; `tm_get_milestone` gets one milestone |
| `tm_generate_test_cases` with `request_id` or `auto_save` | `tm_get_test_case_generation`, `tm_save_generated_test_cases` |
| `tm_update_test_run` with `archive` | `tm_archive_test_run` |
| `getSessionV2CommandLogs`, `getSessionV2SeleniumLogs`, `getLiveSessionLogs` | Removed: they returned the same log as `automation_get_command_logs` and `automation_get_selenium_logs` |
| `getHyperExecuteTask`, `getHyperExecuteJobLiveStream` | Removed: a duplicate of `hyperexecute_list_task_stages`, and a stream with no backend endpoint |
| `triggerSuiteRun`, `getSuiteOverview` | Replaced by the five `agent_testing_*` tools, which cover phone caller projects alongside chat, voice and image analyser |

</details>

## Connecting to TestMu AI MCP Server


---

TestMu AI MCP Server works with any MCP-compatible AI client. Pick your client below, paste the configuration, and complete the OAuth flow with your TestMu AI account.

- **Server URL:** `https://mcp.lambdatest.com/mcp`
- **Authentication:** OAuth (you will be redirected to testmuai.com on first use)

### EU Data Center Accounts

If your TestMu AI account is in the EU data center (GDPR), add `?region=eu` to the server URL in every configuration on this page:

```text
https://mcp.lambdatest.com/mcp?region=eu
```

With this URL, sign-in opens the EU login page (`eu-accounts.lambdatest.com`) and the tools work with your EU account data. For example, in Claude Code:

```bash
claude mcp add --transport http mcp-lambdatest "https://mcp.lambdatest.com/mcp?region=eu"
```

:::note
Always use the `?region=eu` URL with an EU account. Without it, sign-in goes to the US login page.
:::

The Agent Testing and Agent Assurance tools, and `hyperexecute_get_task_errors`, are not available for EU accounts yet. They return a message saying so.

### Cursor

Use the one-click install button to add the server to Cursor:

[![Install in Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en-US/install-mcp?name=mcp-lambdatest&config=eyJkaXNhYmxlZCI6ZmFsc2UsInRpbWVvdXQiOjYwLCJhbHdheXNBbGxvdyI6W10sImNvbW1hbmQiOiJucHggbWNwLXJlbW90ZUBsYXRlc3QgaHR0cHM6Ly9tY3AubGFtYmRhdGVzdC5jb20vbWNwIn0%3D)

**Or configure manually:**

1. Open **Cursor Settings > Tools & MCP** and click **Add new MCP server**.
2. Paste the configuration:

<VerifiedTag value="Verified" />

```json
{
  "mcpServers": {
    "mcp-lambdatest": {
      "url": "https://mcp.lambdatest.com/mcp"
    }
  }
}
```

3. Save and restart Cursor. Complete the OAuth flow when prompted.

**Project-level configuration:** Create `.cursor/mcp.json` in your project root to share with your team.

### Claude Code

Run this in your terminal:

<VerifiedTag value="Verified" />

```shell
claude mcp add --transport http mcp-lambdatest https://mcp.lambdatest.com/mcp
```

Then run `/mcp` inside Claude Code, select **mcp-lambdatest**, and complete the OAuth flow.

**Scope flags:** `--scope local` (default, current project), `--scope project` (shared via `.mcp.json`), `--scope user` (all projects).

### Claude Desktop

1. Open **Settings > Connectors**.
2. Click **Add Custom Connector** and enter the URL:

<VerifiedTag value="Verified" />

```
https://mcp.lambdatest.com/mcp
```

3. Complete the OAuth flow to connect your TestMu AI account.

Custom connectors in Claude Desktop are configured through **Settings > Connectors**, not the `claude_desktop_config.json` file. Custom connectors are available on Pro, Max, Team, and Enterprise plans.

### Claude.ai (Web)

1. Go to [claude.ai/settings/connectors](https://claude.ai/settings/connectors).
2. Click **Add custom connector** and enter:
   - **Name:** TestMu AI
   - **URL:** `https://mcp.lambdatest.com/mcp`
3. Click **Add**, then **Connect** and complete the OAuth flow.
4. To use the connector in a chat, click the **+** button in the chat input and enable **TestMu AI** under **Connectors**.

### ChatGPT

**Install the TestMu AI plugin**

The TestMu AI plugin adds this hosted MCP server and the `lambdatest-guide` skill. ChatGPT and Codex share one plugin directory, so the same plugin also works in Codex (see [OpenAI Codex CLI](#openai-codex-cli)).

The plugin gives ChatGPT all 110 TestMu AI MCP tools:

- **Automation:** web and app builds, tests, logs, sessions and tunnels.
- **HyperExecute:** YAML generation, jobs, stages, logs and artifacts.
- **SmartUI:** visual comparisons, approvals and baselines.
- **Test Manager:** AI-generated test cases, test runs, results and milestones.
- **Mobile apps and devices:** app uploads, real devices, app builds and sessions.
- **Accessibility:** scans of public URLs or a local app, and scan reports.
- **Analytics:** pass rates, trends, flaky tests and common errors.
- **Agent Testing:** scenarios and results for chat, voice, phone caller and image analyser agents.
- **Agent Assurance:** projects, agents, scenarios and runs.

The `lambdatest-guide` skill answers questions about TestMu AI, its documentation and MCP setup. For each tool, see [Available Tools](#available-tools).

1. In ChatGPT, click **Plugins** in the sidebar and search for **TestMu AI**.
2. Open the **TestMu AI** card and click **Install plugin**. Log in to ChatGPT first if prompted.
3. Sign in to your TestMu AI account, review the permissions, and click **Authorize**. No API keys are stored in configuration files.
4. When the **TestMu AI plugin installed** message appears, click **Try in chat**, or start a message with **@TestMu AI**. For example: *Help me investigate my latest failed test run.*

:::note
The plugin connects to `https://mcp.lambdatest.com/mcp`. If your account is in the EU data center, use the manual setup in your client with the `?region=eu` URL instead. See [EU Data Center Accounts](#eu-data-center-accounts).
:::

### GitHub Copilot (VS Code)

1. Open the Command Palette (`Cmd+Shift+P` / `Ctrl+Shift+P`) and run **MCP: Add Server**, choosing **Workspace** or **Global**. Or create `.vscode/mcp.json` manually:

<VerifiedTag value="Verified" />

```json
{
  "servers": {
    "mcp-lambdatest": {
      "type": "http",
      "url": "https://mcp.lambdatest.com/mcp"
    }
  }
}
```

2. When prompted, confirm that you trust the server.
3. Complete the OAuth flow when first invoked. Use **MCP: List Servers** to manage installed servers.

### Antigravity

**Install the TestMu AI plugin (recommended)**

The TestMu AI plugin in the Antigravity Marketplace adds this hosted MCP server, along with the Kane CLI and Rook CLI skills. Nothing is installed locally for the MCP server.

1. In the Antigravity App, open **Customizations**, then the **Marketplace** tab, and search for **TestMu AI**.
2. Open the **TestMu AI** card and click **Add**.
3. The first time Antigravity connects to the server, sign in to TestMu AI in your browser. No API keys are stored in configuration files.

If the server shows as **Unauthorized**, open **Customizations > MCP Servers**, select **Authenticate** next to `testmu-ai`, and finish the sign-in in your browser. To switch accounts, select **Sign out** first.

**Add the server manually**

If you do not use the plugin, add the server to your MCP configuration instead. If you installed the plugin, skip these steps.

1. In the Agent panel, click the **...** menu, then **MCP Servers**, then **Manage MCP Servers**.
2. Click **View raw config** and add the configuration to `mcp_config.json`:

<VerifiedTag value="Verified" />

```json
{
  "mcpServers": {
    "mcp-lambdatest": {
      "serverUrl": "https://mcp.lambdatest.com/mcp"
    }
  }
}
```

3. Save and refresh the MCP servers panel. Complete the OAuth flow when prompted.

:::note
Antigravity has a global limit of around 100 active MCP tools across all servers. If you are hitting that limit, disable tools you do not need from the MCP settings panel.
:::

### OpenAI Codex CLI

**Install the TestMu AI plugin (recommended)**

The TestMu AI plugin adds this hosted MCP server and the `lambdatest-guide` skill. It is the same plugin as in [ChatGPT](#chatgpt), with the same 110 tools (see [Available Tools](#available-tools)).

1. In the ChatGPT desktop app, switch to **Work**, where Codex runs, and click **Plugins** below the message box.
2. Search for **TestMu AI** and install it. If you already installed it in ChatGPT, it is listed under **Installed**.
3. Sign in to TestMu AI and click **Authorize** when prompted.

**Add the server manually**

If you do not use the plugin, or your account is in the EU data center, add the server yourself. If you installed the plugin, skip these steps. Run this in your terminal:

<VerifiedTag value="Verified" />

```shell
codex mcp add mcp-lambdatest --url https://mcp.lambdatest.com/mcp
```

Then start an OAuth login:

<VerifiedTag value="Verified" />

```shell
codex mcp login mcp-lambdatest
```

Verify with `codex mcp list`.

**Manual config:** Add the following to `~/.codex/config.toml`:

<VerifiedTag value="Verified" />

```toml
[mcp_servers.mcp-lambdatest]
url = "https://mcp.lambdatest.com/mcp"
```

### Cline (VS Code)

1. Open the **Cline panel** in VS Code, then **MCP Servers > Configure MCP Servers**.
2. Paste the configuration:

<VerifiedTag value="Verified" />

```json
{
  "mcpServers": {
    "mcp-lambdatest": {
      "disabled": false,
      "timeout": 60,
      "command": "npx",
      "args": ["mcp-remote@latest", "https://mcp.lambdatest.com/mcp"],
      "alwaysAllow": []
    }
  }
}
```

3. Click **Authenticate** and complete the OAuth flow.

### Continue

1. Create `.continue/mcpServers/testmu-ai.yaml` in your workspace and add:

<VerifiedTag value="Verified" />

```yaml
name: TestMu AI mcpServer
version: 0.0.1
schema: v1
mcpServers:
  - name: TestMu AI
    type: streamable-http
    url: https://mcp.lambdatest.com/mcp
```

2. Switch to **Agent Mode** in Continue and complete the OAuth flow when prompted.

:::note
MCP servers in Continue work in Agent Mode only.
:::

### Other Tools

If your MCP client is not listed above, use one of these connection methods:

| Transport | URL | Notes |
|---|---|---|
| **Streamable HTTP** (recommended) | `https://mcp.lambdatest.com/mcp` | Modern transport, widely supported |
| **STDIO** (via `mcp-remote`) | See below | Fallback for clients that only support stdio |

**Universal STDIO configuration** for any client that accepts the standard `mcpServers` format:

<VerifiedTag value="Verified" />

```json
{
  "mcpServers": {
    "mcp-lambdatest": {
      "command": "npx",
      "args": ["-y", "mcp-remote@latest", "https://mcp.lambdatest.com/mcp"]
    }
  }
}
```

## A Typical Workflow

---

Once connected, open your project in your AI-enabled IDE and use natural language to invoke tools:

1. Open your project in your AI-enabled IDE.
2. Open the chat panel of your MCP client.
3. Type: `Analyze the project and create a TestMu AI YAML file using the TestMu AI MCP Server.`

Your client will:

- Analyze your project structure
- Identify your testing framework and test files
- Generate appropriate test runner commands
- Create a complete TestMu AI YAML configuration tailored to your project
- Save the YAML file to your project directory

You can also ask questions like:

- "What does failFast in HyperExecute mean?"
- "Triage the last failed test on TestID `XXXXX`."
- "Which screenshots changed in my latest SmartUI build?"
- "Run an accessibility report on `https://example.com`."
- "Generate test cases from this requirement into my Regression folder in Test Manager."
- "Show me my flaky tests from the last 7 days."

## Troubleshooting

---

**OAuth flow does not open or fails**

- Make sure pop-ups are not blocked in your default browser.
- If you have previously connected and the connection has expired, look for a **Disconnect** or **Clear authentication** option in your client's MCP settings, then reconnect.
- Verify your TestMu AI account has the necessary permissions for the workspace you are trying to access.

**EU account: the US login page opens or tools return 401**

- Check that the server URL ends with `?region=eu`.
- If you added the server before EU support was available, your client may still hold the old sign-in. Remove the server, add it again with the `?region=eu` URL, and sign in again. In Claude Code, run `claude mcp remove mcp-lambdatest` and then the `claude mcp add` command above.

**Tools not appearing after configuration**

- Fully restart your client (close and reopen, not just reload the window).
- For Cursor, Claude Desktop, and Antigravity, this means quitting from the Dock or Taskbar.
- For VS Code, Cline, Continue, and Zed, reload the window via the Command Palette.
- For Continue, confirm you are in **Agent Mode**.
- For Antigravity, check that you have not exceeded the active tool limit across all MCP servers.
- Verify the configuration JSON, TOML, or YAML is valid (no trailing commas, matching braces, correct indentation).

**Command not found: npx errors**

This usually means your MCP client cannot find Node.js on its PATH. Use the full path to `npx`:

<VerifiedTag value="Verified" />

```shell
which npx   # macOS/Linux
where npx   # Windows
```

Then replace `"command": "npx"` in your config with the full path returned (for example, `/usr/local/bin/npx`).
