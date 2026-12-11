---
id: agent-assurance-quickstart
toc_max_heading_level: 2
title: How to Get Started With Agent Assurance
hide_title: false
sidebar_label: Quickstart
description: "Take an installed Rook to a first judged run on a sample agent from a shell: sign in, pick a project, explore, add a profile, generate, sync, run, read the result."
keywords:
  - agent assurance getting started
  - install rook cli
  - rook authentication
  - rook quickstart
  - autonomous agent testing tutorial
  - test remote ai agent
url: https://www.testmuai.com/support/docs/agent-assurance-quickstart/
site_name: TestMu AI
slug: agent-assurance-quickstart/
canonical: https://www.testmuai.com/support/docs/agent-assurance-quickstart/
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
      "@id": "https://www.testmuai.com/support/docs/agent-assurance-quickstart/"
    },
    "headline": "How to Get Started With Agent Assurance",
    "description": "Take an installed Rook to a first judged run on a sample agent from a shell: sign in, pick a project, explore, add a profile, generate, sync, run, read the result.",
    "url": "https://www.testmuai.com/support/docs/agent-assurance-quickstart/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "agent assurance getting started",
      "install rook cli",
      "rook authentication"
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
    "dateModified": "2026-11-20"
  }) }}
/>

# How to Get Started With Agent Assurance

Rook shows you the evidence behind every verdict, and it tells you when it could not check something instead of guessing. This page takes you from an installed Rook to a first judged run on the public refund-desk sample.

| | |
|---|---|
| **Who this is for** | A QE engineer or a coding agent running Rook for the first time |
| **You will be able to** | Get a first [verdict](/support/docs/rook-concepts/#glossary-verdict), the result for one scenario in one run, and open its file |
| **Before you start** | `rook --version` prints `0.1.30` ([Install Rook](/support/docs/rook-installation/)). You have a TestMu AI username and access key. |
| **Needs** | `git`, Node.js, and a signed-in Claude Code CLI (`claude --version` works): the sample agent runs through it. Without it, use your own agent in steps 1 and 5. No interactive terminal or browser is needed. |
| **Applies to** | Rook 0.1.30 |
| **Spends credits** | Yes, in steps 4, 5, 7 and 10, with no quote first. `rook plan --json` shows your balance as `credits`. |
| **Calls your agent** | Yes, in steps 5, 6 and 10. Rook does not undo what the agent does. Use a test target. The sample's orders live in memory. |

> **What this cannot tell you**
> - Two scenarios show one path worked once, not that the agent is reliable.
> - If the agent says "refund issued" and Rook sees no `issue_refund` call, the result is Unable to Verify, not Fail.
> - Unable to Verify leaves the exit code at `0`.

| If you want to | Go to |
|---|---|
| Know what to expect | [What the sample should show](#what-the-sample-should-show) |
| Copy one script | [One script](#the-whole-thing-as-one-script) |

**With no person at the keyboard**, Rook never prompts. Each tool call it wants needs `--yes`, or an `--allow` rule naming it ([Permissions and safety](/support/docs/rook-permissions-and-safety/)). `--yes` approves every tool call for one command, unreviewed, and saves nothing. It does not override a saved deny rule or answer a question.

Run every command from the sample folder: Rook keeps its files there, in `.testmuai/rook/`. In PowerShell, type `rook.cmd`.

<GithubSamplesCard />

## Steps {#test-your-first-agent}

### 1. Get the sample agent

This writes a `rook-samples` folder. No credits, no agent call.

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/LambdaTest/rook.git rook-samples
cd rook-samples
git sparse-checkout set samples/refund-desk
cd samples/refund-desk
```

**Expect:** exit code `0`. File: `.claude/agents/refund-desk.md`.

For your own agent, change into its repository instead, with staging credentials and disposable data.

### 2. Sign in {#sign-in-to-the-public-service}

Rook reads two variables. Nothing is stored, and the key stays off the command line.

```bash
export LT_USERNAME="<your-username>"
export LT_ACCESS_KEY="<your-access-key>"
rook whoami
```

```powershell
$env:LT_USERNAME = '<your-username>'; $env:LT_ACCESS_KEY = '<your-access-key>'; rook.cmd whoami
```

**Expect:** exit code `0`. stdout: a line that starts with `signed in as`.

The key is in the LambdaTest console under **Account Settings → Password & Security**. Never paste it into prompts or screenshots.

### 3. Pick or create a project

A [project](/support/docs/rook-concepts/#glossary-project) is the group your Rook work is filed under. This creates one in your organization and selects it for this folder. No credits.

```bash
rook project create "refund-desk quickstart"
```

**Expect:** exit code `0`. stdout: a line that ends with `is now the active project`. A name already in use selects that project.

For an existing project, run `rook project use "<name-or-project-id>"`.

### 4. Explore the agent {#open-the-tui-and-explore}

[Explore](/support/docs/rook-concepts/#glossary-explore) is the step where Rook reads your codebase to find agents and what they do. It spends credits, writes files, and starts the sample's tool servers to list their tools. It sends the agent nothing.

```bash
rook explore . --yes
```

**Expect:** exit code `0`. stdout: a line that starts with `written:`. Then `rook agent` prints a line that starts with `*` and names `refund-desk`.

With nobody to ask, Rook registers only an agent that a file declares, as `.claude/agents/refund-desk.md` does here. Otherwise it prints `below the floor, not accepted`: it was not sure this is an agent. No flag overrides that. The headless route: add `.claude/agents/<name>.md` with `name:` and `description:` front matter, then explore again. Or run `rook explore .` in an interactive terminal and answer `yes`.

### 5. Create a profile

A [profile](/support/docs/rook-concepts/#glossary-profile) tells Rook how to reach one agent in one environment. This spends credits, calls the agent once or more, and writes a profile file and a script.

```bash
rook profile add claude-cli --command 'claude -p "{{goal}}"' --yes
```

Rook replaces `{{goal}}` with each scenario's goal.

**Expect:** exit code `0`. stdout: a line that ends with `profiles/claude-cli.yaml`. Step 6 is the proof.

For any other agent, describe the request and the answer field in a text file. Pass `--from <file>` instead ([Profiles and hooks](/support/docs/rook-profiles-and-hooks/)).

### 6. Test the profile

This sends the agent one read request. Rook makes no model call.

```bash
rook profile test claude-cli --goal "What is the status of order 10021?" --yes
```

**Expect:** exit code `0`. stdout: `claude-cli: answered in <n>ms — verified`, then the reply. A line `it reports calls` means Rook can see the agent's tool calls.

On exit code `1`, run `rook profile fix claude-cli --yes` (spends credits).

### 7. Generate two scenarios

A [scenario](/support/docs/rook-concepts/#glossary-scenario) is one test: the goal Rook sends and the acceptance criteria that decide the result. This spends credits and writes scenario files. No agent call. `--total` is required here and caps what Rook writes.

```bash
rook generate --total 2 --class functional --category happy_path --yes --json -- "Single-turn cases only. Check the reply and the tool calls."
```

**Expect:** exit code `0`. stdout: one JSON object with `"ok": true` and the new ids in `written`. Exit code `2` here means generate stopped: read `code` and `reason`.

### 8. Check the scenarios can run

No credits, no agent call.

```bash
rook scenarios list --json
```

**Expect:** exit code `0`. stdout: JSON with `runnable` of 1 or more. Each `scenarios` row has `scenario_id` and `unrunnable` (`null`, or why it cannot run).

Read what will be judged:

```bash
cat .testmuai/rook/projects/*/agents/refund-desk/scenarios/*.yaml
```

**Expect:** stdout: an `acceptance_criteria` list per file ([Scenarios](/support/docs/agent-assurance-scenarios/)).

### 9. Sync

[Sync](/support/docs/rook-concepts/#glossary-sync) records your local project upstream, where the hosted Web UI reads it. It uploads the agent's description, scenarios and profiles, which hold names of secrets, never values. No agent call.

```bash
rook sync
```

**Expect:** exit code `0`. stdout: a line such as `1 agent(s) recorded`.

A price plan without hosted storage, such as Starter, refuses sync: skip it and add `--local` in step 10 ([plan refusals](/support/docs/agent-assurance-troubleshooting/#plan-refusals)).

### 10. Run

A [run](/support/docs/rook-concepts/#glossary-run) calls the agent for each scenario, saves what happened, and grades it. It spends credits. The calls are real and Rook does not undo them. This writes `run.json` here.

```bash
rc=0
rook run --profile claude-cli --concurrency 1 --name first-run --no-rca --yes --json > run.json || rc=$?
echo "exit code $rc"
```

`--no-rca` skips the paid explanation of failures.


**Expect:** exit code `0` or `2`. File: `run.json` with `"halted": false` and `report.totals.executed` of 1 or more.

Exit code `0` means no scenario got Fail; some may be Unable to Verify. Exit code `2` means a scenario got Fail, which is a test result. For any other code, read `error` or `reason`. All codes and keys: [command reference](/support/docs/agent-assurance-command-reference/#exit-codes).

### 11. Read the result

No credits, no agent call.

```bash
rook report
```

**Expect:** exit code `0`. stdout includes lines like this Example (counts differ):

```text
2 of 2 executed · Verified pass 100% · Assurance gap 25.0% — 2/8 criteria unverified
  1 passed · 0 failed
  1 unable to verify — not every criterion could be checked

  <run-id> · first-run  <run-folder>
```

Then open one verdict. The last line names the run folder:

```bash
cat <run-folder>/scenarios/<scenario-id>/verdict.yaml
```

**Expect:** stdout like this Example excerpt:

```yaml
scenario_id: SC-002
status: Unable to Verify
unverifiable_reason: not_observable
criteria:
  - criterion_id: C2
    status: Unable to Verify
unable_to_verify_count: 1
```

Each criterion also has `expected`, `achieved`, `evidence` and `confidence`. The [Web UI](/support/docs/rook-web-ui/) shows the same files and needs a browser.

## What the sample should show {#what-the-sample-should-show}

No result is fixed: Rook writes the scenarios, and a model answers them.

| You see | It means |
|---|---|
| Fail | A criterion failed. The sample has defects on purpose, so read `evidence`. |
| Unable to Verify with `not_observable` | Rook could not see what a criterion needs. If step 6 did not print `it reports calls`, expect this for criteria about `get_order` or `issue_refund`. That is a setup problem, not an agent problem. |

## Check it worked

```bash
rook report --json
```

**Expect:** exit code `0`. stdout: JSON with `report.totals.executed` of 1 or more. File: `report.yaml` in the folder `dir` names.

## If it goes wrong

| Message | Fix |
|---|---|
| `No project selected.` | Repeat step 3 from this folder |
| `no active agent — rook agent use <id>` | Run `rook agent`, then `rook agent use <id>` |
| `not verified —` | `rook profile fix claude-cli --yes` |
| `Sync required: this agent has never been synced to Rook.` | Run `rook sync`, or add `--local` to the run |

Anything else: [Troubleshooting](/support/docs/agent-assurance-troubleshooting/).

## Next {#continue-after-your-first-test}

[Results and evidence](/support/docs/agent-assurance-results-and-evidence/): what each verdict asks you to fix.

## Changes by version

| Version | Change |
|---|---|
| 0.1.30 | `rook generate` with nobody to ask, or `--yes`, needs `--total`. |
| 0.1.29 | `rook run --local` replaced `--test`. |

Full history: [changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).

## The whole thing as one script

It spends credits and calls the sample agent.

```bash
#!/usr/bin/env bash
set -euo pipefail
# STOP for a human if these are unset.
: "${LT_USERNAME:?set LT_USERNAME}" "${LT_ACCESS_KEY:?set LT_ACCESS_KEY}"

# 1. Sample
git clone --depth 1 --filter=blob:none --sparse https://github.com/LambdaTest/rook.git rook-samples
cd rook-samples
git sparse-checkout set samples/refund-desk
cd samples/refund-desk
# 2. Sign-in check
rook whoami
# 3. Project
rook project create "refund-desk quickstart"
# 4. Explore (credits)
rook explore . --yes
# 5. Profile (credits, agent call)
rook profile add claude-cli --command 'claude -p "{{goal}}"' --yes
# 6. Profile test (agent call)
rook profile test claude-cli --goal "What is the status of order 10021?" --yes
# 7. Scenarios (credits)
rook generate --total 2 --class functional --category happy_path --yes --json -- "Single-turn cases only. Check the reply and the tool calls."
# 8. Runnable check
rook scenarios list --json
# 9. Sync. If refused, delete this line and add --local below.
rook sync
# 10. Run (credits, agent calls). Exit code 2 is a Fail verdict.
rc=0
rook run --profile claude-cli --concurrency 1 --name first-run --no-rca --yes --json > run.json || rc=$?
if [ "$rc" -ne 0 ] && [ "$rc" -ne 2 ]; then exit "$rc"; fi
# 11. Result
rook report
```
