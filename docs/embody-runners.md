---
id: embody-runners
title: How to Run GitHub Actions Jobs on TestMu Embody Runners
sidebar_label: GitHub Actions Runners
description: Run GitHub Actions jobs on TestMu Embody Runners, hosted Linux and macOS machines. Change runs-on for one job, review the pull request and watch queue time and logs in the dashboard.
keywords:
  - testmu embody runners
  - github actions runners
  - runs-on label
  - hosted github actions runner
  - macos runner
  - linux arm64 runner
  - sticky disks
  - xcode deriveddata cache
url: https://www.testmuai.com/support/docs/embody-runners/
site_name: TestMu AI
slug: embody-runners/
canonical: https://www.testmuai.com/support/docs/embody-runners/
---

# How to Run GitHub Actions Jobs on TestMu Embody Runners

To run a GitHub Actions job on TestMu Embody Runners, change the job's `runs-on` label to a TestMu Embody runner label. The job then runs on a hosted Linux or macOS machine, and GitHub still handles triggers, pull requests and checks.

This guide covers the supported runners, how to move one job, Mac sticky disks and the Runners dashboard. For the agent side of TestMu Embody, see the [Quick Start](/support/docs/embody-quickstart/).

:::note
Credit rates, prices and limits are not final and are subject to change.
:::

## What Are TestMu Embody Runners?

---

A runner is the machine that picks up a job and runs its steps. In GitHub Actions, the `runs-on` label in the workflow file decides which runner gets the job. TestMu Embody Runners are hosted runners on Linux and macOS. You change `runs-on` for one job and leave every other job on its current runner.

Runners need a paid TestMu Embody plan. The Free plan does not include them. See [TestMu Embody credits and plans](/support/docs/embody-credits-plans/).

## Supported Runners

---

| Runner | Notes |
|---|---|
| Linux x86-64 | Native x86-64 builds |
| Linux Arm64 | Native Arm64 builds |
| macOS on Tahoe 26 | M4 (6 vCPU) and M6 (10 vCPU) Macs |
| macOS on Golden Gate 27 | M4 (6 vCPU) and M6 (10 vCPU) Macs |

Windows jobs are not supported. For iOS, test the same commit on both macOS versions before you move the release branch to a new Xcode toolchain.

## Move a Job to TestMu Embody

---

### Use the TestMu GitHub App

1. On a paid plan, open **Runners** in the TestMu Embody dashboard and select a repository through the TestMu GitHub App.
2. Choose the workflow job to move. TestMu Embody opens a pull request that changes `runs-on` for that job. Your triggers and build steps stay as they are.
3. Review and merge the pull request.

### Change the label by hand

Copy the runner label from TestMu Embody into the job on a branch, then commit it:

```yaml
jobs:
  test:
-   runs-on: ubuntu-latest
+   runs-on: embody-linux-x64
    steps:
      - run: npm ci && npm test
```

For the `runs-on` syntax, see [GitHub's workflow syntax reference](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#jobsjob_idruns-on).

## Keep Xcode Caches Between Mac Jobs

---

Mac runners support sticky disks. An archive cache restores a saved copy. A sticky disk mounts the working directory itself, so Swift packages and Xcode DerivedData are already there for the next Mac job. This helps when a pull request changes one Swift file and Xcode would otherwise spend longer fetching dependencies than compiling the fix.

Keep signing keys and other secrets out of a sticky disk.

## Watch Your Jobs

---

The **Runners** dashboard shows queue time, execution time and job logs for each job.
