---
id: agent-assurance-technical-security
toc_max_heading_level: 2
title: Agent Assurance Technical & Security Overview
hide_title: false
sidebar_label: Technical & Security
description: How the rook CLI runs, which hosts it contacts, and how it handles your code and data. Written for engineering and security review.
keywords:
  - rook security
  - agent assurance security
  - rook network hosts
  - rook data privacy
  - rook architecture
  - agent assurance compliance
url: https://www.testmuai.com/support/docs/agent-assurance-technical-security/
site_name: TestMu AI
slug: agent-assurance-technical-security/
canonical: https://www.testmuai.com/support/docs/agent-assurance-technical-security/
---

import GithubSamplesCard from '@site/src/component/GithubSamplesCard';
import RookArchitectureDiagram from '@site/src/component/RookArchitectureDiagram';

# Agent Assurance Technical & Security Overview

Rook shows you the evidence behind every verdict, and says so when it could not check something. This page states what data the `rook` CLI sends to TestMu AI while it tests an agent like `refund-desk`, which hosts it contacts, and what stays on your machine. It is written for engineering and security review.

| | |
|---|---|
| **Who this is for** | An engineer or security reviewer deciding whether Rook may run on a machine or CI runner. |
| **You will be able to** | Say what leaves the machine, when, to which host, and how to turn telemetry off. |
| **Needs** | A shell and `jq` for the two check commands. |
| **Applies to** | The current Rook release. Check yours with `rook --version`. |
| **Spends credits** | No. Reading this page and running `rook doctor` spend nothing. |
| **Calls your agent** | No. During `rook run`, only the hook scripts in your profile call it, from your machine or runner. |

> **What this cannot tell you**
> - What your own hook scripts and your agent send, or to whom. Rook reaches your agent only through those scripts.
> - The scope of each certification. Scope details are available on request.
> - The data residency and model inference region for your account under an Enterprise agreement.

**What this page does not cover:** how the parts work together and what each run phase does. See [Rook Architecture and Data Flow](/support/docs/rook-architecture/). This page names no security contact.

| If you want to | Go to |
|---|---|
| Read the four main statements | [At a glance](#at-a-glance) |
| Follow data step by step | [How data moves](#how-data-moves) |
| Build an egress allow-list | [Network hosts](#network-hosts) |
| Know what is sent and what stays local | [What is sent and what stays local](#what-leaves-what-never-does) |
| Turn telemetry off | [Telemetry](#telemetry) |
| Know where secrets live | [Credentials and secrets](#credentials-and-secrets) |
| Check controls, compliance and retention | [Controls](#controls), [Compliance](#compliance), [Retention and model providers](#retention--model-providers) |

<GithubSamplesCard />

## At a glance {#at-a-glance}

- **Local first.** Rook tests AI agents that you own and run. It runs on your machine or CI runner, and your working files stay in `.testmuai/rook/`.
- **Only what a task needs.** Model-backed steps send only the context that task needs, over TLS. Rook does not upload your codebase in bulk.
- **Secrets stay put.** Values that you store with `rook env set` are never synced.
- **No training.** Your inputs and outputs are never used to train any model.

## Architecture and data flow {#architecture-and-dataflow}

The rook CLI is the only component that crosses your boundary. It connects to TestMu AI over HTTPS (TLS 1.2 or later) through Cloudflare. TestMu AI services call the model providers and use a database, object storage, and authentication.

<RookArchitectureDiagram />

The diagram shows the following. Every fact in it is also in the text of this page.

```text
CLIENT ENVIRONMENT
  Developer / CI ------ commands, config ---> rook CLI
  Agent source repo --- source -------------> rook CLI
  rook CLI: explore, generate, run, sync. No prompts, no model keys.
  rook CLI --- context ---> Agent context (what the CLI passes for each turn)
  Agent context <--- reads, replies ---> Agent under test (hosted by you)
  Agent context --- read / write ---> Local workspace (specs, tests, results)
  Stays on your machine: secrets and credentials; workspace files
  (only the snippets a test needs are sent).

            |  all traffic enters through CLOUDFLARE
            v

TESTMU AI CLOUD, US EAST
  1        sign-in ----------> Sign-in (account and identity)
  2, 3, 4  task content -----> Model service (writes tests, judges replies;
                               transient, stores nothing)
                               prompt <-> completion with the AI models
                               (OpenAI, Gemini; US East; transient; no storage)
  5        tests, verdicts --> Rook service (projects, agents, runs)
           (sync, runs)          Database: projects, agents, run records
                                 Storage: reports and evidence files.
                                 Only what Rook generates. No model data,
                                 no secrets, no full workspace files.
  6        records, evidence -> Rook Cloud UI (view and share results)
```

Names on this page and on the [architecture page](/support/docs/rook-architecture/#components):

| Name on this page | Name on the architecture page |
|---|---|
| Model service | Rook service: controller |
| Rook service | Rook service: API |
| Rook Cloud UI | hosted Web UI |
| Agent context | What the CLI passes to your agent for each turn, through your hook scripts |
| Agent spec | The agent's description and features |
| Tests | Scenarios |

### How data moves {#how-data-moves}

1. **Sign in.** The rook CLI signs in through Cloudflare to the Sign-in service, which handles your account and identity. All traffic into the TestMu AI cloud enters through Cloudflare.
2. **Explore.** The rook CLI reads source from the agent source repo and sends task content to the model service. The model service sends a prompt to the AI models and gets a completion back. The rook CLI puts the returned agent spec into the agent context, which writes it to the local workspace.
   In plain words: the returned agent spec is the agent's description and features, and the CLI saves them under `.testmuai/rook/`.
3. **Generate.** The rook CLI sends task content to the model service. The model service writes tests with the AI models and returns them. The rook CLI puts the tests into the agent context, which writes them to the local workspace.
   In plain words: the tests are scenarios, and the CLI saves them under `.testmuai/rook/`.
4. **Run.** The rook CLI passes the context for each turn to the agent context. Your agent under test reads it and replies. The agent context returns the replies to the rook CLI, which sends them to the model service to judge. The agent context writes the results to the local workspace. The rook CLI reaches your agent only through the hook scripts in your profile, which run on your machine or runner. No TestMu AI service calls your agent.
   In plain words: the agent context is the message your hook script hands to your agent for each turn. The model service judges the replies, and the CLI saves the results locally.
5. **Sync.** When you run `rook sync`, the rook CLI sends tests and saved `rook scan` results through Cloudflare to the Rook service in US East. Verdicts go the same way with a recorded run, or later with `rook runs sync`. The Rook service keeps projects, agents, and run records in the database, and reports and evidence files in storage. For what a recorded run uploads, see the "Run evidence and artifacts" row in [What is sent and what stays local](#what-leaves-what-never-does).
6. **Review.** The Rook service sends records and evidence to Rook Cloud UI, where you and your team view and share results.

The model service and the AI models are transient. They read data only to understand your agent, write tests and judge replies, and they store nothing. Only Rook's own output is stored, never model data.

Storage data residency and the model inference region are configurable under Enterprise agreements and commitments.

### Network hosts {#network-hosts}

Use this table for an egress allow-list. To check that the runner reaches the two Rook service paths, run this. It spends no credits and does not call your agent.

```bash
rook doctor --json | jq -r '.controller.status, .api.status'
```

**Expect:** exit code `0`. stdout: two lines, each `reachable`.

| Host | Path | Method | Purpose |
| --- | --- | --- | --- |
| `rook-api.lambdatest.com` | `/controller/v1/chat/stream` | POST (SSE) | Streamed model generation |
| `rook-api.lambdatest.com` | `/api/v1/*` | GET, POST | Sessions, data, plan check, telemetry |
| `rook.lambdatest.com` | `/` | GET | Hosted Rook Cloud UI |
| `auth.lambdatest.com`, `accounts.lambdatest.com`, `billing.lambdatest.com` | `/`, `/api/user` | GET, POST | Sign-in, identity, billing |
| Amazon S3 (`*.amazonaws.com`) | Presigned, per file | PUT | Run evidence upload |
| `registry.npmjs.org` | Package metadata | GET | Check for a newer release |
| `registry.npmjs.org`, `pypi.org`, `api.osv.dev`, `api.first.org`, `raw.githubusercontent.com`, `www.cisa.gov` | Package metadata and advisories | GET, POST | `rook scan --lookups` only |
| `raw.githubusercontent.com`, `github.com` | `/LambdaTest/rook/…` | GET | `rook update` on shell-installer installs |

## Security and data privacy {#security--data-privacy}

### What is sent and what stays local {#what-leaves-what-never-does}

| Data class | Where it lives | Leaves your machine? | When |
| --- | --- | --- | --- |
| Agent workspace and context | Your repository | Excerpts only | Excerpts that a model step needs. `rook sync` also sends the lines quoted in saved [`rook scan`](/support/docs/rook-scan/#security-page) findings, with keys masked. |
| Rook project files | `.testmuai/rook/` | On sync only | When you run `rook sync` |
| Run evidence and artifacts | `.testmuai/rook/` | On a recorded run | Normal runs record to the hosted timeline. `--local` runs send only a summary, such as the run's name and totals. Each uploaded verdict carries its judge fingerprint (the rook version, the controller build and two short hashes). The judge's full tool answers in `evidence/answers/` are not uploaded. |
| Secrets, credentials, keys | `~/.testmuai/rook/` | Not synced | Never part of a sync |
| Session transcripts | `~/.testmuai/rook/sessions/` | No | Only if you export them for support |
| Operational telemetry | `~/.testmuai/rook/logs/` until it is sent | Yes, by default | See [Telemetry](#telemetry) |

### Telemetry {#telemetry}

| Question | Answer |
|---|---|
| What is sent | Background events, and the error messages of failed commands with recognised credentials removed. |
| From where | Your machine or CI runner. Runs in CI send it too. |
| To which host | `rook-api.lambdatest.com`, under `/api/v1/*`. |
| Is it on by default | Yes. |
| How to turn it off | Set `ROOK_TELEMETRY=off`, or use the `telemetry` setting. |

To check the switch, run this. It does not call your agent and spends no credits.

```bash
ROOK_TELEMETRY=off rook doctor --json | jq -r '.uploads.reason'
```

**Expect:** exit code `0`. stdout: `env`, which means the environment variable turned uploads off.

The home of this variable, the `telemetry` setting and the full list of what an event holds is [Telemetry](/support/docs/rook-environment-and-secrets/#telemetry).

### Credentials and secrets {#credentials-and-secrets}

| Thing | Where it lives | Rule |
|---|---|---|
| Secrets, credentials and keys | `~/.testmuai/rook/` on your machine | Never part of a sync. |
| Values stored with `rook env set` | Your machine | Never synced. |
| Model keys and prompts | Not in the rook CLI | The rook CLI holds no prompts and no model keys. |
| Session transcripts | `~/.testmuai/rook/sessions/` | They leave only if you export them for support. |

What to keep out of profiles and hook scripts, which `rook sync` uploads: [Keep secrets out of what Rook sends](/support/docs/rook-architecture/#trust-and-secret-boundaries). How to store and pass secret values: [Environment and secrets](/support/docs/rook-environment-and-secrets/).

### Controls {#controls}

- TLS 1.2 or later in transit. AES-256 at rest.
- Single sign-on through SAML 2.0, and SCIM provisioning.
- Platform-level audit logs.
- A data processing agreement with Standard Contractual Clauses.

### Compliance {#compliance}

Company-level certifications: ISO/IEC 42001 (Stage 1 audit cleared), SOC 2 Type II, ISO/IEC 27001, 27017, and 27701, plus GDPR, HIPAA, and CCPA. Scope details are available on request.

### Retention and model providers {#retention--model-providers}

- **Local data** under `.testmuai/rook/` is yours. Keep it, delete it, or commit it as you choose.
- **Cloud (synced) data** is deleted after 30 days.
- **Model providers** are OpenAI and Google Gemini.
- **No training.** Your inputs and outputs are never used to train any model.

## Changes by version

| Version | Change |
|---|---|
| 0.3.0 | `rook sync` also sends saved `rook scan` results, with the lines their findings quote and with keys masked. `rook scan --lookups` contacts public package and advisory services. |
| 0.2.4 | Credential ids your hooks report, 8 characters or longer, are uploaded as `REDACTED_CREDENTIAL`; local files keep them. |
| 0.1.29 | `--local` replaced `--test` as the name of a run that sends only a summary. Each uploaded verdict started to carry its judge fingerprint. |
| 0.1.27 | Telemetry started to include the error messages of failed commands, with recognised credentials removed, including from CI. |

Full history: [CHANGELOG](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
