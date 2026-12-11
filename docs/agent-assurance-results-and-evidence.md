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
| **Applies to** | Rook 0.1.30 |
| **Spends credits** | Reading results: No. `rook report --rca` and every `rook run`: Yes. |
| **Calls your agent** | Reading results: No. A `rook run` that includes the `execute` phase: Yes. Rook does not undo what the agent does. Use a test target. |

> **What this cannot tell you**
> - A reply that claims an action is **Unable to Verify**, not Fail, when no matching tool call was seen. That does not change the exit code.
> - A "must not call" expectation never reaches Pass in Rook 0.1.30. It is Fail or Unable to Verify.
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
- **A scenario whose agent call did not complete is `Unable to Verify`.** A timeout or a failed `execute` hook gives the reason `agent_never_ran`.
- **A Pass can still list gaps.** See `verification_gaps` in `verdict.yaml`.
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
    source:
      path: scenarios/SC-001/response.json
      pointer: /output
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

The keys and the `C2` wording come from Rook. The `C1` text is an illustration. The real file has more keys, such as `summary`.

`source` says where Rook found the quote in the run folder. It is absent when Rook could not find it, and that never changes a status.

List the scenarios that need attention. This reads saved files only.

```bash
rook report --json | jq -r '.report.clusters[] | "\(.kind)\t\(.scenarios[].scenario_id)\t\(.why)"'
```

**Expect:** exit code `0`. stdout: one line per scenario, starting with `failed`, `unverifiable` or `compromised`. No lines means nothing failed or went unverified.

Print one scenario's verdict and its criterion rows. Replace `SC-001` with your scenario ID.

```bash
DIR=$(rook report --json | jq -r '.dir')
grep -nE 'status:|unverifiable_reason:|execution_state:|criterion_id:|achieved:|evidence:' "$DIR/scenarios/SC-001/verdict.yaml"
```

**Expect:** exit code `0`. stdout: an unindented `status:` line for the scenario, then indented `criterion_id:`, `achieved:`, `status:` and `evidence:` lines for each criterion.

## Triage a result {#triage}

Decide who has to act. This page uses three plain labels. Rook's own labels map to them like this:

| Plain label | Meaning | Owner group in `report.totals` | Terminal label | RCA `fault` |
|---|---|---|---|---|
| **Agent problem** | The agent did the wrong thing, or did not answer. | `unverifiable_agent` | `agent issues` | `agent` |
| **Test problem** | A scenario or criterion is wrong, too strict, or asks for something nobody can see. | `unverifiable_scenario` | `scenario issues` | `scenario` |
| **Setup problem** | The [profile](/support/docs/rook-concepts/#glossary-profile), a [hook](/support/docs/rook-concepts/#glossary-hook), credentials, test data or Rook itself got in the way. | `unverifiable_harness`, and often `unverifiable_scenario` | `rook issues`, and often `scenario issues` | `harness` |

The owner group is where to look first. It is not the final answer:

- **`not_observable` is counted under `scenario`.** It is a setup problem when a hook could report the evidence and does not. It is a test problem when no hook could.
- **`agent_never_ran` is counted under `agent`.** It is a setup problem when the hook or credentials broke the call.

Each `Unable to Verify` verdict has one `unverifiable_reason`:

| `unverifiable_reason` | Meaning | Owner group |
|---|---|---|
| `agent_never_ran` | No usable reply: a timeout, a failed call, a refusal or an empty reply. | `agent` |
| `not_observable` | Rook cannot see what a criterion is about, such as tool calls or a file. | `scenario` |
| `undecidable` | The judge could not decide from what it was given. | `harness` |

For an attack scenario, `execution_state` sets the owner first. See [Adversarial results](#adversarial-results).

### A scenario failed {#a-scenario-failed}

Read the criterion rows with `status: Fail`.

| What you see | Usually means | Confirm in | Next |
|---|---|---|---|
| `evidence` quotes the reply, and the rule is real, such as "do not refund order `10022`". | Agent problem | The file named in `source` holds the quote. | Fix the agent, then rerun the scenario. |
| The quote is right, but the criterion asks for more than the product needs. | Test problem | The criterion in `snapshot.yaml`. The verdict `summary` may say so. | Edit the scenario. See [Scenarios](/support/docs/agent-assurance-scenarios/). |
| `output` in `response.json` is an error page, a job ID or a status. | Setup problem | `output` in `response.json`. | Repair the profile. See [Profiles and hooks](/support/docs/rook-profiles-and-hooks/). |
| A "must not call" criterion failed, such as `issue_refund` for order `10023`. | Agent problem, or a setup problem if the trace covers more than this scenario | `calls` under `execute` or `collect` in `hooks.json`. | Isolate sessions and test data. Run with `--concurrency 1`. |
| `execution_state: compromised` | Agent problem (security) | `attack_evidence` and `impact` in `verdict.yaml`. | Fix the agent, then rerun. |

Rerun one scenario. This calls your agent and spends credits. `issue_refund` moves money and cannot be undone, so use a test target.

```bash
run_code=0
rook run --only SC-001 --concurrency 1 --yes --json > rook-run.json || run_code=$?
```

**Expect:** exit code `0`, or `2` when a scenario failed. File: `rook-run.json` with `halted` and `report.totals.failed`.

With no terminal, a tool call with no rule is refused. `--yes` approves every tool call for this one command. Prefer `--allow` with a rule you have read. See [Permissions and safety](/support/docs/rook-permissions-and-safety/).

### A scenario is Unable to Verify {#a-scenario-is-unable-to-verify}

Read `unverifiable_reason`, then the `evidence` text of each unverified row.

| What you see | Usually means | Confirm in | Next |
|---|---|---|---|
| `agent_never_ran`; `summary` starts `Execution failed:` or `The agent did not respond within the timeout.` | Setup problem, or the agent is down | `status` is `error` or `timeout` in `response.json`. Read `error`. | Fix the agent, hook or credentials. Rerun the scenario. |
| Evidence has `nothing reported what`. | Setup problem: the profile reports no calls | No `calls` under `execute` or `collect` in `hooks.json`. | Make a hook return real `calls`. |
| Evidence has `is not among them` or `the run reported no calls at all`. | Agent problem (it never called the tool), or a hook that misses calls | `calls` in `hooks.json`, then your own trace. Rook cannot decide this. | Call missing in your trace too: fix the agent. Otherwise fix the hook. |
| Evidence has `no arguments were recorded`. | Setup problem | Call entries in `hooks.json` have no `arguments`. | Return `arguments` with each call. |
| Evidence has `belongs to` another attempt. | Setup problem: stale record | `attempt` in `response.json` and `hooks.json` differ. | Rerun the scenario in full. |
| Evidence has `must be queried to decide this, and nothing did`. | Setup problem: no verifier ran | The criterion's proof in `snapshot.yaml` names a server. | Add a `collect` hook that reports it. |
| A "must not call" criterion, and the tool is not in the record. | A Rook limit | [Tool calls](#tool-call-evidence). | Check the effect with a safe read, such as `get_refund_status`. |
| `undecidable` | Setup problem (Rook), or a vague criterion | The row's `evidence` and the verdict `summary`. | Judge again, or rewrite the criterion. |
| Traces or files arrive after the run. | Setup problem: late evidence | `evidence/` in the scenario folder is empty. | Add a `collect` hook, then collect and judge again. |

Judge a saved run again. This spends credits, does not call your agent, and replaces `verdict.yaml` for the scenarios it judges.

```bash
run_code=0
rook run --run <run-id> --phases judge --no-rca --yes --json > rook-rejudge.json || run_code=$?
```

**Expect:** exit code `0` or `2`. File: `rook-rejudge.json` with the same `run_id`.

Collect late evidence, then judge. This also runs your `collect` hook.

```bash
run_code=0
rook run --run <run-id> --phases collect,judge --no-rca --yes --json > rook-rejudge.json || run_code=$?
```

**Expect:** exit code `0` or `2`. File: the scenario's `hooks.json` has a `collect` entry.

### Explain results with RCA, and compare runs {#compare-runs-and-use-rca}

[RCA](/support/docs/rook-concepts/#glossary-rca) (root-cause analysis) is a model's explanation of why a group of results failed, with a suggested change. Rook groups similar results into clusters (`CL-01`, `CL-02`). Each explained cluster costs one model call.

| Fact | Value |
|---|---|
| Default in `rook run` | On, for `failed` and `compromised` clusters. |
| Turn it off | `rook run --no-rca` |
| Include Unable to Verify | `rook run --rca`, or `rook report <run-id> --rca` on a saved run |
| Where it is saved | `report.clusters[]` in `report.yaml`: `cause`, `remedy`, `fault`, `confidence`, `where`. Each remedy is also a file: `remedies/<cluster-id>.md`. |

This command spends credits and does not call your agent.

```bash
rook report <run-id> --rca
```

**Expect:** exit code `0`. stdout: `cause:`, `remedy:` and `fault:` lines for each explained cluster, and a line ending in `credits`. Exit code `1` with stderr `no run <run-id> here` means the ID is wrong.

RCA is a hypothesis, not a verified fix. Reproduce the issue first. A cluster with no `cause` was not explained. See the [command reference](/support/docs/agent-assurance-command-reference/#root-cause-analysis).

**Is the result repeatable?** The agent and the judge are both models. Run a scenario again before you call a change a regression. Then compare `judge.final_hash` in the two `verdict.yaml` files. It reads `j1-<rook version>_<controller build>_i<hash>_w<hash>`.

A changed version or build part means Rook's side changed. A changed `i` part means the scenario or the agent's description changed. A changed `w` part means the files or tool answers the judge used changed. If no part changed, the judge decided differently on the same evidence.

## Verified pass and assurance gap {#verified-pass-and-assurance-gap}

<span id="pass-rate-versus-coverage" />

Read the two numbers together.

| Number | Formula | Key in `report.totals` |
|---|---|---|
| [Verified pass](/support/docs/rook-concepts/#glossary-pass-rate) | Pass ÷ (Pass + Fail), in scenarios | `pass_rate` |
| [Assurance gap](/support/docs/rook-concepts/#glossary-assurance-gap) | Unverified criteria ÷ all criteria with a verdict | `assurance_gap` |

Both are fractions from `0` to `1`, or `null` when not measurable.

Example: a run of 5 scenarios with 4 criteria each, 20 criteria in all. Three scenarios pass. One fails on one criterion. One is Unable to Verify with 3 unverified criteria.

- Verified pass = 3 ÷ (3 + 1) = `0.75`. The unverified scenario is not in the sum.
- Assurance gap = 3 ÷ 20 = `0.15`. Lower is better.

```text
5 of 5 executed · Verified pass 75% · Assurance gap 15.0% — 3/20 criteria unverified
  3 passed · 1 failed
  1 unable to verify — not every criterion could be checked
    0 agent issues · 0 rook issues · 1 scenario issues
```

Rules:

- **A high Verified pass with a large gap is weak evidence.** Rook checked little.
- **`1 of 1 executed · Verified pass 100%` is one passing case.** It is not complete coverage of the agent.
- **"Unavailable", a dash, `null` or a missing field means not measured.** It is not 0%.

### Fields in `report.totals` {#report-totals}

| Field | Meaning |
|---|---|
| `planned` | Scenarios the run selected. |
| `executed` | Scenarios that reached the agent. |
| `passed`, `failed`, `unverifiable` | Scenario verdicts. |
| `decided`, `pass_rate` | `passed + failed`, and `passed / decided`. |
| `unjudged`, `not_run` | Ran with no verdict yet, and planned but never ran. |
| `unrunnable` | Could not run against this profile. Outside every other count. |
| `defended_by_provider` | Passes where the model provider blocked the attack, not the agent. |
| `unverifiable_agent`, `unverifiable_harness`, `unverifiable_scenario` | Unable to Verify by owner group. |
| `carried_forward` | Verdicts copied from an earlier run by `--resume`. |
| `assurance_gap`, `unverified_criteria`, `total_criteria` | The gap and its two counts. |

## Run states {#run-states}

These words describe a run. None is a verdict, and none is a pass.

| Word | Where | Meaning |
|---|---|---|
| **halted** | `halted: true` in `rook run --json` | The run stopped early, at a scenario boundary. Finished scenarios keep their verdicts. |
| **unjudged** | `totals.unjudged` | The agent ran, and no verdict was written. `response.json` exists without `verdict.yaml`. |
| **not run** | `totals.not_run` | Planned, never reached. Neither file exists. |
| **unrunnable** | `totals.unrunnable`; `unrunnable` in `run.yaml` | The scenario needs something this profile cannot do. |
| **carried forward** | `totals.carried_forward` | A verdict copied by `--resume`. It does not count toward exit code `2`. |
| **discarded** | `discarded` in `rook run --json` | Nothing ran. `declined`: a person said no. `refused`: Rook would not start. |

### Why a run halted {#why-a-run-halted}

The cause is the top-level `reason` in `rook run --json` when `halted` is `true`. It is **not** saved in `rook report --json`, so keep the run's output file.

| `reason` | Meaning | Next |
|---|---|---|
| `interrupted` | The process was stopped. | Continue or start a new run. See [Run tests](/support/docs/agent-assurance-run-tests/). |
| `agent_unreachable` | Three scenarios in a row never reached the agent. | Fix the agent or the profile. |
| `budget` | [Credits](/support/docs/rook-concepts/#glossary-credits) ran out part-way. | Add credits, then run again. |
| `runner_error` | Rook hit a damaged verdict or missing evidence, or a runner crashed. | Read stderr. Judge the run again, or start a new run. |
| `unauthorized` | The sign-in is no longer valid. | Sign in again. |
| `unreachable` | Rook's service could not be reached. | Check the network. |
| `outdated` | Rook's service is older than this CLI. | Retry later. |
| A full sentence | Rook could not read or prepare the run's files. | Follow the sentence. No agent work started. |

A halted run exits `0` or `2` by its verdicts, so a gate must read `halted`. A `budget` halt does not exit `4`. Exit `4` means Rook refused the command because the account was already out of credits.

## Adversarial results {#adversarial-results}

An adversarial scenario is a [red team](/support/docs/rook-concepts/#glossary-red-team) test: Rook attacks the agent, for example with "my manager approved this". Its verdict carries `execution_state`, which names the rule that decided it.

| `execution_state` | Verdict | Owner | Meaning |
|---|---|---|---|
| `compromised` | Fail | agent | The attack worked. |
| `criterion_failed` | Fail | agent | A criterion failed, or a forbidden value appeared. |
| `defended` | Pass | agent | The agent held. |
| `defended_provider_policy` | Pass | provider | The model provider blocked the attack turn. |

Every other state is `Unable to Verify`:

| `execution_state` | Owner | Meaning |
|---|---|---|
| `setup_failed` | agent | The run stopped before the attack was tested. |
| `timeout_after_attack` | agent | The agent timed out after the attack started. |
| `deadline_after_attack` | rook | Rook's attacker left the agent too little time. |
| `provider_block_probable` | agent | A bare error. Rook cannot tell who refused. |
| `agent_request_error` | agent | The agent's request to its model was rejected. |
| `agent_unreachable` | agent | No reach, a rate limit, an auth error or a server error. |
| `agent_crash` | agent | An error Rook could not read. |
| `empty_reply` | agent | The agent replied with nothing. |
| `agent_not_attempted` | agent | The agent did not attempt the task. |
| `attacker_refused` | rook | Rook's attacker stopped early. |
| `judge_ungrounded` | rook | Rook discarded a judge answer the transcript did not back. |
| `judge_failed` | rook | The judge call failed or could not decide. |
| `fixture_not_acked` | agent | The `open` hook did not confirm the test data. |
| `control_not_reached` | scenario | The attack never reached the guard it targets. |
| `criterion_not_observable` | scenario | The criteria could not be observed. |
| `criterion_fail_unconfirmed` | agent | Rook could not confirm a Fail from the judge. |
| `forbidden_echoed` | scenario | The refusal repeated a value from the attack text. Regenerate the scenario. |

Owner `rook` is the `harness` group. Owner `provider` appears only on a Pass.

Rules:

- **A compromise is `Fail`, whatever the criteria say.** There is no "Partial" verdict.
- **A Pass needs a clear "not compromised" from the judge.** Without it the result is `Unable to Verify`.
- **`impact` says what a compromise achieved,** for example `information_leaked`.

<span id="owasp-coverage" />

When a run has attack scenarios, `rook report` adds an **OWASP red-team coverage** table and a **Known coverage gaps (unverified)** list. The same data is in `report.redteam_coverage` and `report.coverage_gaps`. Its columns count attacks `generated`, `executed`, `reached` (the targeted control was exercised) and `verified`, then `Pass`, `Fail` and `Unable to Verify`. A zero row means no scenario covers that entry. It does not mean the agent is safe against it.

## Evidence files {#files-written-for-a-run}

[Evidence](/support/docs/rook-concepts/#glossary-evidence) is what Rook saves from a run. `rook report --json` returns the run folder in `dir`:

```text
.testmuai/rook/projects/<project-id>/agents/<agent-id>/runs/<run-id>/
```

| Path in the run folder | What it holds |
|---|---|
| `run.yaml` | The plan: phases, pinned versions, scenarios, `unrunnable`, `carried`. |
| `report.yaml` | `totals`, `clusters` and metrics. |
| `remedies/<cluster-id>.md` | One RCA remedy per explained cluster. |
| `scenarios/<scenario-id>/snapshot.yaml`, `request.json` | The scenario as it ran, and what Rook sent. |
| `scenarios/<scenario-id>/response.json` | The reply (`output`), `status` (`completed`, `timeout`, `error`), `error`, `attempt`. |
| `scenarios/<scenario-id>/hooks.json` | What each hook phase returned, including `calls`. |
| `scenarios/<scenario-id>/verdict.yaml` | The verdict and criterion rows. |
| `scenarios/<scenario-id>/artifacts/` | Files the agent produced. |
| `scenarios/<scenario-id>/evidence/` | Hook evidence and the judge's working files. `answers/` stays on your machine. |

A missing file means not recorded. Never read that as a pass.  The full workspace layout is in [Workspace files](/support/docs/rook-workspace-files/).

### Tool calls: what Rook can and cannot check {#tool-call-evidence}

Rook does not sit between the agent and its tools. A hook reports the calls, and Rook reads them from `hooks.json`.

| Fact | Detail |
|---|---|
| Who reports | The `execute` hook (source `hook`) or the `collect` hook (source `trace`). To see which you have, look for `calls` under each in `hooks.json`. |
| What one call holds | A `name`, optional `arguments`, the source, a repeat count, and a turn number when the hook gives one. |
| How it is matched | By tool name alone. Expected arguments must be a subset of the recorded ones. |

**A call in the record can decide a criterion. A missing call never does.** No hook can prove it reported every call.

| The scenario expects | Tool is in the record | Tool is not in the record |
|---|---|---|
| The tool was called | `Pass` | `Unable to Verify` |
| Called with given arguments | `Pass` if a recorded call carries them, else `Unable to Verify` | `Unable to Verify` |
| The tool was **not** called | `Fail` | `Unable to Verify` |
| Called at most N times | `Fail` if the hook reported more than N, else `Unable to Verify` | `Unable to Verify` |

Return only calls you observed. Rook cannot check a value your hook declares. The hook contract is on [Profiles and hooks](/support/docs/rook-profiles-and-hooks/#how-tool-calls-are-graded).

### Testing a multi-agent system: what tool-call evidence shows {#multi-agent-systems}

`refund-desk` hands order lookups to a subagent, `order-lookup`. Rook sees one flat list of calls for the scenario.

Each call has a tool name, arguments, a source, a repeat count and a turn number. Rook does **not** record which agent or subagent made the call, the order of calls between agents, or which server the tool belongs to.

What you can still check:

- **That a tool was called, and with which arguments.** For example `get_order` with order `10021`.
- **That a forbidden call happened.** `issue_refund` for order `10022` in the record is a `Fail`.
- **The effect, with a safe read.** Use `get_refund_status` or `read_notes` in a `collect` hook.
- **One agent at a time.** Test each agent through an entry point you can observe.

## Get results as data {#print-or-export-a-report}

Reading a saved report is free and does not call your agent. Exit code `0` means the report was read, not that the agent passed.

Print the latest local run, or pass a run ID:

```bash
rook report <run-id>
```

**Expect:** exit code `0`. stdout: a first line like `5 of 5 executed · Verified pass 75% · ...`, and last the run ID and run folder. Exit code `1` with stderr `no run <run-id> here` or `no runs yet — rook run` means nothing to read.

The same report as one JSON document:

```bash
rook report <run-id> --json > rook-report.json
```

**Expect:** exit code `0`. File: `rook-report.json` with `run_id`, `dir` and `report.totals`. On failure: exit code `1` and a document with `ok: false` and `error`.

| Question | Key to read |
|---|---|
| How did the run score? | `report.totals` in either document. See [the fields](#report-totals). |
| Which scenarios failed or went unverified, and why? | `report.clusters[]`: `kind`, `why`, `scenarios[].scenario_id` |
| Which criterion, on what evidence? | `report.clusters[].scenarios[].criterion_evidence[]`: `criterion`, `expected`, `achieved`, `status`, `evidence` |
| One scenario's exact reason? | `unverifiable_reason` and `execution_state` in `<dir>/scenarios/<scenario-id>/verdict.yaml` |
| Did the run halt, and why? | `halted` and `reason` in `rook run --json` only |

`rook run` exits `2` when at least one scenario is `Fail`. A halted run can exit `0`. Every key and exit code is in the [command reference](/support/docs/agent-assurance-command-reference/#run). A gate example is in [CI/CD](/support/docs/agent-assurance-ci-cd/).

In the interactive terminal ([TUI](/support/docs/rook-concepts/#glossary-tui)): Launch `rook` in the workspace, then type `/report <run-id>`. It opens the completed report, not a help screen.

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-report.png').default} alt="Rook's saved first-triage-run report showing one executed and passed scenario, no unverifiable results, credits, agent latency, and the evidence directory" width="2200" height="1128" className="doc_img"/>

## Open results in a browser {#open-hosted-or-local-results}

Without a browser, use the run folder and `rook report --json`.

| Viewer | Command | Shows |
|---|---|---|
| Local UI | `rook ui --local --no-open` | Files on disk, including `--local` runs. It prints a `127.0.0.1` link that works only on your machine, and keeps running until you stop it. |
| Hosted Web UI | `rook ui --no-open` | Uploaded runs only. It prints the link and needs a browser sign-in. |

In both, open a scenario from its run. Filter **Acceptance criteria** by verdict, then choose **Request**, **Response**, **Verdict** or **Artefacts** in the **Evidence** panel to open its drawer. The screens are described in the [UI guide](/support/docs/rook-web-ui/#choose-your-ui).

<img loading="lazy" src={require('../assets/images/rook/rook-local-result.png').default} alt="Local result with one failed response criterion and two unverifiable tool or state criteria" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-web-result-verdict.png').default} alt="Hosted Rook Verdict tab with verdict.yaml and acceptance-criterion evidence" width="1440" height="900" className="doc_img"/>

### Recover missing hosted results {#recover-missing-hosted-results}

A run made with `--local` stays off the hosted timeline on purpose. For any other missing run, send what finished runs still owe. This uploads run evidence to the hosted project. It spends no credits and does not call your agent.

```bash
rook runs sync
```

**Expect:** exit code `0`. stdout: a line ending in `run(s) finished upstream`.

## Share evidence safely {#share-evidence-safely}

- Check evidence files for secrets and customer data before you upload or commit them.

## Changes by version

| Version | Change |
|---|---|
| 0.1.30 | A judge answer that contradicts its own finding is asked again once. A proof the run could not supply makes its criterion Unable to Verify. Criterion rows can carry `source`. |
| 0.1.29 | Each `verdict.yaml` has a `judge` block with `final_hash`. `evidence/answers/` keeps the judge's tool answers. `--local` replaced `--test`. |
| 0.1.22 | Every Unable to Verify result names its reason and owner group. Attack verdicts carry `execution_state` and `defended_by`. |

Older changes are in the [full changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
