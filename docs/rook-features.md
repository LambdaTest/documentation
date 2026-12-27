---
id: rook-features
toc_max_heading_level: 2
title: Rook Command Map
hide_title: false
sidebar_label: Features
description: A map of every Rook command with what it does, whether it runs headless, whether it spends credits or calls your agent, and its home page.
keywords:
  - rook features
  - ai agent assurance
  - autonomous agent testing
  - evidence based agent evaluation
slug: rook-features/
---

import GithubSamplesCard from '@site/src/component/GithubSamplesCard';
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
      "@id": "https://www.testmuai.com/support/docs/rook-features/"
    },
    "headline": "Rook Command Map",
    "description": "A map of every Rook command with what it does, whether it runs headless, whether it spends credits or calls your agent, and its home page.",
    "url": "https://www.testmuai.com/support/docs/rook-features/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "rook features",
      "ai agent assurance",
      "autonomous agent testing"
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
    "dateModified": "2026-12-08"
  }) }}
/>

# Rook Command Map

This page maps everything Rook can do, one row per command. It is about Rook's commands, not your agent's [features](/support/docs/rook-concepts/#glossary-feature). Rook shows you the evidence behind every verdict, and it tells you when it could not check something instead of guessing.

| | |
|---|---|
| **Who this is for** | Anyone checking what Rook can do. |
| **You will be able to** | Find any command, whether it runs headless, what it spends, and its page. |
| **Before you start** | Nothing. This is an index: run nothing from it except `rook help`. |
| **Applies to** | The current Rook release. Check yours with `rook --version`. |
| **Spends credits** | No. Reading is free. The tables mark the commands that spend. |
| **Calls your agent** | No. The tables mark the commands that do. |

> **What this cannot tell you**
> - A row says a command exists. It does not list the command's flags: those are in the [command reference](/support/docs/agent-assurance-command-reference/).
> - "No terminal: Needs flags" means a script must pass flags such as `--yes`. `--yes` approves every tool call for that one command. It does not answer other questions, and it does not override a saved deny rule.

| If you want to | Go to |
|---|---|
| Follow the first-time order | [The sequence](#feature-map) |
| Inspect or change what Rook stored | [The workspace](#the-workspace) |
| Sign in or get help | [Session](#session) |
| Know what is missing | [Not available](#not-available) |

<GithubSamplesCard />

## How to read the tables {#how-to-read}

The three groups below are the ones this free command prints.

```bash
rook help
```

**Expect:** exit code `0`. stdout: the headings `THE SEQUENCE`, `THE WORKSPACE` and `SESSION`.

| Column | Meaning |
|---|---|
| Command | The shell form. The interactive terminal uses a slash: `/run`. |
| No terminal | Whether it works from a script or CI job, with nobody to answer. This is what these pages call headless. |
| JSON | Whether `--json` prints one JSON document on stdout. "Text" means it accepts `--json` but prints text. "No" means no such flag. |
| Credits | Whether it spends [credits](/support/docs/rook-concepts/#glossary-credits), what Rook spends when it uses an AI model for you. |
| Agent | Whether it calls your real agent. In the sample, `issue_refund` only changes data held in memory. On a real agent it moves money and cannot be undone, so point Rook at a test target. |

How to read a row: `rook status` works with no terminal, prints JSON with `--json`, spends nothing and calls nothing. What each command writes is in the [credits table](/support/docs/rook-concepts/#glossary-credits). Flags are in the [command reference](/support/docs/agent-assurance-command-reference/#command-index).

## The sequence {#feature-map}

| Command | What it does | No terminal | JSON | Credits | Agent | Home page |
|---|---|---|---|---|---|---|
| `rook ask` | Answers a question in plain words and names a command | Yes | Yes | Yes | No | [Command reference](/support/docs/agent-assurance-command-reference/) |
| `rook project` | Lists projects. `use` picks one; `create` makes one. | Yes | Yes | No | No | [Connect and explore agents](/support/docs/agent-assurance-connect-and-explore-agents/) |
| `rook explore` | Reads a codebase to find agents and their features | Needs flags | Text | Yes | No | [Connect and explore agents](/support/docs/agent-assurance-connect-and-explore-agents/) |
| `rook generate` | Writes scenarios for the active agent | Needs flags | Yes | Yes | No | [Scenarios](/support/docs/agent-assurance-scenarios/) |
| `rook profile add` | Writes the hook script that reaches your agent, runs it, and corrects it | Needs flags | Text | Yes | Yes | [Profiles and hooks](/support/docs/rook-profiles-and-hooks/) |
| `rook profile fix` | Diagnoses a profile that does not work, and repairs it | Needs flags | Text | Yes | Yes | [Profiles and hooks](/support/docs/rook-profiles-and-hooks/) |
| `rook profile test` | Calls the agent once and says what came back | Yes | Text | No | Yes | [Profiles and hooks](/support/docs/rook-profiles-and-hooks/) |
| `rook profile use`, `rook profile show` | Picks the active profile; shows its scripts and what they need | Yes | No | No | No | [Profiles and hooks](/support/docs/rook-profiles-and-hooks/) |
| `rook profile approve` | Approves a profile's hook scripts on this machine; `rook run`, `profile test` and `profile fix` need it | Yes | Yes | No | No | [Profiles and hooks](/support/docs/rook-profiles-and-hooks/#rook-profile) |
| `rook sync` | Copies the project, every agent, to the Rook service as one write | Yes | Text | No | No | [Workspace files](/support/docs/rook-workspace-files/) |
| `rook run` | Runs the active agent's scenarios and judges what comes back | Needs flags | Yes | Yes | Yes | [Run tests](/support/docs/agent-assurance-run-tests/) |
| `rook report` | Prints what a saved run found | Yes | Yes | No | No | [Results and evidence](/support/docs/agent-assurance-results-and-evidence/) |
| `rook report --rca` | Also explains why scenarios failed | Needs flags | Text | Yes | No | [Results and evidence](/support/docs/agent-assurance-results-and-evidence/#compare-runs-and-use-rca) |

### What `rook run` can do {#runs-that-explain-themselves}

| Capability | Flag | Home page |
|---|---|---|
| Pick scenarios by ID, class, category or tag | `--only`, `--class`, `--category`, `--tag` | [Run named scenarios](/support/docs/agent-assurance-run-tests/#select-scenarios-precisely) |
| Run only some of the six phases, or continue a run later | `--phases`, `--skip`, `--run <run-id>` | [Run part of a run](/support/docs/agent-assurance-run-tests/#run-selected-phases) |
| Carry finished work into a new run | `--resume <run-id>` | [Resume into a new run](/support/docs/agent-assurance-run-tests/#resume-into-a-new-run) |
| Keep the detail on this machine | `--local` | [Keep a run local](/support/docs/agent-assurance-run-tests/#keep-a-run-local) |
| Explain failures (on by default), or skip that | `--rca`, `--no-rca` | [Failure explanations](/support/docs/agent-assurance-run-tests/#request-root-cause-analysis) |
| Set how many scenarios are in flight at once | `--concurrency <n>` | [Run tests](/support/docs/agent-assurance-run-tests/) |
| Run adversarial scenarios | `--class adversarial` | [Adversarial runs](/support/docs/agent-assurance-run-tests/#red-team-runs) |

## The workspace {#the-workspace}

None of these spends credits or calls your agent.

| Command | What it does | No terminal | JSON | Home page |
|---|---|---|---|---|
| `rook agent`, `rook agent use` | Lists the agents; picks the active one | Yes | No | [Connect and explore agents](/support/docs/agent-assurance-connect-and-explore-agents/) |
| `rook scenarios list` | Shows what would run, and what could not | Yes | Yes | [Scenarios](/support/docs/agent-assurance-scenarios/) |
| `rook scenarios exclude`, `include`, `delete` | Leaves a scenario out of runs; undoes that; removes scenarios for good | Yes | Yes | [Scenarios](/support/docs/agent-assurance-scenarios/) |
| `rook migrate` | Converts older scenario files. Run it on your own machine and review the diff. | `--json` previews; writing needs `--yes` | Yes | [Scenarios](/support/docs/agent-assurance-scenarios/) |
| `rook status` | Compares this machine with the Rook service | Yes | Yes | [Command reference](/support/docs/agent-assurance-command-reference/) |
| `rook runs sync` | Sends what finished runs have not uploaded yet | Yes | No | [Recover missing hosted results](/support/docs/agent-assurance-results-and-evidence/#recover-missing-hosted-results) |
| `rook scan` | Checks the project's files for security problems without running them | Yes | Yes | [Security scan](/support/docs/rook-scan/) |
| `rook env` | Lists the values your profiles use, masked. `set`, `show` and `rm` manage one. | Yes | No | [Environment and secrets](/support/docs/rook-environment-and-secrets/) |
| `rook mcp` | Lists MCP servers. `get`, `add`, `remove`, `enable`, `disable` and `approve` manage them. | Yes | Yes | [MCP](/support/docs/agent-assurance-mcp/) |
| `rook mcp tools` | Starts or connects to a server and keeps its tool schemas for `rook generate` | Yes | Yes | [MCP](/support/docs/agent-assurance-mcp/) |

## Session {#session}

None of these spends credits or calls your agent.

| Command | What it does | No terminal | JSON | Home page |
|---|---|---|---|---|
| `rook` | Opens the interactive terminal | No | No | [Command reference](/support/docs/agent-assurance-command-reference/) |
| `rook login` | Signs you in | Needs flags, or set `LT_USERNAME` and `LT_ACCESS_KEY` | No | [Quickstart](/support/docs/agent-assurance-quickstart/#sign-in-to-the-public-service) |
| `rook logout` | Revokes the stored token | Yes | No | [Command reference](/support/docs/agent-assurance-command-reference/) |
| `rook auth status`, `rook whoami` | Checks who is signed in; exit `1` when not | Yes | No | [Command reference](/support/docs/agent-assurance-command-reference/) |
| `rook plan` | Shows your plan, account and credit balance | Yes | Yes | [Command reference](/support/docs/agent-assurance-command-reference/) |
| `rook doctor` | Checks the environment, starting nothing | Yes | Yes | [Troubleshooting](/support/docs/agent-assurance-troubleshooting/) |
| `rook export logs` | Bundles Rook's logs for a bug report | Yes | No | [Troubleshooting](/support/docs/agent-assurance-troubleshooting/) |
| `rook update` | Installs a newer Rook. It changes the installed program; it is not a read-only check. | Yes | Only `update auto` | [Command reference](/support/docs/agent-assurance-command-reference/#update) |
| `rook ui` | Opens results in the hosted Web UI; `--local` serves the files on disk | Yes; viewing needs a browser | No | [Web UI](/support/docs/rook-web-ui/) |
| `rook docs` | Prints the documentation link | Yes | No | [Command reference](/support/docs/agent-assurance-command-reference/) |
| `rook help`, `rook guide` | Lists commands or a command's flags; explains the order | Yes | No | [Command reference](/support/docs/agent-assurance-command-reference/) |

## Not available {#not-available}

| Item | Status |
|---|---|
| `non_functional` class, with categories `token_economy` and `quality` | Coming soon. Rook offers the names but does not write or run these scenarios. |
| A file or image sent to the agent as input | Not implemented. Put a URL in the scenario goal. |
| Judging what an image shows | Not available. Such a criterion can be `Unable to Verify`. |
| Removing an agent | There is no way to remove an agent. |

**Not part of the CLI.** The Rook skill for coding agents is a separate package, installed with `npx @testmuai/rook-skill@latest`. It drives the same commands and does not replace Rook. See [Coding agents](/support/docs/rook-coding-agents/).

## Profile authoring in the interactive terminal {#prompt-based-profile-generation}

`/profile add` in the interactive terminal.

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-profile-authoring.png').default} alt="Actual Rook prompt-based profile authoring with an HTTP request description, generated-hook progress, and a scoped write approval" width="2200" height="1366" className="doc_img"/>

## Changes by version

| Version | Change |
|---|---|
| 0.3.0 | `rook scan` is new, and `rook generate --from-scan` writes attacks that test its findings. |
| 0.2.0 | `rook profile approve` is new; hook scripts run only after approval on each machine. |
| 0.1.30 | Scenario files use the `rook.scenario.v1` format, and `rook migrate` converts older files. |
| 0.1.29 | `--local` replaces the name `--test` on `rook run`. |
| 0.1.20 | `rook run` explains its failures by default; `--no-rca` skips that. |

Full history: [CHANGELOG](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
