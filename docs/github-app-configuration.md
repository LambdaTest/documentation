---
id: github-app-configuration
title: Configuration and Policies
hide_title: true
sidebar_label: Configuration and Policies
toc_max_heading_level: 2
description: "Settings for the TestMu AI Cloud GitHub App: who can run tests, how your app starts, policies that block a merge, checks and runners."
keywords:
  - "kane-cli.yml"
  - "github app configuration"
  - "merge policy"
  - "status checks"
  - "self-hosted runner"
url: https://www.testmuai.com/support/docs/github-app-configuration/
site_name: TestMu AI
slug: github-app-configuration/
canonical: https://www.testmuai.com/support/docs/github-app-configuration/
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
    "@id": "https://www.testmuai.com/support/docs/github-app-configuration/"
  },
  "headline": "Configuration and Policies",
  "description": "Settings for the TestMu AI Cloud GitHub App: who can run tests, how your app starts, policies that block a merge, checks and runners.",
  "url": "https://www.testmuai.com/support/docs/github-app-configuration/",
  "image": {
    "@type": "ImageObject",
    "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
    "width": 1200,
    "height": 630
  },
  "inLanguage": "en",
  "articleSection": "Kane CLI",
  "keywords": [
    "kane-cli.yml",
    "github app configuration",
    "merge policy"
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

# Configuration and Policies

Control who can run tests, how your app starts and what blocks a merge. Both files on this page live in your repository, and Kane CLI reads them from the **default branch** only, so a pull request can't change its own rules.

New to the app? Start with [Get started](/support/docs/github-app-integration/).

---

## Example Settings File

The setup pull request creates `.github/kane-cli.yml` for you. A complete file looks like this:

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

---

## Settings

| Key | Default | Meaning |
|-----|---------|---------|
| `version` | `1` | Must be `1` |
| `access.ask` | `[OWNER, MEMBER, COLLABORATOR]` | Who can ask questions, by their GitHub role in the repository. `MEMBER` also covers anyone with write access |
| `access.run` | `[OWNER, MEMBER, COLLABORATOR]` | Who can run tests, by the same roles |
| `policies` | `{}` | Named policies a request can pick, as `name: path` |
| `policy` | none | The policy file every run is judged against |
| `auto_continue` | `true` | `true` runs the affected tests right away. `false` lists them and waits for `@kane-cli go ahead` |
| `heal` | `true` | `true` re-records a test step that no longer matches the page and marks that test in the comment. `false` reports the step as failed |
| `intro` | `true` | Used only when you [set up without the app](/support/docs/github-app-security/#set-up-without-the-app). `true` posts a short note on each new pull request. `false` turns it off |
| `parallel` | `1` | How many tests run at once on the runner (1 to 8), with one Chrome each |
| `app.start` | none | Command that builds and serves the app from the pull request's code. Without `app`, tests run against their own `url:` |
| `app.url` | `http://127.0.0.1:3000` | Where the app answers. Every test opens this URL first |
| `app.ready_path` | `/` | Path polled until the app answers |
| `app.timeout_seconds` | `60` | How long Kane CLI waits for the app (1 to 900). Allow time for the build |

If a setting is wrong, Kane CLI replies on the pull request with the name of the setting to fix.

---

## Policies

A policy is a list of rules, called gates, that each run must meet. The result sets the `kane-cli / policy` check.

1. Save a policy file, for example `.github/kane/checkout-policy.yaml`:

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

2. Name the file under `policy` in `.github/kane-cli.yml` to judge every run against it.
3. Merge both files into the default branch.

A gate with `severity: blocking` fails the check. A gate with `severity: warning` is reported but doesn't fail it.

---

## Checks

| Check | Passes | Fails | Other results |
|-------|--------|-------|---------------|
| `kane-cli / tests` | Every test that ran passed | A test failed, or the run hit an error | Neutral when nothing ran. Cancelled when the job stopped early |
| `kane-cli / policy` | The run met every blocking gate | A blocking gate failed | Not created when no policy result came back |

GitHub blocks the merge only when you make a check required. In your repository, go to **Settings** > **Branches**, edit the branch protection rule, and add the checks under **Require status checks to pass before merging**.

---

## Runners

The setup pull request uses the GitHub-hosted `ubuntu-latest` runner. Kane CLI builds and starts your app there and installs Chrome.

On a self-hosted runner:

- Keep the `install-chrome` input on, or set `KANE_CLI_CHROME_PATH` to your Chrome.
- Keep the port in `app.url` free.
- Expect runs on the same machine to wait for each other.
