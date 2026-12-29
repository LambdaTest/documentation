---
id: embody-runner-billing
title: "How Do Billing and Limits Work for TestMu Embody Runners?"
sidebar_label: "Billing and Limits"
description: "Runners use the same credits as sandboxes. There is no separate runner plan and no separate bill."
keywords:
  - testmu embody
  - testmu embody billing and limits
  - github actions runners
  - runs-on label
url: https://www.testmuai.com/support/docs/embody-runner-billing/
site_name: TestMu AI
slug: embody-runner-billing/
canonical: https://www.testmuai.com/support/docs/embody-runner-billing/
---

# How Do Billing and Limits Work for TestMu Embody Runners?

Runners use the same credits as sandboxes. There is no separate runner plan and no separate bill.

## What a Minute Costs

---

| Runner | Credits a minute | Dollars a minute | GitHub, a minute |
| --- | --- | --- | --- |
| Ubuntu x64, 2 vCPU | 0.2 | $0.002 | $0.006 |
| Ubuntu x64, 4 vCPU | 0.4 | $0.004 | $0.012 |
| Ubuntu x64, 8 vCPU | 0.8 | $0.008 | $0.022 |
| Ubuntu x64, 16 vCPU | 1.6 | $0.016 | $0.042 |
| Ubuntu x64, 32 vCPU | 3.2 | $0.032 | $0.082 |
| Ubuntu ARM, 2 vCPU | 0.125 | $0.00125 | $0.005 |
| Ubuntu ARM, 4 vCPU | 0.25 | $0.0025 | $0.008 |
| Ubuntu ARM, 8 vCPU | 0.5 | $0.005 | $0.014 |
| Ubuntu ARM, 16 vCPU | 1 | $0.010 | $0.026 |
| Ubuntu ARM, 32 vCPU | 2 | $0.020 | $0.050 |
| macOS M4, 6 vCPU | 4 | $0.040 | No M4 runner listed |
| macOS M6, 10 vCPU | 6.7 | $0.067 | No M6 runner listed |

100 credits cost $1. GitHub list prices checked on 25 December 2026. Rates are not final until launch.

- A job is charged while it runs. Time waiting in the queue is free.
- A Linux runner's rate grows with its size: 4 vCPU costs twice the 2 vCPU rate, and so on.
- A Mac has two rates. A Mac sandbox is 1 credit a minute. A macOS runner is 4 credits a minute on M4. An M6 runner, with 10 vCPU, is 6.7.
- Paid plans can use every runner in this table.
- The Free plan can use `embody-2vcpu-ubuntu-2404` or `embody-2vcpu-ubuntu-2604` only, for up to 10 hours of runner time. Each job on the Free plan runs for at most 30 minutes. The Free plan's 500 credits are given once.

## Jobs at the Same Time

---

| Plan | Runner jobs at once | Sandbox sessions at once |
| --- | --- | --- |
| Free | 1 | 1 |
| Starter | 5 | 2 |
| Builder | 30 | 5 |
| Team | 100 | 20 |
| Enterprise | More than 100 | Custom |

### Runners on the Free plan

| Limit | Free plan |
| --- | --- |
| Credits | 500, given once |
| Runner | `embody-2vcpu-ubuntu-2404` or `embody-2vcpu-ubuntu-2604` only. Other sizes, ARM and macOS need a paid plan |
| Runner time | 10 hours in total. That is 600 minutes, or 120 of the 500 credits at 0.2 credits a minute |
| Longest job | 30 minutes |
| Jobs at once | 1 |

The two limits are separate. A runner job over the limit waits in the queue and starts when another job ends. A sandbox session over its limit does not start.

## When Credits Run Out

---

- New runner jobs do not start until you add credits. Paid plans can top up at any time.
- A running job is stopped once it has run a short time past zero. The allowance is the same for every size.
- In job history, a job that could not start says why: no credits, the job limit, an unknown label or missing access. *Coming soon.*

## Limits

---

| Limit | Value |
| --- | --- |
| Longest job | 30 minutes on the Free plan. 6 hours on paid plans. GitHub's own limit for a job on a self-hosted runner is 5 days |
| Runner time on the Free plan | 10 hours in total, on `embody-2vcpu-ubuntu-2404` or `embody-2vcpu-ubuntu-2604` only |
| How long a job may wait for a runner | GitHub drops a queued job after 24 hours |
| Sticky disks in one job | 5 |
| Unused sticky disk | Deleted after 7 days |
| Jobs in one matrix | 256, set by GitHub |
| A finished job's log | Kept 10 minutes after the runner ends. After that it is on GitHub only |

## Related Pages

---

- [Credits and Plans](/support/docs/embody-credits-plans/)
- [Labels and Sizes](/support/docs/embody-runner-labels/)
- [Caching and Disks](/support/docs/embody-runner-caching/)
