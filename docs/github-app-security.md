---
id: github-app-security
title: Security and Advanced Setup
hide_title: true
sidebar_label: Security and Advanced Setup
toc_max_heading_level: 2
description: "Permissions, sign-in and data access for the TestMu AI Cloud GitHub App, and how to set up Kane CLI on pull requests without the app."
keywords:
  - "github app permissions"
  - "github app security"
  - "oidc"
  - "kane-cli-pr"
  - "github actions"
url: https://www.testmuai.com/support/docs/github-app-security/
site_name: TestMu AI
slug: github-app-security/
canonical: https://www.testmuai.com/support/docs/github-app-security/
---
import BrandName, { BRAND_URL } from '@site/src/component/BrandName';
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
    "@id": "https://www.testmuai.com/support/docs/github-app-security/"
  },
  "headline": "Security and Advanced Setup",
  "description": "Permissions, sign-in and data access for the TestMu AI Cloud GitHub App, and how to set up Kane CLI on pull requests without the app.",
  "url": "https://www.testmuai.com/support/docs/github-app-security/",
  "image": {
    "@type": "ImageObject",
    "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
    "width": 1200,
    "height": 630
  },
  "inLanguage": "en",
  "articleSection": "Kane CLI",
  "keywords": [
    "github app permissions",
    "github app security",
    "oidc"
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

# Security and Advanced Setup

What the TestMu AI Cloud GitHub App can access, how it signs in, and how to use Kane CLI on pull requests without the app.

New to the app? Start with [Get started](/support/docs/github-app-integration/).

---

## App Permissions

GitHub shows these permissions when you install the app. They apply only to the repositories you choose.

| Permission | Access | Used to |
|------------|--------|---------|
| Contents | Read and write | Read build files and create the setup branch |
| Workflows | Read and write | Add the workflow file in the setup pull request |
| Pull requests, Issues | Read and write | Open the setup pull request and reply to comments |
| Checks, Commit statuses | Read and write | Report results on the pull request |
| Actions, Metadata | Read | Read workflow runs and basic repository details |

---

## Sign-In Without Secrets

The app needs no access keys in your repository. On each run:

1. GitHub gives the workflow a signed identity token (OIDC).
2. <BrandName /> checks it and returns two short-lived tokens: one for this repository on GitHub, and one for your <BrandName /> account that lasts an hour.

The workflow needs these permissions:

<VerifiedTag value="Verified" />

```yaml
permissions:
  contents: read
  id-token: write
  issues: write # only to report a failed sign-in on the pull request
```

---

## Who Can Run Tests

- **Your team only.** By default, owners, members and collaborators can ask questions and run tests. Change this with [`access`](/support/docs/github-app-configuration/#settings).
- **No forks.** Kane CLI refuses pull requests from forks. For private repositories, also keep **Run workflows from fork pull requests** off on GitHub.
- **Rules come from the default branch.** A pull request can't change who may run tests or which policy applies.

---

## Your Code and Data

- **Your code runs on your runner.** Kane CLI builds and starts the pull request's code on your GitHub Actions runner. Use a runner that is discarded after each job, such as `ubuntu-latest`, not a long-lived machine that holds other credentials.
- **Secrets stay away from your app.** The app under test starts with none of the job's secrets or tokens in its environment.
- **What <BrandName /> receives.** Your comment, your GitHub login and role, the repository, the pull request number and commit, and the linked project. The pull request's description, changed files, diff and test results are read only when needed to answer.
- **Evidence.** The workflow keeps each evidence pack as a GitHub artifact for 30 days. Change `retention-days` in the workflow to keep it for longer or shorter.
- **Open source.** You can read the code of the [action that runs on your runner](https://github.com/LambdaTest/kane-cli/tree/main/integrations/github-action/kane-cli-pr).

---

## Set Up Without the App

If you can't install a GitHub App, run the same GitHub Action with repository secrets:

1. Add `LT_USERNAME` and `LT_ACCESS_KEY` as repository secrets. Find them in your <BrandName /> dashboard under **Settings** > **Keys**.
2. Copy these files to your default branch:

| Copy | To |
|------|----|
| [examples/kane-cli.yml](https://github.com/LambdaTest/kane-cli/blob/main/integrations/github-action/kane-cli-pr/examples/kane-cli.yml) | `.github/kane-cli.yml` |
| [examples/checkout-policy.yaml](https://github.com/LambdaTest/kane-cli/blob/main/integrations/github-action/kane-cli-pr/examples/checkout-policy.yaml) | `.github/kane/checkout-policy.yaml` |
| [examples/kane.yml](https://github.com/LambdaTest/kane-cli/blob/main/integrations/github-action/kane-cli-pr/examples/kane.yml) | `.github/workflows/kane.yml` |

3. In `.github/kane-cli.yml`, set `app.start` and `app.url` for your app.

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

For every input and output, see the [action reference](https://github.com/LambdaTest/kane-cli/tree/main/integrations/github-action/kane-cli-pr).
