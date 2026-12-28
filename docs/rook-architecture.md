---
id: rook-architecture
toc_max_heading_level: 2
title: Rook Architecture and Data Flow
hide_title: false
sidebar_label: Architecture
description: What runs on your machine, what runs in TestMu AI's service, what reaches your agent, and where a Rook result comes from.
keywords:
  - rook architecture
  - rook controller
  - rook api
  - autonomous agent testing architecture
url: https://www.testmuai.com/support/docs/rook-architecture/
site_name: TestMu AI
slug: rook-architecture/
canonical: https://www.testmuai.com/support/docs/rook-architecture/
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
      "@id": "https://www.testmuai.com/support/docs/rook-architecture/"
    },
    "headline": "Rook Architecture and Data Flow",
    "description": "What runs on your machine, what runs in TestMu AI's service, what reaches your agent, and where a Rook result comes from.",
    "url": "https://www.testmuai.com/support/docs/rook-architecture/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "rook architecture",
      "rook controller",
      "rook api"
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
    "dateModified": "2026-12-11"
  }) }}
/>

# Rook Architecture and Data Flow

Rook shows you the evidence behind every verdict, and says so when it could not check something. This page shows which part produces each piece of that evidence when you test an [agent](/support/docs/rook-concepts/#glossary-agent) (the AI agent you are testing) like `refund-desk`, and what crosses the network on the way.

| | |
|---|---|
| **Who this is for** | A tester or coding agent who needs to know what runs where. |
| **You will be able to** | Say what runs on your machine, what runs at TestMu AI, what touches your agent, and where a result comes from. |
| **Needs** | A shell and `jq` for the one check command. |
| **Applies to** | The current Rook release. Check yours with `rook --version`. |
| **Spends credits** | Reading this page: No. Model steps: Yes, they spend [credits](/support/docs/rook-concepts/#glossary-credits). |
| **Calls your agent** | Only your hook scripts do, during `rook run` and profile tests. Rook does not undo what the agent does. Use a test target. |

> **What this cannot tell you**
> - Which hosts Rook contacts, which data classes leave your machine, and how long data is kept. See [Technical & Security Overview](/support/docs/agent-assurance-technical-security/).
> - What your own hook scripts and your agent send over the network.

| If you want to | Go to |
|---|---|
| See each part and where it runs | [The parts](#components) |
| Know what a run sends to TestMu AI | [What happens in a run](#local-invocation-path) |
| Trace a result back to its source | [Where a result comes from](#evidence-boundary) |

<GithubSamplesCard />

## The short version

Rook is a command-line tool on your machine plus the Rook service at TestMu AI. Its controller does model work; its API stores what you upload.

```text
YOUR MACHINE OR CI RUNNER                          TESTMU AI
Rook CLI  -- model step: scoped task context -->   Rook service: controller (models, credits)
          <-- the model's answer ---------------
   |
   | runs your hook scripts (local processes)
   v
hook script -- real call --> your agent under test (your environment)
   |
   | JSON on standard output: reply, conversation, usage, calls, evidence
   v
.testmuai/rook/ (local files: the record)
   |-- sync and recorded runs ---------------->    Rook service: API (PostgreSQL, storage)
   |                                                   |
   |-- local viewer on 127.0.0.1, no upload            v
                                                   hosted Web UI (your browser)
```

No TestMu AI service calls your agent. Only your hook scripts do, from your machine.

## The parts {#components}

- A [hook](/support/docs/rook-concepts/#glossary-hook) is a script that Rook runs at a named phase of a run.
- A [profile](/support/docs/rook-concepts/#glossary-profile) tells Rook how to reach one agent in one environment.
- The [workspace](/support/docs/rook-concepts/#glossary-workspace) is the folder you run Rook in, usually your repository root. Rook keeps its files in `.testmuai/rook/` inside it.

| Part | Where it runs | What it does | What data it sees |
|---|---|---|---|
| **Rook CLI** (`rook`) | Your machine or CI runner | Reads your files, writes scenarios and profiles, runs hooks, records evidence, and syncs. | Your source files, the Rook folder, and what your hooks print. |
| **Your hook scripts** | Your machine, started by the CLI | Reach your agent over HTTP, a command, a subprocess, a socket or an adapter. | The message for the turn on standard input, and short-lived `ROOK_*` variables. |
| **Your agent under test** | Your environment | Receives real messages from the `execute` hook. Its writes have real effects. | Whatever your hook sends it. |
| **Rook service: controller** | TestMu AI | Supplies managed prompts, model access, sign-in checks and credit accounting. It keeps no state. | The scoped context of each model step: source excerpts, agent definitions, scenario text or recorded evidence, as the step needs. |
| **Rook service: API** | TestMu AI | Stores synced versions, runs, verdicts and artifacts in PostgreSQL and object storage. | What `rook sync` and recorded runs upload. |
| **hosted Web UI** | TestMu AI; `rook ui` opens it in your browser | Shows synced projects and run evidence. Needs sign-in and project access. | Records from the Rook service. It does not read your local files. |
| **Local viewer** | Your machine, on `127.0.0.1`; `rook ui --local` starts it | Shows the Rook folder's files, including unsynced work and `--local` runs. Read-only, no account. | Files under `.testmuai/rook/`. Nothing is uploaded. |

Neither viewer runs a test, a hook or your agent. See [Choose your UI](/support/docs/rook-web-ui/#choose-your-ui).

To check that your machine reaches both services, run this. It spends no credits and does not call your agent.

```bash
rook doctor --json | jq -r '.controller.status, .api.status'
```

**Expect:** exit code `0`. stdout: two lines, each `reachable`.

What is synced: `tree` for each agent in [`rook status --json`](/support/docs/agent-assurance-command-reference/).

## How a model step works {#model-boundary}

Explore, scenario generation, profile authoring, judging and [RCA](/support/docs/rook-concepts/#glossary-rca) (Rook's explanation of why scenarios failed) each use an AI model, the same way:

1. The CLI sends the controller only the context that step needs.
2. The controller adds its managed prompt and model credentials, and calls the model.
3. The answer returns to the CLI, which checks it and writes the result to local files.

## What happens in a run {#local-invocation-path}

A [run](/support/docs/rook-concepts/#glossary-run) is one execution of chosen scenarios through one profile. A [scenario](/support/docs/rook-concepts/#glossary-scenario) is one test: the messages Rook sends, the goal, and the acceptance criteria that decide the result. A run has six [phases](/support/docs/rook-concepts/#glossary-phase). The first five are hook phases; `judge` is Rook's own. A `revoke` hook can also run between turns, for an access revocation attack.

Before the first phase, the CLI builds the run plan, a model step only when you give `rook run` an instruction. A recorded run is also registered with the Rook service.

1. **`prepare`**, once per run, and once before a check that the profile works, so it must be safe to repeat. Your hook logs in or seeds test data. Rook sends nothing to TestMu AI.
2. **`open`**, once per scenario. Your hook starts a session or resets state. Rook sends nothing.
3. **`execute`**, once per turn. The CLI gives your hook the message on standard input. The hook calls your agent and prints the reply as JSON. For a single-turn scenario, Rook sends nothing. In a multi-turn scenario the simulated user is a model step, so the conversation goes to the controller to get the next message.
4. **`close`**, once per scenario. Your hook ends the session. Rook sends nothing.
5. **`collect`**, once per scenario. Your hook fetches traces, tool calls and logs from your systems. Rook sends nothing.
6. **`judge`**, Rook's own phase. The CLI sends the criteria and the recorded evidence to the controller. A model grades most criteria and Rook's own code decides the rest. The judge can also read through an MCP server you approved, reads only, and each use needs permission. The CLI writes the verdict to disk. For a recorded run, the verdict and the scenario's evidence files then go to the Rook service.

After `judge`, RCA explains the failures, a model step that `--no-rca` skips. A recorded run then sends its totals and report to the Rook service.

Rules:

- **Rook owns the order.** `rook run --phases` chooses which phases run, never their order.
- **A `--local` run keeps its detail on your machine.** Only a summary, such as its name and totals, reaches the hosted project.
- **Results are written locally first.** `rook runs sync` sends finished runs that have not reached the service.

See [Profiles and hooks](/support/docs/rook-profiles-and-hooks/).

:::warning Real effects
The agent runs in its real environment. Rook does not virtualize or roll back what it writes. In the sample, `issue_refund` only changes data held in memory. On a real agent it moves money and cannot be undone, so point Rook at a test target.
:::

## Where a result comes from {#evidence-boundary}

A [verdict](/support/docs/rook-concepts/#glossary-verdict) is Rook's answer for one criterion or one scenario: `Pass`, `Fail` or `Unable to Verify`. [Evidence](/support/docs/rook-concepts/#glossary-evidence) is the saved proof behind it. Each piece has one source and one file in the run's scenario folder.

| Piece of a result | Produced by | Saved as |
|---|---|---|
| What Rook sent | The CLI | `request.json` |
| The agent's reply | Your `execute` hook | `response.json` |
| What each hook returned, such as tool calls | Your hooks | `hooks.json` |
| Files the agent produced | Your agent | `artifacts/` |
| What the judge read while deciding | The [judge](/support/docs/rook-concepts/#glossary-judge), the Rook step that reads the evidence and decides each verdict | `evidence/` |
| The verdict | The judge | `verdict.yaml` |

A claimed refund, ticket or file change needs proof from elsewhere: a reported tool call, a file on disk, a read endpoint, a trace, or a read through an approved MCP server.

Without that proof, the result is `Unable to Verify`. Rook never turns it into a pass or a failure to complete a score. File by file: [Results and evidence](/support/docs/agent-assurance-results-and-evidence/).

## Design rules you can rely on {#design-rules}

| Rule | What it means for you |
|---|---|
| **Explore never invents.** | When Rook cannot tell whether a tool writes, it records `unknown`. It does not guess from the tool's name. `unknown` does not mean read-only. |
| **[Unable to Verify](/support/docs/rook-concepts/#glossary-unable-to-verify) is not Fail.** | It stays out of the [pass rate](/support/docs/rook-concepts/#glossary-pass-rate), which is Pass divided by Pass plus Fail, and it does not change the exit code. |
| **During a run, no model writes the command that calls your agent.** | The call is the `execute` hook in your profile, the same script for every scenario. Only the message on standard input changes. `rook profile add` can draft the script with a model, so review it first. |
| **The CLI holds no model keys.** | Keys and managed prompts stay in the controller. |
| **Checking must not change state.** | The judge checks through read-only sources. Calling `issue_refund` to see whether a refund exists would create one. |
| **Your local files are the record.** | [Sync](/support/docs/rook-concepts/#glossary-sync) copies your local project to the Rook service only when you run `rook sync`. The hosted copy never silently overwrites local files. Rook reports ahead, behind and diverged states so you reconcile on purpose. |

## Keep secrets out of what Rook sends {#trust-and-secret-boundaries}

| Thing | Rule |
|---|---|
| Profiles and hook scripts | `rook sync` uploads them as written. Never put a literal secret in either. A profile names the environment variables its hooks read, never the values. |
| Values set with `rook env set` | They stay in the Rook home on your machine and are not part of a sync. |
| `rook profile add` and `rook profile fix` | They show the model what you paste and what the hook prints. A token in either goes with it. |

Homes for the rest: [what is sent and what stays local](/support/docs/agent-assurance-technical-security/#what-leaves-what-never-does), [telemetry](/support/docs/rook-environment-and-secrets/#telemetry), session transcripts in [Workspace files](/support/docs/rook-workspace-files/), and MCP and permission approvals in [Permissions and safety](/support/docs/rook-permissions-and-safety/).

## Changes by version

| Version | Change |
|---|---|
| 0.3.0 | `prepare` also runs before a check that the profile works. |
| 0.2.4 | The `revoke` hook is new, for access revocation attacks. |
| 0.1.29 | `--local` replaced `--test` as the name for a run kept out of the hosted timeline. |

Full history: [CHANGELOG](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
