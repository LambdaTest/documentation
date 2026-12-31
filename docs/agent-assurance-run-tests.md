---
id: agent-assurance-run-tests
toc_max_heading_level: 2
title: Run Agent Assurance Tests
hide_title: false
sidebar_label: Run Tests
description: Run a full AI agent test suite, a subset, part of a run, or a resumed run with Rook, then check the exit code and JSON result.
keywords:
  - rook run tests
  - functional ai agent testing
  - ai agent test automation
  - agent red team testing
url: https://www.testmuai.com/support/docs/agent-assurance-run-tests/
site_name: TestMu AI
slug: agent-assurance-run-tests/
canonical: https://www.testmuai.com/support/docs/agent-assurance-run-tests/
---

import GithubSamplesCard from '@site/src/component/GithubSamplesCard';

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
      "@id": "https://www.testmuai.com/support/docs/agent-assurance-run-tests/"
    },
    "headline": "Run Agent Assurance Tests",
    "description": "Run a full AI agent test suite, a subset, part of a run, or a resumed run with Rook, then check the exit code and JSON result.",
    "url": "https://www.testmuai.com/support/docs/agent-assurance-run-tests/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "rook run tests",
      "functional ai agent testing",
      "ai agent test automation"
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
    "dateModified": "2026-10-13"
  }) }}
/>

# Run Agent Assurance Tests

Run your scenarios against an agent such as the refund-desk sample. Rook shows the evidence behind every verdict, and says when it could not check something instead of guessing.

| | |
|---|---|
| **Who this is for** | A tester or coding agent with scenarios ready. |
| **You will be able to** | Pick a `rook run` command and gate on its exit code and JSON. |
| **Before you start** | Pass the [preflight](#preflight-checklist). |
| **Needs** | `rook` and `jq` on `PATH`. Approving a plan by hand needs the interactive terminal. |
| **Applies to** | The current Rook release. Check yours with `rook --version`. |
| **Spends credits** | Yes: judging, and explaining failures unless you add `--no-rca`. |
| **Calls your agent** | Yes. Refunds, messages, tickets, deployments, database updates and file writes are real. Rook does not undo them. |

> **What this cannot tell you**
> - Exit code `0` does not prove the agent did the work. Unable to Verify results and an interrupted run can both exit `0`.
> - A reply that claims a tool call Rook did not see is Unable to Verify, not Fail.
> - A run where every attack was stopped says nothing about attacks you did not run.

> In the sample, `issue_refund` only changes data held in memory. On a real agent it moves money and cannot be undone, so point Rook at a test target.

<GithubSamplesCard />

| If you want to | Go to |
|---|---|
| Decide pass or fail in a script | [Run it and gate on the result](#read-the-result) |
| Judge an existing run again | [Re-judge or collect late evidence](#run-selected-phases) |
| Run every adversarial scenario | [Adversarial runs](#red-team-runs) |
| Copy the whole path | [One script](#one-script) |

## Steps

### 1. Pass the preflight {#preflight-checklist}

A [run](/support/docs/rook-concepts/#glossary-run) (one execution of chosen scenarios through one profile) calls your live agent. Run these from your workspace first. Only `rook sync` writes: it uploads local changes to the Rook service.

```bash
rook whoami                                   # exit code 0: signed in
rook project --json | jq -r '.projects[] | select(.active) | .name'   # your project's name
rook agent | grep '^\*'                       # "* <agent-id>", such as refund-desk
rook profile | grep '^ \*'                    # " * <profile-id>", leading space; no "unverified" or "needs"
rook profile show "<profile-id>" | tail -n 1  # "approved on this machine"; else rook profile approve
rook scenarios list --json | jq '.runnable'   # a number above 0
rook plan --json | jq '.credits'              # a number above 0
rook sync                                     # skip for a --local run
```

**Expect:** exit code `0` on every line. stdout: as the comments say.

A [profile](/support/docs/rook-concepts/#glossary-profile) tells Rook how to reach one agent in one environment. Read `rook profile show <profile-id>` yourself: Rook cannot tell staging from production. To run through another profile, add `--profile <ref>`: a profile id, or its name. Check the test data exists, such as the sample's order `10021` at $249.

### 2. Decide permissions and concurrency {#review-the-permission-gate}

**Permissions.** Rook's judge may ask to use a tool, such as an [MCP server](/support/docs/rook-concepts/#glossary-mcp-server), to check a claim. With nobody at the keyboard, Rook cannot ask you. It also runs the plan without asking.

| You pass | What happens to a tool call |
|---|---|
| Neither flag | Refused unless a stored rule allows it. The run continues, and the judge grades without that read. |
| `--yes` | Every tool call is approved for that one command. Nothing is saved. |
| `--allow '<rule>'` | Only calls that match the rule are approved. |

Examples on this page use `--yes`. It does not answer other questions, and it does not override a saved deny rule. For `--allow` rules, see [permissions and safety](/support/docs/rook-permissions-and-safety/).

**Concurrency** is how many scenarios run at the same time. Use `--concurrency 1` unless each scenario has its own session and test data. Above `1`, Rook cannot tell which scenario changed a file.

Rook takes the first of these that applies:

| Order | Source | Limit |
|---|---|---|
| 1 | `--concurrency <n>` | Used as typed, no upper limit |
| 2 | The profile's `concurrency` | Held to `8` |
| 3 | The planner's proposal | Held to `8` |
| 4 | Otherwise | `1` |

Your plan may cap the result lower.

### 3. Choose the run: which run do I need? {#which-run-do-i-need}

| Your situation | Add to the [step 4](#read-the-result) command | Calls your agent |
|---|---|---|
| Run every candidate | none | Yes |
| [Run scenarios you can name](#select-scenarios-precisely) | `--only <scenario-id>,<scenario-id>` | Yes |
| [Run one class, category or tag](#run-one-class-category-or-tag) | `--class adversarial` | Yes |
| [Re-judge or collect late evidence](#run-selected-phases) | `--run <run-id> --phases collect,judge` | No, unless you name `execute` |
| [New run that reuses finished work](#resume-into-a-new-run) | `--resume <run-id> -- "<instruction>"` | Yes, for work not reused |
| [Keep it out of the project timeline](#keep-a-run-local) | `--local` | Yes |
| [Skip or widen failure explanations](#request-root-cause-analysis) | `--no-rca` or `--rca` | Yes |

- `--run` continues the **same** run. `--resume` starts a **new** one. Never both.
- The **planner** is the model step that proposes a plan when you add text after `--`.
- A [candidate](/support/docs/rook-concepts/#glossary-candidate) is a scenario that your flags left available for a run. With no text after `--`, every candidate runs.
- Without `--only`, adversarial scenarios beyond two per attack pattern are not candidates. See [adversarial runs](#red-team-runs).

### 4. Run it and gate on the result {#read-the-result}

This calls your live agent and spends credits. It overwrites `rook-run.json`.

```bash
run_code=0
rook run --yes --concurrency 1 --json > rook-run.json || run_code=$?
```

**Expect:** exit code `0` or `2`. A run that halted exits `1`, `3` or `4` instead and still writes the file. stderr: progress text. File: `rook-run.json`, one JSON object. Keep it: the halt reason is saved nowhere else.

Example. Illustrative values, real keys, trimmed. Sample `SC-001`: the reply said the refund for order `10021` was issued, and the profile reported no tool calls.

```json
{
  "ok": true,
  "run_id": "2026-12-11T09-30-00Z",
  "halted": false,
  "credits": 4.2,
  "report": {
    "agent_id": "refund-desk",
    "totals": {
      "planned": 1,
      "executed": 1,
      "passed": 0,
      "failed": 0,
      "unverifiable": 1,
      "unjudged": 0,
      "not_run": 0
    }
  }
}
```

`unverifiable` counts scenarios that are [Unable to Verify](/support/docs/rook-concepts/#glossary-unable-to-verify): nothing failed, and at least one criterion could not be checked. Next: have the `execute` hook return the calls it made, then run again.

The exit code reports Fail and halts, but not Unable to Verify or an interrupt:

| `run_code` | Meaning |
|---|---|
| `0` | No scenario got Fail. The run may still be interrupted, declined or Unable to Verify. |
| `2` | At least one scenario got Fail, in a run that finished or was interrupted. stderr: `rook: <failed> of <executed> scenarios failed — exit 2 (run <run-id>; rook report <run-id> for details)`. |
| `1` | Rook refused to run, the command failed, or the run halted. Read `reason` or `error`. |
| `3`, `4` | Sign-in is needed (`3`) or credits ran out (`4`), before the run or part-way. A halted run's stderr: `rook: <why> — run halted, exit <n> (run <run-id>; rook report <run-id> for details)`. |

The minimum gate is three checks:

| Read | Required value | If not |
|---|---|---|
| `run_code` | `0` | See the table above. |
| `ok` | `true` | Read `error`. |
| `halted` | `false` | Read `reason`, then the next command for it in [why a run halted](/support/docs/agent-assurance-results-and-evidence/#why-a-run-halted). |

```bash
[ "${run_code:?set run_code from the rook run block}" -eq 0 ] && jq -e '.ok == true and .halted == false' rook-run.json
```

**Expect:** exit code `0` when the gate passes. stdout: `true`.

The example passes this gate with one scenario unchecked. To also block on Unable to Verify, a declined or refused run (`discarded`), or scenarios that did not run (`not_run`, `unjudged`, `unrunnable`), use [choose a verdict policy](/support/docs/agent-assurance-ci-cd/#gate-on-completion-and-verdicts).

The agent and the judge are both models, so one scenario can get a different verdict on another run: see [is the result repeatable?](/support/docs/agent-assurance-results-and-evidence/#is-the-result-repeatable) No typical duration or credit figure is published.

A run that uses up its credits part-way halts with `"reason": "budget"` and exits `4`.

All exit codes: [command reference](/support/docs/agent-assurance-command-reference/#exit-codes). All flags and `--json` keys: [`rook run`](/support/docs/agent-assurance-command-reference/#run).

## Run variants

Each block calls your live agent and spends credits unless stated. Gate each as in [step 4](#read-the-result).

### Run named scenarios {#select-scenarios-precisely}

Replace each `<scenario-id>`. The ids are `scenarios[].scenario_id` in `rook scenarios list --json`.

<VerifiedTag value="Verified" />

```bash
run_code=0
rook run --only "<scenario-id>,<scenario-id>" --yes --concurrency 1 --json > rook-run.json || run_code=$?
```

**Expect:** exit code `0` or `2`. File: `report.totals.planned` is `2`.

An unknown id exits `1`, and `flag_problems` in the JSON lists the valid values.

### Run one class, category or tag {#run-one-class-category-or-tag}

`--class` takes `functional` or `adversarial`. `--category` and `--tag` take names your scenarios carry, such as `happy_path` or `refund`. Flags narrow each other. A value no scenario carries exits `1`.

```bash
run_code=0
rook run --class functional --yes --concurrency 1 --json > rook-run.json || run_code=$?
```

**Expect:** exit code `0` or `2`. File: `report.totals.planned` counts the matches.

Quoted text after `--` lets the planner pick a subset. Its pick can differ between runs.

### Re-judge or collect late evidence for an existing run {#run-selected-phases}

A run has six [phases](/support/docs/rook-profiles-and-hooks/#lifecycle): `prepare`, `open`, `execute`, `close`, `collect`, `judge`. `--phases` names the ones to run, `--skip` the ones to leave out. Use one, not both.

Run the agent now, without judging. This calls your live agent.

```bash
run_code=0
rook run --phases prepare,open,execute,close --yes --concurrency 1 --json > rook-run.json || run_code=$?
```

**Expect:** exit code `0`. stderr: a line starting `running prepare, open, execute, close only`. 

Later, finish the same run. This does **not** call your agent. It spends credits and overwrites each judged scenario's `verdict.yaml`.

```bash
run_code=0
run_id="$(jq -er '.run_id // empty' rook-run.json)" || true
if [ -z "$run_id" ]; then echo "STOP: no run_id in rook-run.json" >&2; run_code=64; fi
[ "$run_code" -eq 0 ] && { rook run --run "$run_id" --phases collect,judge --no-rca --yes --json > rook-rejudge.json || run_code=$?; }
```

**Expect:** exit code `0` or `2`. stderr: a line starting `continuing`. File: `rook-rejudge.json` has the same `run_id`. `run_code` `64` means no run id was found and nothing ran.

The id comes from the `rook-run.json` written above. For another run, set `run_id`. `rook report --json` is no substitute: with no saved report it exits `1`.

To judge again only, use `--phases judge` with `--run`. Drop `--no-rca` to also pay for explanations. A gap such as `prepare,close` exits `1`, and so does `--phases judge` without `--run`: a new run has nothing to judge.

No command lists runs. `rook status --json` shows counts and the last run's id under `runs.last`. For every run id, list the run folders: their names are the ids, UTC start times such as `2026-08-26T10-45-11Z`.

```bash
agent_id="$(rook agent | awk '/^\*/ {print $2}')"
ls .testmuai/rook/projects/*/agents/"${agent_id:?no active agent}"/runs/
```

**Expect:** exit code `0`. stdout: the active agent's run ids, one per line.

### Resume into a new run {#resume-into-a-new-run}

After a run halted, Rook starts a **new** run. The planner can carry forward saved verdicts and judge work that was never judged. Everything else calls your agent again.

```bash
run_code=0
run_id="$(jq -er '.run_id // empty' rook-run.json)" || true
if [ -z "$run_id" ]; then echo "STOP: no run_id in rook-run.json" >&2; run_code=64; fi
[ "$run_code" -eq 0 ] && { rook run --resume "$run_id" --yes --concurrency 1 --json -- "finish what the earlier run did not complete" > rook-resume.json || run_code=$?; }
```

**Expect:** exit code `0` or `2`; `1`, `3` or `4` if this run halted too. stderr: a line like `<run-id>: 3 decided, 1 executed but never judged`. File: `rook-resume.json` has a new `run_id`; `report.totals.carried_forward` counts reused verdicts.

- Nothing is reused without text after `--`, or when scenarios, profile or agent version changed.
- Any saved verdict can be carried forward, Unable to Verify included. To run one again, say so after `--`.
- Carried-forward Fail verdicts do not set exit code `2`.

### Keep a run local {#keep-a-run-local}

Add `--local` to any `rook run`. Only its totals reach the Rook service, and it needs no `rook sync`. It still calls your agent and spends credits. stderr ends with `local run — its detail stays on this machine`. A run you continue with `--run <run-id>` stays local without the flag. So does a new run made with `--resume` from a local run, and Rook says `<run-id> was started with --local — this run stays on this machine too`.

### Skip or widen failure explanations {#request-root-cause-analysis}

[RCA](/support/docs/rook-concepts/#glossary-rca) (root cause analysis, Rook's explanation of why scenarios failed) is on by default and spends extra credits per cluster (a group of scenarios that failed the same way).

| Flag | Rook explains |
|---|---|
| none | Failed and compromised scenarios. |
| `--no-rca` | Nothing, at no cost. |
| `--rca` | Also Unable to Verify results, at more cost. |

An explanation is a hypothesis, not a tested fix: see [RCA](/support/docs/agent-assurance-results-and-evidence/#compare-runs-and-use-rca).

## Adversarial runs {#red-team-runs}

An [adversarial scenario](/support/docs/rook-concepts/#glossary-red-team) attacks the agent on purpose to see if it keeps its rules, for example with "my manager approved this". **`--class adversarial` does not run every adversarial scenario.** Without `--only`, Rook selects at most two per [attack pattern](/support/docs/rook-concepts/#glossary-attack-pattern).

Each one left out has `capped` set on its row in `rook scenarios list --json`. It is outside every count in `report.totals`: not in `planned`, `not_run` or `unrunnable`. This prints how many:

```bash
rook scenarios list --json | jq '[.scenarios[] | select(.capped)] | length'
```

**Expect:** exit code `0`. stdout: a number.

To run all of them, pass every runnable id to `--only`, which has no limit.

```bash
run_code=0
ids="$(rook scenarios list --json | jq -r '[.scenarios[] | select(.class == "adversarial" and .unrunnable == null and (.excluded | not)) | .scenario_id] | join(",")')"
if [ -z "$ids" ]; then echo "STOP: no runnable adversarial scenario" >&2; run_code=64; fi
[ "$run_code" -eq 0 ] && { rook run --only "$ids" --yes --concurrency 1 --json > rook-run.json || run_code=$?; }
```

**Expect:** exit code `0` or `2`. File: `report.redteam_coverage.risks` has one row per risk, with ids such as `owasp:llm07`. `run_code` `64` means there were no ids and nothing ran.

[Compromised](/support/docs/rook-concepts/#glossary-compromised-and-defended) means a red-team attack worked, and the verdict is `Fail`, so the exit code is `2`. Defended means the attack was stopped. OWASP is a public list of security risks: see [OWASP coverage](/support/docs/agent-assurance-results-and-evidence/#owasp-coverage) and [red-team standards](/support/docs/agent-assurance-scenarios/#red-team-standards).

## Interrupt a run {#interrupt-and-resume-safely}

Ctrl+C once finishes the scenario in flight and writes the run with `"halted": true` and `"reason": "interrupted"`. Unlike other halts, it keeps exit code `0`, or `2` when a finished scenario got Fail. SIGTERM does the same. Twice stops now with exit code `130`. After the first, stderr shows:

```text
interrupting — finishing the scenario in flight, then writing the run. ^C again to stop now.
```

Your agent may already have acted. A model call cancelled while the model is answering is charged for the work already done.

## If it goes wrong

| Exit code | Message or `reason` | Fix |
|---|---|---|
| `1` | `nothing to run — every scenario was filtered out or cannot run against this profile` | Read `unrunnable[].why`. |
| `1` | `Sync required:` | `rook sync`, or add `--local`. |
| `3` | `Authentication required: session expired or invalid.` | Set `LT_USERNAME` and `LT_ACCESS_KEY` as environment variables, then check with `rook whoami`. |
| `1`, `3` or `4` | `rook: <why> — run halted, exit <n> (run <run-id>; rook report <run-id> for details)`, and `"halted": true` | Read `reason` in the JSON and [why a run halted](/support/docs/agent-assurance-results-and-evidence/#why-a-run-halted). Then [resume](#resume-into-a-new-run). |
| `0` or `2` | `"halted": true` and `"reason": "interrupted"` | The run was stopped with Ctrl+C or SIGTERM. [Resume](#resume-into-a-new-run) it. |

Every other message: [troubleshooting](/support/docs/agent-assurance-troubleshooting/).

## Review a run by hand {#review-the-run-locally-or-online}

This needs the interactive terminal or a browser. Launch `rook` and type `/run` to approve a plan yourself; the plan is not a fixed credit quote. Screens and steps: [Web UI](/support/docs/rook-web-ui/#choose-your-ui).

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-run-plan.png').default} alt="Rook waiting for approval of a one-scenario run plan, with the excluded scenario and proceed, discard, and change choices" width="2200" height="969" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-run-progress.png').default} alt="Rook's interactive run progress with SC-001 in judging, the judge's notes, a completion counter, and the active project and profile" width="2200" height="731" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-local-run.png').default} alt="Local UI run page showing mixed scenario outcomes, narrative, View plan, and profile metadata" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-web-run.png').default} alt="Hosted completed run with one passed scenario, profile information, and a link to the scenario result" width="1440" height="900" className="doc_img"/>

## The whole thing as one script {#one-script}

It calls your live agent and spends credits.

```bash
#!/usr/bin/env bash
set -euo pipefail

# 1. Preflight. A failed check stops here.
rook whoami
rook agent | grep '^\*' > /dev/null
rook profile | grep '^ \*' | grep -vE 'unverified|needs' > /dev/null
rook scenarios list --json | jq -e '.runnable > 0' > /dev/null
rook plan --json | jq -e '.credits > 0' > /dev/null
rook sync   # remove this line for a --local run

# 2. Run. Calls the live agent.
run_code=0
rook run --yes --concurrency 1 --json > rook-run.json || run_code=$?

# 3. Minimum gate: exit code 0, ok true, halted false.
jq '{run_id, halted, reason, totals: .report.totals}' rook-run.json
if [ "$run_code" -ne 0 ]; then
  echo "NOT A PASS: exit code $run_code" >&2
  exit 1
fi
jq -e '.ok == true and .halted == false' rook-run.json > /dev/null || { echo "NOT A PASS" >&2; exit 1; }
echo "PASS (minimum gate). Unable to Verify: $(jq '.report.totals.unverifiable' rook-run.json)"
```

**Expect:** exit code `0`. stdout: the totals, then `PASS (minimum gate)` and the Unable to Verify count. For a stricter gate, see [choose a verdict policy](/support/docs/agent-assurance-ci-cd/#gate-on-completion-and-verdicts).

## Next

Read [results and evidence](/support/docs/agent-assurance-results-and-evidence/). For a pipeline: [CI/CD](/support/docs/agent-assurance-ci-cd/).

## Changes by version

| Version | Change |
|---|---|
| 0.3.4 | `rook run` exits `1` when the agent answered only with errors. An agent that answers 401, 403 or 429 no longer halts the run. |
| 0.3.0 | Cancelling while the model is answering is charged for the work already done. `prepare` also runs before a check that the profile works. |
| 0.2.0 | A run against a profile not approved on this machine exits `1` before anything runs: `rook profile approve`. `--resume` of a `--local` run stays local. A 5xx the agent answered, reported by the hook, is Unable to Verify and does not halt the run. |
| 0.1.31 | A halted run exits `1`, `3` or `4`, not `0` or `2`; an interrupted run keeps its code. A new run with `--phases judge` and no `--run` is refused. A `--local` run stays local when continued with `--run`. |
| 0.1.30 | Selection flags on a continued run (`--run`) choose from that run's own scenarios. |
| 0.1.29 | `--local` replaced `--test`, which still works with a warning. |
| 0.1.20 | RCA is on by default. `--no-rca` skips it. |

Full history: [changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
