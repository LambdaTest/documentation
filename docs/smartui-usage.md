---
id: smartui-usage
title: SmartUI Usage and Plan Limits
sidebar_label: Usage and Plan Limits
description: See how many screenshots and PDF pages your organization has used in the current SmartUI billing period, when the plan resets, what counts toward your plan, how to export daily usage as CSV, and what happens when you reach your limit.
keywords:
  - SmartUI usage
  - SmartUI plan limit
  - SmartUI screenshot limit
  - SmartUI PDF limit
  - SmartUI billing period
  - Usage CSV export
  - Visual regression testing
  - TestMu AI SmartUI
slug: smartui-usage/
url: https://www.testmuai.com/support/docs/smartui-usage/
site_name: TestMu AI
canonical: https://www.testmuai.com/support/docs/smartui-usage/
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
      "@id": "https://www.testmuai.com/support/docs/smartui-usage/"
    },
    "headline": "SmartUI Usage and Plan Limits",
    "description": "See how many screenshots and PDF pages your organization has used in the current SmartUI billing period, when the plan resets, what counts toward your plan, how to export daily usage as CSV, and what happens when you reach your limit.",
    "url": "https://www.testmuai.com/support/docs/smartui-usage/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "SmartUI",
    "keywords": [
      "SmartUI usage",
      "SmartUI plan limit",
      "SmartUI screenshot limit"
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
    "dateModified": "2026-12-21T18:00:00+05:30"
  }) }}
/>

# SmartUI Usage and Plan Limits

Your SmartUI plan allows a number of screenshots, and on some plans PDF pages, per billing period. The **Usage** page shows how much of that your organization has used, when the plan resets, and how usage changed day by day. It also shows a warning as you get close to the limit.

Use it to answer questions like: How much of our plan is left this month? When does it reset? Which days used the most? Will the next big test run fit?

## Open the Usage page

- In the SmartUI side menu, select **Reports** > **Usage**.
- Or select the **Usage** figure in the SmartUI header, then **See Usage**. The figure also shows the screenshots and PDF pages used, and the date your plan started.
- When a build is refused because the limit is reached, the error message ends with **View usage** and the address of this page.

<img loading="lazy" src={require('../assets/images/smart-visual-testing/usage/usage-header-popover.webp').default} alt="SmartUI header Usage figure opened, showing screenshots and PDF pages used, the plan start date, and the See Usage and See Plans links" width="500" height="330" style={{width: '330px'}} className="doc_img"/>

<img loading="lazy" src={require('../assets/images/smart-visual-testing/usage/usage-overview.webp').default} alt="SmartUI Usage page showing the Billing period card with plan limit, used and available, and the Daily usage chart for the last 7 days" width="1512" height="786" className="doc_img"/>

## Your billing period

The **Billing period** card at the top shows the current period. Its start date is shown next to the title, for example **Started Dec 7, 2026**. This is the start of the current period, not the date your plan began. The date your plan began is shown as **Plan starts on** when you select the **Usage** figure in the header.

| Figure | What it shows |
|---|---|
| **Plan limit** | How many screenshots (and PDF pages) your plan allows per billing period |
| **Used** | How many your organization has used in this period, and what percentage of the plan that is |
| **Available** | How many are left, and the date the plan resets (**Resets on …**) |

The bar under the figures splits **Used** into screenshots and PDF pages.

### Combined and separate limits

Your plan has either one shared limit or two separate ones:

- **Combined limit:** screenshots and PDF pages count against one shared limit. The plan limit reads **Screenshots per month, incl. PDF**.
- **Separate limits:** screenshots and PDF pages each have their own limit. Select **Screenshots** or **PDF** at the top right of the card to see each one. If your plan has no PDF limit, the **PDF** view says **PDF isn't part of your plan**.

The **All**, **Screenshots** and **PDF** buttons also filter the chart below.

## What counts toward your plan

Your plan counts **comparisons**: a screenshot or PDF page counts when SmartUI compares it against a baseline.

- **Each compared screenshot counts once.** A page compared in three browsers counts three times. The same page at two viewport sizes counts twice.
- **Each compared PDF page counts once, as PDF.** This is the same whether you upload the PDF to a PDF project or to any other project. On a combined plan, PDF pages count against the shared limit.
- **A screenshot or PDF page that is not compared does not count.** For example, the first upload to a new project only sets the baseline.
- **The demo project does not count.**

## Daily usage chart

The chart shows how much your organization used over the dates you choose.

- **Date range:** select the dates next to **Viewing** to open the date picker. Choose **Last 7 Days**, **Last 14 Days**, **Last 30 Days**, **Last 90 Days** or **Last 1 Year**, or pick any start and end date. The page opens on the last 7 days.
- **How far back:** up to one year before today. This includes days before your current plan started, for example after a renewal. Those days show in the chart but are not part of any billing period.
- **Bar size:** daily bars for ranges up to 31 days, weekly bars up to 183 days, and monthly bars for longer ranges. The chart title changes to **Daily usage**, **Weekly usage** or **Monthly usage**. A week or month that is cut by the range is marked as **Partial week** or **Partial month**.
- **Bar or line:** select **Bar** or **Line** to switch the chart type.
- **Totals:** above the chart, **Total** is the sum for the range, **Avg** is the average per full bar, and **Peak** is the highest bar. The dashed line marks the average.
- **Details:** hover over a bar to see the screenshots, PDF pages and total for that day, week or month.
- **Today** is counted live and updates as builds run.
- **All dates are in UTC.** A day runs from 00:00 to 23:59 UTC, whatever your time zone.

<img loading="lazy" src={require('../assets/images/smart-visual-testing/usage/usage-date-picker.webp').default} alt="Usage page date picker open with the Last 7 Days, Last 14 Days, Last 30 Days, Last 90 Days and Last 1 Year presets and a two month calendar" width="1512" height="786" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/smart-visual-testing/usage/usage-last-year.webp').default} alt="Usage page showing Monthly usage for the last year with one bar per month" width="1512" height="786" className="doc_img"/>

## Export usage as CSV

Select **Export CSV** at the top right of the page to download the usage for the dates selected in the chart.

- **File name:** `smartui-usage-<from>-to-<to>.csv`, for example `smartui-usage-2026-12-15-to-2026-12-21.csv`.
- **Columns:** `Date (UTC)`, `Screenshots`, `PDF`, `Total`.
- **One row per day**, also when the chart shows weekly or monthly bars. Days without usage are included as 0.
- The file always has all columns. Selecting **Screenshots** or **PDF** on the page does not change it.

```csv
Date (UTC),Screenshots,PDF,Total
2026-12-15,41,0,41
2026-12-16,105,0,105
2026-12-19,38,5,43
```

To export the details of a single build instead, see [Export Build Data](/support/docs/smartui-export-build-data/).

## Usage alerts

SmartUI warns you before the limit is reached, so you can plan test runs or upgrade in time.

| Used | **Usage** figure in the header | Banner |
|---|---|---|
| Below 90% | Green | None |
| 90% to 99% | Yellow | **Screenshot limit almost reached**: "Your organization has used X of Y screenshots. New builds will be blocked at 100%." |
| 100% or more | Red | **Screenshot limit reached**: "Your organization has used all screenshots in its current plan. New builds and hooks sessions are blocked until the plan resets." |

On a plan with a separate PDF limit, the PDF banners read **PDF limit almost reached** and **PDF limit reached**, and say that new PDF uploads will be, or are, blocked. When both limits are close, the one that is fuller decides the colour and the banner.

You can close a banner. It comes back when the level changes (from almost reached to reached), when the plan limit changes, or when a new billing period starts.

On the **Usage** page, the **Billing period** card shows the same warning with the reset date, for example "New screenshot builds are blocked until the plan resets on Jan 7."

<img loading="lazy" src={require('../assets/images/smart-visual-testing/usage/usage-limit-reached.webp').default} alt="Usage page at the limit: red Usage figure in the header, Limit reached banner saying new builds and hooks sessions are blocked until the plan resets, Used 105% of plan and Available 0" width="1512" height="786" className="doc_img"/>

## When you reach your limit

When your organization has used its whole plan, SmartUI refuses new builds until the plan resets. The **Usage** page keeps working.

The refusal carries the same message everywhere. For example:

| Source | What happens |
|---|---|
| **CLI** (`smartui upload`) | The build is not created. The CLI prints `Error while creation of build: Unable to create build : <message>` followed by `SmartUI build creation failed`. |
| **Lambda Hooks** (Selenium) | The test session does not start. The driver reports `invalid smartui project: <message>`. |
| **PDF upload** (`smartui upload-pdf`) | The upload is refused. The CLI prints `<message>` followed by `PDF upload failed`. |

The message is:

```text
SmartUI screenshot limit of 1000000 reached for your organization. Your plan will reset on January 7, 2027 (UTC). Don't let your tests wait: upgrade now or contact support@lambdatest.com. View usage: <address of your Usage page>
```

On a plan with a separate PDF limit, a PDF upload over that limit says `SmartUI PDF screenshot limit of <N> reached for your organization.` with the same reset date and address.

To keep testing, wait for the reset date, or [upgrade your plan](https://billing.lambdatest.com/billing/plans) or contact <BrandName /> support.

## How the billing period works

- **It starts on your plan's start day each month.** A plan that started on 7 September has periods 7 September to 6 October, 7 October to 6 November, and so on.
- **Short months:** if a month does not have that day, the period starts on the 1st of the next month instead. For a plan that started on the 31st, November has no 31st, so that period starts on 1 December. February has no 31st, so that period starts on 1 March.
- **Usage resets on the date shown on the card** as **Resets on**. Dates are in UTC.

## Limitations

- The used count in the header and on the Usage page can take up to 5 minutes to update after a build. The chart and CSV on the Usage page update right away.
- **Previous billing periods** cannot be selected on the page. Use the chart and the CSV to see past days.
- **The chart goes back one year** at most.

## Troubleshooting

| Message or symptom | What it means | What to do |
|---|---|---|
| **SmartUI screenshot limit of N reached for your organization** | Your organization has used its whole plan for this billing period. | Wait for the reset date in the message, upgrade your plan, or contact <BrandName /> support. |
| **SmartUI PDF screenshot limit of N reached for your organization** | Your organization has used its whole PDF limit for this billing period. Screenshot builds still work. | Wait for the reset date, upgrade, or contact support. |
| **SmartUI PDF Plan is not enabled for your account** | Your plan has no PDF limit, so PDF uploads are refused. | Contact <BrandName /> support to add PDF testing to your plan. |
| **SmartUI Plan is not enabled for your account** | Your organization has no active SmartUI plan. The Usage page shows **No active SmartUI plan**. | Contact <BrandName /> support. |
| **SmartUI Plan Keys are missing for your account** | Your organization's plan details could not be found. The Usage page shows **Couldn’t load usage**. | Contact <BrandName /> support. |
| The page says **Couldn’t load usage** | The usage could not be loaded. | Select **Try again**. If it keeps failing, contact support. |
| **Used** on the card is lower than the chart's **Today** bar suggests | **Used** can lag by up to 5 minutes. | Reload the page after a few minutes. |
| The chart shows usage from before **Started** on the card | The chart covers the past year. The card counts only the current billing period. | No action is needed. |

For every other SmartUI error, see the [SmartUI Troubleshooting Guide](/support/docs/smartui-troubleshooting-guide/#error-message-reference).

## Related pages

- [Export Build Data](/support/docs/smartui-export-build-data/)
- [PDF Comparison](/support/docs/smartui-pdf-comparison/)
- [Credits Management](/support/docs/credits-management/): AI credits are a separate allowance from your screenshot plan.
- [SmartUI Troubleshooting Guide](/support/docs/smartui-troubleshooting-guide/)
