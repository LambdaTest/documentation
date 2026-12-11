---
id: rook-features
toc_max_heading_level: 2
title: Rook Features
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
    "headline": "Rook Features",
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

# Rook Features

This page is a map of everything Rook can do, one row per command. Rook shows you the evidence behind every verdict, and it tells you when it could not check something instead of guessing.

| | |
|---|---|
| **Who this is for** | Anyone checking whether Rook has a capability. |
| **You will be able to** | Find any command, whether it runs headless, what it spends, and its page. |
| **Applies to** | Rook 0.1.30 |
| **Spends credits** | No. Reading is free. The tables mark the commands that spend. |
| **Calls your agent** | No. The tables mark the commands that do. |

> **What this cannot tell you**
> - A row says a command exists. It does not list the command's flags: those are in the [command reference](/support/docs/agent-assurance-command-reference/).
> - "Headless: Yes" means it runs with no terminal. It may still need `--yes`, which does not override a saved deny rule.

| If you want to | Go to |
|---|---|
| Follow the first-time order | [The sequence](#feature-map) |
| Inspect or change what Rook stored | [The workspace](#the-workspace) |
| Sign in or get help | [Session](#session) |
| Know what is missing today | [Not available in Rook 0.1.30](#not-available) |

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
| Headless | Whether it works with no terminal and no browser. `--json` marks machine-readable output. |
| Credits | Whether it spends [credits](/support/docs/rook-concepts/#glossary-credits), what Rook spends when it uses an AI model for you. |
| Agent | Whether it calls your real agent. In the sample, `issue_refund` only changes data held in memory. On a real agent it moves money and cannot be undone, so point Rook at a test target. |

See [Permissions and safety](/support/docs/rook-permissions-and-safety/) for `--allow`.

## The sequence {#feature-map}

| Command | What it does | Headless | Credits | Agent | Home page |
|---|---|---|---|---|---|
| `rook ask` | Takes a request in plain words and works out the command | Yes, `--json` | Yes | No | [Command reference](/support/docs/agent-assurance-command-reference/) |
| `rook project` | Lists projects. `use` picks one; `create` makes one. | Yes, `--json` | No | No | [Connect and explore agents](/support/docs/agent-assurance-connect-and-explore-agents/) |
| `rook explore` | Reads a codebase to find agents and their features | Yes, `--json` | Yes | No | [Connect and explore agents](/support/docs/agent-assurance-connect-and-explore-agents/) |
| `rook generate` | Writes scenarios for the active agent, by class, category or feature | Yes, `--json` | Yes | No | [Scenarios](/support/docs/agent-assurance-scenarios/) |
| `rook profile add` | Writes the hook script that reaches your agent, runs it, and corrects it | Yes, `--json` | Yes | Yes | [Profiles and hooks](/support/docs/rook-profiles-and-hooks/) |
| `rook profile fix` | Diagnoses a profile that does not work, and repairs it | Yes, `--json` | Yes | Yes | [Profiles and hooks](/support/docs/rook-profiles-and-hooks/) |
| `rook profile test` | Calls the agent once and says what came back | Yes, `--json` | No | Yes | [Profiles and hooks](/support/docs/rook-profiles-and-hooks/) |
| `rook profile use`, `rook profile show` | Picks the active profile; shows its scripts and what they need | Yes | No | No | [Profiles and hooks](/support/docs/rook-profiles-and-hooks/) |
| `rook sync` | Copies the project, every agent, to Rook's hosted service as one write | Yes, `--json` | No | No | [Workspace files](/support/docs/rook-workspace-files/) |
| `rook run` | Runs the active agent's scenarios and judges what comes back | Yes, `--json` | Yes | Yes | [Run tests](/support/docs/agent-assurance-run-tests/) |
| `rook report` | Prints what a run found | Yes, `--json` | No | No | [Results and evidence](/support/docs/agent-assurance-results-and-evidence/) |
| `rook report --rca` | Also explains why scenarios failed | Yes, `--json` | Yes | No | [Results and evidence](/support/docs/agent-assurance-results-and-evidence/#compare-runs-and-use-rca) |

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

None of these spends credits or calls your agent. `rook mcp tools` starts or connects to an MCP server.

| Command | What it does | Headless | Home page |
|---|---|---|---|
| `rook agent`, `rook agent use` | Shows the agents; picks the active one | Yes | [Connect and explore agents](/support/docs/agent-assurance-connect-and-explore-agents/) |
| `rook scenarios list` | Shows what would run, and what could not | Yes, `--json` | [Scenarios](/support/docs/agent-assurance-scenarios/) |
| `rook scenarios exclude`, `rook scenarios include` | Leaves a scenario out of runs, keeping its file; undoes that | Yes, `--json` | [Scenarios](/support/docs/agent-assurance-scenarios/) |
| `rook migrate` | Converts older scenario files to the `rook.scenario.v1` format | Yes, `--json` | [Scenarios](/support/docs/agent-assurance-scenarios/) |
| `rook status` | Shows where this machine stands against the hosted service | Yes, `--json` | [Command reference](/support/docs/agent-assurance-command-reference/) |
| `rook runs sync` | Sends what finished runs have not uploaded yet | Yes | [Recover missing hosted results](/support/docs/agent-assurance-results-and-evidence/#recover-missing-hosted-results) |
| `rook env` | Lists the values your profiles use, masked. `set`, `show` and `rm` manage one. | Yes | [Environment and secrets](/support/docs/rook-environment-and-secrets/) |
| `rook mcp` | Lists MCP servers. `get`, `add`, `remove`, `enable`, `disable` and `approve` manage them. | Yes, `--json` | [MCP](/support/docs/agent-assurance-mcp/) |
| `rook mcp tools` | Keeps a server's tool schemas for `rook generate` to use | Yes, `--json` | [MCP](/support/docs/agent-assurance-mcp/) |

## Session {#session}

None of these spends credits or calls your agent.

| Command | What it does | Headless | Home page |
|---|---|---|---|
| `rook` | Opens the interactive terminal | No. It needs a terminal. | [Command reference](/support/docs/agent-assurance-command-reference/) |
| `rook login` | Signs you in | Yes: set `LT_USERNAME` and `LT_ACCESS_KEY`, then check with `rook whoami` | [Quickstart](/support/docs/agent-assurance-quickstart/#sign-in-to-the-public-service) |
| `rook logout` | Revokes the stored token | Yes | [Command reference](/support/docs/agent-assurance-command-reference/) |
| `rook auth status`, `rook whoami` | Checks that you are signed in; both do the same | Yes | [Command reference](/support/docs/agent-assurance-command-reference/) |
| `rook plan` | Shows your plan, account and credit balance | Yes, `--json` | [Command reference](/support/docs/agent-assurance-command-reference/) |
| `rook doctor` | Checks the environment, starting nothing | Yes, `--json` | [Troubleshooting](/support/docs/agent-assurance-troubleshooting/) |
| `rook export logs` | Bundles Rook's logs for a bug report | Yes | [Troubleshooting](/support/docs/agent-assurance-troubleshooting/) |
| `rook update` | Checks for a newer Rook and says how to get it | Yes, `--json` | [Installation](/support/docs/rook-installation/) |
| `rook ui` | Opens results in the hosted Web UI; `--local` serves the files on disk | `--no-open` prints the link. Viewing needs a browser. | [Web UI](/support/docs/rook-web-ui/) |
| `rook docs` | Prints and opens the documentation site | `--no-open` prints the link. | [Command reference](/support/docs/agent-assurance-command-reference/) |
| `rook help`, `rook guide` | Lists commands or one command's flags; explains the order of use | Yes | [Command reference](/support/docs/agent-assurance-command-reference/) |

## Not available in Rook 0.1.30 {#not-available}

| Item | Status |
|---|---|
| `non_functional` class, with categories `token_economy` and `quality` | Coming soon. Rook offers the names but does not write or run these scenarios. |
| A file or image sent to the agent as input | Not implemented. Put a URL in the scenario goal. |
| Judging what an image shows | Not available. Such a criterion can be `Unable to Verify`. |
| Removing an agent | No command. Delete its folder yourself. |

**Not part of the CLI.** The Rook skill for coding agents is a separate package, installed with `npx @testmuai/rook-skill@latest`. It drives the same commands and does not replace Rook. See [Coding agents](/support/docs/rook-coding-agents/).

## Profile authoring in the interactive terminal {#prompt-based-profile-generation}

Not for scripts. In the interactive terminal, `/profile add` asks how you reach the agent.

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-profile-authoring.png').default} alt="Actual Rook prompt-based profile authoring with an HTTP request description, generated-hook progress, and a scoped write approval" width="2200" height="1366" className="doc_img"/>

## Changes by version

| Version | Change |
|---|---|
| 0.1.30 | Scenario files use the `rook.scenario.v1` format, and `rook migrate` converts older files. |
| 0.1.29 | `--local` replaces the name `--test` on `rook run`. |
| 0.1.20 | `rook run` explains its failures by default; `--no-rca` skips that. |

Full history: [CHANGELOG](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
