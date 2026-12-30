---
id: embody-runner-troubleshooting
title: "How to Troubleshoot TestMu Embody Runners"
sidebar_label: "Troubleshooting"
description: "To troubleshoot a runner job, start from what you see. Each row gives the cause and the fix. Keep the link to the run on GitHub at hand."
keywords:
  - testmu embody
  - testmu embody troubleshooting
  - github actions runners
  - runs-on label
url: https://www.testmuai.com/support/docs/embody-runner-troubleshooting/
site_name: TestMu AI
slug: embody-runner-troubleshooting/
canonical: https://www.testmuai.com/support/docs/embody-runner-troubleshooting/
---

# How to Troubleshoot TestMu Embody Runners

To troubleshoot a runner job, start from what you see. Each row gives the cause and the fix. Keep the link to the run on GitHub at hand.

## The Job Stays Queued on GitHub

---

GitHub shows "Queued" with no reason, for our labels and its own. Check these in order:

| Check | How to tell | Fix |
| --- | --- | --- |
| The label is wrong or retired | The job is not on the Runners page at all | Copy the label from [Labels and sizes](/support/docs/embody-runner-labels/). `embody-ubuntu-24.04` is an old name: use `embody-2vcpu-ubuntu-2404` |
| Capitals in the label | `EMBODY-2VCPU-…` in the workflow | Write it in lower case |
| Extra labels in `runs-on` | `[self-hosted, linux, x64, embody-…]`, a label of your own, or two of ours | Use our label alone |
| The repository is not connected | The repository is missing from the GitHub App's list | Add it in the App's settings on GitHub |
| The runner job limit is reached | Running now equals your limit | Wait, or move to a plan with more runner jobs |
| No credits | The balance is zero | Top up |
| A label the Free plan does not include | You are on the Free plan and the label is not `embody-2vcpu-ubuntu-2404` or `embody-2vcpu-ubuntu-2604` | Use `embody-2vcpu-ubuntu-2404` or `embody-2vcpu-ubuntu-2604`, or move to a paid plan |
| The Free plan's runner time is used | You are on the Free plan and have used 10 hours of runner time | Move to a paid plan |
| No machine of that size is free | The job is on the Runners page as Queued | Try the next size down, or wait |

A queued job is dropped by GitHub after 24 hours. Cancel it and re-run once the cause is fixed.

From a terminal, `npx @testmuai/embody runners setup` checks the sign-in, the credits and whether your organization is set up, and prints the next step. `npx @testmuai/embody runners jobs logs <job id> --follow` waits for a queued job and prints its output when it starts.

## The Job Fails on a Step That Passes on GitHub

---

| Error | Cause | Fix |
| --- | --- | --- |
| `bc: command not found`, `tmux: command not found` | Not on the Ubuntu image yet | `sudo apt-get install -y bc tmux` |
| `function gensub never defined` | `awk` is `mawk` | `sudo apt-get install -y gawk` |
| `unsupported locale setting` | `en_US.UTF-8` is not generated | `sudo locale-gen en_US.UTF-8` |
| `node: command not found`, `pod: command not found` on macOS | Not on the Mac image yet | `actions/setup-node`, `gem install cocoapods` |
| `toomanyrequests` from Docker Hub | Pulls without sign-in share a limit | Add `docker/login-action` |
| HTTP 429 or a blocked request from one of your own services | Your firewall rate-limits by address | Exempt CI by token, not by address |
| Cloud access denied after it worked before | An allow-list of runner addresses. Addresses change | Use OIDC |

## The Job Ended Early

---

| You see | Cause | Fix |
| --- | --- | --- |
| The runner lost connection mid-job | The machine was stopped: credits ran out, or a fault on our side | Check the balance, then re-run. Report it if credits were fine |
| The job stopped at 30 minutes | The Free plan's limit for one job | Split the job into shorter jobs, or move to a paid plan |
| The job was killed with no error | Out of memory | Check Metrics, then use the next size up |

## The Jobs Page

---

| You see | Cause |
| --- | --- |
| "The GitHub job has no output yet" | The job has not written a line. Try again in a few seconds |
| No log for a short job that passed | The kept log is not ready, or was not kept. The log on GitHub is complete |
| No log for a job that ended more than 10 minutes ago | The log is kept for 10 minutes after the runner ends. Read it on GitHub |
| A job is missing | It ran on a GitHub runner, or its label is not one of ours |

## Report a Problem

---

Send the link to the run on GitHub, the job ID, the `runs-on` label and the time. Never paste secrets or tokens.

## Related Pages

---

- [Labels and Sizes](/support/docs/embody-runner-labels/)
- [Images and Software](/support/docs/embody-runner-images/)
- [Errors and Limits](/support/docs/embody-errors-limits/)
