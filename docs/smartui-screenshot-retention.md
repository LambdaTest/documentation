---
id: smartui-screenshot-retention
title: Screenshot Retention and Expiry in SmartUI
sidebar_label: Screenshot Retention
description: Learn when SmartUI screenshots expire, how to see which baseline is about to expire, how to retain or auto extend a baseline, how long an expired baseline can be recovered, and how to set up expiry alerts.
keywords:
  - SmartUI screenshot retention
  - SmartUI screenshot expiry
  - SmartUI baseline expiry
  - Retain build
  - Recover build
  - Expiry alerts
  - Visual regression testing
  - TestMu AI SmartUI
slug: smartui-screenshot-retention/
url: https://www.testmuai.com/support/docs/smartui-screenshot-retention/
site_name: TestMu AI
canonical: https://www.testmuai.com/support/docs/smartui-screenshot-retention/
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
      "@id": "https://www.testmuai.com/support/docs/smartui-screenshot-retention/"
    },
    "headline": "Screenshot Retention and Expiry in SmartUI",
    "description": "Learn when SmartUI screenshots expire, how to see which baseline is about to expire, how to retain or auto extend a baseline, how long an expired baseline can be recovered, and how to set up expiry alerts.",
    "url": "https://www.testmuai.com/support/docs/smartui-screenshot-retention/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "SmartUI",
    "keywords": [
      "SmartUI screenshot retention",
      "SmartUI screenshot expiry",
      "SmartUI baseline expiry"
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
    "dateModified": "2026-12-16T17:00:00+05:30"
  }) }}
/>

# Screenshot Retention and Expiry in SmartUI

SmartUI keeps each screenshot image for **365 days** after it is captured. After that, the image expires. An expired image can be recovered for **30 days**, and is then deleted permanently. Build records, statuses and results stay.

Expiry matters most for your **baseline**. If the screenshots in your baseline build expire, SmartUI has no image to compare new screenshots against. This page explains how to see what is about to expire, how to keep a baseline, how to recover one that has expired, and how to get alerts before it happens.

## How expiry works

- **Expiry is per screenshot.** Each screenshot expires 365 days after it was captured, at the next midnight UTC.
- **A build's expiry date is its earliest one.** SmartUI shows the expiry date of the oldest approved screenshot in the build. Screenshots added to a build later expire later.
- **Only the current baseline build is shown.** SmartUI shows expiry for the project's current baseline build, and only when it expires within 30 days or has already expired.
- **An expired screenshot can be recovered for 30 days.** After that, the image is deleted permanently and cannot be recovered. See [Recover an expired baseline build](#recover-an-expired-baseline-build).
- **Expiry dates are in UTC.** The recovery deadline in the build banner is shown in your local time zone.

## See which baseline is about to expire

:::info
The expiry labels, the banner, the **Baseline Expiry** filter and the **Retain Build** and **Recover Build** buttons are shown only when Screenshot Retention is enabled for your organization. If you do not see them, contact <BrandName /> support.
:::

### On the Builds page

When the current baseline build is close to expiry, the build card shows an **Expires in X days** label. After expiry, it shows **Expired X days ago**.

Open the build to see a banner with the same information:

| Baseline state | Banner | Buttons |
|---|---|---|
| **Expires within 30 days** | "Baseline build #N expires in X days" | **Manage Retention**, **Retain Build** |
| **Expired, within the 30 day recovery period** | "Baseline build #N expired", with the date and time until which it can be recovered | **Manage Retention**, **Recover Build** |
| **Expired more than 30 days ago** | "Baseline build #N expired", with a note that its screenshots can no longer be recovered | **Manage Retention** |

Before expiry:

<img loading="lazy" src={require('../assets/images/smart-visual-testing/screenshot-retention/build-baseline-expiry-banner.png').default} alt="SmartUI Builds page showing the Expires in 17 days label on the baseline build card and the baseline expiry banner with Manage Retention and Retain Build buttons" width="1100" height="109" className="doc_img"/>

After expiry, while the build can still be recovered:

<img loading="lazy" src={require('../assets/images/smart-visual-testing/screenshot-retention/build-baseline-expired-recover-banner.png').default} alt="SmartUI baseline expiry banner for an expired build showing the date and time before which it can be recovered, with Manage Retention and Recover Build buttons" width="1085" height="215" className="doc_img"/>

After the recovery period has passed:

<img loading="lazy" src={require('../assets/images/smart-visual-testing/screenshot-retention/build-baseline-unrecoverable-banner.png').default} alt="SmartUI baseline expiry banner for an expired build saying its screenshots can no longer be recovered, with only the Manage Retention button" width="1085" height="215" className="doc_img"/>

**Manage Retention** opens the organization setting described in [Set retention for your organization](#set-retention-for-your-organization).

In the screenshot list of the baseline build, and of builds compared against it, each screenshot whose baseline is about to expire or has expired shows a warning icon. To list only those screenshots, open **Screenshot Filters**, select **Baseline Expiry**, and choose **Expiring soon** or **Expired**. The **Baseline Expiry** filter is not available for PDFs.

### On the comparison page

The comparison page shows one of these labels next to the **Baseline Screenshot** title:

- **Expires in X days**
- **Expired**: the image has expired and can still be recovered.
- **Expired, can no longer be recovered**: the image expired more than 30 days ago.

<img loading="lazy" src={require('../assets/images/smart-visual-testing/screenshot-retention/comparison-baseline-expiry-label.png').default} alt="SmartUI comparison page showing the Expires in 23 days label next to the Baseline Screenshot title" width="1100" height="232" className="doc_img"/>

## Keep a baseline from expiring

You have three options.

| Option | What it does |
|---|---|
| **Mark a recent build as baseline** | Your newer build becomes the baseline, so comparisons use fresh screenshots. See [Baseline Management](/support/docs/smartui-baseline-management/#mark-as-baseline). |
| **Retain Build** | Restarts the 365 day period for the baseline screenshots that are about to expire. In organizations that use role-based access control, it requires permission to update builds in the project. |
| **Auto Extend Baseline Expiry timer by 365 days** | Renews the current baseline of every project in your organization before it expires. Set by an organization admin. |

### Retain a baseline build

1. Open the project and select the current baseline build.
2. In the expiry banner, select **Retain Build**.
3. SmartUI shows **Retaining N screenshots** and tracks the progress in the build.

Each retained screenshot gets a new 365 day period, counted from the day you retain it.

Retain works only when:

- The build is the project's **current baseline**.
- At least one of its screenshots expires within 30 days, or has already expired.

### Recover an expired baseline build

After a baseline build has expired, the banner shows **Recover Build** in place of **Retain Build**. **Recover Build** restores the expired screenshots and gives each one a new 365 day period.

Recovery is possible for **30 days after a screenshot expires**. The banner shows the date and time until which the build can be recovered.

- **Within the 30 days:** select **Recover Build**. The steps and conditions are the same as for **Retain Build**.
- **After the 30 days:** the image is deleted permanently. The banner says the screenshots can no longer be recovered and **Recover Build** is not shown. Mark a recent build as baseline instead.
- **Builds with screenshots of different ages:** the deadline in the banner is 30 days after the latest expiry date among the build's screenshots that expire within 30 days or have already expired. Screenshots that expired earlier pass their own 30 days before that date. **Recover Build** restores the screenshots that are still within their 30 days and tells you how many expired more than 30 days ago and could not be recovered.

If SmartUI cannot find the image of a screenshot it tried to recover, it shows how many screenshots could not be recovered. Mark a recent build as baseline to replace them.

:::note
Only one operation can run on a build at a time.

- If you approve, move or rerun screenshots in a build while it is being retained, SmartUI shows "Build processing is already in progress for this build. Please wait for it to complete."
- If you select **Retain Build** or **Recover Build** while another operation is running on the build, SmartUI shows "Another operation is already running on this build".
:::

## Set retention for your organization

Organization admins can manage retention and expiry alerts for every SmartUI project in the organization.

1. Go to **Organization Settings**.
2. Open the **Org Product Preferences** tab.
3. In the left menu, select **SmartUI** > **Screenshot Retention**.
4. Change the settings and select **Save Changes**.

<img loading="lazy" src={require('../assets/images/smart-visual-testing/screenshot-retention/org-preferences-screenshot-retention.png').default} alt="Org Product Preferences page with the SmartUI Screenshot Retention section, showing the Auto Extend Baseline Expiry toggle and the Expiry alerts, Send alerts to, and Warn users before expiry settings" width="1100" height="357" className="doc_img"/>

:::info
These settings apply to all users in the organization and cannot be changed per user or per project. If you do not see **SmartUI** under **Org Product Preferences**, the setting is not yet enabled for your organization. Contact <BrandName /> support.
:::

### Auto Extend Baseline Expiry timer by 365 days

This setting is **off** by default.

When it is on, SmartUI checks every day and renews the current baseline build of each project before its screenshots expire. The baseline keeps a fresh 365 days for as long as it stays the current baseline.

- **It applies to existing baselines.** You do not need to capture a new baseline after turning it on.
- **It follows the baseline pointer.** When you mark a different build as baseline, the new build is renewed from the next daily check. The old build stops being renewed and expires 365 days after its last renewal.
- **Expiry alerts are not sent while it is on.**

### Notifications

| Setting | What it does | Default |
|---|---|---|
| **Expiry alerts** | Turns expiry alerts on or off for the organization. | Off |
| **Send alerts to** | Where alerts are sent: **Email**, **Slack**, or both. | Email and Slack |
| **Warn users before expiry** | How many days before expiry the first alert is sent: **7 days**, **14 days** or **30 days**. | 7 days |

**Send alerts to** and **Warn users before expiry** can be changed only while **Expiry alerts** is on.

## Expiry alerts

When expiry alerts are on, SmartUI checks every day at 02:30 UTC for baseline builds that are about to expire.

- **When:** a build is alerted once when it enters the **Warn users before expiry** window, and once more when it is 1 day from expiry.
- **What:** one message per project. It gives the number of approved baseline screenshots that are about to expire and the expiry date, and names the baseline build with its branch. The count covers only the approved screenshots inside the alert window, not every screenshot in the build.
- **Which builds:** only the current baseline build of each project. Alerts cover screenshots that have not expired yet. A build whose screenshots have all expired gets no alert. A build that has partly expired is still alerted for its remaining screenshots.

### Email

The email subject reads **SmartUI baselines in &lt;project name&gt; expire in N days** (or **in 1 day**). It is sent to the **approvers of the project**, from `no-reply-reports@lambdatest.com`.

<img loading="lazy" src={require('../assets/images/smart-visual-testing/screenshot-retention/expiry-alert-email.png').default} alt="Expiry alert email with the heading Baseline Screenshots Expiring, listing the number of baseline screenshots that will expire, the expiry date, and the baseline build with its branch and screenshot count" width="900" height="349" className="doc_img"/>

Select **View Project** in the email to open the project and retain the build or mark a newer build as baseline.

### Slack

The Slack message has the same content as the email. It is posted to the channel set for the project, so the project must have Slack alerts turned on. See [SmartUI Slack Integration](/support/docs/smartui-slack-integration/).

## Limitations

- **Git branch projects:** only the baseline used by the project's most recent build is retained and alerted. Baselines of other branches follow the normal 365 day expiry.
- **A/B testing variations** are not covered. A variation's image expires with the build it came from and is not renewed.
- **Retain** and **Recover** work only on the current baseline build.
- **Recover** works only for 30 days after a screenshot expires. After that, the image cannot be restored.

## Troubleshooting

| Message or symptom | What it means | What to do |
|---|---|---|
| **Manage Retention** opens a page that is not found | Screenshot Retention is not yet enabled for your organization. | Contact <BrandName /> support. |
| **This build is already retained** | A retain that was already running on the build finished just as you selected **Retain Build** or **Recover Build**. | No action is needed. |
| **Another operation is already running on this build** | You selected **Retain Build** or **Recover Build** while another retain, approve, move or rerun was in progress on the build. | Wait for it to finish, then try again. |
| **Build processing is already in progress for this build. Please wait for it to complete.** | You approved, moved or reran screenshots while the build was being retained. | Wait for the retain to finish, then try again. |
| **N screenshots expired more than 30 days ago and can no longer be recovered** | Those screenshots are past the 30 day recovery period. Screenshots still inside it are recovered. | Mark a recent build as baseline to replace the screenshots that were not recovered. |
| **N screenshots could not be recovered because the image no longer exists** | SmartUI could not find the image for those screenshots. | Mark a recent build as baseline to replace them. |
| The banner has no **Recover Build** or **Retain Build** button | For **Recover Build**, the build expired more than 30 days ago. For both buttons, your organization uses role-based access control and you do not have permission to update builds in the project. | Mark a recent build as baseline, or ask an admin for permission to update builds. |
| **Could not retain this build** | SmartUI could not start the retain. Common causes: the build is no longer the current baseline, none of its screenshots expire within 30 days (for example, it was retained a moment ago), or a temporary error. | Reload the page. If the expiry banner is still shown, try again. If it keeps failing, contact <BrandName /> support. |
| No alert arrived | Alerts are off, **Auto Extend** is on, the build is not the current baseline, or the build has already expired. For email, you must be a project approver. For Slack, the project must have Slack alerts on. | Check the settings in **Org Product Preferences** and the project settings. |
