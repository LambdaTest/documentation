---
id: embody-runner-jobs
title: "How to Read Jobs, Logs and Metrics on TestMu Embody Runners"
sidebar_label: "Jobs, Logs and Metrics"
description: "The Runners page in the dashboard lists every job that ran on a TestMu Embody runner, with its steps, log, CPU and memory, and what it cost."
keywords:
  - testmu embody
  - testmu embody jobs, logs and metrics
  - github actions runners
  - runs-on label
url: https://www.testmuai.com/support/docs/embody-runner-jobs/
site_name: TestMu AI
slug: embody-runner-jobs/
canonical: https://www.testmuai.com/support/docs/embody-runner-jobs/
---

# How to Read Jobs, Logs and Metrics on TestMu Embody Runners

The Runners page in the dashboard lists every job that ran on a TestMu Embody runner, with its steps, log, CPU and memory, and what it cost.

## The Jobs Page

---

| Part | What it shows |
| --- | --- |
| Running now | Jobs running against your plan's runner limit |
| This month | Minutes and credits used by runners |
| Last 12 hours | Jobs for each hour |
| Job list | Repository, workflow, job, runner, status, duration and credits. Search, filter by status, repository and machine, group by repository |

Only jobs on our runners appear. Jobs on GitHub's runners stay on GitHub.

## One Job

---

Click a job to open its panel. The link `/runners?job=<job id>` opens it directly.

| Tab | What it shows | Status |
| --- | --- | --- |
| Summary | Result, runner label, duration, credits and the rate, link to the run on GitHub | Available |
| Steps | Each step with its result and time, and the step that failed | Available |
| Logs | Live output while the job runs, and the kept log after it ends | Available |
| Metrics | Average and peak CPU and memory | Available |
| Trigger and started by | Push or pull request, and who started it | *Coming soon.* |

## From the Terminal

---

```bash
npx @testmuai/embody runners jobs list
npx @testmuai/embody runners jobs view <job id>
npx @testmuai/embody runners jobs logs <job id> --follow
npx @testmuai/embody runners jobs metrics <job id>
```

- The job ID is GitHub's: the number at the end of the job's URL.
- `jobs logs` prints a finished job's log. With `--follow` it waits for a queued job and reads a running job to the end.
- `jobs metrics` shows CPU, memory, disk and network use.
- A finished job's log is kept for 10 minutes after its runner ends. After that, read it on GitHub.

See the [CLI](/support/docs/embody-cli/) page.

## From an Agent

---

**Ask in plain words:**

```text
My last CI run on main failed. Find the failed job on our Embody runners, read the failed step's log and tell me the cause.
```

The agent uses `runner_jobs` and `runner_job_logs`. Both are read-only. See [MCP tools](/support/docs/embody-tools/).

## Use Metrics to Pick a Size

---

| You see | Try |
| --- | --- |
| Peak CPU under 50% for the whole job | The next size down |
| CPU at 100% for most of the job | The next size up. Twice the vCPUs costs twice as much a minute, so it pays when the job gets close to twice as fast |
| Memory near the top, or the job is killed | The next size up |

## Related Pages

---

- [Embody CLI Reference](/support/docs/embody-cli/)
- [Tools](/support/docs/embody-tools/)
- [Billing and Limits](/support/docs/embody-runner-billing/)
