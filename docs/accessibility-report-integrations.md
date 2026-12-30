---
id: accessibility-report-integrations
title: Integrations (JIRA / Slack)
sidebar_label: Integrations (JIRA / Slack)
description: Use integrations to route Accessibility results and issues into collaboration and issue management workflows.
slug: accessibility-report-integrations/
url: https://www.testmuai.com/support/docs/accessibility-report-integrations/
site_name: TestMu AI
canonical: https://www.testmuai.com/support/docs/accessibility-report-integrations/
---
import { BRAND_URL } from '@site/src/component/BrandName';


<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/accessibility-report-integrations/"
    },
    "headline": "Integrations (JIRA / Slack)",
    "description": "Use integrations to route Accessibility results and issues into collaboration and issue management workflows.",
    "url": "https://www.testmuai.com/support/docs/accessibility-report-integrations/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Accessibility Testing",
    "keywords": [],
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
    "dateModified": "2026-12-21T21:30:00+05:30"
  }) }}
/>

# Accessibility Testing integrations: Jira, Slack and more

TestMu AI Accessibility Testing creates a Jira issue straight from a finding in your accessibility report. Click **Report bug** on an issue, pick the connected Jira project, check the pre-filled title, add screenshots and submit. An admin connects Jira once, and the whole organization can then log accessibility bugs through that connection.

Accessibility reports also work with Slack for team notifications, and [Bug Report](/support/docs/accessibility-report-bug/) can send to Azure DevOps and GitHub where those are connected.

## What a Jira bug from an accessibility report contains

| Field | Where it comes from |
|---|---|
| Title | Auto-filled from the rule or element. Edit it so engineers see the user impact. |
| Project | The Jira project you pick from the projects connected in Integrations. |
| Screenshots or HAR | Attached by you, to speed up reproduction. |
| Link to the finding | If Jira is not connected, copy the finding's deep link into your tracker. |

## File a Jira bug from an accessibility finding

1. Open **[All Issues](/support/docs/accessibility-testing-dashboard-all-issues/)** and select the finding you want tracked.
2. Choose **Report bug** from the row or detail actions.
3. Confirm the auto-filled **title**, and edit it to state the user impact.
4. Attach **screenshots or HAR**.
5. Pick the **Jira project** connected under Integrations.
6. After the fix ships, **re-run the scan** and link the new build to the same ticket to close it.

Use Report bug for confirmed issues on real user flows, high-severity findings and fixes tied to a release or audit.

## Connect Jira (one time, admin)

1. In TestMu AI, open **Integrations** from the left navigation.
2. Click **ADD** on the Jira block, then **Connect**.
3. Select your instance type. Self-hosted Jira has its own [setup guide](/support/docs/jira-self-hosted-integration/).
4. Click **Install**, then **Accept** in Jira.
5. Select your site and click **Select Site and Proceed**.
6. Select the projects to integrate and click **Integrate Projects and Install**.
7. A green tick on the Integrations page confirms the install.

Full details: [Jira Integration](/support/docs/jira-integration/). Jira integration is available on free and paid plans.

## Share one Jira connection across your organization

An admin can share one connection so members log bugs without installing Jira themselves.

- On the Jira card under **My Integrations**, open the ellipsis menu and select **Share**.
- Only the admin who installed it can share, unshare, re-sync, reconnect or disconnect it.
- A connection is shared once, with the whole organization.
- A member's own Jira connection takes priority for that member.

See [Share your Jira integration across your organization](/support/docs/jira-integration/#share-your-jira-integration-across-your-organization).

## Slack

Set up Slack once as a platform integration (see [Slack Integration](/support/docs/slack-integration/)), then use it to share accessibility report outcomes with QA and product teams.

## Related docs

- [Bug Report](/support/docs/accessibility-report-bug/)
- [Exporting & Sharing Reports](/support/docs/accessibility-exporting-sharing-reports/)
- [Jira Integration](/support/docs/jira-integration/)
- [Slack Integration](/support/docs/slack-integration/)
