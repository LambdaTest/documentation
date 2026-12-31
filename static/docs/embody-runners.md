# How to Run GitHub Actions Jobs on TestMu Embody Runners

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

To run a GitHub Actions job on TestMu Embody Runners, connect the TestMu AI Cloud GitHub App and change the job's `runs-on` label to a TestMu Embody label. The job then runs on a fresh Ubuntu or macOS machine. GitHub still handles triggers, pull requests and checks.

## Before You Start

- A public or private repository that belongs to a GitHub organization. Personal-account repositories are not served.
- An owner of that organization, to approve the app.
- A TestMu AI account with credits. Every plan includes runners. The Free plan runs only `embody-2vcpu-ubuntu-2404` or `embody-2vcpu-ubuntu-2604`, for up to 30 minutes a job and 10 hours of runner time in total.

## Step 1: Connect GitHub

Sign in to the [TestMu Embody dashboard](https://embody.lambdatest.com/), open **Runners** and select **Connect GitHub**. This opens the **TestMu AI Cloud** page. It does not install anything yet.

## Step 2: Select Connect GitHub Again

The **TestMu AI Cloud** page has its own **Connect GitHub** button. This one takes you to GitHub to install the app.

1. Keep **Embody runners** selected.
2. Clear **KaneAI pull request tests** if you only want runners. To use it, see [Set up KaneAI pull request tests](#set-up-kaneai-pull-request-tests).
3. Select the **Connect GitHub** button below the list of app permissions.

If the app is already installed on your GitHub organization, select **Sign in to GitHub** instead, then continue from step 4.

## Step 3: Install the App on GitHub

1. Select your organization.
2. Select **Only select repositories** and choose the repositories whose jobs you want to move.
3. Select **Install & Authorize**. GitHub returns you to the **TestMu AI Cloud** page.

The app gets read access to actions and metadata. It gets read and write access to checks, code, commit statuses, issues, organization self-hosted runners, pull requests and workflows. No secrets are stored.

## Step 4: Switch Jobs to Embody

1. On the **TestMu AI Cloud** page, open the **Embody runners** tab and select **Switch jobs to Embody**.

2. Choose the jobs to move and select **Review changes**.
3. Select **Open 1 pull request**. TestMu opens one pull request for each repository you chose.

Only the `runs-on` line of each job changes. Your triggers and build steps stay as they are.

## Step 5: Merge the Pull Request

On the same tab, select **View on GitHub**, review the change and merge the pull request. To go back later, revert it.

If the workflow runs on every push, the switched job also runs on the pull request branch before you merge, and uses credits.

## Step 6: Run the Job

If the workflow runs on push, merging the pull request already started the job. If not, run the workflow the way you normally do. The run appears under **Actions** in GitHub as usual.

To confirm the job ran on TestMu Embody, open its log and expand **Set up job**. The runner name starts with `embody-`.

## Step 7: Check the Job in TestMu Embody

Open **Runners** in the TestMu Embody dashboard. The page, headed **Jobs**, lists each job with its status, repository, branch, run time and credits used.

Select a job to see how long it ran, how long it waited for a machine, the credits it used and the runner it ran on. The **Metrics** tab charts CPU, memory, disk and network.

The **Logs** tab lets you search and download the log, and the **Steps** tab lists each step.

If a job does not run on TestMu Embody, check these:

- The repository shows **Not served**: it belongs to a personal account.
- The job stays queued: you have reached your parallel job limit, or you are out of credits.

## Change the Label by Hand

Instead of steps 4 and 5, you can edit the workflow yourself. Do steps 1 to 3 first, make this change and commit it, then check the job as in step 7.

```diff
jobs:
test:
-    runs-on: ubuntu-latest
+    runs-on: embody-2vcpu-ubuntu-2404
steps:
- run: npm ci && npm test
```

The label above is for a 2 vCPU Ubuntu x64 runner, one of the two on the Free plan. The other is `embody-2vcpu-ubuntu-2604`. On a paid plan, for any other machine, use the **Or change one job by hand** panel on the **Embody runners** tab: pick the machine and select **Copy**.

## Runner Rates

A job uses credits from start to finish, billed in whole minutes: a 2-second job is billed as 1 minute. Waiting in the queue is free. $1 buys 100 credits, and paid plans give more credits for each dollar.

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
| Ubuntu ARM, 16 vCPU | 1 | $0.01 |
| Ubuntu ARM, 32 vCPU | 2 | $0.02 |
| macOS M4, 6 vCPU | 4 | $0.04 |
| macOS M6, 10 vCPU | 6.7 | $0.067 |

Windows runners and static IPs are not offered.

## Plans and Limits

| | Free | Starter | Builder | Team | Enterprise |
|---|---|---|---|---|---|
| Price a month, billed monthly | $0 | $9 | $49 | $149 | Custom |
| Price a month, billed annually | $0 | $7 | $39 | $119 | Custom |
| Credits | 500, given once | 1,000 a month | 5,500 a month | 20,000 a month | By contract |
| Parallel runner jobs | 1 | 5 | 30 | 100 | More than 100 |
| Runner labels | `embody-2vcpu-ubuntu-2404` or `embody-2vcpu-ubuntu-2604` only | All | All | All | All |
| Longest job | 30 minutes | 6 hours | 6 hours | 6 hours | 6 hours |
| Runner time | 10 hours in total | As credits allow | As credits allow | As credits allow | As credits allow |
| Free Actions cache a week | 1 GB per organization | 10 GB per repo | 25 GB per repo | 25 GB per repo | 25 GB per repo, or by contract |
| Sticky disks and Docker layer caching | No | Yes | Yes | Yes | By contract |
| Network speed | 100 Mbps | 100 Mbps | 1 Gbps | No restriction | No restriction |

Jobs above your parallel limit wait in the queue. When credits run out, new jobs do not start until you add credits. Paid plans can top up at $1 for 100 credits, and leftover credits carry over. For billing details, see [TestMu Embody credits and plans](/support/docs/embody-credits-plans/).

## Caching

| Storage | Keeps | Cost |
|---|---|---|
| Sticky disks (paid plans) | Dependencies and build output, up to 5 disks on a job | 25 credits ($0.25) per GB a month |
| Docker layer caching (paid plans) | Image layers, so unchanged layers are not rebuilt | 25 credits ($0.25) per GB a month |
| GitHub Actions cache | Works with `actions/cache` as it is | Free up to your plan's quota. Paid plans pay 3.5 credits ($0.035) per GB a month above it |

Sticky disks and Docker layer caches are removed after 7 days unused. Keep signing keys and other secrets out of a sticky disk.

## Set Up KaneAI Pull Request Tests

This part is optional. KaneAI runs the tests your team designed when you comment on a pull request. These runs use your GitHub runners until you switch the job to Embody.

1. In your TestMu AI account, open **Integrations**, then **TestMu AI Cloud GitHub App**. This is the page from step 2. After the app is installed, it has three tabs: **Embody runners**, **KaneAI pull request tests** and **Settings**. Open **KaneAI pull request tests** and select **Open setup PR** for a repository. KaneAI may open it for you when you pick 10 or fewer repositories.

2. The repository shows **PR open**.

3. Under **Test Manager**, select **Link project**, then **Create new project**.

4. Enter a project name and select **Create and link**.

5. In the setup pull request, fill in `app.start` in `.github/kane-cli.yml` with how your app builds and starts. Then merge the pull request.
6. Commit your tests to the repository with Kane CLI, in `.testmuai/assurance.json` and `.testmuai/tests/`. Without them there are no tests to run. To create them, see [how to design tests with Kane CLI](https://www.testmuai.com/docs/kane-cli-assurance-design).
7. Comment `@kane-cli check impact` on a pull request.

## Next Steps

- [Start your first TestMu Embody session](/support/docs/embody-quickstart/)
