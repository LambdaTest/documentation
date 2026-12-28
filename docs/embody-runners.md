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
  - embody runner pricing
  - github actions cache
url: https://www.testmuai.com/support/docs/embody-runners/
site_name: TestMu AI
slug: embody-runners/
canonical: https://www.testmuai.com/support/docs/embody-runners/
---

# How to Run GitHub Actions Jobs on TestMu Embody Runners

To run a GitHub Actions job on TestMu Embody Runners, change the job's `runs-on` label to a TestMu Embody runner label. The job then runs on a hosted Linux or macOS machine, and GitHub still handles triggers, pull requests and checks.

This guide covers the supported runners and their credit rates, how to move one job, plan limits, sticky disks and caching, and the Runners dashboard. For the agent side of TestMu Embody, see the [Quick Start](/support/docs/embody-quickstart/).

:::note
Credit rates, prices and limits are not final and are subject to change.
:::

## What Are TestMu Embody Runners?

---

A runner is the machine that picks up a job and runs its steps. In GitHub Actions, the `runs-on` label in the workflow file decides which runner gets the job. TestMu Embody Runners are hosted runners on Ubuntu x64, Ubuntu ARM and macOS. You change `runs-on` for one job and leave every other job on its current runner.

Runners are available on every plan, including Free. They use the same credit balance as TestMu Embody sandboxes and browsers, so there is no separate bill for runners. A runner uses credits only while the job runs. See [TestMu Embody credits and plans](/support/docs/embody-credits-plans/).

## Supported Runners and Credit Rates

---

Every runner uses credits by the minute at its own rate. $1 buys 100 credits on pay-as-you-go top-ups, and paid plans give more credits for each dollar.

| Runner | Credits a minute | Price a minute |
|---|---|---|
| Ubuntu x64, 2 vCPU | 0.2 | $0.002 |
| Ubuntu x64, 4 vCPU | 0.4 | $0.004 |
| Ubuntu x64, 8 vCPU | 0.8 | $0.008 |
| Ubuntu x64, 16 vCPU | 1.6 | $0.016 |
| Ubuntu x64, 32 vCPU | 3.2 | $0.032 |
| Ubuntu ARM, 2 vCPU | 0.125 | $0.00125 |
| Ubuntu ARM, 4 vCPU | 0.25 | $0.0025 |
| Ubuntu ARM, 8 vCPU | 0.5 | $0.005 |
| Ubuntu ARM, 16 vCPU | 1 | $0.010 |
| Ubuntu ARM, 32 vCPU | 2 | $0.020 |
| macOS M4, 6 vCPU | 4 | $0.040 |
| macOS M6, 8 vCPU | 6 | $0.060 |

The macOS runners run on macOS Tahoe 26 and macOS Golden Gate 27. For iOS, test the same commit on both versions before you move the release branch to a new Xcode toolchain.

:::note
A Mac has two rates. A Mac sandbox for an agent is 1 credit a minute. A macOS runner for a GitHub Actions job is 4 credits a minute on M4 and 6 on M6.
:::

Windows runners and static IPs are not offered. A 2 vCPU Ubuntu x64 runner has 8 GB of memory. Memory for Arm and Mac runners is not published. The larger Ubuntu sizes (4, 8, 16 and 32 vCPU) cost the same for each vCPU.

TestMu Embody rounds each job up to a whole minute. Choose the macOS version that supports your Xcode toolchain.

## Move a Job to TestMu Embody

---

### Use the TestMu GitHub App

1. Open **Runners** in the TestMu Embody dashboard and select a repository through the TestMu GitHub App.
2. Choose the workflow job to move. TestMu Embody opens a pull request that changes `runs-on` for that job. Your triggers and build steps stay as they are.
3. Review and merge the pull request. GitHub starts CI on `main`, and the job now runs on TestMu Embody.

Only the job you choose changes runners. Triggers, pull requests and checks stay in GitHub, and other jobs keep their current runners.

### Change the label by hand

Copy the runner label from TestMu Embody into the job on a branch, then commit it:

```yaml
jobs:
  tests:
-   runs-on: ubuntu-latest
+   runs-on: embody-2vcpu-ubuntu-2404
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm test
```

For the `runs-on` syntax, see [GitHub's workflow syntax reference](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#jobsjob_idruns-on).

## Plan Limits for Runners

---

Parallel runner jobs and parallel sandbox sessions are two separate limits. On Embody Builder, 5 sandbox sessions and 30 runner jobs can run at the same time.

| | Free | Embody Starter | Embody Builder | Embody Team | Enterprise |
|---|---|---|---|---|---|
| Parallel runner jobs | 1 | 5 | 30 | 100 | More than 100 |
| GitHub Actions cache, free per repo a week | 5 GB | 10 GB | 25 GB | 25 GB | 25 GB, or by contract |
| Sticky disks and Docker layer caching | Not included | 25 credits per GB a month | 25 credits per GB a month | 25 credits per GB a month | By contract |

Runner jobs above the parallel limit wait in the queue. When your credits run out, new runner jobs do not start until you add credits. Paid plans can top up at any time, and leftover credits carry over.

For example, 1,000 credits (Embody Starter) cover 5,000 minutes on an Ubuntu x64 2 vCPU runner, since 1 credit is 5 minutes on that runner.

## Cache Dependencies and Build Output

---

| Item | Credits | Price |
|---|---|---|
| Sticky disks, per GB a month | 25 | $0.25 |
| Docker layer caching, per GB a month | 25 | $0.25 |
| GitHub Actions cache above the free quota, per GB a month | 3.5 | $0.035 |

### Sticky disks

A sticky disk stays between jobs, for dependencies and build output. An archive cache restores a saved copy, while a sticky disk mounts the working directory itself. On a Mac runner, Swift packages and Xcode DerivedData are already there for the next job. This helps when a pull request changes one Swift file and Xcode would otherwise spend longer fetching dependencies than compiling the fix.

- You can use up to 5 disks on one job.
- A disk is removed after 7 days unused.
- A changed toolchain may still need a clean build.
- Keep signing keys and other secrets out of a sticky disk.

### Docker layer caching

Docker layer caching keeps image layers between builds, so unchanged layers are not rebuilt. It is removed after 7 days unused. TestMu Embody has Docker layer caching but no remote builder.

Sticky disks and Docker layer caching work on Ubuntu and macOS runners, on paid plans, at the same price. Storage is read every hour and charged for that hour, about 0.034 credits per GB for disks and Docker cache.

### GitHub Actions cache

The Actions cache works with `actions/cache` as it is. Each repository gets a free quota every week: 5 GB on Free, 10 GB on Embody Starter and 25 GB on Embody Builder and Team. Cache above the free quota is charged on paid plans only.

## Watch Your Jobs

---

The **Runners** dashboard shows how long each job waited for a runner and where it spent its time: **Queued**, **Execution** and **Total time**. Open a commit to see its jobs, for example Lint, Build and Tests, with the runner each ran on.

- If dependency installation takes most of the time, check for a cache miss.
- If the test suite takes most of the time, split the slowest tests across workers.

## TestMu Embody Runners and HyperExecute

---

TestMu Embody Runners replace the machine that runs a whole GitHub Actions job. [HyperExecute](/support/docs/hyperexecute-guided-walkthrough/) works inside a job and splits your tests across machines. You can use both.
