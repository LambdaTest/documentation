---
id: embody-runner-security
title: "How Does TestMu Embody Keep Runner Jobs Secure?"
sidebar_label: "Security and Network"
description: "Every runner job runs in its own virtual machine, which is deleted after the job. This page covers what the GitHub App can do, how jobs are kept apart and what the network looks like from inside a."
keywords:
  - testmu embody
  - testmu embody security and network
  - github actions runners
  - runs-on label
url: https://www.testmuai.com/support/docs/embody-runner-security/
site_name: TestMu AI
slug: embody-runner-security/
canonical: https://www.testmuai.com/support/docs/embody-runner-security/
---

# How Does TestMu Embody Keep Runner Jobs Secure?

Every runner job runs in its own virtual machine, which is deleted after the job. This page covers what the GitHub App can do, how jobs are kept apart and what the network looks like from inside a job.

## Isolation

---

- **One job, one VM.** Every job runs in its own virtual machine, created for that job and deleted after it.
- **No shared state.** A job cannot read another job's files, processes or secrets, in your organization or anyone else's.
- **Disks stay with their organization.** Caches and sticky disks are stored in a space of their own for each organization.
- **No private network.** A job reaches the public internet only. It cannot reach our internal hosts or other runners.
- **Secrets stay on GitHub.** GitHub sends a job's secrets to the runner for that job only, as it does for any runner.

## Public Repositories

---

:::warning
**Connect private repositories first.** On a public repository, anyone can fork it and open a pull request. If the workflow in that pull request uses your runner label, it runs on your runner and spends your credits. GitHub gives the same warning for every self-hosted runner.
:::

- Choose only private repositories when you install the GitHub App.
- If a public repository must use runners, set GitHub's Actions setting to require approval before workflows from outside contributors run.
- Never give a job on a public repository secrets it does not need.

## The GitHub App

---

You install the **TestMu AI Cloud** GitHub App on your organization and choose the repositories it may see.

- One install connects GitHub for your whole TestMu AI organization. Teammates see the same connection.
- A GitHub member who is not an owner can ask for the install. It connects once an owner approves.
- The same App runs KaneAI pull request tests.

| It needs | Why |
| --- | --- |
| To register self-hosted runners for the organization | Each job's machine joins as a runner for that one job |
| To receive job events | To know when a job with our label is queued, started and finished |
| To read Actions jobs and logs | For the Jobs page, and for the kept log |
| To write workflow files and open pull requests | Only for the migration pull request, and only when you ask for it |

## Network

---

| Question | Answer |
| --- | --- |
| Do runners have fixed IP addresses? | No. Addresses change when hosts change. Do not put them on an allow-list |
| Can I get a static IP? | Not offered at launch |
| Can a job reach my private network? | Not directly. Expose the service publicly, or keep that job on your own runner |
| Cloud access with OIDC? | GitHub's OIDC tokens work as on any runner. Prefer them to address allow-lists |

:::note
If a service of yours rate-limits by address, many jobs can look like one client. Exempt CI by token or header, not by address.
:::

## Related Pages

---

- [Security, Fair Use and Data Retention](/support/docs/embody-security-data/)
- [Troubleshooting](/support/docs/embody-runner-troubleshooting/)
