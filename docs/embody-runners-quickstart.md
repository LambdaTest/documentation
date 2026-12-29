---
id: embody-runners-quickstart
title: "How to Run Your First Job on TestMu Embody Runners"
sidebar_label: "Runners Quick Start"
description: "To run a GitHub Actions job on a TestMu Embody runner, connect GitHub, change the job's runs-on label and push. The rest of the workflow stays the same."
keywords:
  - testmu embody
  - testmu embody runners quick start
  - github actions runners
  - runs-on label
url: https://www.testmuai.com/support/docs/embody-runners-quickstart/
site_name: TestMu AI
slug: embody-runners-quickstart/
canonical: https://www.testmuai.com/support/docs/embody-runners-quickstart/
---

# How to Run Your First Job on TestMu Embody Runners

To run a GitHub Actions job on a TestMu Embody runner, connect GitHub, change the job's `runs-on` label and push. The rest of the workflow stays the same.

You need a TestMu AI account and admin rights on a GitHub organization to install the App. A job spends credits while it runs.

:::note
Runners are rolling out. Labels, images, credit rates and limits can change before launch.
:::

## 1. Connect GitHub

---

1. Open the TestMu Embody dashboard and choose **Runners**.
2. Choose **Connect GitHub**. This installs the TestMu AI Cloud GitHub App on your organization.
3. Pick the repositories that may use runners. You can change this later in GitHub.

Runners work for repositories in a GitHub organization.

- **One connection for everyone.** The install connects GitHub for your whole TestMu AI organization. Teammates see the same connection.
- **Not a GitHub owner?** Ask for the install from the same page. The page connects by itself once a GitHub owner approves.
- **One App.** The same GitHub App also runs KaneAI pull request tests. Connecting once covers both.

:::warning
**Start with a private repository.** On a public repository, anyone can fork it and open a pull request. A workflow in that pull request that uses your runner label runs on your runner and spends your credits. See [Public repositories](/support/docs/embody-runner-security/).
:::

## 2. Switch a Job

---

Change the label on one job. Use the label alone, in lower case.

```diff
jobs:
  build:
-    runs-on: ubuntu-latest
+    runs-on: embody-2vcpu-ubuntu-2404
    steps:
      - uses: actions/checkout@v5
      - run: make test
```

| You run on | Change it to |
| --- | --- |
| `ubuntu-latest`, `ubuntu-24.04` | `embody-2vcpu-ubuntu-2404` |
| `ubuntu-24.04-arm` | `embody-2vcpu-ubuntu-2404-arm` |
| `macos-latest`, `macos-26` | `embody-macos-latest` |
| `windows-latest` | Keep it on GitHub. Windows runners are not offered |

Need more CPU? Use `embody-4vcpu-…`, `8vcpu`, `16vcpu` or `32vcpu`. See [Labels and Sizes](/support/docs/embody-runner-labels/) for every label.

:::note
**On the Free plan.** You get 500 credits once. Runners are limited to `embody-2vcpu-ubuntu-2404`, 10 hours of runner time in total, and 30 minutes for each job. Other sizes, ARM and macOS need a paid plan. See [Billing and Limits](/support/docs/embody-runner-billing/).
:::

The TestMu AI Cloud GitHub App page can also open a pull request that changes the labels for you. After you merge it, the page shows each repository's last job, its result and the credits it used.

## 3. Run Your First Job

---

1. Push the change, or re-run the workflow.
2. On GitHub the job starts as usual. A runner picks it up in a few seconds. A macOS runner takes 1 to 2 minutes to start.
3. In the dashboard, **Runners** shows the job with its steps, live log, CPU and memory, and the credits it used.

## Check the Setup From a Terminal

---

One command says whether you are signed in, how many credits are left, whether your organization is set up, and what to do next. It only reads. It needs Node.js 22.18 or later.

```bash
npx @testmuai/embody runners setup
```

Before the first job, it prints the `runs-on` line to use. After the first job, it prints that job. Then `npx @testmuai/embody runners jobs list` lists your jobs. See the [Embody CLI Reference](/support/docs/embody-cli/).

## Let Your Agent Do It

---

**Paste this into your coding agent:**

```text
Move one CI job to TestMu Embody runners.
1. Run `npx @testmuai/embody runners setup` and tell me what it says. If I am not signed in, give me the command to run myself. Never ask for my access key in the chat.
2. If the TestMu AI Cloud GitHub App is not installed, tell me the step and wait until I say it is done.
3. Pick one job in.github/workflows that runs often and has no deploy step. Show me a diff that changes only its runs-on line. Change nothing until I say yes.
4. After the job runs, find it with `npx @testmuai/embody runners jobs list` and report its result, duration and credits.
```

The agent reads its rules from the `embody-runners` skill in the [public repository](https://github.com/LambdaTest/embody).

## If the Job Stays Queued

---

GitHub does not say why a job waits. The usual causes:

- The label has a typing mistake, or is in capitals.
- `runs-on` lists other labels next to ours, such as `self-hosted` or `linux`.
- The repository is not selected in the GitHub App.
- Your plan's runner job limit is reached, or the balance is zero.

See [Runner troubleshooting](/support/docs/embody-runner-troubleshooting/).

## Keep a Way Back

---

Put the label in a repository variable. Then you can switch back without a commit.

```yaml
runs-on: ${{ vars.CI_RUNNER || 'ubuntu-latest' }}
```

Set `CI_RUNNER` to `embody-2vcpu-ubuntu-2404` in the repository's Actions variables. Delete the variable and the next run goes back to GitHub's runner.

## Related Pages

---

- [Labels and Sizes](/support/docs/embody-runner-labels/)
- [Migrate and Roll Back](/support/docs/embody-runner-migrate/)
- [Troubleshooting](/support/docs/embody-runner-troubleshooting/)
- [Billing and Limits](/support/docs/embody-runner-billing/)
