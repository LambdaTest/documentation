# Run Agent Assurance in CI/CD

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Use CI only after the same agent, profile, and scenarios work locally. Commit reviewed definitions and hook scripts; keep model-driven discovery and generation separate from the release gate.

This recipe targets **Rook 0.1.30**. It runs an explicit suite, preserves evidence, and checks completion and verdict counts instead of interpreting a successful CLI process as a successful agent test.

## Set Up CI/CD Through Prompts {#prompt-led-setup}

If you use the [Rook skill in a coding assistant](https://www.testmuai.com/support/docs/rook-coding-agents/), describe the outcome in chat. You do not need to type each Rook command below. **The assistant authors and reviews the pipeline; the runner executes Rook CLI commands.** Installing a skill alone does not create a CI job or give the assistant access to your CI account.

### 1. Establish the Inputs

```text
Use the rook skill to inspect this repository and plan CI/CD for its AI agent.
Identify the existing CI platform, Rook project and agent, invocation profile,
reviewed scenarios, required environment-variable names, and target side effects.
Ask me for missing choices. Confirm whether the result should be shared or local,
the verdict policy, tool grants, and credit use. Do not run tests or change files.
```

Expect a concrete setup checklist. Have a reachable test target and a locally rehearsed suite before enabling unattended execution. Supply secret **names** in chat; enter values through your CI secret manager.

### 2. Request the Pipeline

```text
Use the rook skill and this CI/CD guide to prepare the integration for the
platform we selected. Reuse the reviewed suite and adapt the existing pipeline.
Keep discovery and scenario generation outside the release gate.
Pin the public Rook CLI, isolate its home state, use secret references, and run
only the exact approved scenario IDs with the reviewed profile and tool grants.
Use the strict release policy described here: every selected scenario must pass.
Check completion, current-run identity, and required report fields, not just
process exit. Preserve evidence even on failure without making the job green.
Show the proposed files and configuration checklist. Do not push, trigger CI,
deploy, or run paid Rook operations.
```

The platform guides below provide complete prompts and reference files for GitHub Actions, Jenkins, and Argo CD. The public skill provides Rook's headless/evidence contract; platform configuration must also follow the platform's own documentation.

### 3. Review, Validate, and Enable Deliberately

```text
Validate the proposed integration locally without invoking the agent or CI.
Check syntax and exercise the gate with synthetic passing, failed, unverifiable,
incomplete, and malformed results. Check that secret values are never printed
or archived and that evidence survives a failed gate.
Show the diff, validation results, and the platform configuration I must finish.
Do not weaken the policy or claim the integration was tested live.
```

Review the changed files and finish protected-environment, credentials, networking, and retention setup. Then explicitly approve the first workflow/build/deployment check using your platform's normal controls. The assistant cannot bypass those requirements, and enabling retries can cause additional paid target calls.

## Maintain and Investigate CI/CD Through Prompts {#guided-ci-actions}

These follow-ups apply after the initial setup. Give the assistant the relevant repository revision and trusted job artifacts; never paste secret values.

| Task | Prompt to send | Review before acting |
| --- | --- | --- |
| Add Rook to an existing pipeline | “Use the rook skill to add the reviewed assurance suite without replacing existing build or deployment stages. Show the diff and preserve current permissions, approvals, and artifact controls. Do not push or trigger it.” | Correct placement and platform-specific failure behavior; Argo CD PostSync does not roll back a deployment. |
| Change the test selection | “Use Rook's saved scenarios to propose the new exact suite for this gate. Explain changed coverage, side effects, and credits. Update configuration only after I confirm; do not execute it.” | Selected IDs and expected count must agree; never shrink the suite to hide a failing scenario. |
| Refresh generated coverage | “Use the rook skill to propose a separately approved discovery and generation task for the changed agent. Show the scenario/profile diff before proposing a gate change.” | Model-backed generation can spend credits. Rehearse and review new definitions before adopting them. |
| Investigate a failed job | “Use the rook skill to read this attempt's saved run/report/verdict files. Separate setup errors, incomplete execution, Fail, Unable to Verify, and compromised results. Cite evidence and propose a next step; do not retry or start paid RCA.” | Match the current run ID. An older successful report must not make this job pass. |
| Review a verdict policy | “Explain the current gate policy and how it treats missing or unverifiable evidence. Propose a policy change only for review; do not reclassify verdicts or edit the gate yet.” | The strict release gate here differs from the public skill's more permissive general CI example. |
| Upgrade the runner's CLI | “Compare the pinned Rook release with the public release notes. Propose an update with compatibility checks for the output fields the gate requires. Do not change the pin or run paid probes until approved.” | Update the reviewed examples and validate their contract together; a newer version is not automatically compatible. |
| Review results visually | “Use the rook skill to inspect the trusted evidence archive, restore it to an isolated workspace after checking its paths, and open the local UI. If uploaded, help locate the same run online. Do not rerun tests to get a link.” | Keep the project/agent/run hierarchy intact, match IDs, and control access to sensitive evidence. |

The command sections later on this page explain **what the assistant automates and what the runner executes**. Keep them as implementation references; they are not additional chat instructions.

## Choose Your CI/CD Platform

| Platform | What the dedicated guide provides |
| --- | --- |
| [GitHub Actions](https://www.testmuai.com/support/docs/rook-github-actions/) | A protected-environment workflow, secret configuration, and evidence upload after success or failure. |
| [Jenkins](https://www.testmuai.com/support/docs/rook-jenkins/) | A declarative Jenkinsfile with scoped credentials, isolated Rook state, and archived results. |
| [Argo CD](https://www.testmuai.com/support/docs/rook-argocd/) | A PostSync Kubernetes Job, a reviewed-suite image, secret references, and persistent evidence. |

These guides share a downloadable [reviewed-suite gate script](/support/resources/rook/rook-ci.sh), which you review and commit as `ci/rook-ci.sh` in your agent repository. It calls the CLI directly; a coding-agent skill is not required on the runner. For interactive authoring, use the [coding-agent setup guides](https://www.testmuai.com/support/docs/rook-coding-agents/).

### Choose a Verdict Policy Deliberately

The dedicated platform examples use a **strict release gate**: every explicitly selected scenario must pass, and missing evidence, Unable to Verify, incomplete work, or compromised results block the job. Blocking the job does not relabel an Unable to Verify verdict as Fail.

The [public skill's general CI recipe](https://github.com/LambdaTest/rook/blob/main/skill-installer/skills/references/ci.md) is more permissive: it reports Unable to Verify and unrunnable gaps without failing on those outcomes alone. Choose and review the policy for your application; do not silently switch policies to get a green build. All versions must check completion, use the current run ID, preserve evidence, and reject malformed or missing result fields.

## Prepare a Reviewed Suite

1. Select the correct environment, project, and agent.
2. Explore, author a profile, generate scenarios, and prove one safe run locally. If the scenarios were written before 0.1.30, run rook migrate first and commit the converted files: 0.1.30 reads only rook.scenario.v1 files, and rook sync and rook run stop on any other.
3. Review the profile hooks and every selected scenario, including their live side effects.
4. Commit the project definition, scenarios, profiles, and scripts without secrets.
5. Provide isolated fixtures and a reachable staging target on the runner.
6. Sync the reviewed tree before a normal timeline run.
7. Confirm that your organization's Agent Assurance plan includes Rook cloud. Since 0.1.13, sync and recording runs on Rook cloud are refused with upgrade_plan on a plan without it, such as Starter; see [plan refusals](https://www.testmuai.com/support/docs/agent-assurance-troubleshooting/#plan-refusals).

Do not run untrusted pull-request hook scripts with repository secrets. Use a reviewed branch and a protected CI environment. Restrict access to self-hosted runners.

## Install a Pinned Public Release

```bash
curl -fsSL https://raw.githubusercontent.com/LambdaTest/rook/main/install.sh \
  | bash -s -- --version 0.1.30 --dir "$RUNNER_TEMP/rook-bin"
export PATH="$RUNNER_TEMP/rook-bin:$PATH"
rook --version
```

RUNNER_TEMP is a GitHub Actions runner variable. On another CI platform, substitute its job-specific temporary directory. The installer uses public releases and verifies their SHA-256 checksums; no source-repository token is required.

See [release notes](https://github.com/LambdaTest/rook/releases/tag/v0.1.30) before changing the pin. Before a job uses 0.1.30, convert the reviewed scenario files with rook migrate and commit them; an older file stops rook sync with exit 1 and a message that names it.

A runner behind an egress allowlist must reach the Rook hosts listed in [Network Hosts](https://www.testmuai.com/support/docs/agent-assurance-technical-security/#network-hosts), plus GitHub release assets for the installer.

### Upgrade a Pipeline to 0.1.30 {#upgrade-to-0-1-30}

Rook 0.1.30 reads only `rook.scenario.v1` scenario files. A pipeline that installs Rook without a pinned version picks up 0.1.30 on its next run and stops at `rook sync` or `rook run` until the scenario files are converted. Upgrade in this order:

1. Pin the Rook version the pipeline installs, so a new release cannot change a job you did not review.
2. On your own machine, with Rook 0.1.30, run `rook migrate` in the agent workspace and answer `yes`.
3. Review the diff. `rook migrate` can change what a scenario tests: it can add an acceptance criterion taken from an older field, and it can exclude a scenario and record why in `excluded_reason`. A pass rate can move on the same agent after conversion.
4. Commit the converted files, then move the pin to 0.1.30.

Do not convert inside the pipeline. With nobody to answer, plain `rook migrate` writes nothing, prints `nothing written — nobody to ask; rook migrate --yes writes them`, and exits `0`, so the next step still stops on the old files. `rook migrate --yes` does write them, but it puts unreviewed changes to your scenarios into a release gate.

If the pipeline also generates scenarios, add `--total <n>` to `rook generate`; see [Separate Generation From the Gate](#separate-generation-from-the-gate).

## Authenticate Without a Browser

Provide LT_USERNAME and LT_ACCESS_KEY from your CI secret manager. Rook 0.1.30 accepts this pair for unattended authentication; a copied personal OAuth credential directory is not required.

```bash
export ROOK_ENV=prod
export ROOK_HOME="$RUNNER_TEMP/rook-home"
rook whoami
rook doctor
```

Use credentials valid for the selected environment. Public installations default to production unless ROOK_ENV is set. Target-agent credentials, such as AGENT_TOKEN, are separate from Rook account credentials.

The LT environment pair takes precedence over stored browser login, even with a different ROOK_HOME. A missing half of the pair is an error. Never print either value or pass literal secrets in logged command arguments.

## Select the Project and Profile

Run from the workspace containing the committed .testmuai/rook/ files:

```bash
rook project use <project-id>
rook agent use <agent-id>
rook profile use staging
rook scenarios list
rook sync
```

Replace the IDs with your reviewed project and local agent. Do not use the retired --entity flag.

A normal run needs a synchronized version. An intentional --local run (named --test before 0.1.29) stays off the shared timeline and should not be substituted silently when sync fails. rook sync exits 1 when the plan has no Rook cloud (since 0.1.13) and when Rook's service does not answer for every agent it sent (since 0.1.12); either stops the job before the run.

## Authorize Only the Reviewed Work

Unattended commands cannot answer permission prompts. Use the exact rule Rook requested during your local rehearsal:

```bash
run_code=0
rook run --only SC-001,SC-004,SC-014 \
  --profile staging --concurrency 1 --name release-gate \
  --allow '<exact-reviewed-rule>' --json > rook-run.json || run_code=$?
# 2 means the run finished and a scenario failed; the check below reports it.
if [ "$run_code" -ne 0 ] && [ "$run_code" -ne 2 ]; then exit "$run_code"; fi
```

Replace the rule placeholder with the actual tool-and-target rule for your hook. Repeat --allow if several operations are required. HTTP, command, and MCP integrations do not necessarily request the same rule.

Avoid blanket --yes for a release gate. Grants add authority; they do not sandbox the process or revoke broader saved grants. Keep the runner's state and credentials isolated.

Use an explicit shell error policy, such as set -euo pipefail in Bash. Do not use 2>&1 when redirecting JSON: progress and diagnostic output belongs on stderr.

## Gate on Completion and Verdicts

rook run --json produces one JSON document on stdout, not NDJSON; see [structured output](https://www.testmuai.com/support/docs/agent-assurance-command-reference/#structured-output-and-progress) for the other commands that do. The document includes ok, run_id, halted, and, when available, report.totals. Every totals field is defined in [Print or Export a Report](https://www.testmuai.com/support/docs/agent-assurance-results-and-evidence/#print-or-export-a-report).

A process exit code of zero is **not** an agent-quality gate: a halted run, or one whose only problems are Unable to Verify results, can still exit 0. Since 0.1.26, a run that finished with a failed scenario exits 2 and still writes its outcome document. Inspect its contents.

Save this as check-rook-result.cjs and run it after the command above:

```javascript
const fs = require('node:fs');

const result = JSON.parse(fs.readFileSync('rook-run.json', 'utf8'));
const totals = result.report?.totals;
const expected = 3; // Must match the reviewed --only list.

const complete =
  result.ok === true &&
  typeof result.run_id === 'string' &&
  result.halted === false &&
  !result.discarded &&
  totals?.planned === expected &&
  totals.executed === expected &&
  totals.decided === expected && // decided = passed + failed
  totals.passed === expected &&
  totals.failed === 0 &&
  totals.unverifiable === 0 &&
  totals.unjudged === 0 &&
  totals.not_run === 0 &&
  totals.unrunnable === 0;

if (!complete) {
  console.error('Rook gate failed: incomplete, failed, or unverifiable suite.');
  process.exit(1);
}
console.log('Rook gate passed for the selected suite.');
```

```bash
node check-rook-result.cjs
```

This gate fails closed when required totals are missing. Adapt the expected count deliberately; do not reduce it to match an unexpectedly small result. Also enforce any required **criterion-level** evidence/coverage policy from the saved verdicts—scenario totals alone do not prove every criterion was observable.

Do not apply this full-suite gate to a partial-phase run. Finish collection and judging first.

## Preserve and Share Evidence {#example-github-actions-job}

Always retain rook-run.json and the relevant run directory, including when the job fails:

```text
.testmuai/rook/projects/<project-id>/agents/<agent-id>/runs/
```

In GitHub Actions, put evidence upload in a step with if: always(); see the [workflow syntax reference](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax). Do not upload ROOK_HOME, shell environments, or credential files.

To retry outstanding result uploads and open the hosted view:

```bash
rook runs sync
rook ui --no-open
```

Share the run URL with authorized teammates. Open shared projects at [rook.lambdatest.com/projects](https://rook.lambdatest.com/projects). See [Web UI troubleshooting](https://www.testmuai.com/support/docs/rook-web-ui/#troubleshooting) if counts or results differ from the local report.

For local investigation, restore the approved workspace evidence with its project/agent directory structure intact, select that project, and run `rook ui --local` on your workstation. Open agent → runs → run → scenario to inspect criteria and files. A loopback URL printed on a CI runner is not a report your teammates can open; do not expose that server publicly. Keep the serving process running only during review.

The [local and hosted UI guide](https://www.testmuai.com/support/docs/rook-web-ui/#choose-your-ui) explains both paths. Neither interface replaces the JSON completion and verdict checks used by the CI gate.

### Local UI: Investigate Retained Evidence {#local-ui-example}

Open a restored run's scenario and choose **Request**, **Response**, **Verdict**, or **Artefacts** in **Evidence**. Keep the original run directory: hook records, snapshots, and nested files are not all listed in the drawer. This screenshot uses saved CommerceCare demo evidence, not a CI execution. See the [earlier local layout](https://www.testmuai.com/support/docs/rook-web-ui/#earlier-local-ui) if your CLI predates the redesigned viewer.

### Hosted Web UI: Share the Recorded Outcome {#hosted-ui-example}

Open an uploaded run to verify its completion state, profile, and scenario outcomes before sharing the link. This separate hosted example shows the triage smoke run. For CI-produced runs, use their own recorded IDs and pinned definitions; do not infer success from a job's exit code alone.

## Separate Generation From the Gate

Run generation in a separately approved workflow:

```bash
rook explore . --force -- "focus on changed refund approval rules"
rook generate --total 10 --class functional,adversarial -- "cover the changed rules"
```

Review the resulting diff, test the profile, and sync before changing the required gate. Generation is model-backed and can spend credits; it is not a deterministic assertion step. Since 0.1.30, --total is required here: with no terminal, rook generate refuses without it and exits 2 before analysing anything. For generate, exit 2 means it refused the request or could not finish it, not that a scenario failed. Add --json to get one result object with ok, code, and reason.
