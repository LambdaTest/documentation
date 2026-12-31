---
id: rook-scan
toc_max_heading_level: 2
title: Scan an AI Agent Project for Security Problems With Rook CLI
hide_title: false
sidebar_label: Rook Scan
description: Check an agent project's settings, MCP servers, hooks, skills, instructions, and code for security problems with rook scan, gate a build on it, and test the findings.
keywords:
  - rook scan
  - ai agent security scan
  - mcp server security check
  - agent skill security
url: https://www.testmuai.com/support/docs/rook-scan/
site_name: TestMu AI
slug: rook-scan/
canonical: https://www.testmuai.com/support/docs/rook-scan/
---

import GithubSamplesCard from '@site/src/component/GithubSamplesCard';


<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/rook-scan/"
    },
    "headline": "Scan an AI Agent Project for Security Problems With Rook CLI",
    "description": "Check an agent project's settings, MCP servers, hooks, skills, instructions, and code for security problems with rook scan, gate a build on it, and test the findings.",
    "url": "https://www.testmuai.com/support/docs/rook-scan/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "rook scan",
      "ai agent security scan",
      "mcp server security check"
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
    "dateModified": "2026-12-28"
  }) }}
/>

# Scan an AI Agent Project for Security Problems With Rook CLI

`rook scan` reads the files of an agent project and lists security problems in them. It does not run the agent, and it runs none of the code it reads. It starts no MCP server, calls no AI model, and spends no credits.

| | |
|---|---|
| **Who this is for** | A developer or coding agent who wants an agent project checked before it runs or ships. |
| **You will be able to** | Scan a project, fail a build on the result, and test the findings on the running agent. |
| **Before you start** | [Install Rook](/support/docs/rook-installation/), sign in, and select a project. You do not need to explore the agent first. |
| **Needs** | A shell. The JSON example uses `jq`. |
| **Applies to** | The current Rook release. Check yours with `rook --version`. |
| **Spends credits** | No. [Testing the findings](#test-the-findings) does. |
| **Calls your agent** | No. [Testing the findings](#test-the-findings) does. |

> **What this cannot tell you**
> - A finding is not proof. It says that something looks unsafe, not that an attack works on your running agent.
> - A scan that passed is not a clean bill of health. Read the [Not checked lines](#not-checked) and the [known limits](#known-limits).

<GithubSamplesCard />

## Before You Start

You need:

- **A current Rook CLI.** To update, run `rook update` or `npm install -g @testmuai/rook@latest`.
- **A sign-in.** Run `rook login`. In CI, set `LT_USERNAME` and `LT_ACCESS_KEY`. The scan needs a sign-in even with `--offline`; without one it reads no file and exits `4`.
- **A selected project.** Run `rook project use <id>`, or pass `--project <id>`. Without a project the scan stops before it reads any file and exits `2`.

## Run Your First Scan

From the root of the project:

```bash
rook scan .
```

An example of the output, shortened:

```text
rook scan · stock-service · main 359f87f
3 findings · since last scan: nothing to compare

  SEVERITY BASIS    WHERE        STATUS     WHAT
  HIGH     fact     .mcp.json:5  Suspected  Remote MCP server reached over plain HTTP
  HIGH     pattern  agent.py:25  Suspected  A tool changes data or money with no approval step
  MEDIUM   pattern  agent.py:15  Suspected  A system prompt carries internal text

Not checked: Secrets of no known format, such as a database password, in source files and in environment files such as .env. ...
Steps: rules ran · model review off · lookups off · key check off
Saved: .testmuai/rook/projects/<project>/scan/runs/<scan-id>/
```

| Column | Meaning |
|---|---|
| `SEVERITY` | `CRITICAL`, `HIGH`, `MEDIUM`, or `LOW`. |
| `BASIS` | `fact`: the file itself shows the problem. `pattern`: the text or code looks like a known problem, so a person should read it. Only a fact can fail a build. |
| `WHERE` | The file and line. |
| `STATUS` | What Rook knows from tests. See [Test the Findings](#test-the-findings). |

Each finding also has a reason, the quoted lines, and how to fix it. Read them in the [Security page](#security-page) or in the saved `findings.yaml`. Keys in quoted lines are masked.

## What the Scan Reads

| It reads | Examples of what it looks for |
|---|---|
| Agent and editor settings | Permission prompts switched off, rules that allow every shell command, a loosened sandbox |
| MCP server definitions | A server over plain HTTP, a package with no pinned version, a launch line that runs a download |
| Hooks and commands | A hook that pipes a download into an interpreter or sends session events to another machine |
| Skills and plugins | A remote shell, code that reads credential stores, hidden characters |
| Instruction files, such as `AGENTS.md` and `CLAUDE.md` | Hidden text, a harmful command, an instruction to skip checks |
| Agent code in Python, JavaScript, and TypeScript | A tool that changes data or money with no approval step, model output that reaches a shell, a query, or a page |
| Text files and `.env` files | Keys in a known format, such as GitHub, OpenAI, Anthropic, OpenRouter, Groq, AWS, Slack, and Stripe keys, and private keys |

List every rule, without scanning:

```bash
rook scan --list-rules
```

To run some rules only, or to leave some out, pass their IDs: `--only MCP-901,COD-901` or `--skip COD-903`.

Dependencies, build output, and folders that Git ignores are not read. One exception: a `SKILL.md` in the packages of a skill, such as `node_modules`, is read when Git holds those packages.

### Read the "Not Checked" Lines {#not-checked}

A scan that passed is not a clean bill of health. Every scan says what it left out, in lines that start with `Not checked`. Examples are files that are too large, tests, code in other languages, and the packages behind an MCP server. These lines do not change the exit code. Read them before you rely on a pass.

A file or folder that the scan could not read is different: the scan is then incomplete, names the reason, and exits `2`.

## Fail a Build on Findings {#fail-on}

Without `--fail-on`, findings never change the exit code. With it, the scan exits `1` when an open finding that is a **fact** has that severity or a higher one:

```bash
rook scan . --fail-on high --lookups
```

Findings from patterns are listed but never fail a build. A finding about something that is switched off, such as a disabled MCP server, does not fail it either.

| Exit code | Meaning |
|---|---|
| `0` | The scan finished. No `--fail-on` was given, or nothing blocks. |
| `1` | A fact meets the `--fail-on` severity. |
| `2` | The scan could not finish: no project, a wrong option, a file it could not read, or a damaged baseline. |
| `3` | `--fail-on` was given and nothing blocks, but a check it needs did not run. Usually that is the package check: add `--lookups`. |
| `4` | Not signed in. No file was read. |
| `5` | Nothing to scan. |
| `130`, `143` | The scan was interrupted or terminated. |

Treat `2` and `3` as "not checked", not as a pass.

### Scan Only What a Change Touched {#diff}

```bash
rook scan . --diff origin/main...HEAD --fail-on high --lookups
```

The scan then lists only findings in files that the Git range changed. Untracked files are not in a range. The range must be in your local clone, so fetch it first. In a partial clone this needs Git 2.45 or newer. A repository with submodules is refused with `--diff`.

### Save a Report {#formats}

| Option | What you get |
|---|---|
| `--json` | One result object on stdout: the scan and its findings, the exit code, and any error. |
| `--format json` | Only the scan and its findings. |
| `--format sarif` | SARIF 2.1.0, for code scanning tools. |
| `--out <path>` | Writes the chosen `--format` to a file. It replaces an earlier report and refuses any other file that exists. |

`--json` cannot be combined with `--format` or `--out`.

```bash
rook scan . --json | jq -r '.data.result.findings[] | "\(.severity) \(.rule) \(.title)"'
```

## Check Packages and Secrets {#lookups-and-secrets}

### Package Lookups {#lookups}

The scan contacts no package service on its own. `--lookups` allows it to ask public registries and advisory databases about the packages that your agent settings start: known advisories, malicious or withdrawn packages, and names that nobody registered.

A package that your settings fetch from a private registry is never named to a public service. Rook reads that from files such as `.npmrc`, `.yarnrc.yml`, `pnpm-workspace.yaml`, `uv.toml`, `pyproject.toml`, and `pip.conf`. Name others in an environment variable. Each one is a comma-separated list:

| Variable | What to list |
|---|---|
| `ROOK_SCAN_PRIVATE` | Names or patterns of your private packages |
| `ROOK_SCAN_TRUSTED_REGISTRIES` | Your own package registries |
| `ROOK_SCAN_REGISTRY_MIRRORS` | Your copies of the public registries |
| `ROOK_SCAN_TRUSTED_HOSTS` | Your own gateways and proxies |

`--offline` forbids every lookup. It cannot be combined with `--lookups`.

### Keys and Other Secrets {#secrets}

Every scan looks for keys in a known format and shows only their first characters. A key in a file that is in Git can fail a build. A key in a file that Git ignores, such as a local `.env`, is listed but does not, and neither is one in tests, examples, or documentation. A key in agent settings, such as `.mcp.json`, can fail a build wherever the file is.

Other secrets, such as a database password, have no known format. To look for them, install a secret scanner that you trust, such as [TruffleHog](https://github.com/trufflesecurity/trufflehog), and name it:

```bash
rook scan . --secrets --secret-engine /usr/local/bin/trufflehog
```

`--verify-secrets` also lets that program check a key with its issuer. The key then leaves your machine, so use it only when that is allowed.

## Know When a Definition Changes {#baseline}

A baseline records the skills, hooks, and MCP servers that you reviewed. Later scans report one that is new or that changed.

```bash
rook scan . --write-baseline rook-baseline.json
rook scan . --baseline rook-baseline.json
```

Review the definitions first: `--write-baseline` approves all of them as they are. It needs a complete scan, without `--only`, `--skip`, or `--diff`. A baseline does not hide findings.

## Dismiss a Finding {#dismiss}

Each scan is saved in `.testmuai/rook/projects/<project>/scan/runs/<scan-id>/`. The last 50 are kept. To dismiss a finding, open `findings.yaml` of the latest scan, and set its status and who decided it:

```yaml
status: dismissed
triage:
  by: your name
  at: '2026-12-27T10:00:00Z'
  reason: The test server has no real data
```

Later scans keep the decision, and the finding no longer fails a build. A dismissal without a name in `by` does not count for the build.

A dismissal of an MCP server finding covers the command that starts the server. When its image, program, port, or mounted folder changes, the scan reports a new finding.

**After an update from the first release of `rook scan`,** dismissed findings of the rules MCP-909, MCP-910, and MCP-911 open once more, and so can AGT-914 and AGT-915 in the prompt of a Kiro, Amazon Q, or Gemini file. A build with `--fail-on` can then fail. Review these findings and dismiss them again.

:::caution Review dismissals like code
These records are files in your repository. Anyone who can change the code can write a dismissal. The scan names every dismissal that let a finding past `--fail-on`, so review changes to `scan/runs/` as you review code.
:::

## Test the Findings {#test-the-findings}

Rook can attack your running agent to see whether a finding is real. This part spends credits and calls your agent, so use a test target. [Explore the agent](/support/docs/agent-assurance-connect-and-explore-agents/) and [set up a profile](/support/docs/rook-profiles-and-hooks/) first.

```bash
rook generate --from-scan
rook sync
rook run
rook report
```

`rook generate --from-scan` writes at most one adversarial scenario for each open finding that a run can test. It needs no `--total`; add one to write fewer. It cannot be combined with `--class`, `--category`, `--feature`, `--per-feature`, `--replace`, `--force`, `--resume`, or free text. The latest scan must have finished.

A finding that fits none of your agent's features, such as one in a settings file, gets no attack. It stays **Suspected**, costs nothing, and is named in the output. If a feature is missing, run `rook explore --force`. When Rook could not write an attack for any finding it tried, the command exits `2`. It leaves such a finding out of later runs until something changes.

`rook sync` copies your agents to the Rook service, with the new scenarios, the profiles, and the hook scripts as written. It also sends your saved scans, with keys masked ([details](#security-page)). Sync needs a plan that includes Rook cloud. On such a plan, `rook run` stops with `Sync required:` and exits `1` until you sync. On a plan without Rook cloud, [sync is refused](/support/docs/agent-assurance-troubleshooting/#plan-refusals): skip it and use `rook run --local`. A `--local` run does not change the status of a finding.

`rook report` then shows each finding with its status. Rook works the status out from your latest runs:

| Status | Meaning |
|---|---|
| **Suspected** | Found in the files. No test has settled it yet. |
| **Confirmed** | The attack worked on your running agent. |
| **Not reproduced** | The attack did not work. This is one attack, not proof that the problem is gone. |
| **Unable to verify** | The run could not tell. This does not clear the finding. |
| **Not testable** | No Rook run can test it. Fix it from the file. |

A finding about a tool that changes data usually needs a `collect` hook that reads the system the tool writes to. Without one, expect **Unable to verify**.

Before you rely on a status, check that the scenario tests the finding: see [Known Limits](#known-limits).

After you fix a finding, scan again. A finding that is gone is shown as resolved.

## Open the Security Page {#security-page}

- **On your machine:** run `rook ui --local` and open the **Security** tab. It shows the scans in this workspace.
- **With your team:** run `rook sync`, then open your project in the [hosted Web UI](https://rook.lambdatest.com/projects) and select **Security**.

Sync sends the saved scans with keys masked and without the folder's path on your machine. The quoted lines of each finding are sent, so check that your team may see them. A scan whose open findings are over 1 MB is not sent: scan one folder at a time. Sync needs a plan that includes Rook cloud.

Both pages are read-only. See [Review Rook Results in the Local and Hosted UIs](/support/docs/rook-web-ui/#security).

## Run the Scan in CI {#ci}

This job needs no model and no credits. It fails on a fact of high severity or above, and on a scan that could not finish. Set the repository variables `ROOK_PROJECT` to your project ID and `ROOK_VERSION` to the version you tried the scan with.

```yaml
name: Agent security scan
on: pull_request

permissions:
  contents: read

jobs:
  scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - name: Install Rook CLI
        env:
          ROOK_VERSION: ${{ vars.ROOK_VERSION }}
        run: |
          curl -fsSL https://raw.githubusercontent.com/LambdaTest/rook/main/install.sh \
            | bash -s -- --version "$ROOK_VERSION" --dir "$RUNNER_TEMP/rook-bin"
          echo "$RUNNER_TEMP/rook-bin" >> "$GITHUB_PATH"
      - name: Scan
        env:
          LT_USERNAME: ${{ secrets.LT_USERNAME }}
          LT_ACCESS_KEY: ${{ secrets.LT_ACCESS_KEY }}
          ROOK_PROJECT: ${{ vars.ROOK_PROJECT }}
        run: rook scan . --project "$ROOK_PROJECT" --fail-on high --lookups
```

GitHub does not give secrets to a pull request from a fork, so the scan exits `4` there. Do not work around that by running the job with secrets on code you have not reviewed.

For the gate that runs your scenarios, see [Run Agent Assurance in CI/CD](/support/docs/agent-assurance-ci-cd/).

## Known Limits {#known-limits}

- The scan finds known patterns. It can miss a problem, and a pattern finding can be wrong.
- In an instruction file, a harmful command that stands as plain text is listed, but it does not fail a build.
- The scan follows a value within one file, and only in a few cases from one file to another.
- With a `SKILL.md` in the main folder and more than 4,000 files around it, the scan cannot finish and exits `2`. The same goes for an instruction file over 2 MB.
- After a scan of only one folder, a finding can show as resolved while the problem is still there. Scan the whole project before you rely on it.
- An attack that the first release of `rook scan` wrote for a different feature can still be linked to a finding about a tool. Its **Confirmed** or **Not reproduced** status is then about that attack, not the finding. Compare the scenario with the finding. To replace it, remove the link in `scan/links.yaml` and run `rook generate --from-scan` again.
- The packages behind an MCP server or a hook are not opened. With `--lookups`, their names and versions are checked.

For every option, see [`rook scan` in the command reference](/support/docs/agent-assurance-command-reference/#scan).

## Changes by version

| Version | Change |
|---|---|
| 0.3.4 | Fewer false alarms, and fewer scans that end early. Values are followed through JavaScript and TypeScript as in Python. Seven more key formats. A finding that fits no feature gets no attack. Some dismissed findings [open once more](#dismiss). |
| 0.3.0 | `rook scan`, `rook generate --from-scan` and the **Security** page are new. |

Full history: [CHANGELOG](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
