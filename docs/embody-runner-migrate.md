---
id: embody-runner-migrate
title: "How to Migrate CI Jobs to TestMu Embody Runners"
sidebar_label: "Migrate and Roll Back"
description: "To migrate to TestMu Embody runners, move one job first, compare it, then move the rest. Keep a one-line way back."
keywords:
  - testmu embody
  - testmu embody migrate and roll back
  - github actions runners
  - runs-on label
url: https://www.testmuai.com/support/docs/embody-runner-migrate/
site_name: TestMu AI
slug: embody-runner-migrate/
canonical: https://www.testmuai.com/support/docs/embody-runner-migrate/
---

# How to Migrate CI Jobs to TestMu Embody Runners

To migrate to TestMu Embody runners, move one job first, compare it, then move the rest. Keep a one-line way back.

This guide covers moves from GitHub-hosted runners, your own runners and Blacksmith. Do the [GitHub Actions Runners](/support/docs/embody-runners/) once first.

## Plan the Move

---

1. **Pick one job** that runs often and has no deploy step.
2. **Change its label** and run it next to the old one for a few days.
3. **Compare** duration and result on GitHub, and CPU, memory and credits in [Jobs](/support/docs/embody-runner-jobs/).
4. **Right-size it.** If peak CPU stays low, a smaller size costs less. If it sits at 100%, try the next size up.
5. **Move the rest**, one workflow at a time.

## Label Mapping

---

**From GitHub-hosted**

| GitHub | TestMu Embody |
| --- | --- |
| `ubuntu-latest`, `ubuntu-24.04` | `embody-2vcpu-ubuntu-2404` |
| `ubuntu-26.04` | `embody-2vcpu-ubuntu-2604` |
| `ubuntu-24.04-arm` | `embody-2vcpu-ubuntu-2404-arm` |
| A larger runner, 4 to 32 cores | The same vCPU count: `embody-8vcpu-ubuntu-2404` |
| `macos-latest`, `macos-26` | `embody-macos-latest` |
| `macos-15` | `embody-macos-sequoia` |
| `macos-27` | `embody-macos-goldengate` |
| `windows-*` | Stay on GitHub |

**From your own runners**

Remove every label that is not ours. This is the most common reason a moved job never starts.

```diff
-    runs-on: [self-hosted, linux, x64]
+    runs-on: embody-4vcpu-ubuntu-2404
```

- State kept on your own runner between jobs is gone: tool caches, Docker images, checked-out repositories. Use [caching](/support/docs/embody-runner-caching/) for these.
- Anything reached over a private network needs a public address, or stays on your own runner.
- Your own custom labels, such as `gpu`, do not exist on our runners.

**From Blacksmith**

The label pattern is the same. Change the prefix.

| Blacksmith | TestMu Embody |
| --- | --- |
| `blacksmith-4vcpu-ubuntu-2404` | `embody-4vcpu-ubuntu-2404` |
| `blacksmith-4vcpu-ubuntu-2404-arm` | `embody-4vcpu-ubuntu-2404-arm` |
| `blacksmith-6vcpu-macos-latest` | `embody-macos-latest` |
| `blacksmith-6vcpu-macos-15` | `embody-macos-sequoia` |
| `blacksmith-2vcpu-windows-2025` | Not offered |

Also change the vendor's own actions back to the standard ones before you switch the label:

| In your workflow | Change to |
| --- | --- |
| `useblacksmith/setup-docker-builder` | `docker/setup-buildx-action` |
| `useblacksmith/build-push-action` | `docker/build-push-action` |
| `useblacksmith/checkout` | `actions/checkout` |
| `useblacksmith/stickydisk` | [Sticky disks](/support/docs/embody-runner-caching/), when they ship |

## Roll Back in One Step

---

Read the label from a repository variable, with GitHub's runner as the default:

```yaml
jobs:
  build:
    runs-on: ${{ vars.CI_RUNNER || 'ubuntu-latest' }}
```

| To | Do |
| --- | --- |
| Run on TestMu Embody | Set the variable `CI_RUNNER` to `embody-2vcpu-ubuntu-2404` |
| Go back to GitHub | Delete the variable. No commit, and the next run uses GitHub |
| Move the whole organization | Set it as an organization variable |

## The Migration Pull Request

---

From the TestMu AI Cloud GitHub App page, choose the repositories and jobs to move. We open a pull request that changes only the `runs-on` lines. Nothing changes until you merge it. The page then shows each repository's last job, its result and the credits it used.

We show the workflow diff first, before the pull request opens. An agent can do the same through the MCP server: it shows the diff and changes nothing without a yes. *Coming soon.*

If a GitHub rule blocks our setup branch, the row shows the reason. Hover over it to read the full text.

## Checks Before You Move a Job

---

- Does it need a tool that is on GitHub's image and not on ours? See [Images and software](/support/docs/embody-runner-images/).
- Does it pull from Docker Hub without signing in? Sign in, or pulls can be rate limited.
- Does a service allow only fixed IP addresses? Our runners do not have fixed addresses.
- Is it a Windows job? Leave it on GitHub.
- Are you on the Free plan? Only `embody-2vcpu-ubuntu-2404` or `embody-2vcpu-ubuntu-2604` is available, each job can run for 30 minutes, and you have 10 hours of runner time in total.

## Related Pages

---

- [Labels and Sizes](/support/docs/embody-runner-labels/)
- [Images and Software](/support/docs/embody-runner-images/)
- [Caching and Disks](/support/docs/embody-runner-caching/)
