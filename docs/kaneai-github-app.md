---
id: github-app-integration
title: KaneAI GitHub App Integration
hide_title: true
sidebar_label: KaneAI GitHub App Integration
description: Connect GitHub to TestMu AI, merge one setup pull request, and comment @KaneAI on a pull request to run your team's tests on the PR's own build, with results, evidence and merge checks in GitHub.
keywords:
  - github app
  - kaneai github app
  - "@KaneAI"
  - pull request testing
  - kane-cli-pr
  - test manager
  - impact analysis
  - evidence pack
  - branch protection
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
    "headline": "KaneAI GitHub App Integration",
    "description": "Connect GitHub to TestMu AI, merge one setup pull request, and comment @KaneAI on a pull request to run your team's tests on the PR's own build, with results, evidence and merge checks in GitHub.",
    "url": "https://www.testmuai.com/support/docs/github-app-integration/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "KaneAI",
    "keywords": [
      "kaneai github app",
      "pull request testing",
      "kane-cli-pr"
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
    "hasPart": [
      {
        "@type": "SoftwareSourceCode",
        "name": "A comment that asks KaneAI to test a pull request",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "@KaneAI does this break checkout?"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Example .github/kane-cli.yml",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "version: 1\naccess:\n  ask: [OWNER, MEMBER, COLLABORATOR]\n  run: [OWNER, MEMBER, COLLABORATOR]\npolicies:\n  checkout: .github/kane/checkout-policy.yaml\npolicy: .github/kane/checkout-policy.yaml\nauto_continue: true\nheal: true\nparallel: 2\napp:\n  start: npm ci --no-audit --no-fund && npm run build && npm start\n  url: http://127.0.0.1:3000\n  ready_path: /\n  timeout_seconds: 300"
      }
    ],
    "dateModified": "2026-12-22T18:00:00+05:30"
  }) }}
/>

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Set up the KaneAI GitHub App",
      "description": "Connect GitHub to TestMu AI, link each repository to a Test Manager project, merge the setup pull request, and comment @KaneAI on a pull request.",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Step 1: Connect GitHub from the Integrations page",
          "text": "Open the Integrations page in your TestMu AI account, choose Connect GitHub, and pick the repositories KaneAI should test. An owner of the GitHub organization approves the install.",
          "url": "https://www.testmuai.com/support/docs/github-app-integration/#step-1-connect-github-from-the-integrations-page"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Step 2: Link each repository to a Test Manager project",
          "text": "On the Integrations page, link each repository to the Test Manager project that holds its designed tests. Turn on Fill in app.start for me if you want KaneAI to suggest how the app starts from build files such as package.json or a Dockerfile. KaneAI never reads .env files.",
          "url": "https://www.testmuai.com/support/docs/github-app-integration/#step-2-link-each-repository-to-a-test-manager-project"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Step 3: Review and merge the setup pull request",
          "text": "The KaneAI GitHub App opens a setup pull request with a workflow that signs in with auth: oidc and a .github/kane-cli.yml configuration file. The repository needs no secrets. Check app.start and app.url, then merge the pull request into the default branch.",
          "url": "https://www.testmuai.com/support/docs/github-app-integration/#step-3-review-and-merge-the-setup-pull-request"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Step 4: Comment @KaneAI on a pull request",
          "text": "Open a pull request and post a new comment that starts with @KaneAI, for example @KaneAI does this break checkout?. KaneAI finds the tests the change affects, runs them against the pull request's own build, and posts the result with the evidence pack and the checks kane-cli / tests and kane-cli / policy.",
          "url": "https://www.testmuai.com/support/docs/github-app-integration/#step-4-comment-kaneai-on-a-pull-request"
        }
      ]
    }
  ]) }}
/>

# KaneAI GitHub App Integration

The KaneAI GitHub App lets anyone on your team test a pull request by writing a comment. A reviewer writes `@KaneAI does this break checkout?`, and KaneAI works out which of your existing tests the change affects, runs them in a real headless Chrome browser against the pull request's own build, and answers in the pull request.

The answer includes the test results, a link to the sealed evidence pack, a policy verdict, and two checks, `kane-cli / tests` and `kane-cli / policy`, that you can require before merge. The tests run on your own GitHub Actions runners, and with the GitHub App the repository stores no keys.

<img loading="lazy" src={require('../assets/images/kaneai-github-app/pr-kaneai-result-comment.png').default} alt="KaneAI result comment on a pull request with test results, the likely cause and a blocked merge" className="doc_img"/>

:::info Trigger word
`@KaneAI` is the trigger word. `@kane` also works, and `@kane-cli` keeps working for workflows that were set up before `@KaneAI` was added. The `@KaneAI` trigger ships in version 1.1.0 of the kane-cli-pr GitHub Action.
:::

---

## How It Works

When someone posts a new comment that contains `@KaneAI` on a pull request, the KaneAI workflow in your repository starts on a GitHub Actions runner and does the following:

1. **Answers in one conversation per pull request.** Later comments on the same pull request carry on where earlier ones left off.
2. **Checks impact.** Kane CLI compares the pull request's diff with the requirements your tests verify, and names the existing tests the change affects, with a reason for each. It splits them into **impacted** tests, which exist on the base branch, and tests that are **new in this PR**.
3. **Starts your app on the runner.** The workflow builds and serves the pull request's own code with the `app.start` command from `.github/kane-cli.yml`.
4. **Runs the tests.** Kane CLI runs the affected tests against your app's URL in headless Chrome and judges the run against your policy, if you set one.
5. **Reports in the pull request.** KaneAI reacts with 👀, edits one working comment with live progress, then posts its answer and mentions you so you get a notification. It completes the checks `kane-cli / tests` and `kane-cli / policy`.
6. **Keeps the evidence.** The sealed evidence pack is uploaded as a workflow artifact and linked to the hosted Evidence Viewer at [evidence.lambdatest.com](https://evidence.lambdatest.com).

A result comment looks like this (trimmed):

```markdown
**You asked**
> does this break checkout?

@octocat Yes, this PR breaks checkout. Every test that reads the subtotal fails.

[impacted 4] [new in PR 0] [passing 2] [policy failed]

Tests: 4 ran, 2 failed
  | Failed | Apply SPRING2026 without changing free shipping | discount -$13.00 instead of -$12.00 |
Why these tests: the change touches 2 requirements
Evidence: Open the evidence pack
Policy checkout-pr: failed
  | Failed | All tests pass | 0 failed | 2 failed |
```

---

## Prerequisites

Before you set up the KaneAI GitHub App, make sure you have the following:

- **A <BrandName /> account with KaneAI access.** <a href="https://www.testmuai.com/register/?redirectTo=https://kaneai.lambdatest.com/allocate-kane" onClick={CookieTrackingSignup}>Sign up now</a> if you don't have an account yet. New signups can start a 7-day free trial.
- **A GitHub organization owner** who can approve the app install.
- **A Test Manager project with designed tests for your app.** Impact compares the pull request's diff with the requirements your tests verify, so the repository must be linked to a Test Manager project, and its designed tests must be committed in `.testmuai/tests/*_test.md`. Commit each test's `output-<name>/` directory beside it so the runner replays the recorded steps instead of re-authoring them. See [Kane CLI shared projects and assurance](https://github.com/LambdaTest/kane-cli/blob/main/docs/user-guide/assurance/overview.md) for linking a folder and designing tests.
- **A command that builds and starts your app** on a Linux runner. It becomes `app.start` in `.github/kane-cli.yml`.
- **Kane CLI 0.10.20 or newer on the runner.** The workflow installs the latest Kane CLI by default. With an older version, the impact check or the test run ends in an error reply on the pull request.

<div style={{textAlign: 'center', margin: '20px 0'}}>
<a href="https://www.testmuai.com/register/?redirectTo=https://kaneai.lambdatest.com/allocate-kane" style={{display: 'inline-block', backgroundColor: '#1F883D', color: '#ffffff', padding: '8px 18px', borderRadius: '6px', fontSize: '14px', fontWeight: '600', textDecoration: 'none'}}>Start KaneAI Free Trial →</a>
</div>

<img loading="lazy" src={require('../assets/images/kaneai-github-app/allocate-free-kane-trial.png').default} alt="KaneAI free trial signup" className="doc_img"/>

---

## Set Up the KaneAI GitHub App

Setup takes about 3 minutes once an organization owner approves the install.

### Step 1: Connect GitHub from the Integrations Page

1. Open the **Integrations** page in your <BrandName /> account and choose **Connect GitHub**.

<img loading="lazy" src={require('../assets/images/kaneai-github-app/connect-github.png').default} alt="KaneAI on GitHub card on the Integrations page with the Connect GitHub button" className="doc_img"/>

2. Pick the repositories KaneAI should test. You can start with a few repositories and add more later.
3. An owner of the GitHub organization approves the install.

<img loading="lazy" src={require('../assets/images/kaneai-github-app/install-select-repositories.png').default} alt="GitHub install page for LambdaTest AI Cloud with Only select repositories chosen" className="doc_img"/>

### Step 2: Link Each Repository to a Test Manager Project

The Integrations page lists the connected repositories with their setup status. For each repository:

1. Use **Link project** to pick the Test Manager project that holds the repository's tests.
2. Optionally turn on **Fill in app.start for me**. KaneAI reads build files such as `package.json` or a `Dockerfile` to suggest how the app starts. It never reads `.env` files.
3. Choose **Open setup PR**.

When the pull request checkout has no `.testmuai/assurance.json`, KaneAI writes one from this link before it runs. A committed `.testmuai/assurance.json` always wins over the link.

<img loading="lazy" src={require('../assets/images/kaneai-github-app/integrations-repositories.png').default} alt="Integrations page listing repositories with setup status, app.start, Test Manager project and Open setup PR" className="doc_img"/>

### Step 3: Review and Merge the Setup Pull Request

The KaneAI GitHub App opens a setup pull request in the repository. It adds:

- **A workflow** that runs KaneAI on your GitHub Actions runners when someone comments `@KaneAI`. It signs in with `auth: oidc`, so the repository needs no secrets.
- **`.github/kane-cli.yml`**, the configuration that tells KaneAI who may ask, which policy applies and how to start your app.

Before you merge, check that `app.start` builds and serves your app and that `app.url` is where it answers. Merge the pull request into the default branch, because KaneAI reads `.github/kane-cli.yml` and the policy files from the default branch only.

<img loading="lazy" src={require('../assets/images/kaneai-github-app/setup-pull-request.png').default} alt="Setup pull request adding the KaneAI workflow and .github/kane-cli.yml" className="doc_img"/>

#### How the Workflow Signs In Without Secrets

With `auth: oidc`, each KaneAI step trades the job's GitHub OIDC token at the Kane exchange for two tokens: a Kane App token scoped to this repository, and a <BrandName /> token that lasts one hour. Replies and checks come from the Kane App. A long run exchanges new tokens before the old ones expire.

The workflow needs these permissions:

<VerifiedTag value="Verified" />

```yaml
permissions:
  contents: read
  id-token: write
  issues: write # only to tell the PR when kane-cli can't sign in
```

The `issues: write` permission covers one case: when the exchange refuses a step's sign-in, Kane CLI posts the reason on the pull request with the workflow token, because there is no App token to post with. A network error, a 429 or a 5xx from the exchange is retried once first.

Both KaneAI steps in the workflow set `auth: oidc`, because each step exchanges its own tokens:

<VerifiedTag value="Verified" />

```yaml
      - name: kane-cli
        id: kane
        uses: LambdaTest/kane-cli/integrations/github-action/kane-cli-pr@kane-cli-pr-v1
        with:
          phase: run
          auth: oidc
          pr-path: pr

      # ... the two upload steps

      - name: kane-cli report
        if: always()
        uses: LambdaTest/kane-cli/integrations/github-action/kane-cli-pr@kane-cli-pr-v1
        with:
          phase: report
          auth: oidc
          artifact-id: ${{ steps.evidence.outputs.artifact-id }}
```

### Step 4: Comment @KaneAI on a Pull Request

Open a pull request and post a new comment that starts with `@KaneAI`:

<VerifiedTag value="Verified" />

```text
@KaneAI does this break checkout?
```

KaneAI reacts with 👀, edits one working comment while it checks impact and runs the tests, then posts its answer and mentions you.

<img loading="lazy" src={require('../assets/images/kaneai-github-app/kaneai-working-comment.png').default} alt="KaneAI working comment showing live progress after an @KaneAI comment" className="doc_img"/>

:::note
A comment edited to add `@KaneAI` does not start a run, because GitHub sends no event for edits. Post a new comment instead.
:::

---

## What @KaneAI Understands

Write `@KaneAI` at the start of a line, then ask in your own words. KaneAI answers questions about the pull request and its linked Test Manager project, and starts work with these requests:

| Ask | What happens |
|-----|--------------|
| `@KaneAI check impact` or `@KaneAI does this break checkout?` | Lists the tests the change affects, with the reason for each. With `auto_continue: true`, KaneAI runs them straight away |
| `@KaneAI go ahead` or `@KaneAI run them` | Runs the impacted tests on the pull request's build |
| `@KaneAI rerun the failed ones` | Runs only the tests that failed last time |
| `@KaneAI run them with the checkout policy` | Runs the tests and judges them against a named policy from `policies:` |
| `@KaneAI run the "Apply a promo code" tests` | Runs any designed test of the linked project on the pull request's build. A test that isn't committed in the branch is pulled first |
| `@KaneAI why did <test> fail?` | Answers from the last run's results without running anything |
| `@KaneAI what does this PR change?` | Reads the pull request's description, changed files and diff, and answers |
| `@KaneAI help` | Lists what KaneAI can do |

A check or a run is work that outlasts the reply. KaneAI says it has started, and posts the result with its answer when the work is done. One request starts at most one test run per job.

When KaneAI's conversation can't be reached, or the repository links no project, KaneAI falls back to simple word rules: `help`; `go ahead`, `run` or `rerun` (with `fail` for the failed tests); `check`, `impact`, `break` or `affect`. Any other comment gets a short "couldn't read that" reply. Replies made this way carry the note *kane's reader was unavailable; matched by keywords*.

---

## Configure KaneAI with .github/kane-cli.yml

KaneAI reads `.github/kane-cli.yml` from the default branch on every comment, so a pull request cannot change who may run tests or which policy applies. A missing file uses the defaults below. An invalid file gets a reply on the pull request that names the bad key.

| Key | Default | Meaning |
|-----|---------|---------|
| `version` | `1` | Must be `1` |
| `access.ask` | `[OWNER, MEMBER, COLLABORATOR]` | GitHub author associations that may ask KaneAI questions. When the list allows `MEMBER`, a commenter with write access or above counts as `MEMBER` |
| `access.run` | `[OWNER, MEMBER, COLLABORATOR]` | Associations that may make KaneAI run tests |
| `policies` | `{}` | Named policies a request can pick, as `name: path` |
| `policy` | none | The policy file every run is judged against |
| `auto_continue` | `true` | `true`: an impact check runs the impacted tests straight away. `false`: KaneAI lists them and waits for `go ahead` |
| `heal` | `true` | `true` lets adaptive heal re-record a step that no longer matches the page, and the comment marks the healed test. `false` turns healing off, so the gate reports what it saw |
| `parallel` | `1` | How many tests run at once on the runner (1 to 8), with one Chrome each |
| `app.start` | none | Command that builds and serves the pull request's app from the PR checkout. Without `app`, tests run against their own `url:` |
| `app.url` | `http://127.0.0.1:3000` | Where the app answers. Every test opens this URL first |
| `app.ready_path` | `/` | Path polled until the app answers |
| `app.timeout_seconds` | `60` | How long KaneAI waits for the app (1 to 900). Allow time for the build |

### Example .github/kane-cli.yml

<VerifiedTag value="Verified" />

```yaml
version: 1

# Who may ask KaneAI questions, and who may make it run tests.
access:
  ask: [OWNER, MEMBER, COLLABORATOR]
  run: [OWNER, MEMBER, COLLABORATOR]

# Named policies a request can pick ("@KaneAI run them with the checkout policy").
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

The app runs with its own empty home directory and none of the job's secrets or tokens in its environment, and it is stopped when the job ends.

---

## Block Merges with Policies and Checks

A policy file lists quality gates that Kane CLI judges against the run's sealed evidence pack. The verdict sets the `kane-cli / policy` check, and every gate shows in the Policy table of the result comment.

### Example Policy File

Save the policy at `.github/kane/checkout-policy.yaml`, or at any path you name in `.github/kane-cli.yml`:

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

### The Two Checks

| Check | Conclusion |
|-------|------------|
| `kane-cli / tests` | Success when every test that ran passed. Failure on any failed test or an error. Neutral when nothing ran. Cancelled when the job stopped mid-run |
| `kane-cli / policy` | Created only when a policy verdict came back. Success on `pass`, failure otherwise. A missing verdict never turns it green or red |

To block merges on a failed policy, make `kane-cli / policy` a required status check in your branch protection rules.

---

## Evidence Pack and Evidence Viewer

Every run that executes tests produces a sealed evidence pack with the steps, screenshots, logs and failures of the run. The workflow uploads it as a workflow artifact, and the result comment links to it in the hosted Evidence Viewer at [evidence.lambdatest.com](https://evidence.lambdatest.com).

The report step also publishes the Evidence Viewer, with the pack built in, to the pull request's **Artifacts** tab (a GitHub preview feature), so reviewers open it without downloading anything. This step is skipped when the upload would be over 9.5 MB. The result comment is posted first and gains a link to the viewer once it is published.

<img loading="lazy" src={require('../assets/images/kaneai-github-app/evidence-viewer.png').default} alt="Evidence Viewer listing the tests that ran on a pull request with recordings" className="doc_img"/>

---

## Security

- **The pull request's code runs on the runner.** `app.start` builds and serves the pull request's own code. Only people listed in `access.run` can make that happen, and KaneAI refuses on pull requests from forks. Keep **Run workflows from fork pull requests** off for private repositories, and use an ephemeral runner such as `ubuntu-latest` rather than a long-lived machine that holds other credentials.
- **The policy comes from the default branch.** The workflow checks out the default branch by name, and KaneAI reads `.github/kane-cli.yml` and the policy files from there, never from the pull request.
- **Secrets stay out of the app.** The pull request's app gets a separate home directory and an environment without `LT_*`, `GITHUB_TOKEN`, `ACTIONS_*` or the runner's output files.
- **KaneAI reads only what it needs.** KaneAI's conversation receives the comment, the asker's login and association, the repository, the pull request number and head commit, and the linked project. It reads the pull request's description, changed files and diff, test results and the list of tests only when its tools ask for them. Those tools run inside the action on your runner and check `access` themselves, so the conversation can never run a test the asker may not run.

---

## Set Up Without the GitHub App

You can use the kane-cli-pr GitHub Action without the KaneAI GitHub App by signing in with repository secrets:

1. Add `LT_USERNAME` and `LT_ACCESS_KEY` as repository secrets. You find them in your <BrandName /> dashboard under **Settings** > **Keys**.
2. Copy [examples/kane-cli.yml](https://github.com/LambdaTest/kane-cli/blob/main/integrations/github-action/kane-cli-pr/examples/kane-cli.yml) to `.github/kane-cli.yml` on the default branch and set `app.start` and `app.url`.
3. Copy [examples/checkout-policy.yaml](https://github.com/LambdaTest/kane-cli/blob/main/integrations/github-action/kane-cli-pr/examples/checkout-policy.yaml) to `.github/kane/checkout-policy.yaml` and adjust the gates.
4. Copy [examples/kane.yml](https://github.com/LambdaTest/kane-cli/blob/main/integrations/github-action/kane-cli-pr/examples/kane.yml) to `.github/workflows/kane.yml` on the default branch.

With secrets, the action signs Kane CLI in with your username and access key in a per-job home directory, and removes that login when the job ends. Replies and checks come from `github-actions[bot]` unless you set the `bot-login` input.

### Example Workflow with Secrets

<VerifiedTag value="Verified" />

```yaml
name: kane-cli

on:
  issue_comment:
    types: [created]
  pull_request_review_comment:
    types: [created]

permissions:
  contents: read
  issues: write
  pull-requests: write
  checks: write

jobs:
  kane:
    # '@kane' covers @KaneAI, @kane and @kane-cli (contains() ignores case).
    if: github.event.comment.user.type != 'Bot' && contains(github.event.comment.body, '@kane')
    # One KaneAI job per pull request at a time; a second comment waits for the first.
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

For every action input and output, see the [kane-cli-pr action README](https://github.com/LambdaTest/kane-cli/tree/main/integrations/github-action/kane-cli-pr).

---

## Runners

The examples use `ubuntu-latest`. The app under test is built and started on the runner, and the action installs Chrome. On a self-hosted runner, keep the `install-chrome` input on or point `KANE_CLI_CHROME_PATH` at Chrome, make sure the port in `app.url` is free, and expect KaneAI to wait while another Kane CLI test run on the same machine finishes.

---

## Troubleshooting

| What you see | What to do |
|--------------|------------|
| No reply after you edited a comment to add `@KaneAI` | GitHub sends no event for edited comments. Post a new comment |
| A one-line refusal | The commenter's association is not in `access.ask` or `access.run` in `.github/kane-cli.yml`, or the pull request comes from a fork |
| A reply that names a bad key | `.github/kane-cli.yml` on the default branch is invalid. Fix the key it names |
| An error reply about the impact check or the test run | The runner has a Kane CLI older than 0.10.20. Use the default `kane-cli-version: latest` |
| A comment on the pull request saying the sign-in was refused | The Kane exchange refused the OIDC sign-in. Check that the KaneAI GitHub App is installed on the repository and that the workflow has `id-token: write` |
| Replies with the note *kane's reader was unavailable; matched by keywords* | KaneAI's conversation couldn't be reached, or the repository links no Test Manager project. Link the repository on the Integrations page; the job log carries a warning when an admin needs to fix the credentials |
| Tests fail because the app never answered | Check that `app.start` serves the app at `app.url`, and raise `app.timeout_seconds` to allow for the build |
| No Evidence Viewer in the Artifacts tab | The upload would have been over 9.5 MB. Open the evidence pack from the link in the result comment |

---

## Uninstalling the GitHub App

To remove the KaneAI GitHub App from your organization:

1. Open the [GitHub App page](https://github.com/apps/lambdatest-ai-cloud) and click **Configure**.
2. Scroll down to the **Danger Zone** section.
3. Click **Uninstall** and confirm when prompted.

<img loading="lazy" src={require('../assets/images/kaneai-github-app/uninstall-github-app.png').default} alt="Uninstall GitHub App" className="doc_img"/>

:::caution
Uninstalling the GitHub App stops `@KaneAI` from answering on pull requests in the repositories that sign in with `auth: oidc`. You'll need to reinstall the app to restore it.
:::

<!-- video: walkthrough of the @KaneAI flow on a pull request (replace the previous video, which showed the old flow) -->
