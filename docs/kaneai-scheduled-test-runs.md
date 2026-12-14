---
id: kaneai-scheduled-test-runs
title: Scheduled Test Runs
hide_title: false
sidebar_label: Scheduled Test Runs
description: Create recurring KaneAI test runs and edit schedule templates to update the test cases and configurations used by future runs.
keywords:
- KaneAI scheduled test runs
- schedule templates
- edit scheduled test runs
url: https://www.testmuai.com/support/docs/kaneai-scheduled-test-runs/
site_name: TestMu AI
slug: kaneai-scheduled-test-runs/
canonical: https://www.testmuai.com/support/docs/kaneai-scheduled-test-runs/
---

import { BRAND_URL } from '@site/src/component/BrandName';

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": BRAND_URL },
      { "@type": "ListItem", "position": 2, "name": "Support", "item": `${BRAND_URL}/support/docs/` },
      { "@type": "ListItem", "position": 3, "name": "Scheduled Test Runs", "item": `${BRAND_URL}/support/docs/kaneai-scheduled-test-runs/` }
    ]
  }) }}
/>

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/kaneai-scheduled-test-runs/"
    },
    "headline": "Scheduled Test Runs",
    "description": "Create recurring KaneAI test runs and edit schedule templates to update the test cases and configurations used by future runs.",
    "url": "https://www.testmuai.com/support/docs/kaneai-scheduled-test-runs/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "KaneAI",
    "keywords": [
      "KaneAI scheduled test runs",
      "schedule templates",
      "edit scheduled test runs"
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
    "dateModified": "2026-12-14"
  }) }}
/>

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Create a scheduled test run",
      "description": "Create recurring KaneAI test runs and edit schedule templates to update the test cases and configurations used by future runs.",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Step 1: Open the Test Runs Section",
          "text": "Open your project in Test Manager, select Test Runs, then select Scheduled Runs.",
          "url": "https://www.testmuai.com/support/docs/kaneai-scheduled-test-runs/#step-1-open-the-test-runs-section"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Step 2: Create a Schedule",
          "text": "Select Create a Scheduled Run. In Choose a template run, select an existing template or test run and click Next.",
          "url": "https://www.testmuai.com/support/docs/kaneai-scheduled-test-runs/#step-2-create-a-schedule"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Step 3: Enter Schedule Details",
          "text": "Name the schedule, set the hourly interval or choose the days of the week, and set the end date. Check the time zone and preview.",
          "url": "https://www.testmuai.com/support/docs/kaneai-scheduled-test-runs/#step-3-enter-schedule-details"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Step 4: Review the Summary",
          "text": "Click Next and review the trigger, total test instances, and selected configurations in Schedule overview.",
          "url": "https://www.testmuai.com/support/docs/kaneai-scheduled-test-runs/#step-4-review-the-summary"
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "Step 5: Set Build Parameters and Schedule",
          "text": "Set concurrency and choose the run mode for this schedule. Configure any additional settings and click Schedule Test Run.",
          "url": "https://www.testmuai.com/support/docs/kaneai-scheduled-test-runs/#step-5-set-build-parameters-and-schedule"
        }
      ]
    }) }}
/>

Schedule KaneAI test runs to repeat automatically. Each time the schedule triggers, Test Manager creates and executes a fresh test run from an editable **schedule template**. To change which test cases or configurations a schedule uses, [edit its template](#edit-a-scheduled-test-run). Saved edits apply from the next scheduled run. Previous runs keep their original results.

## Before you begin

Have an existing test run or template with the test cases and configurations you want to schedule. If you need to start from scratch, [create and save a test run](/support/docs/kaneai-hyperexecute-test-run-execution/) first.

## Step 1: Open the Test Runs Section

Open your project in **Test Manager**, select **Test Runs**, then select the **Scheduled Runs** tab.

<img loading="lazy" src={require('../assets/images/kane-ai/features/schedule-tests/scheduled-runs-list.webp').default} alt="Scheduled Runs tab showing the Create a Scheduled Run button and the template linked to an active schedule" className="doc_img"/>

## Step 2: Create a Schedule

Click **Create a Scheduled Run**. In **Choose a template run**, select a run and click **Next**.

<img loading="lazy" src={require('../assets/images/kane-ai/features/schedule-tests/choose-template-run.webp').default} alt="Template run picker showing existing test runs that will be copied into templates" className="doc_img"/>

| What you select | What the schedule uses |
| --- | --- |
| A **Schedule template** | The selected template. |
| A test run that has never executed | The selected test run becomes a template. |
| A previously executed test run | A template copy. The original run keeps its results. |
| A run labeled **Created by a schedule** | The template shown in **Uses its template**. |

You can also open a saved test run and select **Run on HyperExecute** > **Schedule Test Run**.

## Step 3: Enter Schedule Details

1. Enter a **Schedule name**.
2. Under **Trigger Test Run**, use **Every** and choose how often the run repeats.
   - **Hours**. Enter the interval and set the start and end times under **During time frame**.
   - **Days of week**. Set **Starts at** and select the days under **When to Run**.
3. Set **Schedule ends on**. Check the displayed local time zone and the preview, including the date of the last run.

<img loading="lazy" src={require('../assets/images/kane-ai/features/schedule-tests/schedule-recurrence.webp').default} alt="Schedule setup showing a template copy, weekday recurrence, start time, local time zone, and end date" className="doc_img"/>

For a one-time execution, open a regular test run and select **Run on HyperExecute** > **Run Instances Now**.

## Step 4: Review the Summary

Click **Next**. In **Schedule overview**, review the schedule timing, test cases, configurations, and total test instances.

## Step 5: Set Build Parameters and Schedule

1. Under **Build Parameters**, set the concurrency and select an environment if needed.
2. Under **Mode**, choose **Evidence Reporting** or **Classic Reporting** from the modes available for the selected test cases and configurations. See [Run modes](/support/docs/kaneai-hyperexecute-test-run-execution/#evidence-reporting).
3. Open **Advanced Configurations** to review the settings available for that mode, such as [Self-maintenance](/support/docs/kaneai-healing-and-dynamic-test/) and [Reports](/support/docs/kaneai-hyperexecute-test-run-execution/#reports).
4. Click **Schedule Test Run**.

<img loading="lazy" src={require('../assets/images/kane-ai/features/schedule-tests/schedule-overview.webp').default} alt="Schedule overview showing the instance count, timing, reporting modes, and Schedule Test Run button" className="doc_img"/>

[Adaptive Heal](/support/docs/kaneai-healing-and-dynamic-test/#adaptive-heal) is on by default for eligible Chrome desktop tests in new Evidence Reporting schedules. Organization and project settings can change that default. If you enable **Email Evidence Report link** under **Reports**, recipients get a link to the Evidence Report after each scheduled run.

## Step 6: Review a Schedule

Open the schedule from the **Scheduled Runs** tab. The **Template run** card shows the source template, and the list below shows the test runs the schedule has created. Open an individual run to review its results and test instances.

<img loading="lazy" src={require('../assets/images/kane-ai/features/schedule-tests/schedule-template-details.webp').default} alt="Schedule details with Edit Schedule, Open template, and Edit test cases above the run history" className="doc_img"/>

## Edit a Scheduled Test Run

To change the test cases, configurations, or assignees used by future runs:

1. In **Test Runs** > **Scheduled Runs**, open the schedule by name.
2. On the **Template run** card, click **Edit test cases**. Use **Open template** to view the template before editing.
3. Add or remove test cases and update their configurations or assignees in the test run editor.
4. Click **Save Test Run**. The next run uses the updated template. If multiple schedules share the template, each uses the changes the next time it runs.

To change timing or execution settings, select **Edit Schedule**. Use **Trigger** for the name and recurrence, or **Build params & advanced** for settings such as concurrency and environment. Click **Save changes**. To use a different reporting mode, create a new schedule.

## Find or Create a Template

To find templates, go to your project's **Test Runs** list, open the **View** filter, and select **Templates**. These runs have a **Schedule template** badge.

<img loading="lazy" src={require('../assets/images/kane-ai/features/schedule-tests/test-runs-templates-filter.webp').default} alt="Test Runs list filtered to Templates with a Schedule template badge on the matching run" className="doc_img"/>

To make a template from a run before it has executed, open the run and choose **Run on HyperExecute** > **Convert to template**. You can then select the template when you create a schedule.

<img loading="lazy" src={require('../assets/images/kane-ai/features/schedule-tests/convert-to-template.webp').default} alt="Run on HyperExecute menu showing Convert to template" className="doc_img" style={{width: '244px'}}/>

## Next Steps

- [KaneAI HyperExecute Test Run Execution](/support/docs/kaneai-hyperexecute-test-run-execution/)
- [Test Runs Configurations](/support/docs/test-runs-configurations/)
- [Test Run Instance View](/support/docs/kaneai-test-run-instance-view/)

> _Have any feedback or request? Reach out to us via support@testmuai.com and we would be happy to hear from you._
