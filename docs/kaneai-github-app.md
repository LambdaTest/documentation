---
id: github-app-integration
title: TestMu AI Cloud GitHub App
hide_title: true
sidebar_label: TestMu AI Cloud GitHub App
toc_max_heading_level: 2
description: "Install the TestMu AI Cloud GitHub App, then comment @kane-cli on a pull request to run the tests your change affects and see the results on GitHub."
keywords:
  - "github app"
  - "testmu ai cloud"
  - "@kane-cli"
  - "pull request testing"
  - "test manager"
  - "branch protection"
url: https://www.testmuai.com/support/docs/github-app-integration/
site_name: TestMu AI
slug: github-app-integration/
canonical: https://www.testmuai.com/support/docs/github-app-integration/
---
import BrandName, { BRAND_URL } from '@site/src/component/BrandName';
import { CookieTrackingSignup } from '@site/src/component/CookieTracking';
import VerifiedTag from '@site/src/component/verifiedTag';

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
  "@context": "https://schema.org",
  "@type": [
    "Article",
    "TechArticle"
  ],
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://www.testmuai.com/support/docs/github-app-integration/"
  },
  "headline": "TestMu AI Cloud GitHub App",
  "description": "Install the TestMu AI Cloud GitHub App, then comment @kane-cli on a pull request to run the tests your change affects and see the results on GitHub.",
  "url": "https://www.testmuai.com/support/docs/github-app-integration/",
  "image": {
    "@type": "ImageObject",
    "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
    "width": 1200,
    "height": 630
  },
  "inLanguage": "en",
  "articleSection": "Kane CLI",
  "keywords": [
    "github app",
    "testmu ai cloud",
    "@kane-cli"
  ],
  "proficiencyLevel": "Beginner",
  "author": {
    "@type": "Organization",
    "@id": "https://www.testmuai.com/#organization",
    "name": "TestMu AI",
    "url": "https://www.testmuai.com/"
  },
  "publisher": {
    "@type": "Organization",
    "@id": "https://www.testmuai.com/#organization",
    "name": "TestMu AI",
    "alternateName": [
      "TestMuAI",
      "TestMu",
      "LambdaTest"
    ],
    "url": "https://www.testmuai.com/",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/logo.png"
    },
    "sameAs": [
      "https://www.linkedin.com/company/testmu-ai/",
      "https://x.com/testmuai",
      "https://www.youtube.com/@TestMuAI"
    ]
  },
  "dateModified": "2026-12-23T04:00:00+05:30"
}) }}
/>

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify([
  {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "Set up the TestMu AI Cloud GitHub App",
    "step": [
      {
        "@type": "HowToStep",
        "position": 1,
        "name": "Step 1: Connect GitHub",
        "text": "Open TestMu AI Cloud on the Integrations page, click Connect GitHub, and choose the repositories to test. An organization owner approves the install.",
        "url": "https://www.testmuai.com/support/docs/github-app-integration/#step-1-connect-github"
      },
      {
        "@type": "HowToStep",
        "position": 2,
        "name": "Step 2: Open the setup pull request",
        "text": "Link each repository to its Test Manager project and click Open setup PR.",
        "url": "https://www.testmuai.com/support/docs/github-app-integration/#step-2-open-the-setup-pull-request"
      },
      {
        "@type": "HowToStep",
        "position": 3,
        "name": "Step 3: Review and merge",
        "text": "Check app.start and app.url in .github/kane-cli.yml, then merge the setup pull request into the default branch.",
        "url": "https://www.testmuai.com/support/docs/github-app-integration/#step-3-review-and-merge"
      },
      {
        "@type": "HowToStep",
        "position": 4,
        "name": "Step 4: Ask your first question",
        "text": "Post a new comment that starts with @kane-cli on a pull request, for example @kane-cli does this break checkout?",
        "url": "https://www.testmuai.com/support/docs/github-app-integration/#step-4-ask-your-first-question"
      }
    ]
  }
]) }}
/>

# TestMu AI Cloud GitHub App

Test any pull request by writing a comment. Mention `@kane-cli` on a pull request, and Kane CLI runs the tests your change affects against that pull request's own build, then replies with the result and the evidence.

Tests run in Chrome on your own GitHub Actions runners, and the app stores no keys in your repository.

<img loading="lazy" src={require('../assets/images/kaneai-github-app/pr-kaneai-result-comment.png').default} alt="Result comment on a pull request: merge blocked, one of three tests failed, with the failing test named" className="doc_img"/>

---

## How It Works

When someone posts a new comment with a line that starts with `@kane-cli` on a pull request, the kane-cli workflow in your repository starts on a GitHub Actions runner and does the following:

1. **Answers in one conversation per pull request.** Later comments on the same pull request carry on where earlier ones left off, so a follow-up such as `rerun the failed ones` knows which tests ran before.
2. **Checks impact.** Kane CLI compares the pull request's diff with the requirements your tests verify, and names the existing tests the change affects, with a reason for each.
3. **Starts your app on the runner.** The workflow builds and serves the pull request's own code with the `app.start` command from `.github/kane-cli.yml`.
4. **Runs the tests.** Kane CLI runs the affected tests against your app's URL in Chrome on the runner and judges the run against your policy, if you set one.
5. **Reports in the pull request.** Kane CLI reacts with 👀, edits one working comment with a line per test (waiting, running, passed or failed), then posts its answer and mentions you so you get a notification. It completes the checks `kane-cli / tests` and `kane-cli / policy`.
6. **Keeps the evidence.** The sealed evidence pack is uploaded as a workflow artifact and linked to the hosted Evidence Viewer.

Replies and checks come from the TestMu AI Cloud GitHub App. Each test run uses <BrandName /> credits.

### The Result Comment

A result comment has these parts:

- **A scorecard** with the number of impacted tests, new tests, failing tests and healed tests, and the policy result.
- **Your question**, quoted.
- **A verdict**: a red **Merge blocked** alert or a green **Clear to merge** alert.
- **The answer** to your question, addressed to you.
- **To merge**, a checklist of the failing tests and the failed policy gates, each gate with the required value and the actual value.
- **Folded sections** for Tests (each test links to its Test Manager case), Policy and Why these tests.
- **An Evidence line** that links to the evidence pack.
- **Try next**, up to three follow-up asks you can copy.

A result comment looks like this (trimmed):

```markdown
kane-cli · checkout-pr   [4 impacted] [0 new] [2 failing] [policy failed]

> does this break checkout?

> [!CAUTION]
> Merge blocked. 2 of 4 tests failed, so the checkout-pr policy failed.

@octocat Yes, this PR breaks checkout. Every test that reads the subtotal fails.

To merge
- [ ] Fix TC-123 · Apply SPRING2026 without changing free shipping
- [ ] All tests pass · required 0 failed, this run 2 failed

▸ Tests · 4 ran · 2 failed
▸ Policy checkout-pr · failed
▸ Why these tests · the change touches 2 requirements

Evidence · Open the evidence pack
Try next: @kane-cli rerun the failed ones
```

### The Note on Every New Pull Request

When a pull request opens, Kane CLI posts a short note. It says what the pull request changes, how the repository is set up (the linked Test Manager project, the policy and whether `auto_continue` is on), and lists five asks you can copy into a comment. The note needs no sign-in and uses no credits. Set `intro: false` in `.github/kane-cli.yml` to turn it off.

<img loading="lazy" src={require('../assets/images/kaneai-github-app/new-pr-note.png').default} alt="Kane CLI note on a new pull request with what it changes, the setup and five asks to copy" className="doc_img"/>

## Test Impact Analysis

Before running anything, Kane CLI reads the pull request's diff and matches it against the requirements your Test Manager tests verify. It lists every existing test the change affects, with a short reason for each, and splits them into two groups:

- **Impacted** tests already exist on the base branch and cover code the pull request changes.
- **New in this PR** tests were added by the pull request itself.

Ask `@kane-cli which tests does this PR impact?` to see the list without running it, or `@kane-cli does this break checkout?` to check impact and run the tests in one step. With `auto_continue: true` in `.github/kane-cli.yml`, Kane CLI runs the impacted tests straight after listing them. The **Why these tests** section of the result comment shows the same reasons.

<img loading="lazy" src={require('../assets/images/kaneai-github-app/kaneai-working-comment.png').default} alt="Working comment listing the impacted tests with a reason for each and the progress of each test" className="doc_img"/>

---

---

## Before You Begin

You need:

- **A <BrandName /> account with credits.** Each test run uses credits. <a href="https://www.testmuai.com/register/?redirectTo=https://kaneai.lambdatest.com/allocate-kane" onClick={CookieTrackingSignup}>Sign up</a> to start a 7-day free trial.
- **A GitHub organization owner** to approve the install.
- **A Test Manager project with designed tests** for your app, with the tests committed to the repository in `.testmuai/tests/`. See [Designing tests from use cases](/support/docs/kane-cli-assurance-design/).
- **The command that builds and starts your app** on Linux, for example `npm ci && npm run build && npm start`.

:::note
Pull requests from forks aren't supported.
:::

---

## Set Up the App

Setup takes about 3 minutes once an organization owner approves the install.

### Step 1: Connect GitHub

1. Open [TestMu AI Cloud](https://integrations.lambdatest.com/testmu-ai-cloud) on the Integrations page and click **Connect GitHub**.
2. On GitHub, choose **Only select repositories**, pick the repositories to test, and click **Install**.

<img loading="lazy" src={require('../assets/images/kaneai-github-app/install-select-repositories.png').default} alt="GitHub install page for TestMu AI Cloud with Only select repositories chosen" className="doc_img"/>

**Result:** the Integrations page lists the repositories you chose.

### Step 2: Open the Setup Pull Request

For each repository in the list:

1. Click **Link project** and pick the Test Manager project that holds its tests.
2. Click **Open setup PR**.

<img loading="lazy" src={require('../assets/images/kaneai-github-app/integrations-repositories.png').default} alt="Integrations page listing repositories with their setup status, Test Manager project and Open setup PR button" className="doc_img"/>

**Result:** the app opens a pull request named **Set up kane-cli on pull requests** in the repository.

:::tip
Turn on **Fill in app.start for me** to have KaneAI suggest how your app starts. It reads build files such as `package.json` and `Dockerfile`, and never reads `.env` files.
:::

### Step 3: Review and Merge

The setup pull request adds a workflow and a settings file, `.github/kane-cli.yml`. It adds no secrets.

1. In `.github/kane-cli.yml`, check that `app.start` builds and starts your app, and that `app.url` is the address it runs on.
2. Merge the pull request into your default branch.

<img loading="lazy" src={require('../assets/images/kaneai-github-app/setup-pull-request.png').default} alt="Setup pull request adding the workflow and the .github/kane-cli.yml settings file" className="doc_img"/>

**Result:** the repository shows **Merged** on the Integrations page.

### Step 4: Ask Your First Question

On any open pull request, post a new comment:

<VerifiedTag value="Verified" />

```text
@kane-cli does this break checkout?
```

<img loading="lazy" src={require('../assets/images/kaneai-github-app/kaneai-working-comment.png').default} alt="Working comment listing the affected tests and their progress" className="doc_img"/>

**Result:** Kane CLI reacts with 👀, shows progress for each test, then posts its answer and mentions you.

---

## Ask @kane-cli

Start a line with `@kane-cli`, then ask in your own words. These are the most common requests:

| Ask | What happens |
|-----|--------------|
| `@kane-cli does this break checkout?` | Finds the tests the change affects and runs them |
| `@kane-cli rerun the failed ones` | Runs only the tests that failed last time |
| `@kane-cli run the "Apply a promo code" tests` | Runs the tests you name from the linked project |
| `@kane-cli why did "Apply a promo code" fail?` | Explains the failure from the last run, without running anything |
| `@kane-cli help` | Lists everything you can ask |

<details>
<summary style={{background: 'transparent', color: 'inherit'}}>More requests</summary>

| Ask | What happens |
|-----|--------------|
| `@kane-cli which tests does this PR impact?` | Lists the affected tests with a reason for each, then runs them unless you turned off `auto_continue` |
| `@kane-cli go ahead` | Runs the affected tests |
| `@kane-cli run them with the checkout policy` | Runs the tests and judges them against a policy you named in the settings |
| `@kane-cli what does this PR change?` | Summarizes the pull request |
| `@kane-cli show the results as a chart` | Shows the last results as a chart |
| `@kane-cli explain the policy` | Explains the rules that judge each run |

</details>

Kane CLI keeps one conversation per pull request, so a follow-up such as `rerun the failed ones` knows which tests ran before.

A check or a run is work that outlasts the reply. Kane CLI says it has started, and posts the result with its answer when the work is done. One request starts at most one test run per job.

When Kane CLI's conversation can't be reached, or the repository links no project, Kane CLI falls back to simple word rules: `help`; `go ahead`, `run` or `rerun` (with `fail` for the failed tests); `check`, `impact`, `break` or `affect`. Any other comment gets a short "couldn't read that" reply. Replies made this way carry the note *kane's reader was unavailable; matched by keywords*.

---

<a id="review-the-evidence"></a>

## Evidence Pack and Evidence Viewer

Every run that executes tests produces a sealed evidence pack with the steps, screenshots, logs and failures of the run. The workflow uploads it as a workflow artifact, and the result comment links to it in the hosted Evidence Viewer. Click **Open the evidence pack** in the result comment to see it.

The report step also publishes the Evidence Viewer, with the pack built in, to the pull request's **Artifacts** tab (a GitHub preview feature), so reviewers open it without downloading anything. This step is skipped when the upload would be over 9.5 MB. The result comment is posted first and gains a link to the viewer once it is published.

<img loading="lazy" src={require('../assets/images/kaneai-github-app/evidence-viewer.png').default} alt="Evidence Viewer for a failed test: the failing step, the reason it failed, and the screenshot of the shopping bag at that step" className="doc_img"/>

---

<a id="configure-kane-cli-with-githubkane-cliyml"></a>

## Configuration

The setup pull request creates `.github/kane-cli.yml`. Kane CLI reads it from the **default branch** only, so a pull request can't change its own rules. A complete file looks like this:

<VerifiedTag value="Verified" />

```yaml
version: 1

# Who may ask kane-cli questions, and who may make it run tests.
access:
  ask: [OWNER, MEMBER, COLLABORATOR]
  run: [OWNER, MEMBER, COLLABORATOR]

# Named policies a request can pick ("@kane-cli run them with the checkout policy").
policies:
  checkout: .github/kane/checkout-policy.yaml

# The policy every run is judged against.
policy: .github/kane/checkout-policy.yaml

auto_continue: true
heal: true
parallel: 2

# The PR's own build, started from the PR checkout while its tests run.
app:
  start: npm ci --no-audit --no-fund && npm run build && npm start
  url: http://127.0.0.1:3000
  ready_path: /
  timeout_seconds: 300
```

### Settings

If a setting is wrong, Kane CLI replies on the pull request with the name of the setting to fix.

<details>
<summary style={{background: 'transparent', color: 'inherit'}}>View all settings and defaults</summary>

| Key | Default | Meaning |
|-----|---------|---------|
| `version` | `1` | Must be `1` |
| `access.ask` | `[OWNER, MEMBER, COLLABORATOR]` | Who can ask questions, by their GitHub role in the repository. `MEMBER` also covers anyone with write access |
| `access.run` | `[OWNER, MEMBER, COLLABORATOR]` | Who can run tests, by the same roles |
| `policies` | `{}` | Named policies a request can pick, as `name: path` |
| `policy` | none | The policy file every run is judged against |
| `auto_continue` | `true` | `true` runs the affected tests right away. `false` lists them and waits for `@kane-cli go ahead` |
| `heal` | `true` | `true` re-records a test step that no longer matches the page and marks that test in the comment. `false` reports the step as failed |
| `intro` | `true` | Used only when you [set up without the app](#set-up-without-the-app). `true` posts a short note on each new pull request. `false` turns it off |
| `parallel` | `1` | How many tests run at once on the runner (1 to 8), with one Chrome each |
| `app.start` | none | Command that builds and serves the app from the pull request's code. Without `app`, tests run against their own `url:` |
| `app.url` | `http://127.0.0.1:3000` | Where the app answers. Every test opens this URL first |
| `app.ready_path` | `/` | Path polled until the app answers |
| `app.timeout_seconds` | `60` | How long Kane CLI waits for the app (1 to 900). Allow time for the build |

</details>

### Runners

The setup pull request uses the GitHub-hosted `ubuntu-latest` runner, where Kane CLI installs Chrome for you. On a self-hosted runner:

- Keep the `install-chrome` input on, or set `KANE_CLI_CHROME_PATH` to your Chrome.
- Keep the port in `app.url` free.
- Expect runs on the same machine to wait for each other.

---

<a id="block-merges-with-policies-and-checks"></a>

## Block Merges on Failures

Each run reports two checks on the pull request:

| Check | Passes | Fails |
|-------|--------|-------|
| `kane-cli / tests` | Every test that ran passed | A test failed, or the run hit an error |
| `kane-cli / policy` | The run met every blocking rule in your policy | A blocking rule failed. This check appears only when you set a policy |

GitHub blocks the merge only when you make a check required. In your repository, go to **Settings** > **Branches**, edit the branch protection rule, and add the checks under **Require status checks to pass before merging**.

<img loading="lazy" src={require('../assets/images/kaneai-github-app/rerun-clear-to-merge.png').default} alt="Reply after a rerun with a Clear to merge verdict and both checks passing" className="doc_img"/>

### Add a Policy

A policy is a list of rules, called gates, that each run must meet.

1. Save a policy file, for example `.github/kane/checkout-policy.yaml`.
2. Name the file under `policy` in `.github/kane-cli.yml`.
3. Merge both files into the default branch.

A gate with `severity: blocking` fails the check. A gate with `severity: warning` is reported but doesn't fail it.

<details>
<summary style={{background: 'transparent', color: 'inherit'}}>View an example policy</summary>

<VerifiedTag value="Verified" />

```yaml
policy: checkout-pr
gates:
  - id: no-broken-tests
    metric: totals.broken
    equals: 0
    severity: blocking
    message: Every checkout test must pass.
  - id: full-pass-rate
    metric: pass_rate
    min: 1
    severity: blocking
    message: The pass rate must be 100%.
  - id: every-test-checks
    metric: metrics.tests_without_checks
    equals: 0
    severity: blocking
    message: Every test must assert something.
  - id: no-healed-tests
    metric: metrics.heal.healed_tests
    max: 0
    severity: warning
    message: A healed test means the UI moved under a recorded step; review the heal.
```

</details>

---

## Security

- **Sign-in without secrets.** On each run, GitHub gives the workflow a signed identity token (OIDC). <BrandName /> checks it and returns two short-lived tokens: one for this repository on GitHub, and one for your <BrandName /> account that lasts an hour.
- **Your team only.** By default, owners, members and collaborators can ask questions and run tests. Change this with [`access`](#settings).
- **No forks.** Kane CLI refuses pull requests from forks. For private repositories, also keep **Run workflows from fork pull requests** off on GitHub.
- **Your code runs on your runner.** Kane CLI builds and starts the pull request's code on your GitHub Actions runner. Use a runner that is discarded after each job, such as `ubuntu-latest`, not a long-lived machine that holds other credentials.
- **Secrets stay away from your app.** The app under test starts with none of the job's secrets or tokens in its environment.
- **What <BrandName /> receives.** Your comment, your GitHub login and role, the repository, the pull request number and commit, and the linked project. The pull request's description, changed files, diff and test results are read only when needed to answer.
- **Evidence.** The workflow keeps each evidence pack as a GitHub artifact for 30 days. Change `retention-days` in the workflow to keep it for longer or shorter.

### App Permissions

GitHub shows these permissions when you install the app. They apply only to the repositories you choose.

| Permission | Access | Used to |
|------------|--------|---------|
| Contents | Read and write | Read build files and create the setup branch |
| Workflows | Read and write | Add the workflow file in the setup pull request |
| Pull requests, Issues | Read and write | Open the setup pull request and reply to comments |
| Checks, Commit statuses | Read and write | Report results on the pull request |
| Actions, Metadata | Read | Read workflow runs and basic repository details |

---

<a id="set-up-without-the-github-app"></a>

## Set Up Without the App

If you can't install a GitHub App, run the same [GitHub Action](https://github.com/LambdaTest/kane-cli/tree/main/integrations/github-action/kane-cli-pr) with repository secrets:

1. Add `LT_USERNAME` and `LT_ACCESS_KEY` as repository secrets. Find them in your <BrandName /> dashboard under **Settings** > **Keys**.
2. Copy [kane-cli.yml](https://github.com/LambdaTest/kane-cli/blob/main/integrations/github-action/kane-cli-pr/examples/kane-cli.yml) to `.github/kane-cli.yml`, and set `app.start` and `app.url` for your app.
3. Copy [checkout-policy.yaml](https://github.com/LambdaTest/kane-cli/blob/main/integrations/github-action/kane-cli-pr/examples/checkout-policy.yaml) to `.github/kane/checkout-policy.yaml`.
4. Copy [kane.yml](https://github.com/LambdaTest/kane-cli/blob/main/integrations/github-action/kane-cli-pr/examples/kane.yml) to `.github/workflows/kane.yml`.
5. Merge the files into your default branch.

With this setup, replies come from `github-actions[bot]`. Kane CLI also posts a short note on each new pull request with questions you can ask. Set `intro: false` in `.github/kane-cli.yml` to turn the note off.

<details>
<summary style={{background: 'transparent', color: 'inherit'}}>View the full workflow</summary>

<VerifiedTag value="Verified" />

```yaml
name: kane-cli

on:
  issue_comment:
    types: [created]
  pull_request_review_comment:
    types: [created]
  # The note on each new pull request. Remove this event to never post it.
  pull_request:
    types: [opened, reopened, ready_for_review]

permissions:
  contents: read
  issues: write
  pull-requests: write
  checks: write

jobs:
  intro:
    # Needs only the workflow token: no checkout, no sign-in, no secrets.
    if: github.event_name == 'pull_request'
    runs-on: ubuntu-latest
    timeout-minutes: 5
    steps:
      - uses: LambdaTest/kane-cli/integrations/github-action/kane-cli-pr@kane-cli-pr-v1
        with:
          phase: intro

  kane:
    # The action itself only answers a comment with a line that starts with @kane-cli.
    if: github.event.comment.user.type != 'Bot' && contains(github.event.comment.body, '@kane-cli')
    # One kane-cli job per pull request at a time; a second comment waits for the first.
    concurrency:
      group: kane-${{ github.event.issue.number || github.event.pull_request.number }}
      cancel-in-progress: false
    runs-on: ubuntu-latest
    timeout-minutes: 60
    steps:
      # The default branch, by name: policy files are read from here.
      - uses: actions/checkout@v4
        with:
          ref: ${{ github.event.repository.default_branch }}
          persist-credentials: false

      # The PR head, for impact and runs. fetch-depth 0 brings the base commit.
      - name: Check out the PR head
        if: github.event.issue.pull_request || github.event.pull_request
        uses: actions/checkout@v4
        with:
          ref: refs/pull/${{ github.event.issue.number || github.event.pull_request.number }}/head
          path: pr
          fetch-depth: 0
          persist-credentials: false

      - name: kane-cli
        id: kane
        uses: LambdaTest/kane-cli/integrations/github-action/kane-cli-pr@kane-cli-pr-v1
        with:
          phase: run
          username: ${{ secrets.LT_USERNAME }}
          access-key: ${{ secrets.LT_ACCESS_KEY }}
          pr-path: pr

      - name: Upload the evidence pack
        id: evidence
        if: always() && steps.kane.outputs.evidence-path != ''
        uses: actions/upload-artifact@v4
        with:
          name: kane-evidence-${{ github.run_id }}-${{ github.run_attempt }}
          path: ${{ steps.kane.outputs.evidence-path }}
          if-no-files-found: ignore
          retention-days: 30

      - name: Upload kane-cli's run log
        if: always() && steps.kane.outputs.logs-path != ''
        uses: actions/upload-artifact@v4
        with:
          name: kane-logs-${{ github.run_id }}-${{ github.run_attempt }}
          path: ${{ steps.kane.outputs.logs-path }}
          if-no-files-found: ignore
          retention-days: 30

      - name: kane-cli report
        if: always()
        uses: LambdaTest/kane-cli/integrations/github-action/kane-cli-pr@kane-cli-pr-v1
        with:
          phase: report
          username: ${{ secrets.LT_USERNAME }}
          access-key: ${{ secrets.LT_ACCESS_KEY }}
          artifact-id: ${{ steps.evidence.outputs.artifact-id }}
```

</details>

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| No reply to your comment | Post a new comment with `@kane-cli` at the start of a line. Edited comments, mentions in the middle of a sentence, quotes and code blocks are ignored |
| Kane CLI says it isn't set up on this repository | Merge the setup pull request linked in the reply |
| You aren't allowed to ask or run tests | Ask a repository admin to add you under [`access`](#settings) in `.github/kane-cli.yml` |
| Sign-in was refused | Check that the app is installed on the repository and that the workflow still has the `id-token: write` permission |
| The app never answered | Check `app.start` and `app.url`, and raise `app.timeout_seconds` if the build is slow |
| The reply names a wrong setting | Fix that setting in `.github/kane-cli.yml` on the default branch |
| The reply says *matched by keywords* | Link the repository to a Test Manager project on the Integrations page |

If the problem continues, contact [support](mailto:support@testmuai.com) with a link to the pull request comment.

---

## Uninstall

1. Open the [TestMu AI Cloud app on GitHub](https://github.com/apps/testmu-ai-cloud) and click **Configure**.
2. Under **Danger zone**, click **Uninstall** and confirm.

After this, `@kane-cli` stops answering in every repository that uses the app. Install the app again to restore it.
