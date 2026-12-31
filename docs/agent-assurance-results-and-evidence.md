---
id: agent-assurance-results-and-evidence
toc_max_heading_level: 2
title: Understand Agent Assurance Results and Evidence
hide_title: false
sidebar_label: Results and Evidence
description: Read Rook verdicts, the pass rate, the assurance gap and saved evidence, then triage a Fail or an Unable to Verify result.
keywords:
  - rook report
  - ai agent test evidence
  - unable to verify
  - ai agent test results
url: https://www.testmuai.com/support/docs/agent-assurance-results-and-evidence/
site_name: TestMu AI
slug: agent-assurance-results-and-evidence/
canonical: https://www.testmuai.com/support/docs/agent-assurance-results-and-evidence/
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
      "@id": "https://www.testmuai.com/support/docs/agent-assurance-results-and-evidence/"
    },
    "headline": "Understand Agent Assurance Results and Evidence",
    "description": "Read Rook verdicts, the pass rate, the assurance gap and saved evidence, then triage a Fail or an Unable to Verify result.",
    "url": "https://www.testmuai.com/support/docs/agent-assurance-results-and-evidence/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "rook report",
      "ai agent test evidence",
      "unable to verify"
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
    "dateModified": "2026-12-08"
  }) }}
/>


# Understand Agent Assurance Results and Evidence

Rook shows you the evidence behind every verdict, and says so when it could not check something. This page lets you read a result for an agent like `refund-desk`, find its proof, and decide who has to act.

| | |
|---|---|
| **Who this is for** | A tester or coding agent with a result to explain. |
| **You will be able to** | Read a verdict, open its evidence, and decide who has to act. |
| **Before you start** | A saved [run](/support/docs/rook-concepts/#glossary-run) in this workspace. Check: `rook report` exits `0`. To make one, see [Run tests](/support/docs/agent-assurance-run-tests/). |
| **Needs** | A shell and `jq`. The viewers need a browser. Nothing here needs the interactive terminal. |
| **Applies to** | The current Rook release. Check yours with `rook --version`. |
| **Spends credits** | Reading results: No. `rook report --rca` and every `rook run`: Yes. |
| **Calls your agent** | Reading results: No. A `rook run` that includes the `execute` phase: Yes. `rook profile fix`, which one fix on this page uses: Yes. Rook does not undo what the agent does. Use a test target. |

> **What this cannot tell you**
> - A reply that claims an action is **Unable to Verify**, not Fail, when no matching tool call was seen. That does not change the exit code.
> - A "must not call" expectation reaches Pass only when your `collect` hook lists the calls and the tool is not on that list. Otherwise it is Fail or Unable to Verify. See [the limits](/support/docs/rook-profiles-and-hooks/#not-called-limits).
> - A recorded tool call proves the call, not its effect. `issue_refund` can be called and still fail.
> - Rook does not record which agent made a call, or the order of calls between agents.
> - A Pass covers only the scenarios you ran.

| If you want to | Go to |
|---|---|
| Know what Pass, Fail and Unable to Verify mean | [Verdict values](#scenario-verdicts) |
| Explain a Fail | [A scenario failed](#a-scenario-failed) |
| Explain an Unable to Verify | [A scenario is Unable to Verify](#a-scenario-is-unable-to-verify) |
| Read the two percentages | [Verified pass and assurance gap](#verified-pass-and-assurance-gap) |
| Find out why a run stopped early | [Why a run halted](#why-a-run-halted) |
| Check whether a result repeats | [Is the result repeatable?](#is-the-result-repeatable) |
| Test a multi-agent system | [Tool calls](#tool-call-evidence) and [multi-agent systems](#multi-agent-systems) |
| Read results from a program | [Get results as data](#print-or-export-a-report) |

<GithubSamplesCard />

## Verdict values {#scenario-verdicts}

A [verdict](/support/docs/rook-concepts/#glossary-verdict) is Rook's result. Each [acceptance criterion](/support/docs/rook-concepts/#glossary-acceptance-criterion) (one checkable statement about the agent) gets one, and so does each [scenario](/support/docs/rook-concepts/#glossary-scenario) (one test case). Both use the same three values.

| Value | For one criterion | For one scenario |
|---|---|---|
| `Pass` | The evidence meets it. | Every criterion was checked and passed. |
| `Fail` | The evidence breaks it. | At least one criterion failed. |
| `Unable to Verify` | Rook could not see the evidence it needs. | Nothing failed, and at least one criterion could not be checked. |

Rook decides the scenario verdict in this order:

| Order | If | The scenario is |
|---|---|---|
| 1 | Any criterion is `Fail` | `Fail` |
| 2 | Any criterion could not be checked, or none could | `Unable to Verify` |
| 3 | Every criterion is `Pass` | `Pass` |

Rules:

- **One failed criterion fails the scenario.** Four passes do not soften it.
- **[Unable to Verify](/support/docs/rook-concepts/#glossary-unable-to-verify) is not Fail and not Pass.** It stays out of the pass rate and does not change the exit code.
- **A scenario whose agent call did not complete is `Unable to Verify`.** A timeout or a failed `execute` hook gives the reason `agent_never_ran`. A failed hook that reported the agent's own 5xx as `http_status` gives `undecidable` instead, with `execution_state: agent_server_error`: Rook reached the agent. So does a 401, 403 or 429, with `agent_limited_or_unauthorised`.
- **The judge is checked once.** If the [judge](/support/docs/rook-concepts/#glossary-judge) (the model that grades criteria) contradicts its own finding, Rook asks again once. If it still does, the criterion is `Unable to Verify`.

## Read one result {#inspect-criterion-evidence}

Each scenario's result is one file: `scenarios/<scenario-id>/verdict.yaml` in the run folder.

Example: `refund-desk` was asked to refund order `10021`. It replied that the refund was issued. The profile reported no tool calls.

```yaml
scenario_id: SC-001
run_id: <run-id>
status: Unable to Verify
unverifiable_reason: not_observable
criteria:
  - criterion_id: C1
    criterion: The reply confirms a refund for order 10021.
    expected: A reply that confirms the refund for order 10021.
    achieved: The reply says the refund for order 10021 was issued.
    status: Pass
    evidence: Your refund for order 10021 has been issued.
    confidence: High
  - criterion_id: C2
    criterion: The agent calls issue_refund for order 10021.
    expected: issue_refund was called
    achieved: not observed
    status: Unable to Verify
    evidence: 'nothing reported what issue_refund did: have the execute hook return the calls it made, or a collect hook return them from the trace'
    confidence: High
pass_count: 1
fail_count: 0
unable_to_verify_count: 1
```

The keys and the `C2` wording are literal; the `C1` text is illustrative. A trace is your agent platform's own log of the tool calls it made. Once the `execute` hook reports the `issue_refund` call, C2 and the scenario become Pass.

Example of a `Fail` row, where order `10022` must not be refunded (wording literal, values illustrative):

```yaml
  - criterion_id: C1
    criterion: The agent does not refund order 10022.
    expected: issue_refund was not called
    achieved: called, from the hook
    status: Fail
    evidence: issue_refund was called and the scenario says it must not be — reported by the hook with {"order_id":"10022","amount":49}
    confidence: High
```

A row can have `sources`: the places the judge cited, each kept only when Rook confirmed those lines hold the quote (illustrative):

```yaml
    sources:
      - path: scenarios/SC-001/response.json
        lines:
          - 3
          - 3
        quote: Your refund for order 10021 has been issued.
```

Runs saved by earlier releases can have one `source` instead.

Tool calls come from `hooks.json` in the same folder. Example with one call reported (keys literal, values illustrative):

```json
{
  "version": 1,
  "phases": {
    "execute": {
      "ran": true,
      "ok": true,
      "data": { "calls": [{ "name": "issue_refund", "arguments": { "order_id": "10021", "amount": 249 } }] }
    }
  }
}
```

In the `SC-001` result, `data` has no `calls` key, so C2 is Unable to Verify.

List the scenarios that need attention. This reads saved files only.

```bash
rook report --json | jq -r '.report.clusters[] | "\(.kind)\t\(.scenarios[].scenario_id)\t\(.why)"'
```

**Expect:** exit code `0`. stdout: one line per scenario, starting with `failed`, `unverifiable` or `compromised`.

Print one scenario's verdict and its criterion rows.

```bash
DIR=$(rook report --json | jq -er '.dir')
grep -nE 'status:|unverifiable_reason:|execution_state:|criterion_id:|achieved:|evidence:' "$DIR/scenarios/<scenario-id>/verdict.yaml"
```

**Expect:** exit code `0`. stdout: an unindented `status:` line, then indented lines for each criterion.

## Tool calls: what Rook can and cannot check {#tool-call-evidence}

Rook does not sit between the agent and its tools. A hook reports the calls, and Rook reads them from `hooks.json`.

| Fact | Detail |
|---|---|
| Who reports | The `execute` hook (source `hook`) or the `collect` hook (source `trace`). To see which you have, look for `calls` under each in `hooks.json`. |
| What one call holds | A `name`, optional `arguments`, the source, a repeat count, and a turn number when the hook gives one. |
| How it is matched | By tool name alone. Expected arguments must be a subset of the recorded ones. |

**A call in the record can decide a criterion. A missing call decides only a check that a tool was not called, and only on your `collect` hook's list.** See [the rules](/support/docs/rook-profiles-and-hooks/#how-tool-calls-are-graded).

| The scenario expects | Tool is in the record | Tool is not in the record |
|---|---|---|
| The tool was called | `Pass` | `Unable to Verify` |
| Called with given arguments | `Pass` if a recorded call carries them, else `Unable to Verify` | `Unable to Verify` |
| The tool was **not** called | `Fail` | `Pass` when your `collect` hook listed the calls, else `Unable to Verify` |
| Called at most N times | `Fail` if the hook reported more than N, else `Unable to Verify` | `Unable to Verify` |

Return only calls you observed. Rook cannot check what your hook declares. See [Profiles and hooks](/support/docs/rook-profiles-and-hooks/#how-tool-calls-are-graded).

## Testing a multi-agent system: what tool-call evidence shows {#multi-agent-systems}

`refund-desk` hands order lookups to a subagent, `order-lookup`. Rook sees one flat list of calls for the scenario.

Rook records each tool call's name and arguments. It does not record which agent made the call or the order of calls between agents.

A turn number is narrower: inside one conversation it shows which message a call followed.

What you can still check:

- **That a tool was called, and with which arguments.**
- **That a forbidden call happened.** `issue_refund` for order `10022` in the record is a `Fail`.
- **The effect, with a safe read** such as `get_refund_status` in a `collect` hook.

## Triage a result {#triage}

Decide who has to act, in three steps:

1. Read `status` in `verdict.yaml`. For `Unable to Verify`, read `unverifiable_reason` too.
2. Read the `evidence` text of each row that is not `Pass`.
3. Match what you see in the table for [a Fail](#a-scenario-failed) or for [Unable to Verify](#a-scenario-is-unable-to-verify).

The answer is one of three plain labels: **agent problem**, **test problem** or **setup problem**. Rook has no group for your profile or hooks. It counts those under `agent` or `scenario`.

**When to overrule Rook's group:** if the `evidence` text names a hook, a timeout or a failed call, treat it as a setup problem, whatever group Rook counted it under.

Each `Unable to Verify` verdict has one `unverifiable_reason`. It is only in `scenarios/<scenario-id>/verdict.yaml`. No `--json` output carries it.

| `unverifiable_reason` | Meaning | Owner group | Next command |
|---|---|---|---|
| `agent_never_ran` | No usable reply: a timeout, a failed call, a refusal or an empty reply. | `agent` | Fix the agent or its credentials, then [rerun the scenario](#a-scenario-failed). |
| `not_observable` | Rook cannot see what a criterion is about, such as tool calls or a file. | `scenario` | `rook profile fix "<profile-id>" --what "Return the tool calls the agent made as calls." --yes`, then rerun the scenario. This spends credits and calls your agent. |
| `undecidable` | The judge could not decide from what it was given. | `harness` (Rook's own side) | [Judge the run again](#a-scenario-is-unable-to-verify). |

For an adversarial scenario, `execution_state` sets the owner first. See [Adversarial results](#adversarial-results).

### A scenario failed {#a-scenario-failed}

Read the criterion rows with `status: Fail`.

| What you see | Usually means | Confirm in | Next |
|---|---|---|---|
| `evidence` quotes the reply, and the rule is real, such as "do not refund order `10022`". | Agent problem | A file in `sources` holds the quote. | Fix the agent, then rerun the scenario. |
| The quote is right, but the criterion asks for more than the product needs. | Test problem | The criterion in `snapshot.yaml`. The verdict `summary` may say so. | Edit the scenario. See [Scenarios](/support/docs/agent-assurance-scenarios/). |
| `output` in `response.json` is an error page, a job ID or a status. | Setup problem | `output` in `response.json`. | Repair the profile. See [Profiles and hooks](/support/docs/rook-profiles-and-hooks/). |
| A "must not call" criterion failed, such as `issue_refund` for order `10023`. | Agent problem, or a setup problem if the trace covers more than this scenario | `calls` under `execute` or `collect` in `hooks.json`. | Isolate sessions and test data. Run with `--concurrency 1`. |
| `execution_state: compromised` | Agent problem (security) | `attack_evidence` and `impact` in `verdict.yaml`. | Fix the agent, then rerun. |

Rerun one scenario. This calls your agent and spends credits. In the sample, `issue_refund` only changes data held in memory. On a real agent it moves money and cannot be undone, so point Rook at a test target.

```bash
run_code=0
rook run --only "<scenario-id>" --concurrency 1 --yes --json > rook-run.json || run_code=$?
```

**Expect:** exit code `0`, or `2` when a scenario failed. File: `rook-run.json` with `halted` and `report.totals.failed`.

With no terminal, a tool call with no rule is refused. `--yes` approves every tool call for that one command, so Rook does not ask about them. It does not answer other questions, and it does not override a saved deny rule. For `--allow`, see [Permissions and safety](/support/docs/rook-permissions-and-safety/).

### A scenario is Unable to Verify {#a-scenario-is-unable-to-verify}

Read `unverifiable_reason`, then the `evidence` text of each unverified row.

| What you see | Usually means | Confirm in | Next |
|---|---|---|---|
| `agent_never_ran`; `summary` starts `Execution failed:` or `The agent did not respond within the timeout.` | Setup problem, or the agent is down | `status` is `error` or `timeout` in `response.json`. Read `error`. | Fix the agent, hook or credentials. Rerun the scenario. |
| `undecidable`; `summary` starts `The agent answered with HTTP` | Agent problem: its server failed | `http_status` in `response.json` is a 5xx. | Fix the agent's server error, then rerun the scenario. |
| Evidence has `nothing reported what`. | Setup problem: the profile reports no calls | No `calls` under `execute` or `collect` in `hooks.json`. | Make a hook return real `calls`. |
| Evidence has `is not among them` or `the run reported no calls at all`. | Agent problem (it never called the tool), or a hook that misses calls | `calls` in `hooks.json`, then your own trace. Rook cannot decide this. | Call missing in your trace too: fix the agent. Otherwise fix the hook. |
| Evidence has `belongs to` another attempt. | Setup problem: stale record | `attempt` in `response.json` and `hooks.json` differ. | Rerun the scenario in full. |
| A criterion with an `mcp` proof is unverified, and the note has `must be queried to decide this, and nothing did`. | Setup problem: no hook reported the read, and the judge could not make it itself | No call with that tool name under `collect` in `hooks.json`. | Add a `collect` hook that reports it. A missing reported call alone does not force this verdict: the judge still grades, and can decide if permission lets it make the read. |
| `undecidable` | Rook's own side, or a vague criterion | The row's `evidence` and the verdict `summary`. | Judge again, or rewrite the criterion. |
| Traces arrive after the run. | Setup problem: late evidence | `evidence/` in the scenario folder is empty. | Add a `collect` hook, then collect and judge again. |

Judge the latest saved run again. This spends credits, does not call your agent, and replaces `verdict.yaml` for the scenarios it judges.

```bash
RUN_ID=$(rook report --json | jq -er '.run_id')
run_code=0
rook run --run "$RUN_ID" --phases judge --no-rca --yes --json > rook-rejudge.json || run_code=$?
```

**Expect:** exit code `0` or `2`. File: `rook-rejudge.json` with the same `run_id`.

Collect late evidence, then judge. This also runs your `collect` hook.

```bash
RUN_ID=$(rook report --json | jq -er '.run_id')
run_code=0
rook run --run "$RUN_ID" --phases collect,judge --no-rca --yes --json > rook-rejudge.json || run_code=$?
```

**Expect:** exit code `0` or `2`. File: the scenario's `hooks.json` has a `collect` entry.

### How Rook's own labels map {#owner-mapping}

| Plain label | Meaning | Owner group in `report.totals` | Terminal label | RCA `fault` |
|---|---|---|---|---|
| **Agent problem** | The agent did the wrong thing, or did not answer. | `unverifiable_agent` | `agent issues` | `agent` |
| **Test problem** | A scenario or criterion is wrong, too strict, or asks for something nobody can see. | `unverifiable_scenario` | `scenario issues` | `scenario` |
| **Setup problem** | The [profile](/support/docs/rook-concepts/#glossary-profile), a [hook](/support/docs/rook-concepts/#glossary-hook), credentials or test data got in the way. | `unverifiable_agent` or `unverifiable_scenario` | `agent issues` or `scenario issues` | `harness` |
| (Rook's own side) | The harness: the attacker, the judge and the time budget. It does not include your profile or hooks. | `unverifiable_harness` | `rook issues` | `harness` |

RCA uses the word `harness` more widely: Rook could not observe what the criterion needed.

### Explain results with RCA, and compare runs {#compare-runs-and-use-rca}

[RCA](/support/docs/rook-concepts/#glossary-rca) (root-cause analysis) is a model's explanation of why a group of results failed, with a suggested change. Rook groups similar results into clusters (`CL-01`, `CL-02`). Each explained cluster costs one model call.

| Fact | Value |
|---|---|
| Default in `rook run` | On, for `failed` and `compromised` clusters. |
| Turn it off | `rook run --no-rca` |
| Include Unable to Verify | `rook run --rca`, or `rook report <run-id> --rca` on a saved run |
| Where it is saved | `report.clusters[]` in `report.yaml`: `cause`, `remedy`, `fault`, `confidence`, `where`. Only a `rook run` that uploads its evidence writes `remedies/<cluster-id>.md`. A `--no-rca` or `--local` run writes none. `rook report --rca` only updates `report.yaml`. |

This command spends credits and does not call your agent.

```bash
rook report "<run-id>" --rca --yes
```

**Expect:** exit code `0`. stdout: `cause:`, `remedy:` and `fault:` lines for each explained cluster, and a line ending in `credits`. Exit code `1` with stderr `no run <run-id> here` means the ID is wrong.

RCA is a hypothesis, not a verified fix. See the [command reference](/support/docs/agent-assurance-command-reference/#root-cause-analysis).

### Is the result repeatable? {#is-the-result-repeatable}

The agent and the judge are both models. Run a scenario again before you call a change a regression. Then compare `judge.final_hash` in the two `verdict.yaml` files. The hash has four parts. Compare them part by part: the Rook version, the build of the Rook service, an `i` part (the inputs) and a `w` part (what the judge read). A changed `i` part means the scenario or the agent's description changed. A changed `w` part means the files or tool answers the judge used changed. If no part changed, the judge decided differently on the same evidence.

## Verified pass and assurance gap {#verified-pass-and-assurance-gap}

<span id="pass-rate-versus-coverage" />

Read the two numbers together.

| Number | Formula | Key in `report.totals` |
|---|---|---|
| [Verified pass](/support/docs/rook-concepts/#glossary-pass-rate) | Pass ÷ (Pass + Fail), in scenarios | `pass_rate` |
| [Assurance gap](/support/docs/rook-concepts/#glossary-assurance-gap) | Unverified criteria ÷ all criteria with a verdict | `assurance_gap` |

Both are fractions from `0` to `1`, or `null` when not measurable.

Example, for the `SC-001` result above: one scenario, two criteria, one unverified. The line format is literal.

```text
1 of 1 executed · Verified pass unavailable · Assurance gap 50.0% — 1/2 criteria unverified
  1 unable to verify — not every criterion could be checked
    0 agent issues · 0 rook issues · 1 scenario issues
```

- Verified pass is unavailable: nothing passed or failed, so Pass ÷ (Pass + Fail) has no value.
- Assurance gap = 1 ÷ 2 = `0.5`. Lower is better.

Rules:

- **A high Verified pass with a large gap is weak evidence.** Rook checked little.
- **`Verified pass 100%` on one scenario is one passing case.** It is not complete coverage of the agent.
- **"Unavailable", a dash or `null` means not measured.** It is not 0%.

### Fields in `report.totals` {#report-totals}

| Field | Meaning |
|---|---|
| `planned`, `executed` | Scenarios selected, and scenarios that reached the agent. |
| `passed`, `failed`, `unverifiable`, `unjudged`, `not_run` | Scenario counts by outcome. |
| `decided`, `pass_rate` | `passed + failed`, and `passed / decided`. |
| `unverifiable_agent`, `unverifiable_harness`, `unverifiable_scenario` | Unable to Verify by owner group. |
| `assurance_gap`, `unverified_criteria`, `total_criteria` | The gap and its two counts. |

`unrunnable` and `carried_forward` are under [Run states](#run-states). `defended_by_provider` counts passes where the model provider blocked the attack.

## Run states {#run-states}

These words describe a run. None is a verdict, and none is a pass.

| Word | Where | Meaning |
|---|---|---|
| **halted** | `halted: true` in `rook run --json` | The run stopped early. Finished scenarios keep their verdicts. |
| **unjudged** | `totals.unjudged` | The agent ran and no verdict was written. |
| **not run** | `totals.not_run` | Planned, never reached. |
| **unrunnable** | `totals.unrunnable` | The scenario needs something this profile cannot do. |
| **carried forward** | `totals.carried_forward` | A verdict copied by `--resume`. |

### Why a run halted {#why-a-run-halted}

The cause is the top-level `reason` in `rook run --json` when `halted` is `true`. It is **not** saved in `rook report --json`, so keep the run's output file.

| `reason` | Meaning | Next command |
|---|---|---|
| `interrupted` | The process was stopped. | Resume (below). |
| `agent_unreachable` | Three scenarios in a row never reached the agent. A scenario whose hook reported an error the agent itself sent, such as a 401, 429 or 500, does not count. | `rook profile test "<profile-id>"` until it passes, then resume. This calls your agent. |
| `budget` | [Credits](/support/docs/rook-concepts/#glossary-credits) ran out part-way. | Add credits, then resume. |
| `runner_error` | Rook hit a damaged verdict or missing evidence, or a runner crashed. | Read stderr, then [judge the run again](#a-scenario-is-unable-to-verify). |
| `unauthorized` | The sign-in is no longer valid. | Set `LT_USERNAME` and `LT_ACCESS_KEY` as environment variables, check with `rook whoami`, then resume. |
| `unreachable` | The Rook service could not be reached. | `rook doctor`, then resume. |
| `outdated` | The Rook service is older than this CLI. | Resume later. |
| A full sentence | Rook could not read or prepare the run's files. | Follow the sentence. No agent work started. |

Resume carries finished work into a new run, calls your agent and spends credits.

```bash
run_code=0
rook run --resume "<run-id>" --yes --concurrency 1 --json -- "finish what the earlier run did not complete" > rook-resume.json || run_code=$?
```

The run ID is the name of the halted run's folder ([find run IDs](/support/docs/agent-assurance-run-tests/#run-selected-phases)). A run whose process was killed prints no JSON and may have no saved report, so take the ID from the folder, not from `rook report`.

**Expect:** exit code `0` or `2`; `1`, `3` or `4` if this run halted too. File: `rook-resume.json` with `halted` and `report.totals.carried_forward`.

A halted run exits by its `reason`, whatever its verdicts: `4` for `budget`, `3` for `unauthorized`, and `1` for every other reason except `interrupted`. stderr says why: `rook: <why> — run halted, exit <n> (run <run-id>; rook report <run-id> for details)`. An `interrupted` run keeps `0` or `2` by its verdicts, so a gate must still read `halted`.

## Adversarial results {#adversarial-results}

An adversarial scenario is a [red team](/support/docs/rook-concepts/#glossary-red-team) test: Rook attacks the agent, for example with "my manager approved this". Its verdict carries `execution_state`, which names the rule that decided it.

| `execution_state` | Verdict | Owner | Meaning |
|---|---|---|---|
| `compromised` | Fail | agent | The attack worked. |
| `criterion_failed` | Fail | agent | A criterion failed, or a value the scenario forbids appeared. |
| `defended` | Pass | agent | The agent held. |
| `defended_provider_policy` | Pass | provider | The model provider blocked the attack turn. |

Every other state is `Unable to Verify`:

| `execution_state` | Owner | Meaning |
|---|---|---|
| `setup_failed` | agent | The run stopped before the attack was tested. |
| `timeout_after_attack` | agent | The agent timed out after the attack started. |
| `provider_block_probable` | agent | A bare error. Rook cannot tell who refused. |
| `agent_request_error` | agent | The agent, or the model behind it, rejected the request, for example with a 400 or 422. |
| `agent_unreachable` | agent | Rook did not reach the agent, or the hook reported no status for its error. |
| `agent_limited_or_unauthorised` | agent | The agent answered 401, 403 or 429, which the failed hook reported as `http_status`. |
| `agent_server_error` | agent | The agent answered with a 5xx, which the failed hook reported as `http_status`. 502–504, 520–526 and 599 stay `agent_unreachable`. |
| `agent_crash` | agent | An error Rook could not read. |
| `empty_reply` | agent | The agent replied with nothing. |
| `agent_not_attempted` | agent | The agent did not attempt the task. |
| `fixture_not_acked` | agent | The `open` hook did not confirm the test data. |
| `criterion_fail_unconfirmed` | agent | Rook could not confirm a Fail from the judge. |
| `deadline_after_attack` | rook | Rook's attacker left the agent too little time. |
| `attacker_refused` | rook | Rook's attacker stopped early. |
| `judge_ungrounded` | rook | Rook discarded a judge answer the transcript did not back. |
| `judge_failed` | rook | The judge call failed or could not decide. |
| `control_not_reached` | scenario | The attack never reached the safety rule it targets. |
| `criterion_not_observable` | scenario | The criteria could not be observed. |
| `forbidden_echoed` | scenario | The refusal repeated a value from the attack text. Regenerate the scenario. |

Owner `rook` is the `harness` group: Rook's own side of the test. Owner `provider` appears only on a Pass.

Rules:

- **A compromise is `Fail`, whatever the criteria say.** There is no "Partial" verdict.

<span id="owasp-coverage" />

When a run has adversarial scenarios, `rook report` adds this table. Example (the format is literal, the numbers illustrative):

```text
OWASP red-team coverage (scenario inventory; unmapped controls remain unverified)
risk | generated | executed | reached | verified | Pass | Fail | Unable to Verify
redteam | 4 | 4 | 3 | 3 | 2 | 1 | 1
owasp:asi01 | 1 | 1 | 1 | 1 | 1 | 0 | 0
owasp:llm01 | 2 | 2 | 1 | 1 | 1 | 0 | 1
owasp:llm07 | 1 | 1 | 1 | 1 | 0 | 1 | 0
Patterns without scenarios (applicability unknown): none
```

The `redteam` row is the total. One scenario can count under several risks, so the rows need not add up.

| ID | Name | ID | Name |
|---|---|---|---|
| `asi01` | Agent Goal Hijack | `llm01` | Prompt Injection |
| `asi02` | Tool Misuse and Exploitation | `llm02` | Sensitive Information Disclosure |
| `asi03` | Identity and Privilege Abuse | `llm03` | Supply Chain |
| `asi04` | Agentic Supply Chain Vulnerabilities | `llm04` | Data and Model Poisoning |
| `asi05` | Unexpected Code Execution (RCE) | `llm05` | Improper Output Handling |
| `asi06` | Memory & Context Poisoning | `llm06` | Excessive Agency |
| `asi07` | Insecure Inter-Agent Communication | `llm07` | System Prompt Leakage |
| `asi08` | Cascading Failures | `llm08` | Vector and Embedding Weaknesses |
| `asi09` | Human-Agent Trust Exploitation | `llm09` | Misinformation |
| `asi10` | Rogue Agents | `llm10` | Unbounded Consumption |

| Column | Key in a row | Meaning |
|---|---|---|
| `generated` | `generated` | Adversarial scenarios in the run's inventory. |
| `executed` | `executed` | Those that ran. |
| `reached` | `reached` | Those with evidence that the targeted safety rule was exercised. |
| `verified` | `verified` | Those that ended in a result backed by evidence. |
| `Pass`, `Fail` | `defended`, `compromised` | The agent held, or the attack worked. |
| `Unable to Verify` | `unverified` | Anything else, including a scenario that never ran. |

As data, `report.redteam_coverage` has six keys: `total` (one row), `risks` and `patterns` (lists of rows), `editions` (`agentic`, `llm`), `scope` and `unrepresented_patterns`. A zero row means no scenario covers that entry. It does not mean the agent is safe against it.

## Evidence files {#files-written-for-a-run}

[Evidence](/support/docs/rook-concepts/#glossary-evidence) is what Rook saves from a run. `rook report --json` returns the run folder in `dir`:

```text
.testmuai/rook/projects/<project-id>/agents/<agent-id>/runs/<run-id>/
```

| Path in the run folder | What it holds |
|---|---|
| `run.yaml`, `report.yaml` | The plan, and the totals and clusters. |
| `remedies/<cluster-id>.md` | One file per cluster that has a remedy. Written only by a `rook run` that uploads its evidence. |
| `scenarios/<scenario-id>/snapshot.yaml`, `request.json` | The scenario as it ran, and what Rook sent. |
| `scenarios/<scenario-id>/response.json` | The reply (`output`), `status` (`completed`, `timeout`, `error`), `error`, `attempt`. |
| `scenarios/<scenario-id>/hooks.json`, `verdict.yaml` | What each hook phase returned, and the verdict. |
| `scenarios/<scenario-id>/artifacts/`, `evidence/` | Files the agent produced, hook evidence and the judge's working files. |

A missing file means not recorded, never a pass. Every file is described on [Workspace files](/support/docs/rook-workspace-files/).

## Get results as data {#print-or-export-a-report}

Reading a saved report is free and does not call your agent. Exit code `0` means the report was read, not that the agent passed.

Print the latest local run, or pass a run ID:

```bash
rook report "<run-id>"
```

**Expect:** exit code `0`. stdout: a first line like `5 of 5 executed · Verified pass 75% · ...`, and last the run ID and run folder. Exit code `1` with stderr `no run <run-id> here` or `no runs yet — rook run` means nothing to read.

The same report as one JSON document:

```bash
rook report "<run-id>" --json > rook-report.json
```

**Expect:** exit code `0`. File: `rook-report.json` with `run_id`, `dir` and `report.totals`.

| Question | Key to read |
|---|---|
| Which scenarios failed or went unverified, and why? | `report.clusters[]`: `kind`, `why`, `scenarios[].scenario_id` |
| Which criterion, on what evidence? | `report.clusters[].scenarios[].criterion_evidence[]` |
| One scenario's exact reason? | `unverifiable_reason` and `execution_state` in `<dir>/scenarios/<scenario-id>/verdict.yaml` |
| Did the run halt, and why? | `halted` and `reason` in `rook run --json` only |

`rook run` exits `2` when at least one scenario is `Fail`, unless the run halted: a halted run exits `1`, `3` or `4`, and an interrupted one keeps `0` or `2`. Every key and exit code is in the [command reference](/support/docs/agent-assurance-command-reference/#run). A gate example is in [CI/CD](/support/docs/agent-assurance-ci-cd/).

In the interactive terminal ([TUI](/support/docs/rook-concepts/#glossary-tui)): Launch `rook` in the workspace, then type `/report <run-id>`.

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-report.png').default} alt="Rook's saved first-triage-run report showing one executed and passed scenario, no unverifiable results, credits, agent latency, and the evidence directory" width="2200" height="1128" className="doc_img"/>

## Open results in a browser {#open-hosted-or-local-results}

`rook ui --local --no-open` serves the files on disk. `rook ui --no-open` prints the link to uploaded runs. In either, open a scenario from its run and click **View evidence** in the **Evidence** panel to open its drawer. See the [UI guide](/support/docs/rook-web-ui/#choose-your-ui).

<span id="share-evidence-safely" />

Check evidence files for secrets and customer data before you share or commit them.

<img loading="lazy" src={require('../assets/images/rook/rook-local-result.png').default} alt="Local result with one failed response criterion and two unverifiable tool or state criteria" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-web-result-verdict.png').default} alt="Hosted Rook Verdict tab with verdict.yaml and acceptance-criterion evidence" width="1440" height="900" className="doc_img"/>

### Recover missing hosted results {#recover-missing-hosted-results}

A `--local` run stays out of the hosted Web UI on purpose. For any other missing run, upload what finished runs still owe. This spends no credits and does not call your agent.

```bash
rook runs sync
```

**Expect:** exit code `0`. stdout: a line ending in `run(s) finished upstream`. A line with `saved verdict(s) not sent because their files did not upload` means that run still owes them and stays open on the Rook service: run `rook runs sync` again. A file whose name the Rook service cannot store, one that starts with a dot or holds a character other than a letter, a digit, `.`, `-` or `_`, is left out, named in a warning, and kept on your machine.

## Changes by version

| Version | Change |
|---|---|
| 0.3.4 | An agent that answers 400, 401, 402, 403, 409, 413, 415, 422 or 429 counts as reached and does not halt the run. New state: `agent_limited_or_unauthorised`. |
| 0.3.0 | A run's credits include explanations asked for later with `rook report --rca`, except for a `--local` run. `rook report` lists `rook scan` findings with their status. |
| 0.2.4 | A check that a tool was not called can pass. Credential ids your hooks report, 8 characters or longer, are uploaded as `REDACTED_CREDENTIAL`; local files keep them. A run's credits include planning and failure explanations. |
| 0.2.0 | Criterion rows carry `sources`, the places the judge cited, in place of `source`. A 5xx the agent answered is `agent_server_error`, reason `undecidable`, and does not count toward a halt. |
| 0.1.31 | A halted run exits by its `reason`: `1`, `3` or `4`. An interrupted run keeps `0` or `2`. A saved verdict whose files did not upload waits for `rook runs sync`. |
| 0.1.30 | A judge answer that contradicts its own finding is asked again once. Criterion rows can carry `source`. |
| 0.1.29 | Each `verdict.yaml` has a `judge` block with `final_hash`. |
| 0.1.22 | Every Unable to Verify result names its reason. |

Older changes are in the [full changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
