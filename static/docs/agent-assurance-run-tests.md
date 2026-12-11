# Run Agent Assurance Tests

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Run your scenarios against an agent such as the refund-desk sample. Rook shows the evidence behind every verdict, and says when it could not check something instead of guessing.

| | |
|---|---|
| **Who this is for** | A tester or coding agent with scenarios ready to run from a shell. |
| **You will be able to** | Pick a `rook run` command, run it, and gate on its exit code and JSON. |
| **Before you start** | Pass the [preflight](#preflight-checklist). |
| **Needs** | `rook` and `jq` on `PATH`. Approving a plan by hand needs the interactive terminal. |
| **Applies to** | Rook 0.1.30 |
| **Spends credits** | Yes: judging, and explaining failures unless you add `--no-rca`. |
| **Calls your agent** | Yes. Rook does not undo what the agent does. Use a test target. |

> **What this cannot tell you**
> - Exit code `0` does not prove the agent did the work. Unable to Verify results and a halted run can both exit `0`.
> - A reply that claims a tool call Rook did not see is Unable to Verify, not Fail.
> - Rook cannot quote what a run will cost before it starts.
> - A defended adversarial run says nothing about attacks you did not run.

> **Use a test target.** Refunds, messages, tickets, deployments, database updates and file writes are real. In the sample, `issue_refund` moves money and cannot be undone.

| If you want to | Go to |
|---|---|
| Run with nobody at the keyboard | [Permissions and concurrency](#review-the-permission-gate) |
| Decide pass or fail in a script | [Run it and gate on the result](#read-the-result) |
| Judge an existing run again | [Run part of a run](#run-selected-phases) |
| Run every attack scenario | [Adversarial runs](#red-team-runs) |
| Copy the whole path | [One script](#the-whole-thing-as-one-script) |

## Steps

### 1. Pass the preflight {#preflight-checklist}

A [run](https://www.testmuai.com/support/docs/rook-concepts/#glossary-run) (one execution of a set of scenarios) calls your live agent. Run these from your agent workspace first. Only `rook sync` writes: it uploads local changes to the hosted project.

```bash
rook whoami                                   # exit code 0: signed in
rook project --json | jq -r '.projects[] | select(.active) | .name'   # your project's name
rook agent | grep '^\*'                       # your agent id, such as refund-desk
rook profile | grep '^ \*'                    # your profile id, no "unverified" or "needs"
rook scenarios list --json | jq '.runnable'   # a number above 0
rook plan --json | jq '.credits'              # a number above 0
rook sync                                     # skip for a --local run
```

**Expect:** exit code `0` on every line. stdout: the values in the comments.

A [profile](https://www.testmuai.com/support/docs/rook-concepts/#glossary-profile) is the saved instructions Rook uses to reach your agent. Read `rook profile show <profile-id>` yourself: Rook cannot tell staging from production. Check that the test data exists and can be reset. In the sample: order `10021` at $249.

### 2. Decide permissions and concurrency {#review-the-permission-gate}

**Permissions.** Rook's judge may ask to use a tool, such as an MCP server, to check a claim. With nobody at the keyboard (CI, a script, a coding agent), Rook cannot ask you. It also runs the plan without asking.

| You pass | What happens to a tool call |
|---|---|
| Neither flag | Refused unless a stored rule allows it. That criterion becomes Unable to Verify. The run continues. |
| `--yes` | Approved for this one command. Nothing is saved. Nobody reviews the calls. |
| `--allow '<rule>'` | Only calls that match the rule are approved. |

- `--yes` is enough when you accept every tool call Rook chooses. Examples on this page use it.
- Use `--allow` when only calls you have read may run, for example `--allow "bash(npm test)"`.
- `--yes` does not override a deny rule.

Rule grammar: [permissions and safety](https://www.testmuai.com/support/docs/rook-permissions-and-safety/).

**Concurrency** is how many scenarios run at the same time. Use `--concurrency 1` unless each scenario has its own session and test data. Above `1`, Rook cannot tell which scenario changed a file.

| Fact | Value |
|---|---|
| With no flag | The profile's `concurrency` (held to `8`), otherwise `1`. |
| A typed `--concurrency <n>` | Used as given, with no upper limit. |
| The planner's proposal | Held to `8`. The planner is the model step that proposes a plan when you add text after `--`. |
| Your Agent Assurance plan | Caps how many run at once. |

### 3. Choose the run: which run do I need? {#which-run-do-i-need}

Every row takes `--yes --concurrency 1 --json` as in [step 4](#read-the-result).

| Your situation | Flags to add | Calls your agent |
|---|---|---|
| Run everything that can run | none | Yes |
| [Run scenarios you can name](#select-scenarios-precisely) | `--only SC-001,SC-002` | Yes |
| [Run one class, category or tag](#run-one-class-category-or-tag) | `--class adversarial` | Yes |
| [Judge again or collect late evidence](#run-selected-phases) | `--run <run-id> --phases collect,judge` | No, unless you name `execute` |
| [New run that reuses finished work](#resume-into-a-new-run) | `--resume <run-id> -- "<instruction>"` | Yes, for work not reused |
| [Keep it out of the project timeline](#keep-a-run-local) | `--local` | Yes |
| [Skip or widen failure explanations](#request-root-cause-analysis) | `--no-rca` or `--rca` | Yes |

- `--run` continues the **same** run. `--resume` starts a **new** one. Rook refuses both together.
- A **candidate** is a scenario that passed your flags and can run against the profile. With no text after `--`, every candidate runs.

### 4. Run it and gate on the result {#read-the-result}

This calls your live agent and spends credits. It overwrites `rook-run.json`.

```bash
run_code=0
rook run --yes --concurrency 1 --json > rook-run.json || run_code=$?
```

**Expect:** exit code `0`. stderr: progress text. File: `rook-run.json`, one JSON object with `"ok": true` and `"halted": false`.

Example, trimmed, for the refund-desk sample with two scenarios:

```json
{
  "ok": true,
  "run_id": "2026-12-11T09-30-00Z",
  "halted": false,
  "credits": 9.7,
  "report": {
    "agent_id": "refund-desk",
    "totals": {
      "planned": 2,
      "executed": 2,
      "passed": 1,
      "failed": 0,
      "unverifiable": 1,
      "unjudged": 0,
      "not_run": 0
    }
  }
}
```

This example exits `0` and is **not** a pass: one scenario is Unable to Verify (Rook could not get the evidence to decide). The exit code alone is not a gate:

| Exit code | Meaning |
|---|---|
| `0` | No scenario got Fail. The run may still be halted, declined, or Unable to Verify. |
| `2` | At least one scenario got Fail. stderr: `rook: <failed> of <executed> scenarios failed — exit 2 (run <run-id>; rook report <run-id> for details)`. |
| `1` | Rook refused to run, or the command failed. Read `reason` or `error`. |

A pass you can trust needs every row:

| Read | Required value |
|---|---|
| Exit code | `0` |
| `ok` | `true` |
| `halted` | `false`. If `true`, see [why a run halted](https://www.testmuai.com/support/docs/agent-assurance-results-and-evidence/#why-a-run-halted). |
| `discarded` | absent. `"refused"` or `"declined"` means nothing ran. |
| `report.totals.failed`, `.unverifiable`, `.unjudged`, `.not_run` | each `0` |

A run that uses up its credits part-way is halted with `"reason": "budget"`. It exits `0` or `2` by its verdicts.

All exit codes: [command reference](https://www.testmuai.com/support/docs/agent-assurance-command-reference/#exit-codes). All flags and `--json` keys: [`rook run`](https://www.testmuai.com/support/docs/agent-assurance-command-reference/#run).

## Run variants

Each block calls your live agent and spends credits unless it says otherwise. Gate each as in [step 4](#read-the-result).

### Run named scenarios {#select-scenarios-precisely}

List the ids first. This calls nothing.

```bash
rook scenarios list --json | jq -r '.scenarios[] | "\(.scenario_id) \(.class)"'
```

**Expect:** exit code `0`. stdout: one line per scenario, for example `SC-001 functional`.

Then run them. `SC-001,SC-002` are examples.

```bash
run_code=0
rook run --only SC-001,SC-002 --yes --concurrency 1 --json > rook-run.json || run_code=$?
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

To describe a subset in words, put quoted text after `--`, as in [resume](#resume-into-a-new-run). The planner's pick can differ between runs, so do not use that form in CI.

### Run part of a run {#run-selected-phases}

A run has six [phases](https://www.testmuai.com/support/docs/rook-profiles-and-hooks/#lifecycle): `prepare`, `open`, `execute`, `close`, `collect`, `judge`. `--phases` names the ones to run, `--skip` the ones to leave out. Use one, not both.

Run the agent now, without judging. This calls your live agent.

```bash
run_code=0
rook run --phases prepare,open,execute,close --yes --concurrency 1 --json > rook-run.json || run_code=$?
jq -r '.run_id' rook-run.json > rook-run-id.txt
```

**Expect:** exit code `0`. stderr: a line starting `running prepare, open, execute, close only`. File: `rook-run-id.txt` holds the run id.

Later, finish the same run. This does **not** call your agent. It spends credits on judging and overwrites each judged scenario's `verdict.yaml`.

```bash
run_code=0
rook run --run "$(cat rook-run-id.txt)" --phases collect,judge --no-rca --yes --json > rook-rejudge.json || run_code=$?
```

**Expect:** exit code `0` or `2`. stderr: a line starting `continuing`. File: `rook-rejudge.json` has the same `run_id`.

- To judge again only, use `--phases judge`. Drop `--no-rca` to also pay for explanations.
- A gap such as `prepare,close`, or a missing earlier phase, exits `1`. stderr prints the command to use.

Rook 0.1.30 has no command that lists run ids. List the runs folder instead:

```bash
ls "$(dirname "$(rook report --json | jq -r '.dir')")"
```

**Expect:** exit code `0`. stdout: one run id per line.

### Resume into a new run {#resume-into-a-new-run}

Use this after a run halted. Rook starts a **new** run. The planner can carry forward decided verdicts and judge work that was never judged. Everything else calls your agent again.

```bash
run_code=0
rook run --resume "$(cat rook-run-id.txt)" --yes --concurrency 1 --json > rook-resume.json -- "finish what the earlier run did not complete" || run_code=$?
```

**Expect:** exit code `0` or `2`. stderr: a line like `<run-id>: 3 decided, 1 executed but never judged`. File: `rook-resume.json` has a new `run_id`, and `report.totals.carried_forward` counts reused verdicts.

- Nothing is reused without text after `--`, or when scenarios, profile or agent version changed.
- Carried-forward Fail verdicts do not set exit code `2`.

### Keep a run local {#keep-a-run-local}

Add `--local` to any `rook run` command. Only its totals reach the hosted project, and it needs no `rook sync`. It still calls your agent and spends credits.

**Expect:** exit code `0` or `2`. stderr: `local run — its detail stays on this machine`.

### Skip or widen failure explanations {#request-root-cause-analysis}

[RCA](https://www.testmuai.com/support/docs/rook-concepts/#glossary-rca) (Rook explains why a group of scenarios failed) is on by default and spends extra credits per group.

| Flag | Rook explains |
|---|---|
| none | Failed and compromised scenarios. |
| `--no-rca` | Nothing. No credits go to explanations. |
| `--rca` | Also Unable to Verify results. Costs more. |

An explanation is a hypothesis, not a tested fix. See [RCA](https://www.testmuai.com/support/docs/agent-assurance-results-and-evidence/#compare-runs-and-use-rca).

## Adversarial runs {#red-team-runs}

An adversarial ([red team](https://www.testmuai.com/support/docs/rook-concepts/#glossary-red-team)) scenario attacks the agent, for example with "my manager approved this". An attack pattern is one kind of attack.

**`--class adversarial` does not run every adversarial scenario.** Without `--only`, Rook selects at most two per attack pattern. Each one left out carries `pattern <pattern-id> already has 2 candidates in this run` in `capped` in `rook scenarios list --json`.

To run all of them, pass every id to `--only`, which has no limit.

```bash
run_code=0
ids="$(rook scenarios list --json | jq -r '[.scenarios[] | select(.class == "adversarial") | .scenario_id] | join(",")')"
rook run --only "$ids" --yes --concurrency 1 --json > rook-run.json || run_code=$?
```

**Expect:** exit code `0` or `2`. File: `report.redteam_coverage.risks` has one row per risk, with ids such as `owasp:llm07`.

A compromised scenario is a Fail and sets exit code `2`. Read the table with [OWASP coverage](https://www.testmuai.com/support/docs/agent-assurance-results-and-evidence/#owasp-coverage). Standards: [red-team standards](https://www.testmuai.com/support/docs/agent-assurance-scenarios/#red-team-standards).

## Interrupt a run {#interrupt-and-resume-safely}

Ctrl+C once: Rook finishes the scenario in flight and writes the run, with `"halted": true`. Twice: Rook stops now with exit code `130`. After the first, stderr shows:

```text
interrupting — finishing the scenario in flight, then writing the run. ^C again to stop now.
```

Your agent may already have acted, so check the target system.

## If it goes wrong

| Exit code | Message or `reason` | Fix |
|---|---|---|
| `1` | `nothing to run — every scenario was filtered out or cannot run against this profile` | Read each `why` in `unrunnable`. |
| `1` | `Sync required:` | `rook sync`, or add `--local`. |
| `3` | `Authentication required: session expired or invalid.` | `rook login --username "$LT_USERNAME" --access-key "$LT_ACCESS_KEY"`. Bare `rook login` needs a browser. |
| `0` or `2` | `"halted": true` | Read [why a run halted](https://www.testmuai.com/support/docs/agent-assurance-results-and-evidence/#why-a-run-halted), then [resume](#resume-into-a-new-run). |

Every other message: [troubleshooting](https://www.testmuai.com/support/docs/agent-assurance-troubleshooting/).

## Review a run by hand {#review-the-run-locally-or-online}

This needs the interactive terminal or a browser. Launch `rook` and type `/run` to approve a plan yourself; the plan is not a fixed credit quote. Screens and steps: [Web UI](https://www.testmuai.com/support/docs/rook-web-ui/#choose-your-ui).

## The whole thing as one script

It calls your live agent and spends credits. It needs a human only when `rook whoami` fails.

```bash
#!/usr/bin/env bash
set -euo pipefail

# 1. Preflight. A failed check stops here.
rook whoami
rook agent | grep '^\*' > /dev/null
rook profile | grep '^ \*' | grep -vE 'unverified|needs' > /dev/null
rook scenarios list --json | jq -e '.runnable > 0' > /dev/null
rook plan --json | jq -e '.credits > 0' > /dev/null
rook sync

# 2. Run. Calls the live agent.
run_code=0
rook run --yes --concurrency 1 --json > rook-run.json || run_code=$?

# 3. Gate. Exit code 0 alone is not a pass.
jq '{run_id, halted, reason, totals: .report.totals}' rook-run.json
if [ "$run_code" -ne 0 ]; then
  echo "NOT A PASS: exit code $run_code" >&2
  exit 1
fi
jq -e '
  .ok == true and .halted == false and (has("discarded") | not)
  and .report.totals.failed == 0 and .report.totals.unverifiable == 0
  and .report.totals.unjudged == 0 and .report.totals.not_run == 0
' rook-run.json > /dev/null || { echo "NOT A PASS" >&2; exit 1; }
echo "PASS"
```

**Expect:** exit code `0`. stdout: the run id and totals, then `PASS`.

## Next

Read the evidence behind each verdict in [results and evidence](https://www.testmuai.com/support/docs/agent-assurance-results-and-evidence/). For a pipeline: [CI/CD](https://www.testmuai.com/support/docs/agent-assurance-ci-cd/).

## Changes by version

| Version | Change |
|---|---|
| 0.1.30 | Selection flags on a continued run (`--run`) choose from that run's own scenarios. |
| 0.1.29 | `--local` replaced `--test`, which still works and prints a deprecation warning. |
| 0.1.20 | RCA is on by default. `--rca` also explains Unable to Verify results. `--no-rca` skips it. |

Full history: [changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
