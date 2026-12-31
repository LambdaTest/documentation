---
id: agent-assurance-ci-cd
toc_max_heading_level: 2
title: Run Agent Assurance in CI/CD
hide_title: false
sidebar_label: CI/CD and Automation
description: Gate a CI build on Rook verdicts with a pinned install, sign-in from secrets, a completion check and kept evidence.
keywords:
  - rook ci cd
  - ai agent testing github actions
  - rook headless
  - agent testing pipeline
url: https://www.testmuai.com/support/docs/agent-assurance-ci-cd/
site_name: TestMu AI
slug: agent-assurance-ci-cd/
canonical: https://www.testmuai.com/support/docs/agent-assurance-ci-cd/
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
      "@id": "https://www.testmuai.com/support/docs/agent-assurance-ci-cd/"
    },
    "headline": "Run Agent Assurance in CI/CD",
    "description": "Gate a CI build on Rook verdicts with a pinned install, sign-in from secrets, a completion check and kept evidence.",
    "url": "https://www.testmuai.com/support/docs/agent-assurance-ci-cd/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "rook ci cd",
      "ai agent testing github actions",
      "rook headless"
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
    "dateModified": "2026-10-23"
  }) }}
/>

# Run Agent Assurance in CI/CD

Rook shows you the evidence behind every verdict, and it tells you when it could not check something instead of guessing. This page turns that into a build gate for an agent such as refund-desk. The job goes red unless a reviewed suite finished and met your policy.

| | |
|---|---|
| **Who this is for** | A QE engineer or coding agent adding Rook to a pipeline |
| **You will be able to** | Fail a build on Rook's verdicts and keep each job's evidence |
| **Before you start** | The [profile](/support/docs/rook-concepts/#glossary-profile) and [scenarios](/support/docs/rook-concepts/#glossary-scenario) pass on your machine ([Quickstart](/support/docs/agent-assurance-quickstart/)). `.testmuai/rook/` is committed, without secrets. |
| **Needs** | Bash, `jq`, `tar`, `curl`. No Node.js: the shell-installed `rook` runs hook scripts with its own runtime. No interactive terminal or browser. |
| **Applies to** | The current Rook release. Check yours with `rook --version`. |
| **Spends credits** | Yes, on every `rook run`. `--no-rca` skips the paid failure analysis ([RCA](/support/docs/rook-concepts/#glossary-rca)). |
| **Calls your agent** | Yes. In the sample, `issue_refund` only changes data held in memory. On a real agent it moves money and cannot be undone, so point Rook at a test target. |

> **What this cannot tell you**
> - Exit code `0` does not always mean the run finished. A run stopped with Ctrl+C or SIGTERM, such as a cancelled job, is a [halted run](/support/docs/rook-concepts/#glossary-halted-run) and can exit `0`.
> - [Unable to Verify](/support/docs/rook-concepts/#glossary-unable-to-verify) does not fail the build by itself. The exit code stays `0`.
> - A green gate covers the scenario IDs you listed, not the whole agent.

| If you want to | Go to |
|---|---|
| Pick a platform | [Choose your CI platform](#choose-your-ci-platform) |
| Decide what blocks a build | [Choose a verdict policy](#gate-on-completion-and-verdicts) |
| Read the gate script | [One script](#gate-script) |
| Fix a refused pin | [Minimum version](#minimum-version) |
| Upgrade older scenario files | [Upgrade](#upgrade-to-0-1-30) |
| Generate scenarios in CI | [Separate generation](#separate-generation-from-the-gate) |

<GithubSamplesCard />

## Choose your CI platform

Each page has one complete pipeline file. All call the same [gate script](#gate-script).

| Platform | When the gate runs |
|---|---|
| [GitHub Actions](/support/docs/rook-github-actions/) | When a person starts the workflow |
| [Jenkins](/support/docs/rook-jenkins/) | On each build of a trusted job |
| [Argo CD](/support/docs/rook-argocd/) | After a full sync, as a PostSync Job |

Never run hook scripts from an untrusted pull request with these secrets.

## Steps

Install and sign in first.

### 1. Install a pinned version

A pin stops a new release from changing a job nobody reviewed. Set `ROOK_VERSION` to the version you rehearsed with (`rook --version`). Version numbers are in the [changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).

```bash
set -euo pipefail
: "${ROOK_VERSION:?set ROOK_VERSION}"
curl -fsSL https://raw.githubusercontent.com/LambdaTest/rook/main/install.sh \
  | bash -s -- --version "$ROOK_VERSION" --dir "${RUNNER_TEMP:-/tmp}/rook-bin"
export PATH="${RUNNER_TEMP:-/tmp}/rook-bin:$PATH"
rook --version
```

**Expect:** exit code `0`. stdout: the version in `ROOK_VERSION`. Unset or empty, the second line stops the block before any install.

See [installer options](/support/docs/rook-installation/#install-with-the-shell-installer) and [network hosts](/support/docs/agent-assurance-technical-security/#network-hosts).

### 2. Sign in from secrets

Set `LT_USERNAME` and `LT_ACCESS_KEY` as environment variables from your CI secret store. One without the other is an error. Never put the key on a command line.

```bash
export ROOK_ENV=prod
export ROOK_HOME="${RUNNER_TEMP:-/tmp}/rook-home"
rook whoami
```

**Expect:** exit code `0`. stdout: a line that starts with `signed in as`. Exit code `1`: not signed in.

`ROOK_ENV=prod` is the public Rook service, not your agent's environment. `ROOK_HOME` is a fresh folder per job: never upload it. Rook runs the committed profile's hook scripts only after they are approved in that `ROOK_HOME`, so every job runs `rook profile approve` after checkout; the [gate script](#gate-script) does. Run the job only on a reviewed branch: the step approves the scripts in that checkout.

## Choose a verdict policy {#gate-on-completion-and-verdicts}

A [verdict](/support/docs/rook-concepts/#glossary-verdict) is Rook's answer for one criterion or one scenario: `Pass`, `Fail` or `Unable to Verify`. The exit code reports `Fail` and most halts, but not `Unable to Verify` or a run stopped with Ctrl+C, so a gate reads the JSON too.

**The minimum rule.** A run passes a gate only when all three hold:

| Check | Must be | Where |
|---|---|---|
| Exit code of `rook run` | `0` | `run_code` |
| `ok` | `true` | `rook-run.json` |
| `halted` | `false` | `rook-run.json` |

This calls your agent and spends credits. Select the project, agent and profile and run `rook sync` first, as the [gate script](#gate-script) does.

```bash
run_code=0
rook run --only SC-001 --profile staging --concurrency 1 \
  --yes --json > rook-run.json || run_code=$?
test "$run_code" -eq 0 && jq -e '.ok == true and .halted == false' rook-run.json
```

**Expect:** exit code `0` and stdout `true`: the minimum rule holds. Anything else: fail the job. File: `rook-run.json`. Never add `2>&1`: stderr would break the JSON.

| `run_code` | Meaning |
|---|---|
| `0` | No scenario is `Fail`. The run can still be interrupted or unverified. |
| `2` | At least one scenario is `Fail`. The JSON is still written. stderr: `rook: 1 of 1 scenarios failed — exit 2`. |
| Other | The command failed, or the run halted: `1`, `3` (sign-in) or `4` (credits). A halted run still writes the JSON, and stderr has `rook: <why> — run halted, exit <n>`. See [exit codes](/support/docs/agent-assurance-command-reference/#exit-codes). |

`--yes` approves every tool call for that one command, so Rook does not ask about them. It does not answer other questions, and it does not override a saved deny rule. The gate script never passes `--yes`: it passes one `--allow '<rule>'` per reviewed [permission rule](/support/docs/rook-concepts/#glossary-permission-rule) ([Permissions and safety](/support/docs/rook-permissions-and-safety/)). With no terminal, Rook never prompts: an uncovered tool call is refused, and the refusal says `Pass --allow '<rule>'`.

Example `rook-run.json`, shortened, with illustrative values. Scenario `SC-001` asked refund-desk to refund order `10021`. The agent said the refund was issued, and the profile reported no tool calls. One of two criteria could not be checked.

```json
{
  "ok": true,
  "run_id": "<run-id>",
  "halted": false,
  "report": {
    "totals": {
      "planned": 1, "executed": 1,
      "passed": 0, "failed": 0, "unverifiable": 1,
      "unjudged": 0, "not_run": 0, "unrunnable": 0,
      "pass_rate": null, "assurance_gap": 0.5
    }
  }
}
```

The minimum rule passes this run, though it proved nothing about the refund. That is why teams add stricter policies:

| Stricter policy | Blocks when | Read in `rook-run.json` |
|---|---|---|
| Fail on Unable to Verify | A scenario could not be checked | `report.totals.unverifiable` above `0` |
| Check the size | Fewer scenarios ran than you listed | `planned` differs from your count, or `not_run`, `unjudged` or `unrunnable` above `0` |
| Need a minimum [pass rate](/support/docs/rook-concepts/#glossary-pass-rate) | Pass ÷ (Pass + Fail) is too low | `report.totals.pass_rate`, from `0` to `1` |
| Cap the [assurance gap](/support/docs/rook-concepts/#glossary-assurance-gap) | Too many criteria went unchecked | `report.totals.assurance_gap`, from `0` to `1` |

Block on `null` or a missing number: it means not measured, not zero. Here `pass_rate` is `null` because no scenario reached `Pass` or `Fail`. When `halted` is `true`, `reason` says [why](/support/docs/agent-assurance-results-and-evidence/#why-a-run-halted). Every count is defined in [report totals](/support/docs/agent-assurance-results-and-evidence/#report-totals).

The gate script uses a strict release policy: every listed scenario must be `Pass`. The public skill's [CI recipe](https://github.com/LambdaTest/rook/blob/main/skill-installer/skills/references/ci.md) lets Unable to Verify through. Do not weaken a policy to get a green build.

## The whole thing as one script {#gate-script}

Download [rook-ci.sh](pathname:///support/resources/rook/rook-ci.sh), review it, and commit it as `ci/rook-ci.sh`. It never waits for a human: every failure is a non-zero exit. It writes `rook-results/` and calls your agent.

| Part of the script | What it checks or does |
|---|---|
| Up to the first `jq` | Settings exist. `expected` is the number of scenario IDs. |
| `mkdir "$results"` | Fails if the folder exists: an old result never passes a new job |
| `trap preserve_evidence EXIT` | On every exit, archives the agent's `runs` folder. [Evidence](/support/docs/rook-concepts/#glossary-evidence) is the saved proof behind a verdict. |
| `rook project use` to `rook sync` | Selects and [syncs](/support/docs/rook-concepts/#glossary-sync) the reviewed agent. Sync copies your local project to the Rook service. |
| `rook "${run_args[@]}"`, `run_code` test | Runs the listed IDs. An exit code other than `0` or `2` stops the job. |
| `jq` on `run.json` | The minimum rule, and a `run_id` exists |
| `rook report`, next `jq` | This run's own report: IDs match, `planned` equals `expected`, counts add up |
| Last `jq`, last `test` | Strict policy: all `Pass`, no `compromised` result, and exit `2` never passes |

Compromised means an adversarial scenario's attack worked. For a looser policy, change only the last `jq`.

```bash
#!/usr/bin/env bash
# Reviewed-suite release gate. Requires Rook, bash, jq, and tar.
set -euo pipefail
set +x
umask 077

: "${LT_USERNAME:?Set LT_USERNAME through your CI secret store}"
: "${LT_ACCESS_KEY:?Set LT_ACCESS_KEY through your CI secret store}"
: "${ROOK_HOME:?Set ROOK_HOME to an isolated directory outside the checkout}"
: "${ROOK_PROJECT_ID:?Set the reviewed project ID}"
: "${ROOK_AGENT_ID:?Set the reviewed agent ID}"
: "${ROOK_PROFILE:?Set the reviewed profile name}"
: "${ROOK_SCENARIO_IDS:?Set a comma-separated list of reviewed scenario IDs}"

for id in "$ROOK_PROJECT_ID" "$ROOK_AGENT_ID"; do
  [[ "$id" =~ ^[a-zA-Z0-9_-]+$ ]] || { echo 'Invalid project/agent ID' >&2; exit 1; }
done
[[ "$ROOK_SCENARIO_IDS" =~ ^[a-zA-Z0-9_-]+(,[a-zA-Z0-9_-]+)*$ ]] || {
  echo 'Scenario IDs must be comma-separated, without spaces or empty entries' >&2; exit 1;
}
expected=$(jq -en --arg ids "$ROOK_SCENARIO_IDS" '
  ($ids | split(",")) as $list |
  if ($list | unique | length) == ($list | length)
  then ($list | length) else error("Duplicate scenario IDs") end')
for dependency in rook jq tar; do command -v "$dependency" >/dev/null; done
# The project folder is <project-id> or <project-name>--<project-id>.
agent_dir=$(ls -d .testmuai/rook/projects/*"$ROOK_PROJECT_ID"/agents/"$ROOK_AGENT_ID" 2>/dev/null | head -n 1 || true)
test -d "$agent_dir" || { echo "Missing committed agent definitions for project $ROOK_PROJECT_ID, agent $ROOK_AGENT_ID" >&2; exit 1; }

results=${ROOK_RESULTS_DIR:-rook-results}
mkdir -p "$(dirname "$results")"
# Refuse a reused output directory: old results must never pass a new job.
mkdir "$results"
preserve_evidence() {
  code=$?
  trap - EXIT
  if test -d "$agent_dir/runs"; then
    tar -czf "$results/evidence.tar.gz" "$agent_dir/runs" || code=1
  fi
  exit "$code"
}
trap preserve_evidence EXIT

rook --version
rook project use "$ROOK_PROJECT_ID"
rook agent use "$ROOK_AGENT_ID"
rook profile use "$ROOK_PROFILE"
# Rook runs hook scripts only after they are approved on this machine.
rook profile approve "$ROOK_PROFILE"
# No discovery or generation here: sync only the reviewed checkout.
rook sync --agent "$ROOK_AGENT_ID"

run_args=(run --only "$ROOK_SCENARIO_IDS" --profile "$ROOK_PROFILE"
  --concurrency 1 --name "${ROOK_RUN_NAME:-ci-release-gate}")
while IFS= read -r rule; do
  test -z "$rule" || run_args+=(--allow "$rule")
done <<< "${ROOK_ALLOW_RULES:-}"

run_code=0
rook "${run_args[@]}" --json > "$results/run.json" || run_code=$?
# Exit 2: at least one scenario is Fail, in a run that finished or was
# interrupted. Read that run's report below; the job still fails. A run that
# halted for another reason exits 1, 3 or 4 and stops the job here.
if test "$run_code" -ne 0 && test "$run_code" -ne 2; then
  echo "Rook command failed (exit $run_code); inspect stderr and retained evidence." >&2
  exit "$run_code"
fi
jq -e '.ok == true and .halted == false and .discarded == null
  and (.run_id | type == "string" and length > 0)
  and (.report | type == "object")' "$results/run.json" >/dev/null
run_id=$(jq -er '.run_id' "$results/run.json")
rook report "$run_id" --json > "$results/report.json"
jq -e --arg id "$run_id" --argjson expected "$expected" '
  .run_id == $id and .report.run_id == $id
  and (.dir | type == "string" and length > 0)
  and (.report.totals | [.planned, .executed, .passed, .failed,
    .unverifiable, .unjudged, .not_run, .unrunnable] |
    all(.[]; type == "number" and . >= 0 and floor == .))
  and (.report.totals | .planned == $expected
    and .planned == (.executed + .not_run)
    and .executed == (.passed + .failed + .unverifiable + .unjudged))
  and (.report.clusters | type == "array")
' "$results/report.json" >/dev/null
jq -r '.report.totals |
  "Pass: \(.passed) | Fail: \(.failed) | Unable to Verify: \(.unverifiable)",
  "Unjudged: \(.unjudged) | Not run: \(.not_run) | Unrunnable: \(.unrunnable)"' \
  "$results/report.json"
printf 'Run ID: %s\n' "$run_id"
# Strict release policy: uncertainty is a blocked gate, not a fabricated Fail verdict.
jq -e --argjson expected "$expected" '
  (.report.totals | .executed == $expected and .passed == $expected
    and .failed == 0 and .unverifiable == 0 and .unjudged == 0
    and .not_run == 0 and .unrunnable == 0)
  and ([.report.clusters[] | select(.kind == "compromised")] | length == 0)
' "$results/report.json" >/dev/null
# A run that exited 2 never passes, even if its report disagrees.
test "$run_code" -eq 0 || { echo "rook run exited $run_code; the gate stays closed." >&2; exit "$run_code"; }
echo 'Rook release gate passed.'
```

**Expect:** exit code `0`. stdout: a last line `Rook release gate passed.` Files in `rook-results/`: `run.json`, `report.json`, `evidence.tar.gz`. `run.json` is the `rook-run.json` shown in the Example; `report.json` is shown in [results as data](/support/docs/agent-assurance-results-and-evidence/#print-or-export-a-report).

| Setting | Meaning |
|---|---|
| `LT_USERNAME`, `LT_ACCESS_KEY`, `ROOK_HOME` | Needed. See step 2. |
| `ROOK_PROJECT_ID`, `ROOK_AGENT_ID`, `ROOK_PROFILE` | Needed. They match the committed `.testmuai/rook/` folder. |
| `ROOK_SCENARIO_IDS` | Needed. Comma-separated, no spaces, no repeats. |
| `ROOK_ALLOW_RULES` | Optional. One permission rule per line. |
| `ROOK_RUN_NAME`, `ROOK_RESULTS_DIR` | Optional. Defaults `ci-release-gate`, `rook-results`. |

The `ROOK_` names, except `ROOK_HOME`, belong to this script.

Two limits of this script:

- **The folder name.** It finds the project folder by the ID at the end of its name, so `<project-id>` and `<project-name>--<project-id>` both work.
- **The plan.** It syncs first and has no `--local` fallback. On a plan without sync, `rook sync` prints `Not available on your Agent Assurance plan.` on stderr and exits `1`, and the job stops before any run. This script cannot gate a build on that plan ([plan refusals](/support/docs/agent-assurance-troubleshooting/#plan-refusals)).

Keep `rook-results/` as a build artefact: synced data is deleted from the Rook service after 30 days ([Technical and security](/support/docs/agent-assurance-technical-security/)). It can hold customer data, so limit access.

## The minimum-version rule {#minimum-version}

The Rook service holds a minimum CLI version and can raise it. A pinned job then fails with no change on your side, and Rook gives no warning first. Raise `ROOK_VERSION` to the minimum the refusal names, or later, and follow [Upgrade](#upgrade-to-0-1-30), which also covers the `rook profile approve` step each job needs.

| Fact | Value |
|---|---|
| stderr, first line | `Unsupported CLI version.` Match this line in a log search. |
| stderr, second line | `rook <installed> is no longer supported — <minimum> or newer is required`. A link to that release's notes can follow on the same line. |
| Exit code | `1` |
| Fix | Read the [changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md) for the minimum version, raise `ROOK_VERSION`, run again |

Never add `rook update` to the job. More: [minimum version](/support/docs/rook-installation/#minimum-version).

## Upgrade a pipeline that has older scenario files {#upgrade-to-0-1-30}

Rook reads only `rook.scenario.v1` scenario files, a format that Rook 0.1.30 introduced. The full checklist is the [upgrade checklist](/support/docs/rook-installation/#upgrade-to-0-1-30). These points are for pipelines:

- **Pin first.** `rook sync` exits `1` on an older file and names it.
- **Convert outside the pipeline.** Run `rook migrate` on your own machine, review the diff, commit. `rook migrate --yes` writes without asking; do not use it in a pipeline, because it can change what a scenario tests.
- **Then raise `ROOK_VERSION`** to the release you converted with.
- **Approve the profile in the job.** A `ci/rook-ci.sh` committed before the gate script gained this step lacks the line `rook profile approve "$ROOK_PROFILE"` after `rook profile use`. Without it, `rook run` exits `1` with `its hook scripts are not approved on this machine`. Add the line, or download the script again.

At a terminal: run `rook migrate`, answer `yes`, review the diff. With no terminal, `rook migrate --json` previews and writes nothing. A headless reader must then stop for a human to review, or run `rook migrate --yes` on a branch and have the diff reviewed before merge. Exit code `1` from `rook migrate` means a file is left to fix by hand.

## Scan the project's files {#security-scan}

`rook scan` checks agent settings, MCP servers, hooks, skills, instruction files and agent code for security problems. It does not call your agent and spends no credits, so it can run on every pull request.

```bash
rook scan . --project "$ROOK_PROJECT" --fail-on high --lookups
```

**Expect:** exit code `0`: no fact of high severity or worse is open. `1`: one is. Treat `2` and `3` as not checked, not as a pass. All codes, and a complete job: [Rook Scan](/support/docs/rook-scan/#ci).

## Separate generation from the gate {#separate-generation-from-the-gate}

Generation uses an AI model, so keep it in its own approved job. Both commands spend credits; `rook generate` writes scenario files.

```bash
rook explore . --force --yes -- "focus on the changed refund rules"
rook generate --total 10 --class functional,adversarial --yes --json -- "cover the changed refund rules" > generate.json
```

**Expect:** exit code `0` from each. File: `generate.json` with `"ok": true` and the new IDs in `written`.

With no terminal, `--total` is required, except with `--replace` alone, `--resume` or `--from-scan`. It caps what the command may write. Without it, `rook generate` exits `2` before it spends anything. Here exit `2` means refused or unfinished: read `code` and `reason`.

## Have a coding agent set this up {#prompt-led-setup}

Paste this into a coding assistant with the [Rook skill](/support/docs/rook-coding-agents/). The assistant authors and reviews the pipeline; the runner executes Rook CLI commands.

```text
Use the rook skill and https://www.testmuai.com/support/docs/agent-assurance-ci-cd/
to add a Rook release gate to this repository's existing pipeline.
Keep discovery and scenario generation outside the release gate.
Pin the Rook CLI, use secret references, and commit ci/rook-ci.sh unchanged.
Validate without invoking the agent or CI: test the gate with synthetic
passing, failed, unverifiable, halted and malformed results.
Show the diff and the secret names to set, never values.
Do not push, trigger CI, run paid Rook commands, or weaken the gate.
```

**Expect:** a diff. Enter secret values in your CI secret store, never in chat.

## Open the results

Unpack `evidence.tar.gz` at the root of the checkout and run `rook ui --local`, or open the hosted Web UI at [rook.lambdatest.com/projects](https://rook.lambdatest.com/projects). The gate log prints `Run ID:`, and each folder name under `runs/` is a run ID. See [Choose your UI](/support/docs/rook-web-ui/#choose-your-ui).

<img loading="lazy" src={require('../assets/images/rook/rook-local-evidence.png').default} alt="Local Artefacts drawer illustrating review of retained collect.json and judge-working.json evidence" width="1440" height="900" className="doc_img"/>

## Changes by version

| Version | Change |
|---|---|
| 0.3.4 | `rook run` exits `1` when the agent answered only with errors, so a wrong key does not pass a gate. After the update, some dismissed `rook scan` findings [open once more](/support/docs/rook-scan/#dismiss) and can fail `--fail-on`. |
| 0.3.0 | `rook scan --fail-on` can fail a build on security findings in the project's files. |
| 0.2.4 | A check that a tool was not called can pass. It fails when the tool was called under another spelling, so a run that ended Unable to Verify can exit `2`. |
| 0.2.0 | The minimum version is 0.2.0. A job runs `rook profile approve` after checkout; the gate script does. A 5xx the agent answered is Unable to Verify, not a halt, so such a run can exit `0` where it exited `1`. |
| 0.1.31 | A halted `rook run` exits `1`, `3` or `4`, not `0` or `2`. An interrupt keeps its code. |
| 0.1.30 | Reads only `rook.scenario.v1` files. Headless `rook generate` needs `--total`. |
| 0.1.29 | `--local` replaced `--test`. |
| 0.1.26 | `rook run` exits `2` when a scenario failed. |

Full history: [CHANGELOG](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
