---
id: embody-runners-overview
title: "How Do TestMu Embody Runners Work?"
sidebar_label: "How Runners Work"
description: "TestMu Embody runners are machines for GitHub Actions jobs. Each job gets a fresh machine that is deleted when the job ends. You pay for the minutes the job runs, from the same credits as sandboxes."
keywords:
  - testmu embody
  - testmu embody how runners work
  - github actions runners
  - runs-on label
url: https://www.testmuai.com/support/docs/embody-runners-overview/
site_name: TestMu AI
slug: embody-runners-overview/
canonical: https://www.testmuai.com/support/docs/embody-runners-overview/
---

# How Do TestMu Embody Runners Work?

TestMu Embody runners are machines for GitHub Actions jobs. Each job gets a fresh machine that is deleted when the job ends. You pay for the minutes the job runs, from the same credits as sandboxes.

:::note
Runners are rolling out. Labels, images, credit rates and limits can change before launch.
:::

## What Happens When a Job Starts

---

1. **You push.** GitHub queues a job with an `embody-…` label
2. **GitHub tells us.** The GitHub App receives the queued job
3. **A machine starts.** A fresh VM of that size registers as a runner for this one job
4. **The job runs.** Steps, logs and checks appear on GitHub as usual
5. **It is gone.** The VM is deleted. Caches and sticky disks are saved

- **Nothing to host.** There is no runner to install or keep online.
- **One job, one machine.** Nothing is left over from another job or another customer.
- **GitHub stays in charge.** Workflows, secrets, checks and logs stay on GitHub. We only supply the machine.

## What You Can Run On

---

| Runner | Sizes | Images | Status |
| --- | --- | --- | --- |
| Ubuntu x64 | 2, 4, 8, 16, 32 vCPU | 24.04, 26.04 | Available |
| Ubuntu ARM | 2, 4, 8, 16, 32 vCPU | 24.04, 26.04 | Available |
| macOS, Apple silicon | M4 with 6 vCPU, M6 with 10 vCPU | macOS 15, 26, 27 | Available |
| Windows | Not offered |   | Keep these jobs on GitHub |

**Free plan:** `embody-2vcpu-ubuntu-2404` or `embody-2vcpu-ubuntu-2604` only, up to 10 hours of runner time, 30 minutes a job, one job at a time. Paid plans can use every runner above.

## Compared With GitHub-Hosted Runners

---

|   | GitHub-hosted | TestMu Embody |
| --- | --- | --- |
| Price, Ubuntu x64 2 vCPU a minute | $0.006 | $0.002 |
| How you pay | Minutes on your GitHub bill | Credits, shared with sandboxes |
| Workflow changes | None | The `runs-on` label |
| Job view | GitHub | GitHub, plus Jobs in the dashboard with CPU, memory and credits per job |
| From an agent | GitHub's own tools | Runner job tools in the same MCP server that leases sandboxes |
| Real phones in the same account | No | Yes, through the SDK or MCP |

GitHub list price checked on 25 December 2026. Full rates are on [Runner billing and limits](/support/docs/embody-runner-billing/).

## Next Steps

---

- [**Runners setup guide**](/support/docs/embody-runners/): Connect GitHub, switch a job, run it.
- [**Labels and sizes**](/support/docs/embody-runner-labels/): Every label, with a builder.
- [**Migrate**](/support/docs/embody-runner-migrate/): From GitHub, your own runners or Blacksmith.

## Related Pages

---

- [GitHub Actions Runners](/support/docs/embody-runners/)
- [Labels and Sizes](/support/docs/embody-runner-labels/)
- [Migrate and Roll Back](/support/docs/embody-runner-migrate/)
