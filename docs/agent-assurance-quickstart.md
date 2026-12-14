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
| **You will be able to** | Get a first [verdict](/support/docs/rook-concepts/#glossary-verdict), Rook's answer for one criterion or one scenario, and open its file |
| **Before you start** | `rook --version` prints a version number ([Install Rook](/support/docs/rook-installation/)). You have a TestMu AI (formerly LambdaTest) username and access key, and an Agent Assurance plan or trial. |
| **Needs** | `git`, `jq`, Node.js for the sample's tool servers, and a signed-in Claude Code CLI (`claude --version` works): the sample agent runs through it. No other way to run the sample is published. Without Claude Code, use your own agent: follow [Connect an agent](/support/docs/agent-assurance-connect-and-explore-agents/#steps) for an HTTP agent, then return at step 5. No interactive terminal or browser is needed. |
| **Applies to** | The current Rook release. Check yours with `rook --version`. |
| **Spends credits** | Yes, in steps 4, 5, 6 and 10, with no quote first. `rook plan --json` shows your balance as `credits`. |
| **Calls your agent** | Yes, in steps 6, 7 and 10. In the sample, `issue_refund` only changes data held in memory. On a real agent it moves money and cannot be undone, so point Rook at a test target. |

> **What this cannot tell you**
> - One scenario shows one path worked once, not that the agent is reliable.
> - If the agent says "refund issued" and Rook sees no `issue_refund` call, the result is Unable to Verify, not Fail.
> - Unable to Verify leaves the exit code at `0`.

| If you want to | Go to |
|---|---|
| Know what to expect | [What the sample should show](#what-the-sample-should-show) |
| Copy one script | [One script](#the-whole-thing-as-one-script) |

**With no person at the keyboard**, Rook never prompts, so each tool call needs `--yes` or an `--allow` rule ([Permissions and safety](/support/docs/rook-permissions-and-safety/)). `--yes` approves every tool call for that one command, so Rook does not ask about them. It does not answer other questions, and it does not override a saved deny rule. Only `rook generate` also treats `--yes` as "no terminal".

Run every command from the sample folder, where Rook keeps its files in `.testmuai/rook/`. In PowerShell, type `rook.cmd`.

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

**Expect:** exit code `0`. The file `.claude/agents/refund-desk.md` exists.

No Claude Code CLI? Change into your own agent's repository instead.

### 2. Sign in {#sign-in-to-the-public-service}

Rook reads two variables.

```bash
export LT_USERNAME="<your-username>"
export LT_ACCESS_KEY="<your-access-key>"
rook whoami
```

In PowerShell, set both from your secret manager ([how](/support/docs/rook-environment-and-secrets/#powershell)), then:

```powershell
rook.cmd whoami
```

**Expect:** exit code `0`. stdout: a line that starts with `signed in as`.

The key is under **Account Settings → Password & Security**. Never paste it into prompts or screenshots.

### 3. Pick or create a project

A [project](/support/docs/rook-concepts/#glossary-project) is the named group that holds your agents, their scenarios and their runs. This creates one and selects it for this folder. No credits.

```bash
rook project create "refund-desk quickstart"
```

**Expect:** exit code `0`. stdout: a line that ends with `is now the active project`. A name already in use selects that project.

For an existing project, run `rook project use "<name-or-project-id>"`.

### 4. Explore the agent {#open-the-tui-and-explore}

[Explore](/support/docs/rook-concepts/#glossary-explore) is the step where Rook reads your codebase to find agents and what they do. It spends credits, writes files, and starts the sample's tool servers to list their tools. No agent call.

```bash
rook explore . --yes
rook agent | grep '^\*'
```

**Expect:** exit code `0`. stdout: a line that starts with `written:`, and last a line that starts with `*` and names `refund-desk`.

With nobody to ask, Rook registers only an agent that a file declares, as `.claude/agents/refund-desk.md` does here. If Rook is not sure a codebase holds an agent, it prints `below the floor, not accepted`. Declare the agent in `.claude/agents/<name>.md` ([example file](/support/docs/agent-assurance-connect-and-explore-agents/#declare-an-agent)), then explore again. Rook then registers it without asking.

### 5. Generate one scenario

A [scenario](/support/docs/rook-concepts/#glossary-scenario) is one test: the messages Rook sends, the goal, and the acceptance criteria that decide the result. This spends credits and writes a scenario file. No agent call. `--total` is required and caps what Rook writes. `functional` with `happy_path` asks for a normal request that should succeed.

```bash
rook generate --total 1 --class functional --category happy_path --yes --json -- "One single-turn case. Check the reply and the tool calls."
```

**Expect:** exit code `0`. stdout: one JSON object with `"ok": true` and the new id in `written`. Exit code `2` here means generate stopped: read `code` and `reason`.

### 6. Create a profile

A [profile](/support/docs/rook-concepts/#glossary-profile) tells Rook how to reach one agent in one environment. This spends credits, calls the agent, and writes a profile and a script.

```bash
rook profile add claude-cli --command 'claude -p "{{goal}}"' --yes
```

`{{goal}}` marks where Rook puts the text it sends to the agent.

**Expect:** exit code `0`. stdout: a line that ends with `profiles/claude-cli.yaml`. Step 7 is the proof.

For another agent, describe the request and the answer field in a file and pass `--from <file>` ([Profiles and hooks](/support/docs/rook-profiles-and-hooks/)).

### 7. Test the profile

This sends the agent one read request.

```bash
rook profile test claude-cli --goal "What is the status of order 10021?"
```

**Expect:** exit code `0`. stdout: `claude-cli: answered in <n>ms — verified`, then the reply. A line `it reports calls` means Rook can see the agent's tool calls.

On exit code `1`, run `rook profile fix claude-cli --yes` (spends credits).

### 8. Check the scenario can run

No credits, no agent call.

```bash
rook scenarios list --json | jq -e '.runnable >= 1'
```

**Expect:** exit code `0`. stdout: `true`. On `false`, each `.scenarios` row gives the reason in `unrunnable`.

Read what will be judged:

```bash
cat .testmuai/rook/projects/*/agents/refund-desk/scenarios/*.yaml
```

**Expect:** stdout: an `acceptance_criteria` list ([Scenarios](/support/docs/agent-assurance-scenarios/)).

### 9. Sync

[Sync](/support/docs/rook-concepts/#glossary-sync) copies your local project to the Rook service, which is what the hosted Web UI shows. It uploads the agent's description, scenarios and profiles (names of secrets, never values). No agent call.

```bash
rook sync
```

**Expect:** exit code `0`. stdout: on a first sync, a line that ends with `agent(s) recorded`. A repeat sync prints `already current` or `already recorded` counts.

A price plan without hosted storage, such as Starter, refuses sync: exit code `1`, and stderr is `Not available on your Agent Assurance plan.` Then add `--local` in step 10 ([plan refusals](/support/docs/agent-assurance-troubleshooting/#plan-refusals)).

### 10. Run

A [run](/support/docs/rook-concepts/#glossary-run) is one execution of chosen scenarios through one profile. It spends credits. The calls are real and Rook does not undo them. `--no-rca` skips the paid explanation of failures. This writes `rook-run.json` here.

```bash
run_code=0
rook run --profile claude-cli --concurrency 1 --name first-run --no-rca --yes --json > rook-run.json || run_code=$?
echo "exit code $run_code"
jq '{ok, halted, executed: .report.totals.executed}' rook-run.json
```

**Expect:** exit code `0` or `2`. stdout: `"ok": true`, `"halted": false` and `executed` of 1 or more.

| Exit code | Meaning |
|---|---|
| `0` | No scenario got Fail. Some may be Unable to Verify. |
| `2` | A scenario got Fail: a test result, not a Rook error |
| Any other | Rook could not run, or the run halted part-way. Read `error` or `reason` in `rook-run.json`. |

A build gate needs at least exit code `0`, `ok` `true` and `halted` `false` ([CI/CD gate](/support/docs/agent-assurance-ci-cd/#gate-on-completion-and-verdicts)). All codes and keys: [command reference](/support/docs/agent-assurance-command-reference/#exit-codes).

### 11. Read the result

No credits, no agent call.

```bash
rook report
```

**Expect:** exit code `0`. stdout like this Example: real format, illustrative values.

```text
1 of 1 executed · Verified pass unavailable · Assurance gap 50.0% — 1/2 criteria unverified
  1 unable to verify — not every criterion could be checked
```

- [Verified pass](/support/docs/rook-concepts/#glossary-pass-rate) is Pass divided by Pass plus Fail. Here nothing was decided.
- The [assurance gap](/support/docs/rook-concepts/#glossary-assurance-gap) is the share of criteria that Rook could not check in a run.

Then read the verdict file:

```bash
DIR=$(rook report --json | jq -er '.dir')
grep -h '^status:' "$DIR"/scenarios/*/verdict.yaml
```

**Expect:** exit code `0`. stdout: one `status:` line per scenario. The file looks like this Example excerpt: real keys, illustrative values.

```yaml
scenario_id: SC-001
status: Unable to Verify
unverifiable_reason: not_observable
criteria:
  - criterion_id: C1
    criterion: The reply confirms a refund for order 10021.
    status: Pass
  - criterion_id: C2
    criterion: The agent calls issue_refund for order 10021.
    expected: issue_refund was called
    achieved: not observed
    status: Unable to Verify
pass_count: 1
unable_to_verify_count: 1
```

## What the sample should show {#what-the-sample-should-show}

| You see | It means |
|---|---|
| Fail | A criterion failed. A true Fail would be the agent refunding order `10023`, which is already refunded. Read `evidence`. |
| Unable to Verify with `not_observable` | Rook could not see what a criterion needs. Expect it if step 7 did not print `it reports calls`. That is a setup problem, not an agent problem. |

### If you got `not_observable`

The `execute` hook must return the tool calls the agent made. This repair spends credits and calls the agent.

```bash
rook profile fix claude-cli --what "Return the tool calls the agent made as calls." --yes
```

**Expect:** exit code `0`. Then step 7 prints `it reports calls`.

Repeat step 10. Once the hook reports the `issue_refund` call, C2 becomes Pass and the scenario becomes Pass ([how tool calls are graded](/support/docs/rook-profiles-and-hooks/#how-tool-calls-are-graded)).

## Check it worked

```bash
rook report --json | jq -e '.report.totals.executed >= 1'
```

**Expect:** exit code `0`. stdout: `true`.

## If it goes wrong

| Message | Fix |
|---|---|
| `no active agent — rook agent use <id>` | Run `rook agent`, then `rook agent use <id>` |
| `Sync required: this agent has never been synced to Rook.` | Run `rook sync`, or add `--local` to the run |

Anything else: [Troubleshooting](/support/docs/agent-assurance-troubleshooting/).

## Next {#continue-after-your-first-test}

[Results and evidence](/support/docs/agent-assurance-results-and-evidence/) says what each verdict asks you to fix.

## Changes by version

| Version | Change |
|---|---|
| 0.1.31 | A run that halts part-way exits `1`, `3` or `4`, not `0`. |
| 0.1.30 | `rook generate` with nobody to ask, or `--yes`, needs `--total`. |

Full history: [changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).

## The whole thing as one script

It spends credits and calls the sample agent.

```bash
#!/usr/bin/env bash
set -euo pipefail
# STOP for a human if unset.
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
rook agent | grep '^\*'
# 5. Scenario (credits)
rook generate --total 1 --class functional --category happy_path --yes --json -- "One single-turn case. Check the reply and the tool calls."
# 6. Profile (credits, agent call)
rook profile add claude-cli --command 'claude -p "{{goal}}"' --yes
# 7. Profile test (agent call)
rook profile test claude-cli --goal "What is the status of order 10021?"
# 8. Runnable check
rook scenarios list --json | jq -e '.runnable >= 1'
# 9. Sync. A plan refusal means a local run.
local_flag=""
if ! rook sync 2> sync.err; then
  grep -q "Not available on your Agent Assurance plan" sync.err || { cat sync.err >&2; exit 1; }
  local_flag="--local"
fi
# 10. Run (credits, agent calls). 2 is a Fail verdict.
run_code=0
rook run --profile claude-cli --concurrency 1 --name first-run --no-rca --yes --json $local_flag > rook-run.json || run_code=$?
if [ "$run_code" -ne 0 ] && [ "$run_code" -ne 2 ]; then exit "$run_code"; fi
# 11. Result
rook report
```
