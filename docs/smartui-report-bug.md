---
id: smartui-report-bug
title: Report a Bug from SmartUI
sidebar_label: Report a Bug
description: Create a Jira, GitHub or GitLab issue from a SmartUI comparison. SmartUI fills in the build details, attaches the screenshots, AI Summary and RCA files, and adds a shareable link.
keywords:
  - SmartUI Report Bug
  - SmartUI Jira integration
  - Create an issue from SmartUI
  - Visual regression bug report
  - Smart RCA bug report
  - AI Summary bug report
  - TestMu AI SmartUI
url: https://www.testmuai.com/support/docs/smartui-report-bug/
site_name: TestMu AI
slug: smartui-report-bug/
canonical: https://www.testmuai.com/support/docs/smartui-report-bug/
---

import NewTag from '../src/component/newTag';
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
      "@id": "https://www.testmuai.com/support/docs/smartui-report-bug/"
    },
    "headline": "Report a Bug from SmartUI",
    "description": "Create a Jira, GitHub or GitLab issue from a SmartUI comparison. SmartUI fills in the build details, attaches the screenshots, AI Summary and RCA files, and adds a shareable link.",
    "url": "https://www.testmuai.com/support/docs/smartui-report-bug/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "SmartUI",
    "keywords": [
      "SmartUI Report Bug",
      "SmartUI Jira integration",
      "Visual regression bug report"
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
    "dateModified": "2026-12-22T13:00:00+05:30"
  }) }}
/>

# Report a Bug from SmartUI

<NewTag value="New" color="#000" bgColor="#ffec02" />

**Report Bug** creates an issue in your issue tracker straight from a SmartUI comparison. SmartUI fills in the title and description from the build, attaches the screenshots, and adds links back to the comparison, so the person who picks up the issue has what they need without opening SmartUI first.

You can report a whole screenshot, or a single change found by [AI Build Summary](/support/docs/smartui-ai-build-summary/), the [Visual AI Agent](/support/docs/smartui-visual-ai/) or [Smart RCA](/support/docs/smartui-root-cause-analysis/).

---

## What You Get

| Capability | What it does |
| :--- | :--- |
| **Pre-filled issue** | The title and description are built from the project, build, screenshot, mismatch, browser and viewport. You can edit both before creating the issue. |
| **Screenshots** | The captured, baseline and difference images are attached, or linked when the tracker does not accept files. |
| **Optional attachments** | Add the AI Summary file, the Smart RCA file, or a cropped and annotated screenshot. |
| **Report one change** | A bug icon on each AI Summary card and each Smart RCA entry reports just that change, with a crop of its area. |
| **Shareable link** | A link that opens the comparison without a login, valid for 30 days. |

---

## Prerequisites

- A SmartUI build that has been compared against a baseline.
- An issue tracker connected to your <BrandName /> account, such as [Jira](/support/docs/jira-integration/). See [Bug Tracking Tools](/support/docs/bug-tracking-tools/) for the full list and setup steps.

---

## Report a Screenshot

1. Open a build in the SmartUI dashboard and click a screenshot to open the comparison view.
2. In the toolbar, under **Actions**, click **Report Bug**. The **Create an Issue** panel opens on the right.
3. Choose where the issue goes. The panel opens on the tracker you used last. To use another one, click **Switch App**.
4. Fill in the tracker's required fields, for example **Project** and **Issue Type** for Jira, or **Organization/Owner** and **Repo** for GitHub.
5. Check the pre-filled title and description, and edit them if needed.
6. Optionally tick the [attachments](#optional-attachments) you want.
7. Click **Create Issue**. A confirmation appears with a **View** button that opens the new issue.

**Create Issue** stays disabled until every required field is filled.

<img loading="lazy" src={require('../assets/images/smart-visual-testing/report-bug/create-issue-panel.webp').default} alt="Create an Issue panel in SmartUI with Jira selected, showing the project, issue type and the pre-filled summary" width="452" height="730" className='doc_img'/>

---

## What the Issue Contains

### Title

The title follows this pattern:

```text
[SmartUI] Build #2 – release-build : checkout-page – 0.45% mismatch – chrome – 1440
```

For a PDF, the page number is added, for example `invoice.pdf – page 1`.

### Description

| Field | Value |
| :--- | :--- |
| **Screenshot** | Name of the screenshot. |
| **Project** | Name of the SmartUI project. |
| **Build** | Build name and build number. |
| **Page** | Page number, for PDF comparisons. |
| **Status** | Review status of the screenshot, such as Under Screening or Approved. |
| **Mismatch** | Mismatch percentage of the comparison. |
| **Browser** and **Viewport** | Browser and viewport the screenshot was captured on. |
| **Baseline build** | Build number the screenshot was compared against. |
| **Test ID** | Identifier of the comparison. |
| **SmartUI link (login needed)** | Opens the same comparison in SmartUI for a logged-in user. |
| **Images** | Links to the captured, baseline and difference images. |
| **Shareable link (no login needed)** | Opens the comparison without a login. See [Shareable Link](#shareable-link). |

Fields with no value are left out. For example, a screenshot from a baseline build has no baseline or difference image, so the issue has only the captured image and no mismatch.

### Screenshots

For Jira, the captured, baseline and difference images are attached to the issue as files. Trackers that do not take file attachments from SmartUI, such as GitHub, get the image links in the description.

---

## Optional Attachments

All three options are unticked by default.

| Option | What is added |
| :--- | :--- |
| **AI Summary (if available)** | `ai-summary.json`, the AI analysis of this screenshot. Available when the screenshot has been analyzed by the Visual AI Agent or AI Build Summary. |
| **RCA Details (if available)** | `smart-rca.json`, the DOM and CSS differences found by Smart RCA. Available when both screenshots were captured with DOM data. |
| **Attach Selected Area Screenshot** | An image you choose: **Captured**, **Difference** or **Baseline**. Use the edit icon to crop it or draw on it before you create the issue. |

<img loading="lazy" src={require('../assets/images/smart-visual-testing/report-bug/optional-attachments.webp').default} alt="Optional attachments in the Create an Issue panel, with Attach Selected Area Screenshot ticked and the Captured, Difference and Baseline image choices" width="452" height="730" className='doc_img'/>

A file that does not exist for the screenshot is skipped, and the issue is still created. If the files exist but cannot be fetched, SmartUI shows a warning and creates the issue without them.

---

## Report a Single Change

Instead of the whole screenshot, you can report one change. The issue title starts with the change, the description opens with a **Reported change** block, and a crop of the changed area (**Selected change**) is attached by default.

| Where | How |
| :--- | :--- |
| **AI Summary** | Open a screenshot from the [AI Summary](/support/docs/smartui-ai-build-summary/) tab, then click the bug icon on a change card. |
| **Smart RCA** | Open [Smart RCA](/support/docs/smartui-root-cause-analysis/) on a comparison, then click **Raise a bug for this element** on a change. |

<img loading="lazy" src={require('../assets/images/smart-visual-testing/report-bug/rca-raise-a-bug.webp').default} alt="Smart RCA panel with the Raise a bug for this element button above a changed element" width="904" height="585" className='doc_img'/>

What the **Reported change** block contains:

- **AI Summary change**: the title, category and description of the change, and whether the AI flagged it as a likely bug.
- **Smart RCA change**: the element, its XPath in the baseline and the comparison, the text diff, and the changed styles, attributes, position and size. In Jira the removed text is shown in red and the added text in green. Other trackers get the same diff as plain text.

A report for one change leaves out the screenshot's mismatch percentage, because the percentage is for the whole screenshot.

---

## Shareable Link

Each issue gets a **Shareable link** that opens the comparison for anyone who has it, without a <BrandName /> login. The link is valid for 30 days, and the issue shows the date it expires.

- The shared page is read-only. It has no **Report Bug** button and no approve or reject actions.
- A link from an issue created on an AI Summary card opens the standard comparison view. The AI Summary view is available only to logged-in users, through the **SmartUI link (login needed)** in the same issue.
- If the link cannot be created, the issue is created without it.

:::note
The image links in the description can also be opened without a login. Share issues that contain them only with people who are allowed to see the screenshots.
:::

---

## Also Send to Slack

When Slack is connected, the panel shows **Also send to: Slack**, ticked by default. Untick it if you do not want a Slack message for the issue. The message is sent to the channel chosen when Slack was connected. See [Slack Integration](/support/docs/smartui-slack-integration/).

---

## Things to Keep in Mind

- **Last tracker is remembered per browser**: the panel reopens on the tracker you used last in that browser, not on a per-account setting.
- **Edited text is kept**: a title or description you have edited stays when you change the issue type or switch tracker and come back.
- **Smart RCA needs DOM data**: the RCA file and the Smart RCA bug button are available only for screenshots captured with DOM data.
- **Not on shared pages**: Report Bug is available only to logged-in users.

---

## Related Resources

- [AI Build Summary](/support/docs/smartui-ai-build-summary/)
- [Smart RCA (Root Cause Analysis)](/support/docs/smartui-root-cause-analysis/)
- [Visual AI Agent](/support/docs/smartui-visual-ai/)
- [Slack Integration](/support/docs/smartui-slack-integration/)
- [Bug Tracking Tools](/support/docs/bug-tracking-tools/)
