---
id: github-app-integration
title: TestMu AI Cloud GitHub App
hide_title: true
sidebar_label: Get Started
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

1. **Comment.** Someone on your team writes `@kane-cli does this break checkout?` on a pull request.
2. **Find the affected tests.** Kane CLI compares the change with your team's existing tests and picks the ones it affects.
3. **Run them.** It builds your app from the pull request and runs those tests in Chrome.
4. **Report.** It replies with the result, a link to the evidence, and two checks you can require before merging.

---

## Before You Begin

You need:

- **A <BrandName /> account with credits.** Each test run uses credits. <a href="https://www.testmuai.com/register/?redirectTo=https://kaneai.lambdatest.com/allocate-kane" onClick={CookieTrackingSignup}>Sign up</a> to start a 7-day free trial.
- **A GitHub organization owner** to approve the install.
- **A Test Manager project with designed tests** for your app, with the tests committed to the repository in `.testmuai/tests/`. See [Designing tests from use cases](/support/docs/kane-cli-assurance-design/).
- **The command that builds and starts your app** on Linux, for example `npm ci && npm run build && npm start`.

:::note Availability
The app isn't available for EU accounts yet. Pull requests from forks aren't supported.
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

### Review the Evidence

Each run that executes tests produces an evidence pack with the steps, screenshots and logs. Click **Open the evidence pack** in the result comment to see it in the Evidence Viewer.

<img loading="lazy" src={require('../assets/images/kaneai-github-app/evidence-viewer.png').default} alt="Evidence Viewer showing the steps of a failed test and the screenshot of the failing step" className="doc_img"/>

---

## Block Merges on Failures

Each run reports two checks on the pull request:

- **`kane-cli / tests`** fails when any test fails.
- **`kane-cli / policy`** fails when the run breaks a rule in your policy. It appears only when you set a policy.

To block merges, make one or both checks required in your GitHub branch protection rules. To add a policy, see [Policies](/support/docs/github-app-configuration/#policies).

<img loading="lazy" src={require('../assets/images/kaneai-github-app/rerun-clear-to-merge.png').default} alt="Reply after a rerun with a Clear to merge verdict and both checks passing" className="doc_img"/>

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| No reply to your comment | Post a new comment with `@kane-cli` at the start of a line. Edited comments, mentions in the middle of a sentence, quotes and code blocks are ignored |
| Kane CLI says it isn't set up on this repository | Merge the setup pull request linked in the reply |
| You aren't allowed to ask or run tests | Ask a repository admin to add you under [`access`](/support/docs/github-app-configuration/#settings) in `.github/kane-cli.yml` |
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

---

<a id="configure-kane-cli-with-githubkane-cliyml"></a><a id="block-merges-with-policies-and-checks"></a><a id="security"></a><a id="set-up-without-the-github-app"></a><a id="runners"></a>

## Next Steps

- [Configuration and policies](/support/docs/github-app-configuration/): choose who can run tests, how your app starts, and what blocks a merge.
- [Security and advanced setup](/support/docs/github-app-security/): app permissions, how sign-in works, and setup without the app.
