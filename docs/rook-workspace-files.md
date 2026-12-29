---
id: rook-workspace-files
toc_max_heading_level: 2
title: Rook Workspace Files and Folders
hide_title: false
sidebar_label: What Lands on Disk
description: "Every file and folder Rook writes: the project folder, the run folder, the Rook home, who may edit each, and what to commit to git."
keywords:
  - rook workspace
  - testmuai rook files
  - rook run evidence
url: https://www.testmuai.com/support/docs/rook-workspace-files/
site_name: TestMu AI
slug: rook-workspace-files/
canonical: https://www.testmuai.com/support/docs/rook-workspace-files/
---

import GithubSamplesCard from '@site/src/component/GithubSamplesCard';
import VerifiedTag from '@site/src/component/verifiedTag';
import { BRAND_URL } from '@site/src/component/BrandName';


<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/rook-workspace-files/"
    },
    "headline": "Rook Workspace Files and Folders",
    "description": "Every file and folder Rook writes: the project folder, the run folder, the global folder, who may edit each, and what to commit to git.",
    "url": "https://www.testmuai.com/support/docs/rook-workspace-files/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "rook workspace",
      "testmuai rook files",
      "rook run evidence"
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
        "name": "Project folder",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": ".testmuai/rook/\n\u251c\u2500\u2500 settings.json\n\u251c\u2500\u2500 mcp.json\n\u251c\u2500\u2500 .gitignore\n\u251c\u2500\u2500 cache/\n\u2514\u2500\u2500 projects/\n    \u2514\u2500\u2500 <project-id>/\n        \u251c\u2500\u2500 project.yaml\n        \u251c\u2500\u2500 active\n        \u251c\u2500\u2500 jobs/\n        \u251c\u2500\u2500 scan/\n        \u2502   \u2514\u2500\u2500 runs/\n        \u2502       \u2514\u2500\u2500 <scan-id>/\n        \u2514\u2500\u2500 agents/\n            \u2514\u2500\u2500 <agent-id>/\n                \u251c\u2500\u2500 agent.yaml\n                \u251c\u2500\u2500 findings.yaml\n                \u251c\u2500\u2500 coverage-gaps.yaml\n                \u251c\u2500\u2500 generate-record.json\n                \u251c\u2500\u2500 mcp-tools.json\n                \u251c\u2500\u2500 state.json\n                \u251c\u2500\u2500 features/\n                \u2502   \u2514\u2500\u2500 <feature-id>.yaml\n                \u251c\u2500\u2500 scenarios/\n                \u2502   \u251c\u2500\u2500 <scenario-id>.yaml\n                \u2502   \u2514\u2500\u2500 .migrate-backup/\n                \u2502       \u2514\u2500\u2500 <UTC time>/\n                \u251c\u2500\u2500 profiles/\n                \u2502   \u251c\u2500\u2500 active\n                \u2502   \u251c\u2500\u2500 <profile-id>.yaml\n                \u2502   \u2514\u2500\u2500 <profile-id>.README.md\n                \u251c\u2500\u2500 scripts/\n                \u2514\u2500\u2500 runs/\n                    \u2514\u2500\u2500 <run-id>/\n                        \u251c\u2500\u2500 run.yaml\n                        \u251c\u2500\u2500 agent.yaml\n                        \u251c\u2500\u2500 features.yaml\n                        \u251c\u2500\u2500 profile.yaml\n                        \u251c\u2500\u2500 scenario-inventory.yaml\n                        \u251c\u2500\u2500 report.yaml\n                        \u251c\u2500\u2500 remedies/\n                        \u2502   \u2514\u2500\u2500 <cluster-id>.md\n                        \u2514\u2500\u2500 scenarios/\n                            \u2514\u2500\u2500 <scenario-id>/\n                                \u251c\u2500\u2500 snapshot.yaml\n                                \u251c\u2500\u2500 request.json\n                                \u251c\u2500\u2500 response.json\n                                \u251c\u2500\u2500 hooks.json\n                                \u251c\u2500\u2500 verdict.yaml\n                                \u251c\u2500\u2500 artifacts/\n                                \u2514\u2500\u2500 evidence/"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "On first use, Rook adds a .gitignore below .testmuai/rook/ for data that should not travel",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Gitignore",
        "text": "*.log\n.env\ncache/\nprojects/*/jobs/\nprojects/*/agents/*/state.json"
      }
    ],
    "dateModified": "2026-12-11"
  }) }}
/>

# Rook Workspace Files and Folders

Rook shows you the evidence behind every verdict, and that evidence is plain files. This page lists every file Rook keeps for an agent like `refund-desk`, who may edit it, and what belongs in git.

| | |
|---|---|
| **Who this is for** | A tester or coding agent who must find, review or commit a Rook file. |
| **You will be able to** | Find any Rook file and know if you may edit or commit it. |
| **Before you start** | A workspace with at least one run, so the paths exist. Check: `rook report` exits `0`. |
| **Needs** | A shell and `jq`. |
| **Applies to** | The current Rook release. Check yours with `rook --version`. |
| **Spends credits** | No |
| **Calls your agent** | No. But `rook run` executes the hook scripts stored here: see [who should review them](#review-before-you-trust). |

> **What this cannot tell you**
> - A missing file means not recorded. Never read it as a pass.
> - A run folder shows what Rook saved. It does not show the state of your real systems.

| If you want to | Go to |
|---|---|
| Read one run's files | [Run folder](#run-folder) |
| Open a verdict or the hook record | [The two files to open first](#verdict-and-hooks) |
| Know where permission grants are stored | [Where permission grants are stored](#permission-grants) |
| Decide what goes in git | [What to commit](#what-to-commit) |

<GithubSamplesCard />

## Two folders

- **Project folder:** `.testmuai/rook/` inside your [workspace](/support/docs/rook-concepts/#glossary-workspace), the folder you run Rook in. Agents, scenarios, profiles, hook scripts and runs.
- **Rook home:** `~/.testmuai/rook/`, or the folder named by `ROOK_HOME`. Sign-in, secret values, permission grants, logs and transcripts.

## Project folder {#project-folder}

<VerifiedTag value="Verified" />

```text
.testmuai/rook/
├── settings.json
├── mcp.json
├── .gitignore
├── cache/
└── projects/
    └── <project-id>/
        ├── project.yaml
        ├── active
        ├── jobs/
        ├── scan/
        │   └── runs/
        │       └── <scan-id>/
        └── agents/
            └── <agent-id>/
                ├── agent.yaml
                ├── findings.yaml
                ├── coverage-gaps.yaml
                ├── generate-record.json
                ├── mcp-tools.json
                ├── state.json
                ├── features/
                │   └── <feature-id>.yaml
                ├── scenarios/
                │   ├── <scenario-id>.yaml
                │   └── .migrate-backup/
                │       └── <UTC time>/
                ├── profiles/
                │   ├── active
                │   ├── <profile-id>.yaml
                │   └── <profile-id>.README.md
                ├── scripts/
                └── runs/
                    └── <run-id>/
                        ├── run.yaml
                        ├── agent.yaml
                        ├── features.yaml
                        ├── profile.yaml
                        ├── scenario-inventory.yaml
                        ├── report.yaml
                        ├── remedies/
                        │   └── <cluster-id>.md
                        └── scenarios/
                            └── <scenario-id>/
                                ├── snapshot.yaml
                                ├── request.json
                                ├── response.json
                                ├── hooks.json
                                ├── verdict.yaml
                                ├── artifacts/
                                └── evidence/
```

The project folder is named by the project ID, or as `<project-name>--<project-id>`. To resolve it, match the ID at the end of the name: `PROJECT_DIR=$(ls -d .testmuai/rook/projects/*"<project-id>")`. For a run, use `dir` from `rook report --json`.

| Path | Holds | Written by | Edit by hand? | Commit? |
|---|---|---|---|---|
| `settings.json` | Which [project](/support/docs/rook-concepts/#glossary-project) is selected, per environment. No permission rules. | Rook (`rook project use`) | No | Yes |
| `mcp.json` | Project-scope MCP server definitions, if any. | Rook | See [MCP servers](/support/docs/agent-assurance-mcp/) | Yes |
| `.gitignore` | Five entries. See [Files Rook keeps out of git](#gitignore). | Rook, on first use | Yes | Yes |
| `cache/` | Indexes Rook rebuilds from your files. Safe to delete. | Rook | No | No (ignored) |
| `projects/<project-id>/project.yaml` | The project's ID and name, cached for display. | Rook | No | Yes |
| `projects/<project-id>/active` | Which agent is selected. | Rook (`rook agent use`) | No | Yes |
| `projects/<project-id>/jobs/` | Jobs that still owe a report to the Rook service. | Rook | No | No (ignored) |
| `projects/<project-id>/scan/runs/<scan-id>/` | One scan by [Rook Scan](/support/docs/rook-scan/), with its findings in `findings.yaml`. The last 50 are kept. | Rook (`rook scan`) | Only to [dismiss a finding](/support/docs/rook-scan/#dismiss) | Your choice, after review |
| `agents/<agent-id>/agent.yaml` | The agent definition from `rook explore`. | Rook | Avoid | Yes |
| `agents/<agent-id>/findings.yaml` | Findings from explore. | Rook | No | Yes |
| `agents/<agent-id>/coverage-gaps.yaml` | Attack patterns that have no scenario. | Rook | No | Yes |
| `agents/<agent-id>/generate-record.json` | Which scenario files `rook generate` wrote and nobody has edited since. | Rook | No | Yes |
| `agents/<agent-id>/mcp-tools.json` | MCP tool schemas. Present after `rook mcp tools`. | Rook | No | Yes |
| `agents/<agent-id>/state.json` | The Rook service's IDs for this agent. | Rook (`rook sync`) | No | No (ignored) |
| `agents/<agent-id>/features/<feature-id>.yaml` | One [feature](/support/docs/rook-concepts/#glossary-feature) per file. The ID is the file's `local_id`. | Rook (`rook explore`) | Avoid | Yes |
| `agents/<agent-id>/scenarios/<scenario-id>.yaml` | One [scenario](/support/docs/rook-concepts/#glossary-scenario), in the `rook.scenario.v1` format. | Rook (`rook generate`) or you | Yes. Generate never replaces a file you edited. | Yes |
| `agents/<agent-id>/scenarios/.migrate-backup/<UTC time>/` | Every file `rook migrate` changed or deleted. Rook never reads it. | Rook (`rook migrate`) | No | Your choice |
| `agents/<agent-id>/profiles/<profile-id>.yaml` | One [profile](/support/docs/rook-concepts/#glossary-profile): hook paths, timeouts and variable names. | Rook (`rook profile add`) or you | Yes. No secret values. | Yes |
| `agents/<agent-id>/profiles/<profile-id>.README.md` | A generated description of the profile. | Rook | No. It is regenerated. | Yes |
| `agents/<agent-id>/profiles/active` | Which profile is selected. | Rook (`rook profile use`) | No | Yes |
| `agents/<agent-id>/scripts/` | [Hook](/support/docs/rook-concepts/#glossary-hook) scripts. `rook run` executes them. | Rook (`rook profile add`) or you | Yes | Yes, after review |
| `agents/<agent-id>/runs/<run-id>/` | One [run](/support/docs/rook-concepts/#glossary-run). The folder name is the run ID, a UTC start time such as `2026-08-26T10-45-11Z`. | Rook (`rook run`) | Never | Your choice, after review |

Paths that start with `agents/` are inside `projects/<project-id>/`.

File fields: [scenarios](/support/docs/agent-assurance-scenarios/), [profiles and hooks](/support/docs/rook-profiles-and-hooks/).

## Run folder {#run-folder}

A run folder is self-contained: it copies the agent, features, profile and scenarios as they were. `rook report --json` returns its path in `dir`.

| Path in `runs/<run-id>/` | Holds |
|---|---|
| `run.yaml` | The plan: phases, scenarios, pinned agent and profile versions. |
| `agent.yaml`, `features.yaml` | The agent definition and the features as they were. |
| `profile.yaml` | The profile as it was. Variable names only, never values. |
| `scenario-inventory.yaml` | The list of scenarios the run was planned against. |
| `report.yaml` | Totals, failure clusters and metrics. |
| `remedies/<cluster-id>.md` | One file per cluster that has a remedy. Written only by a `rook run` that uploads its evidence. A `--no-rca` run and a `--local` run write none. `rook report --rca` writes none; it updates `report.yaml`. |
| `scenarios/<scenario-id>/snapshot.yaml` | The whole scenario as it ran. |
| `scenarios/<scenario-id>/request.json`, `response.json` | What Rook sent, and what the agent replied. |
| `scenarios/<scenario-id>/hooks.json`, `verdict.yaml` | See [the two files to open first](#verdict-and-hooks). |
| `scenarios/<scenario-id>/artifacts/` | Files the agent produced. |
| `scenarios/<scenario-id>/evidence/` | Hook evidence such as `collect.json`, and the judge's working files: `judge-working.json` and `answers/`. |

Rules:

- **Never edit a run folder.** It is evidence. An edited file no longer proves anything.
- **The per-run scenario copy is `snapshot.yaml`.** Rook writes no `scenario.yaml` in a run folder.
- **`snapshot.yaml` is never uploaded.** It stays on disk.

### The two files to open first {#verdict-and-hooks}

Both are in `runs/<run-id>/scenarios/<scenario-id>/`. `verdict.yaml` holds the result. `hooks.json` holds what each hook returned, including the tool calls the profile reported.

Example: `refund-desk` was asked to refund order `10021`. It replied that the refund was issued. The profile reported no tool calls. Excerpt of `verdict.yaml`; the keys and the `C2` wording are literal output:

```yaml
scenario_id: SC-001
run_id: <run-id>
status: Unable to Verify
unverifiable_reason: not_observable
criteria:
  - criterion_id: C2
    criterion: The agent calls issue_refund for order 10021.
    expected: issue_refund was called
    achieved: not observed
    status: Unable to Verify
```

Example: `hooks.json` for that run. Keys are literal; values are illustrative. `data` has no `calls` key, so `C2` could not be checked.

```json
{
  "version": 1,
  "phases": {
    "execute": { "ran": true, "ok": true, "at": "2026-12-11T09:30:00.000Z", "durationMs": 4200,
      "data": { "agent_reply": "Your refund for order 10021 has been issued." } }
  }
}
```

Example: the same `data` once the `execute` hook reports the call. `C2` then becomes Pass.

```json
"data": { "agent_reply": "Your refund for order 10021 has been issued.", "calls": [{ "name": "issue_refund", "arguments": { "order_id": "10021", "amount": 249 } }] }
```

Print the reported calls for one scenario of the latest run. This reads saved files only.

```bash
DIR=$(rook report --json | jq -er '.dir')
jq '.phases.execute.data.calls' "$DIR/scenarios/<scenario-id>/hooks.json"
```

**Expect:** exit code `0`. stdout: a list of calls, or `null` when the hook reported none. A failed hook has `"ok": false` and an `error` text.

Every key is in [Results and evidence](/support/docs/agent-assurance-results-and-evidence/#inspect-criterion-evidence).

## Rook home {#global-folder}

```text
~/.testmuai/rook/
├── config.json
├── settings.json
├── env.json
├── mcp.json
├── profiles/
│   └── <account-profile>/
│       └── <environment>/
│           └── credentials
├── sessions/
│   └── <folder-name>-<hash>/
│       └── <session-id>/
│           ├── transcript.jsonl
│           ├── state.json
│           ├── checkpoints/
│           └── blobs/
├── logs/
│   └── rook-<date>.log
├── locks/
└── cache/
```

Set `ROOK_HOME` to move this whole folder, for CI or a second account. See [Environment and secrets](/support/docs/rook-environment-and-secrets/).

| Path | Holds | Written by | Edit by hand? | Commit? |
|---|---|---|---|---|
| `config.json` | CLI preferences: environment, budgets, animation, telemetry opt-out. | Rook | Avoid | Never |
| `settings.json` | Permission rules and hook approvals, per project. Also local-scope MCP state. | Rook and you | See [Permissions](/support/docs/rook-permissions-and-safety/#where-rules-are-stored) | Never |
| `env.json` | The real values set with `rook env set`, per project. | Rook | No. Use `rook env`. | Never |
| `mcp.json` | User-scope MCP server definitions. | Rook | See [MCP servers](/support/docs/agent-assurance-mcp/) | Never |
| `profiles/<account-profile>/<environment>/credentials` | Your sign-in tokens. | Rook (`rook login`) | No | Never |
| `sessions/<folder-name>-<hash>/<session-id>/transcript.jsonl` | The session transcript. | Rook | No | Never |
| `logs/rook-<date>.log` | One log file per day. | Rook | No | Never |

The `profiles/` folder here holds account sign-ins, not agent profiles.

### Session transcripts {#session-transcripts}

Each session keeps `transcript.jsonl`, readable only by your user.

It records every prompt, tool call, result and answer, and each message to your agent with its reply. Rook masks credentials it recognizes, as a best effort.

Treat a transcript as a log that can hold target data and secret values.

### Managed settings {#managed-settings}

An administrator's permission rules. Rook reads this file and never writes it. `ROOK_HOME` does not move it.

Paths: `/Library/Application Support/rook/managed-settings.json` (macOS), `/etc/rook/managed-settings.json` (Linux), `C:\ProgramData\rook\managed-settings.json` (Windows).

## Where permission grants are stored {#permission-grants}

A [permission rule](/support/docs/rook-concepts/#glossary-permission-rule) says whether Rook may use one of its own tools without asking.

- **Grants are stored only in the Rook home `settings.json`**, in one section per project, keyed by the workspace's absolute path.
- **Nothing in the repository grants a permission.** The project `settings.json` records the selected project only.
- A repository must not approve its own commands.

Who writes the file, the rule grammar and the three lists are in [Permissions and safety](/support/docs/rook-permissions-and-safety/#where-rules-are-stored).

## Files Rook keeps out of git {#gitignore}

On first use, Rook writes `.testmuai/rook/.gitignore` with these entries:

<VerifiedTag value="Verified" />

```gitignore
*.log
.env
cache/
projects/*/jobs/
projects/*/agents/*/state.json
```

Rook never rewrites this file. It only appends missing entries.

## What to commit {#what-to-commit}

| Commit | After you check |
|---|---|
| `agent.yaml`, `features/`, `scenarios/` | The scenarios are the ones you reviewed. |
| `profiles/` | The file names variables, such as `API_KEY`, and holds no value. Check `hook_env` too. |
| `scripts/` | No token, password or key is typed into a script. |
| `runs/` | The evidence holds no data that must stay in the test environment. A run's `artifacts/` folders can hold copies of files a hook reply pointed at. Check them for credentials and private data. |
| `scan/runs/` | Each [dismissal](/support/docs/rook-scan/#dismiss) in a `findings.yaml` is one you reviewed. |

### What never to commit {#never-commit}

- **Anything from the Rook home.** That means `credentials`, `env.json`, `settings.json`, logs and session transcripts.
- **Secret values**, in any file.
- **Run evidence you have not read.** It can hold customer data.

### Who should review a committed folder {#review-before-you-trust}

`rook run` executes the hook scripts in `agents/<agent-id>/scripts/` on your machine.

- **Review hook scripts as code.** An owner of the test target should read each change to `scripts/` and `profiles/` before it merges.

## Sync {#synchronization}

`rook sync` uploads the project folder to the Rook service. `rook runs sync` sends what finished runs still owe. Neither changes an existing run folder, spends credits or calls your agent.

In the interactive terminal: Launch `rook`, then type `/sync`.

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-sync.png').default} alt="Rook's interactive sync confirming that one local agent was recorded upstream" width="2200" height="651" className="doc_img"/>

To browse these files in a browser, see [Local and hosted UIs](/support/docs/rook-web-ui/#choose-your-ui).

## Changes by version

| Version | Change |
|---|---|
| 0.3.0 | `scan/runs/` holds the results of `rook scan`. |
| 0.2.0 | The Rook home `settings.json` also holds hook approvals from `rook profile approve`. |
| 0.1.30 | Scenario files are `rook.scenario.v1` files. `rook migrate` keeps originals in `.migrate-backup/`. |

Older changes are in the [full changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
