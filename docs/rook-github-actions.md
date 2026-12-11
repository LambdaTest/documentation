---
id: rook-github-actions
title: Run Rook in GitHub Actions
sidebar_label: GitHub Actions
description: Run a reviewed Rook suite from a manually triggered GitHub Actions workflow.
hide_title: false
toc_max_heading_level: 2
slug: rook-github-actions/
---

import GithubSamplesCard from '@site/src/component/GithubSamplesCard';

# Run Rook in GitHub Actions

Rook shows you the evidence behind every verdict, and it tells you when it could not check something instead of guessing. This page runs a reviewed suite for an agent such as refund-desk in GitHub Actions, and keeps the evidence when the job fails.

| | |
|---|---|
| **Who this is for** | A QE engineer or coding agent adding the Rook gate to a GitHub repository |
| **You will be able to** | Start a workflow that goes red unless every listed scenario passes |
| **Before you start** | The suite passes on your machine. `.testmuai/rook/` and `ci/rook-ci.sh` are committed on the default branch ([CI/CD](/support/docs/agent-assurance-ci-cd/)). |
| **Needs** | Rights to create an environment and its secrets. A runner that can reach your test agent. Optional: the `gh` CLI. |
| **Applies to** | Rook 0.1.30 |
| **Spends credits** | Yes, on every workflow run and every re-run |
| **Calls your agent** | Yes. Rook does not undo what the agent does. Use a test target. |

> **What this cannot tell you**
> - This workflow starts by hand. It is not an automatic pull request check.
> - A green job covers the scenario IDs you listed, not the whole agent.
> - A red job with no artefact means setup failed before any run.

<GithubSamplesCard />

## What is the same on every platform

The workflow calls `ci/rook-ci.sh`, the shared gate script. Its checks, the verdict policy and the upgrade steps are on [CI/CD](/support/docs/agent-assurance-ci-cd/#gate-script). A coding agent can write this file from the [prompt](/support/docs/agent-assurance-ci-cd/#prompt-led-setup).

## What you need

Create an environment named `rook-assurance` and limit it to your reviewed branch. Put every name below in that environment, not at repository level.

| Name | Kind | Value |
|---|---|---|
| `LT_USERNAME` | Secret | Your TestMu AI username |
| `LT_ACCESS_KEY` | Secret | Your TestMu AI access key |
| `AGENT_TOKEN` | Secret | An example agent secret. Rename or remove it to match your profile. |
| `ROOK_PROJECT_ID` | Variable | The reviewed project ID |
| `ROOK_AGENT_ID` | Variable | The reviewed agent ID |
| `ROOK_PROFILE` | Variable | The reviewed profile name, such as `staging` |
| `ROOK_SCENARIO_IDS` | Variable | Scenario IDs, such as `SC-001,SC-004,SC-014` |
| `ROOK_ALLOW_RULES` | Variable, optional | One permission rule per line |

The workflow sets `ROOK_ENV`, `ROOK_HOME` and `ROOK_RUN_NAME` itself.

## Add the workflow

Save this as `.github/workflows/rook-assurance.yml` on the default branch. [Download the workflow](pathname:///support/resources/rook/github-actions.yml).

```yaml
name: Rook assurance
on:
  workflow_dispatch:
permissions:
  contents: read
concurrency:
  group: rook-assurance
  cancel-in-progress: false
jobs:
  assurance:
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-24.04
    timeout-minutes: 30
    environment: rook-assurance
    env:
      ROOK_ENV: prod
      ROOK_HOME: ${{ runner.temp }}/rook-home
      ROOK_PROJECT_ID: ${{ vars.ROOK_PROJECT_ID }}
      ROOK_AGENT_ID: ${{ vars.ROOK_AGENT_ID }}
      ROOK_PROFILE: ${{ vars.ROOK_PROFILE }}
      ROOK_SCENARIO_IDS: ${{ vars.ROOK_SCENARIO_IDS }}
      ROOK_ALLOW_RULES: ${{ vars.ROOK_ALLOW_RULES }}
      ROOK_RUN_NAME: github-${{ github.run_id }}-${{ github.run_attempt }}
    steps:
      - uses: actions/checkout@v7
        with:
          persist-credentials: false
      - name: Install pinned public Rook CLI
        shell: bash
        run: |
          set -euo pipefail
          curl -fsSL https://raw.githubusercontent.com/LambdaTest/rook/main/install.sh \
            -o "$RUNNER_TEMP/install-rook.sh"
          bash "$RUNNER_TEMP/install-rook.sh" --version 0.1.30 --dir "$RUNNER_TEMP/rook-bin"
          echo "$RUNNER_TEMP/rook-bin" >> "$GITHUB_PATH"
          command -v jq
      - name: Run the reviewed suite
        shell: bash
        env:
          LT_USERNAME: ${{ secrets.LT_USERNAME }}
          LT_ACCESS_KEY: ${{ secrets.LT_ACCESS_KEY }}
          AGENT_TOKEN: ${{ secrets.AGENT_TOKEN }}
        run: bash ci/rook-ci.sh
      - name: Preserve results even on failure
        if: always()
        uses: actions/upload-artifact@v7
        with:
          name: rook-${{ github.run_id }}-${{ github.run_attempt }}
          path: rook-results/
          if-no-files-found: warn
          retention-days: 7
```

| Line | Why it is there |
|---|---|
| `on: workflow_dispatch` | A manual start keeps secrets away from untrusted pull request code. Do not swap it for `pull_request_target`. |
| `if: github.ref == 'refs/heads/main'` | The job is skipped on other branches. Change `main` to your reviewed branch. |
| `concurrency` | One gate at a time, so jobs never share test data |
| `if: always()` | Evidence is uploaded when the gate fails too |

Pin action commit SHAs if policy asks. A self-hosted runner needs Bash, `jq`, `tar`, `curl`.

## Trigger the first run

This calls your agent and spends credits. In the browser, open **Actions**, **Rook assurance**, **Run workflow**, and approve the environment if asked. With the `gh` CLI:

```bash
gh workflow run rook-assurance.yml --ref main
```

**Expect:** exit code `0`. A new run appears under **Actions**.

## Check it worked

Open the step **Run the reviewed suite**. A passing job is green and its log ends like this Example, with illustrative counts:

```text
Pass: 3 | Fail: 0 | Unable to Verify: 0
Unjudged: 0 | Not run: 0 | Unrunnable: 0
Run ID: <run-id>
Rook release gate passed.
```

A failing job is red, and the log shows which kind:

| Last lines of the step | Meaning |
|---|---|
| The count lines, then `rook run exited 2; the gate stays closed.` | A scenario is `Fail` |
| The count lines, then exit code `1` | Another count blocked the gate, such as Unable to Verify |
| `Rook command failed (exit <n>)`, or a setup message | Rook could not run the suite |

Pass or fail, the artefact `rook-<github-run-id>-<attempt>` holds `run.json`, `report.json` and `evidence.tar.gz` for 7 days.

## If it goes wrong

| You see | Fix |
|---|---|
| `Set LT_USERNAME through your CI secret store` | Put the secret in the `rook-assurance` environment, and approve the environment |
| The job is skipped | Start it on the branch the `if:` line names |
| The agent cannot be reached | A GitHub runner cannot reach your laptop. Use a routable test URL or a private runner. |
| `no rule covers <rule> and there is nobody to ask` | Review the rule, then add it to `ROOK_ALLOW_RULES` |

Never add `continue-on-error` to the gate step: a red gate must stay red.

## Open the results

Unpack `evidence.tar.gz` at the root of a checkout and run `rook ui --local`, or open [rook.lambdatest.com/projects](https://rook.lambdatest.com/projects). See [Choose your UI](/support/docs/rook-web-ui/#choose-your-ui).

<img loading="lazy" src={require('../assets/images/rook/rook-local-evidence.png').default} alt="Local Rook Artefacts drawer listing the evidence files saved for one scenario" width="1440" height="900" className="doc_img"/>
