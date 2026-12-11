---
id: smartui-build-errors
title: Build Errors in SmartUI - Find Out Why a Screenshot Is Missing
sidebar_label: Build Errors
description: Build errors show which screenshots of a SmartUI build were not captured, why each one failed, and how to fix it. See them in the Issues tab of the build.
keywords:
  - SmartUI build errors
  - SmartUI Issues tab
  - SmartUI missing screenshots
  - SmartUI screenshot not captured
  - SmartUI snapshot errors
  - Visual regression testing
  - TestMu AI SmartUI
slug: smartui-build-errors/
url: https://www.testmuai.com/support/docs/smartui-build-errors/
site_name: TestMu AI
canonical: https://www.testmuai.com/support/docs/smartui-build-errors/
---

import BrandName, { BRAND_URL } from '@site/src/component/BrandName';


<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/smartui-build-errors/"
    },
    "headline": "Build Errors in SmartUI - Find Out Why a Screenshot Is Missing",
    "description": "Build errors show which screenshots of a SmartUI build were not captured, why each one failed, and how to fix it. See them in the Issues tab of the build.",
    "url": "https://www.testmuai.com/support/docs/smartui-build-errors/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "SmartUI",
    "keywords": [
      "SmartUI build errors",
      "SmartUI Issues tab",
      "SmartUI missing screenshots"
    ],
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
    "dateModified": "2026-12-11T20:30:00+05:30"
  }) }}
/>

# Build Errors in SmartUI

**Build errors** are the errors that stop a screenshot from being captured or saved. When a screenshot you expected is not in a build, the **Issues** tab of that build lists its build errors: which screenshot failed and why. You do not need to search the CI logs or contact support to find the reason.

Examples are an invalid snapshot option, a duplicate snapshot name, a page that did not load, or a test command that stopped early.

<img loading="lazy" src={require('../assets/images/smart-visual-testing/build-errors/issues-tab.png').default} alt="SmartUI build page with the Issues tab open, showing 15 errors, each with a title, a description, the number of screenshots affected and a How to fix link" width="1085" height="630" className="doc_img"/>

## Before you start

- **Use SmartUI CLI 4.1.93 or newer.** Older versions do not report their errors to the build. Update with `npm install @lambdatest/smartui-cli@latest`.
- **The build must be created on or after 10 December 2026 (UTC).** Older builds do not have an Issues tab.

## Open the Issues tab

1. Open your project and select the build.
2. Select the **Issues** tab, next to **Screenshots**. The number on the tab is the number of errors in the build.

The tab is shown only when the build has at least one error. A build with no errors has no Issues tab.

## Read an error

Each row is one error.

| Part | What it tells you |
|---|---|
| **Title** | What went wrong, for example "Duplicate snapshot name: this snapshot was skipped". |
| **Label** | Where the error was raised. `cli-error` comes from the SmartUI CLI on your machine or CI runner. `render-snapshot` comes from the SmartUI cloud while it rendered the screenshot in a browser. `process-snapshot` comes from the SmartUI cloud while it processed the snapshot. |
| **Description** | More detail, and in most cases what to change. |
| **Screenshot count** | The number of screenshots that hit this error. Hover over the count to see their names. |
| **How to fix?** | Opens the documentation page for this error. It is shown only for errors that have a matching page. |

The same error on several screenshots is shown as one row, with the screenshot count telling you how many were affected.

## Search the errors

Use the search box at the top of the tab to filter by error title or screenshot name. The search is not case sensitive.

For example, to check whether one screenshot failed, type its name. To see every duplicate name, type `duplicate`.

<img loading="lazy" src={require('../assets/images/smart-visual-testing/build-errors/issues-search.png').default} alt="SmartUI Issues tab filtered by the word duplicate, showing one error and a tooltip with the names of the two screenshots affected" width="1085" height="337" className="doc_img"/>

## Errors in the terminal

The SmartUI CLI prints each error in red in the terminal as it happens, with the same text that the Issues tab shows:

```text
Snapshot home: Duplicate snapshot name; this snapshot was skipped.
Snapshot pricing (chrome, 1920x1080): Host could not be resolved. Check the URL, and make sure the machine running the CLI can open it.
```

Credentials, tokens and local folder paths are removed from the text before it is printed or sent to SmartUI.

## What the Issues tab shows

| Shown | Not shown |
|---|---|
| Errors that stopped a screenshot from being captured or saved | Warnings. The CLI still prints them in the terminal, for example when an ignore selector matches nothing. The screenshot is captured in these cases. |
| Errors raised by the SmartUI CLI: `exec`, `capture` and `upload` commands, and SDK snapshots | Network errors of a page. Open them from the network icon on the screenshot. |
| Errors raised by the SmartUI cloud while rendering a screenshot | Visual differences. See them in the **Screenshots** tab. |

:::note
Errors do not change the status of a build. A build with errors can still be approved or marked as baseline, so check the Issues tab before you approve a build. If a screenshot is missing from the build you make the baseline, it is treated as a new screenshot the next time it is captured.
:::

## Common errors and fixes

| Error | Why it happens | Fix |
|---|---|---|
| Invalid snapshot options | A snapshot was sent with an option that SmartUI does not know, or with a value of the wrong type. | [Invalid snapshot options](/support/docs/smartui-troubleshooting-guide/#invalid-snapshot-options) |
| Invalid snapshot name | The snapshot name contains emoji. | [Invalid snapshot name](/support/docs/smartui-troubleshooting-guide/#snapshot-name-emoji) |
| Duplicate snapshot name | Two snapshots in one run have the same name. The second one is skipped. | [Duplicate snapshot name](/support/docs/smartui-troubleshooting-guide/#duplicate-snapshot-name) |
| Execution of '…' exited with code … | Your test command failed. Snapshots after that point were not taken. | [Test command exited with an error](/support/docs/smartui-troubleshooting-guide/#exec-exited) |
| File skipped | A file in the folder given to `smartui upload` is not a valid image or has a file type that is not uploaded. | [File skipped](/support/docs/smartui-troubleshooting-guide/#file-skipped) |
| Host could not be resolved, Connection refused, Page did not finish loading | `smartui capture` could not open the URL in a browser. | [Page could not be captured](/support/docs/smartui-troubleshooting-guide/#capture-failed) |
| Element screenshot failed | The element set in the `element` option was not found on the page. | [Element screenshot failed](/support/docs/smartui-troubleshooting-guide/#element-screenshot-failed) |

For the full list, see [Snapshot Errors](/support/docs/smartui-troubleshooting-guide/#smartui-errors-snapshots) in the troubleshooting guide.

## Limitations

- Builds created before 10 December 2026 (UTC) do not show issues.
- Errors from SmartUI CLI versions older than 4.1.93 are not listed. Errors raised by the SmartUI cloud are listed for any CLI version.
- A screenshot that is in the baseline but was never sent in the new build is not listed as an issue. For builds on the baseline branch, see [Handling Builds with Missing Screenshots](/support/docs/smartui-cli-git-branching-strategy/#handling-builds-with-missing-screenshots).
- If you run the same build again after fixing an error, the errors already recorded for that build stay in the tab.

## Related pages

- [SmartUI Troubleshooting Guide](/support/docs/smartui-troubleshooting-guide/)
- [SmartUI CLI Exec](/support/docs/smartui-cli-exec/)
- [SmartUI SDK Configuration Options](/support/docs/smartui-sdk-config-options/)
- [Baseline Management](/support/docs/smartui-baseline-management/)
