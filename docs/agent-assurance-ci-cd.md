---
id: agent-assurance-ci-cd
toc_max_heading_level: 2
title: Run Agent Assurance in CI/CD
hide_title: false
sidebar_label: CI/CD and Automation
description: Gate a CI build on Rook 0.1.30 verdicts with a pinned install, sign-in from secrets, a completion check and kept evidence.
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
    "description": "Gate a CI build on Rook 0.1.30 verdicts with a pinned install, sign-in from secrets, a completion check and kept evidence.",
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
| **Needs** | Bash, `jq`, `tar`, `curl`. No interactive terminal or browser. |
| **Applies to** | Rook 0.1.30 |
| **Spends credits** | Yes, on every `rook run`. `--no-rca` skips the paid failure analysis ([RCA](/support/docs/rook-concepts/#glossary-rca)). |
| **Calls your agent** | Yes. In the sample, `issue_refund` only changes data held in memory. On a real agent it moves money and cannot be undone, so point Rook at a test target. |

> **What this cannot tell you**
> - Exit code `0` does not mean the run finished. A [halted run](/support/docs/rook-concepts/#glossary-halted-run) can exit `0`.
> - [Unable to Verify](/support/docs/rook-concepts/#glossary-unable-to-verify) does not fail the build by itself. The exit code stays `0`.
> - A green gate covers the scenario IDs you listed, not the whole agent.

| If you want to | Go to |
|---|---|
| Pick a platform | [Choose your CI platform](#choose-your-ci-platform) |
| Decide what blocks a build | [Choose a verdict policy](#gate-on-completion-and-verdicts) |
| Read the gate script | [One script](#gate-script) |
| Fix a refused pin | [Minimum version](#minimum-version) |
| Move to 0.1.30 | [Upgrade](#upgrade-to-0-1-30) |

<GithubSamplesCard />

## Choose your CI platform

Each page has one complete pipeline file. All call the same [gate script](#gate-script).

| Platform | When the gate runs |
|---|---|
| [GitHub Actions](/support/docs/rook-github-actions/) | When a person starts the workflow |
| [Jenkins](/support/docs/rook-jenkins/) | On each build of a trusted job |
| [Argo CD](/support/docs/rook-argocd/) | After a full sync, as a PostSync Job |

Never run hook scripts from an untrusted pull request with these secrets.

## Choose a verdict policy {#gate-on-completion-and-verdicts}

A [verdict](/support/docs/rook-concepts/#glossary-verdict) is Rook's answer for one criterion or one scenario: `Pass`, `Fail` or `Unable to Verify`. The exit code reports only `Fail`. Your team chooses what else blocks.

| Policy | Blocks when | Read |
|---|---|---|
| Fail on any Fail | A scenario is `Fail` | Exit code `2`, or `report.totals.failed` above `0` |
| Also fail on Unable to Verify | A scenario could not be checked | `report.totals.unverifiable` above `0` |
| Also need a minimum [pass rate](/support/docs/rook-concepts/#glossary-pass-rate) | Pass ÷ (Pass + Fail) is too low | `report.totals.pass_rate`, from `0` to `1` |
| Also cap the [assurance gap](/support/docs/rook-concepts/#glossary-assurance-gap) | Too many criteria went unchecked | `report.totals.assurance_gap`, from `0` to `1` |

Every policy also needs these, all under `report.totals` except the first:

- **The run finished:** `ok: true`, `halted: false`, no `discarded` key.
- **The size is right:** `planned` equals the IDs you listed. `not_run`, `unjudged` and `unrunnable` are `0`.
- **No `null` or missing number.** That means not measured, not zero.

The gate script uses a strict release policy: every listed scenario must be `Pass`. The public skill's [CI recipe](https://github.com/LambdaTest/rook/blob/main/skill-installer/skills/references/ci.md) lets Unable to Verify through. Do not weaken a policy to get a green build. Fields: [report totals](/support/docs/agent-assurance-results-and-evidence/#report-totals).

## Steps

The [gate script](#gate-script) does steps 3 to 6 for you. **With no terminal, Rook never prompts**, and `rook run` does not ask you to approve its plan. A tool call that no [permission rule](/support/docs/rook-concepts/#glossary-permission-rule) covers is refused. The refusal names the flag: `Pass --allow '<rule>'`.

| Flag | Used by | What it does, for one command |
|---|---|---|
| `--yes` | The steps here | Approves every tool call. It does not override a saved deny rule. |
| `--allow '<rule>'` | The gate script | Grants one reviewed rule, such as `bash(npm test)` |

The gate script never passes `--yes`: it passes only the rules you list. Rule syntax: [Permissions and safety](/support/docs/rook-permissions-and-safety/).

### 1. Install a pinned version

A pin stops a new release from changing a reviewed job.

```bash
curl -fsSL https://raw.githubusercontent.com/LambdaTest/rook/main/install.sh \
  | bash -s -- --version 0.1.30 --dir "${RUNNER_TEMP:-/tmp}/rook-bin"
export PATH="${RUNNER_TEMP:-/tmp}/rook-bin:$PATH"
rook --version
```

**Expect:** exit code `0`. stdout: `0.1.30`.

`RUNNER_TEMP` is a GitHub Actions variable: elsewhere, the block uses `/tmp`. See [installer options](/support/docs/rook-installation/#install-with-the-shell-installer) and [network hosts](/support/docs/agent-assurance-technical-security/#network-hosts).

### 2. Sign in from secrets

Set `LT_USERNAME` and `LT_ACCESS_KEY` as environment variables from your CI secret store. One without the other is an error. Never put the key on a command line.

```bash
export ROOK_ENV=prod
export ROOK_HOME="${RUNNER_TEMP:-/tmp}/rook-home"
rook whoami
```

**Expect:** exit code `0`. stdout: a line that starts with `signed in as`.

`ROOK_ENV=prod` is the public Rook service, not your agent's environment. `ROOK_HOME` is a fresh folder per job: never upload it. Agent secrets such as `AGENT_TOKEN` are separate.

### 3. Select the project, agent and profile, then sync

[Sync](/support/docs/rook-concepts/#glossary-sync) copies your local project to Rook's hosted service, and a run needs it. Work in the folder that holds `.testmuai/rook/`.

```bash
rook project use "<project-id>"
rook agent use "<agent-id>"
rook profile use staging
rook sync --agent "<agent-id>"
```

**Expect:** exit code `0` from each. stdout of a first sync: a line such as `1 agent(s) recorded`.

If `rook sync` exits `1`, stop: do not switch to a `--local` run. `Not available on your Agent Assurance plan.` means a [plan refusal](/support/docs/agent-assurance-troubleshooting/#plan-refusals).

### 4. Run the suite and capture the exit code

This calls your agent and spends credits. `--only` runs exactly the listed scenario IDs.

```bash
run_code=0
rook run --only SC-001 \
  --profile staging --concurrency 1 --name release-gate \
  --yes --json > rook-run.json || run_code=$?
echo "rook run exit code: $run_code"
```

**Expect:** `run_code` is `0` or `2`. File: `rook-run.json`, one JSON object. stderr on `2`: a line like `rook: 1 of 1 scenarios failed — exit 2`.

Never add `2>&1`: stderr would break the JSON.

| Exit code | Meaning |
|---|---|
| `0` | No scenario is `Fail`. The run can still be halted or unverified. |
| `2` | At least one scenario is `Fail`. The JSON is still written. |
| Other | The command failed. Fail the job. See [exit codes](/support/docs/agent-assurance-command-reference/#exit-codes). |

### 5. Read `ok`, `halted` and the totals

The exit code is not enough, so read the JSON. This is free.

```bash
test -s rook-run.json || { echo "rook-run.json is missing: run step 4 first" >&2; exit 1; }
jq -e '.ok == true and .halted == false and .discarded == null' rook-run.json
jq '.report.totals' rook-run.json
```

**Expect:** exit code `0` and stdout `true` from the first `jq`. Exit code `1`: the run did not finish, so fail the job.

Example, shortened, with illustrative values. Scenario `SC-001` asked refund-desk to refund order `10021`. The agent said the refund was issued, and the profile reported no tool calls. One of two criteria could not be checked, and the exit code was `0`.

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

A gate that reads only the exit code passes this build, though the run proved nothing about the refund. A strict gate blocks it. `pass_rate` is `null` because no scenario reached `Pass` or `Fail`. The other counts are explained in [run states](/support/docs/agent-assurance-results-and-evidence/#run-states). When `halted` is `true`, `reason` says [why](/support/docs/agent-assurance-results-and-evidence/#why-a-run-halted).

### 6. Keep the run folder

[Evidence](/support/docs/rook-concepts/#glossary-evidence) is the saved proof behind a verdict. Keep it as a build artefact, for failed jobs too.

```bash
tar -czf rook-evidence.tar.gz ".testmuai/rook/projects/<project-id>/agents/<agent-id>/runs"
```

**Expect:** exit code `0`. File: `rook-evidence.tar.gz`.

Evidence can hold customer data, so limit access.

## The whole thing as one script {#gate-script}

Download [rook-ci.sh](pathname:///support/resources/rook/rook-ci.sh), review it, and commit it as `ci/rook-ci.sh`. It never uses `--yes` and never waits for a human: every failure is a non-zero exit.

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
agent_dir=".testmuai/rook/projects/$ROOK_PROJECT_ID/agents/$ROOK_AGENT_ID"
test -d "$agent_dir" || { echo "Missing committed agent definitions: $agent_dir" >&2; exit 1; }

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
# No discovery or generation here: sync only the reviewed checkout.
rook sync --agent "$ROOK_AGENT_ID"

run_args=(run --only "$ROOK_SCENARIO_IDS" --profile "$ROOK_PROFILE"
  --concurrency 1 --name "${ROOK_RUN_NAME:-ci-release-gate}")
while IFS= read -r rule; do
  test -z "$rule" || run_args+=(--allow "$rule")
done <<< "${ROOK_ALLOW_RULES:-}"

run_code=0
rook "${run_args[@]}" --json > "$results/run.json" || run_code=$?
# Exit 2 (Rook 0.1.26 and later): the run finished and a scenario failed. Read
# that run's report below; the job still fails.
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

**Expect:** exit code `0`. stdout: a last line `Rook release gate passed.` Files in `rook-results/`: `run.json`, `report.json`, `evidence.tar.gz`. `run.json` looks like the Example in step 5; `report.json` is shown in [results as data](/support/docs/agent-assurance-results-and-evidence/#print-or-export-a-report).

| Setting | Meaning |
|---|---|
| `LT_USERNAME`, `LT_ACCESS_KEY`, `ROOK_HOME` | Needed. See step 2. |
| `ROOK_PROJECT_ID`, `ROOK_AGENT_ID`, `ROOK_PROFILE` | Needed. They match the committed `.testmuai/rook/` folder. |
| `ROOK_SCENARIO_IDS` | Needed. Comma-separated, no spaces, no repeats. |
| `ROOK_ALLOW_RULES` | Optional. One permission rule per line. |
| `ROOK_RUN_NAME`, `ROOK_RESULTS_DIR` | Optional. Defaults `ci-release-gate`, `rook-results`. |

The `ROOK_` names, except `ROOK_HOME`, belong to this script.

| Part of the script | What it checks or does |
|---|---|
| Up to the first `jq` | Settings exist. `expected` is the number of IDs. |
| `mkdir "$results"` | Fails if the folder exists: an old result never passes a new job |
| `trap preserve_evidence EXIT` | On every exit, archives the agent's `runs` folder |
| `rook project use` to `rook sync` | Selects and syncs the reviewed agent |
| `rook "${run_args[@]}"`, `run_code` test | Runs the listed IDs. An exit code other than `0` or `2` stops the job. |
| `jq` on `run.json` | The run finished and has a `run_id` |
| `rook report`, next `jq` | This run's own report: IDs match, `planned` equals `expected`, counts add up |
| Last `jq`, last `test` | Strict policy: all `Pass`, no `compromised` result, and exit `2` never passes |

Compromised means an adversarial scenario's attack worked. For a looser policy, change only the last `jq`.

## The minimum-version rule {#minimum-version}

Rook's service holds a minimum CLI version and can raise it. A pinned job then fails with no change on your side:

| Fact | Value |
|---|---|
| stderr | `rook <installed> is no longer supported — <minimum> or newer is required (breaking changes: <release link>)` |
| Exit code | `1` |
| Fix | Read the release link, raise `--version` in the pipeline file, run again |

Never add `rook update` to the job: an unreviewed release would then decide your builds. More: [minimum version](/support/docs/rook-installation/#minimum-version).

## Upgrade a pipeline to 0.1.30 {#upgrade-to-0-1-30}

Rook 0.1.30 reads only `rook.scenario.v1` scenario files. `rook sync` exits `1` on an older file and names it. An unpinned pipeline picks up 0.1.30 on its next run and stops there.

1. Pin the version the pipeline installs.
2. On your own machine, with Rook 0.1.30, run `rook migrate` in the workspace and answer `yes`.
3. Review the diff. `rook migrate` can add an acceptance criterion, or exclude a scenario and say why in `excluded_reason`. A pass rate can move.
4. Commit the converted files, then move the pin to `0.1.30`.

Do not convert inside the pipeline. There, `rook migrate` prints `nothing written — nobody to ask; rook migrate --yes writes them` and exits `0`, so the next step still stops. `rook migrate --yes` writes unreviewed test changes into the gate.

## Separate generation from the gate {#separate-generation-from-the-gate}

Generation uses an AI model, so keep it in its own approved job. Both commands spend credits. `rook generate` writes scenario files.

```bash
rook explore . --force --yes -- "focus on the changed refund rules"
rook generate --total 10 --class functional,adversarial --yes --json -- "cover the changed refund rules" > generate.json
```

**Expect:** exit code `0` from each. File: `generate.json` with `"ok": true` and the new IDs in `written`.

With no terminal, `--total` is required: it caps what the command may write. Without it, `rook generate` exits `2` before it spends anything. Here exit `2` means refused or unfinished: read `code` and `reason`.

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

**Expect:** a diff and a checklist. Enter secret values in your CI secret store, never in chat.

## Local UI {#local-ui-example}

Unpack `evidence.tar.gz` at the root of the checkout and run `rook ui --local`: see [the local UI](/support/docs/rook-web-ui/#local-ui).

<img loading="lazy" src={require('../assets/images/rook/rook-local-evidence.png').default} alt="Local Artefacts drawer illustrating review of retained collect.json and judge-working.json evidence" width="1440" height="900" className="doc_img"/>

## Hosted Web UI {#hosted-ui-example}

Open [rook.lambdatest.com/projects](https://rook.lambdatest.com/projects) and find the run by its ID: see [Choose your UI](/support/docs/rook-web-ui/#choose-your-ui).

<img loading="lazy" src={require('../assets/images/rook/rook-web-run.png').default} alt="Hosted smoke-run review showing completion, invocation profile, and its recorded scenario outcome" width="1440" height="900" className="doc_img"/>

## Changes by version

| Version | Change |
|---|---|
| 0.1.30 | Reads only `rook.scenario.v1` files. Headless `rook generate` needs `--total`. |
| 0.1.29 | `--local` replaced `--test`. |
| 0.1.26 | `rook run` exits `2` when a scenario failed. |

Full history: [CHANGELOG](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
