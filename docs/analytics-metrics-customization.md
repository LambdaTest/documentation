---
id: analytics-metrics-customization
title: Metrics Customization for the Insights Weekly Report
sidebar_label: Metrics Customization
description: Choose what the Insights weekly report email counts and shows, and how Test Insights groups tests into states, from one organization-wide settings page.
keywords:
  - analytics
  - insights
  - metrics customization
  - weekly report
  - weekly email
  - test states
  - platform errors
  - consistently failing
  - flaky tests
url: https://www.testmuai.com/support/docs/analytics-metrics-customization/
site_name: TestMu AI
slug: analytics-metrics-customization/
canonical: https://www.testmuai.com/support/docs/analytics-metrics-customization/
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
      "@id": "https://www.testmuai.com/support/docs/analytics-metrics-customization/"
    },
    "headline": "Metrics Customization for the Insights Weekly Report",
    "description": "Choose what the Insights weekly report email counts and shows, and how Test Insights groups tests into states, from one organization-wide settings page.",
    "url": "https://www.testmuai.com/support/docs/analytics-metrics-customization/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Insights",
    "keywords": [
      "analytics",
      "insights",
      "metrics customization",
      "weekly report",
      "weekly email",
      "test states",
      "platform errors",
      "consistently failing",
      "flaky tests"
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
    "datePublished": "2026-12-15T12:00:00+05:30",
    "dateModified": "2026-12-15T12:00:00+05:30"
  }) }}
/>

Metrics Customization lets your organization decide what the Insights weekly report email counts and shows: which test states appear as tiles, how Flaky is counted, how results caused by the platform are treated, and which statuses, products and sections the email includes. Two of the settings, **Platform Errors** and the **Definition of Consistently Failing**, also change how [Test Insights](/support/docs/analytics-test-insights/) groups tests into states, so the email and the dashboard tell the same story.

The settings apply to the whole organization and to every recipient of the weekly report.

:::note
Metrics Customization is being rolled out gradually. If you don't see the **Metrics Customization** tab described below, contact support.
:::

## Open Metrics Customization {#open}

Go to **Organization Settings → Org Product Preferences → Insights → Metrics Customization**.

Only organization admins can change the settings. Other members see them read-only, with the message *Only organization admins can change the metrics customization.*

The page has two cards: **What the report counts** and **What the report shows**. A note in orange under a setting tells you where the weekly email behaves differently from Test Insights.

<img loading="lazy" src={require('../assets/images/analytics/insights-metrics-customization-page.webp').default} alt="Metrics Customization tab under Organization Settings, Org Product Preferences, Insights" width="1512" height="712" className="doc_img"/>

## What the report counts {#what-the-report-counts}

### Test states in the weekly email {#test-states}

Select the states to show as tiles in the **Test States** section of the weekly email. The names match the tiles in the Test Insights **Test Stability Snapshot**. Each state counts unique tests, except **Flaky** when it is counted as runs and **Total Retries**, which counts runs.

| State | What is counted |
|---|---|
| **Total Unique Tests** | Distinct tests (by test name) that ran in the week. It has no tile of its own: selecting it puts the total, and how many tests are in states you did not select, in the heading of the Test States section. |
| **Consistently Passing** | Tests whose every run in the week passed |
| **Consistently Failing** | Tests that meet the [Definition of Consistently Failing](#consistently-failing) |
| **Unstable Tests** | Tests with more than one result in the week, for example passed and failed. When Platform Errors are counted as results, a Platform Error counts as a result too. |
| **Platform Errors** | Tests whose only non-pass results are [Platform Errors](#platform-errors). Shown only when Platform Errors are set to **Show as their own state**. |
| **Consistently Completing**, **Consistently Skipped**, **Consistently Error**, **Consistently Cancelled** | Tests whose every run in the week ended with that one result |
| **Flaky** | Marked flaky by [flaky test detection](/support/docs/analytics-modules-test-intelligence-flaky-test-analytics/). Counted as runs or as unique tests, see [Count Flaky as](#count-flaky). |
| **New Failures** | Tests that ran in both this week and last week, and failed at least once this week but not last week |
| **Total Retries** | Retried attempts, that is, every run that was not the final attempt. Counts runs. |

Except **Total Unique Tests**, **Flaky**, **New Failures** and **Total Retries**, the states don't overlap, so they add up to **Total Unique Tests**.

By default the email shows **Consistently Failing**, **Unstable Tests**, **New Failures**, **Flaky** and **Total Retries**. These five show the change from last week; any other state you add shows this week's count only.

If you select no state that has a tile, the weekly email leaves out the **Test States** section, and the page warns you before you save.

### Definition of Consistently Failing {#consistently-failing}

- **Every run in the period failed** (default): the same rule as the **Consistently Failing** tile in Test Insights.
- **The last N runs all failed**: counts a test whose most recent N runs failed, even if it passed earlier in the period. N is a whole number from 2 to 100.

This setting changes both the weekly email and the **Consistently Failing** tile in Test Insights, along with the tests listed when you click **View tests** on that tile.

### Count Flaky as {#count-flaky}

- **Runs** (default): counts every run marked flaky.
- **Unique tests**: counts distinct tests with at least one run marked flaky in the period.

This setting changes the weekly email only. The heading of the Test States section says which one is used, for example *Flaky counts tests*. Per-product **Flaky** tiles in **Test Runs By Products** always count unique tests.

### Platform Errors {#platform-errors}

Platform Errors are results caused by the platform rather than by your test, such as a lambda error or a timeout. Choose how they are counted:

| Option | What happens |
|---|---|
| **Count as results** (default) | Platform Errors count like any other result: under **Unstable Tests** in the test states, and under **Others** in the status bars. |
| **Show as their own state** | A test whose only non-pass results are Platform Errors goes to **Platform Errors**, never to **Unstable Tests** or **Consistently Failing**. In the weekly email you can show a **Platform Errors** tile; the status bars keep these runs under **Others**. |
| **Exclude from all counts** | Tests whose only non-pass results are Platform Errors are not counted in any state. In the weekly email, the status bars and the test states leave these statuses out. **Total Retries**, and **Flaky** counted as runs, still count them. |

Under **Statuses that are Platform Errors**, choose which statuses count as Platform Errors. These statuses apply only when Platform Errors are set to **Show as their own state** or **Exclude from all counts**. The defaults are **Lambda Error**, **Idle Timeout** and **Queue Timeout**. The list offers the statuses your organization's runs actually have. **Failed** is never a Platform Error, so real failures always stay in Consistently Failing or Unstable Tests.

Like the Consistently Failing definition, this setting also applies to the Test Insights snapshot and its **View tests** lists. With **Show as their own state**, Test Insights offers a **Platform Errors** tile.

<img loading="lazy" src={require('../assets/images/analytics/insights-metrics-customization-counts.webp').default} alt="Count Flaky as and Platform Errors settings" width="1094" height="520" className="doc_img"/>

## What the report shows {#what-the-report-shows}

These settings change the weekly email only.

### Statuses {#statuses}

**Passed** and **Failed** are always shown in the status bars. Untick **Completed** or **Others** to hide them. A hidden status is removed from the bars and the legend, but its runs still count in the **Test Execution** total.

With **Others** ticked, use **Statuses counted as Others** to choose which statuses roll into **Others**. By default every status other than Passed, Failed and Completed does.

### Products {#products}

Select the products that get a row in **Test Runs By Products**: **Web Automation**, **HyperExecute** and **App Automation**. Real Time and Real Device always keep their rows. A product you untick loses only its row; its runs still count in **Test Execution** and in the **Test States** section.

Next to each product, **Test states** picks the state tiles shown under that product's bar, for example **Consistently Failing** and **Unstable Tests** for Web Automation. The default is **None**. To use this, keep both **Test Runs By Products** and **Test states per product (in Test Runs By Products)** ticked under [Weekly email sections](#sections).

### SmartUI {#smartui}

These apply when **SmartUI States** is ticked under [Weekly email sections](#sections):

- **Show Total Builds with its breakdown** (on by default): the Total Builds row with its Approved, Rejected, Pending Approval and Others split.
- **Show screenshot results under Total Screenshots** (off by default): breaks re-compared screenshots down into Approved, Rejected and Pending.

### Weekly email sections {#sections}

Choose the sections the weekly email includes: **Test States**, **Test states per product (in Test Runs By Products)**, **Test Runs By Products**, **SmartUI States**, **Web Platform Coverage** and **App Platform Coverage**. All are on by default, and at least one must stay on.

<img loading="lazy" src={require('../assets/images/analytics/insights-metrics-customization-shows.webp').default} alt="What the report shows card with Statuses, Products, SmartUI and Weekly email sections" width="1126" height="740" className="doc_img"/>

## Preview, save and reset {#preview-save-reset}

- **Preview weekly report** opens the weekly email laid out with the settings on the page, including changes you have not saved yet. The numbers in the preview are sample data, not your organization's.
- **Save** applies the settings to the next weekly email and to Test Insights. After the settings are first saved, the line at the bottom of the page shows who last changed them and when.
- **Reset to defaults** puts back the default settings in the form. It is available once the settings differ from the defaults. Click **Save** to apply them.
- If you leave the page with unsaved changes, you are asked whether to stay or leave without saving.

**Save** is blocked until the settings are complete. A message explains what is missing, for example:

- *N must be a whole number from 2 to 100.*
- *Select at least one Platform Errors status, or count Platform Errors as results.*
- *Select at least one product.*
- *Select at least one weekly email section.*

<img loading="lazy" src={require('../assets/images/analytics/insights-metrics-customization-preview.webp').default} alt="Weekly report preview drawer with sample data" width="1022" height="812" className="doc_img"/>

:::tip
To choose who receives the weekly report, use the **Report Recipients** tab next to Metrics Customization.
:::

## Numbers after you save {#numbers-after-you-save}

Once your organization has saved its settings, the weekly email counts **Consistently Failing**, **Unstable Tests**, **New Failures** and, when counted as unique tests, **Flaky** the same way Test Insights does, with the change from last week. These numbers can differ from an email sent before the settings were saved. For example, with the default definition, **Consistently Failing** means every run in the week failed, whereas the earlier **Consistent Failures** meant a test failed at least once in each of two weeks. For how each number is counted without these settings, see [KPI Definitions](/support/docs/analytics-kpi-definitions/#weekly-email).

## Related

- [KPI Definitions](/support/docs/analytics-kpi-definitions/) — what every KPI in Insights, its emails and its alerts counts.
- [Test Insights](/support/docs/analytics-test-insights/) — the Test Stability Snapshot and its test lists.
- [Flaky Test Analytics](/support/docs/analytics-modules-test-intelligence-flaky-test-analytics/) — how tests are marked flaky.
- [KPI Threshold Alerts](/support/docs/analytics-kpi-threshold-alerts/) — get an alert when a test-health KPI goes above a limit.
