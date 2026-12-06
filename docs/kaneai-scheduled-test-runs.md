---
id: kaneai-scheduled-test-runs
title: Scheduled Test Runs
hide_title: false
sidebar_label:  Scheduled Test Runs
description: This documentation will help you to understand how to create a scheduled test runs via KaneAI
keywords:
- users management testmu ai
- manage user
url: https://www.testmuai.com/support/docs/kaneai-scheduled-test-runs/
site_name: TestMu AI
slug: kaneai-scheduled-test-runs/
canonical: https://www.testmuai.com/support/docs/kaneai-scheduled-test-runs/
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
      "@id": "https://www.testmuai.com/support/docs/kaneai-scheduled-test-runs/"
    },
    "headline": "Scheduled Test Runs",
    "description": "This documentation will help you to understand how to create a scheduled test runs via KaneAI",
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
      "users management testmu ai",
      "manage user"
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
    "dateModified": "2026-09-09T20:26:38+05:30"
  }) }}
/>

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Scheduled Test Runs",
      "description": "This documentation will help you to understand how to create a scheduled test runs via KaneAI",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Step 1: Open the Test Runs Section",
          "text": "*** Navigate to Test Manager, select your project, and open the Test Runs section. Result: The Test Runs section lists your existing test runs.",
          "url": "https://www.testmuai.com/support/docs/kaneai-scheduled-test-runs/#step-1-open-the-test-runs-section"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Step 2: Create a Schedule",
          "text": "*** Click the three dots next to a test run and select Create Schedule. Alternatively, open the Scheduled runs section to view all existing schedules, then click Create a Scheduled Run. Result: The schedule creation form opens.",
          "url": "https://www.testmuai.com/support/docs/kaneai-scheduled-test-runs/#step-2-create-a-schedule"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Step 3: Enter Schedule Details",
          "text": "*** Enter the Schedule Name, select the existing test run you want to schedule, and set the date and time. Result: The schedule is defined with your selected test run and timing.",
          "url": "https://www.testmuai.com/support/docs/kaneai-scheduled-test-runs/#step-3-enter-schedule-details"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Step 4: Review the Summary",
          "text": "*** Click Next to review a summary of the schedule, including the scheduled date and time. Result: The summary confirms the schedule details before you save.",
          "url": "https://www.testmuai.com/support/docs/kaneai-scheduled-test-runs/#step-4-review-the-summary"
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "Step 5: Set Build Parameters and Schedule",
          "text": "*** In the Build Parameters box, define the concurrency for the tests. Click Advanced Configurations to configure settings such as Self-maintenance, network throttling, URL replacement, visual regression, accessibility testing, and Reports. Click Schedule Test Run to create the recurring schedule. A schedule made of Classic test cases shows the full Advanced Configurations panel. A schedule whose test cases are all New Experience, on Chrome desktop or a mobile app, can use Evidence Reporting, which shows a shorter Test Configurations panel with Self-maintenance instead. Retry on Failure is available in both. Result: The recurring schedule is created and runs automatically at the set times.",
          "url": "https://www.testmuai.com/support/docs/kaneai-scheduled-test-runs/#step-5-set-build-parameters-and-schedule"
        },
        {
          "@type": "HowToStep",
          "position": 6,
          "name": "Step 6: Review a Schedule",
          "text": "*** Click any existing schedule to view its details, including a summary of test outcomes, passed and failed cases, and their instances. Result: The schedule detail view shows the outcomes of each scheduled run.",
          "url": "https://www.testmuai.com/support/docs/kaneai-scheduled-test-runs/#step-6-review-a-schedule"
        }
      ]
    }
  ]) }}
/>
In this documentation, you will learn how to create a scheduled test run using pre-existing test runs. This involves navigating through your project, selecting test configurations, and setting up recurring schedules to automate test executions at specified times.

**Step 1:** Navigate to **Test Manager** >> select your desired project >> **Test Runs** section.

<img loading="lazy" src={require('../assets/images/kane-ai/features/schedule-tests/test-run-one.png').default} alt="testing"  className="doc_img" />

**Step 2:** Here, you will see the details of your existing test runs. To create a schedule, click on the three dots next to a test run and select **Create Schedule**. Alternatively, you can go to the **Scheduled runs** section to view all existing schedules. If you don't have any existing schedule, click on **Create a Scheduled Run** button to create a scheduled run.

> Test Runs must be created before creating a test run schedule.

<img loading="lazy" src={require('../assets/images/kane-ai/features/schedule-tests/2.png').default} alt="testing"  className="doc_img" />

**Step 3:** Provide the details related to the test you want to schedule, like **Schedule Name**, select existing test run you want to schedule, and configure the date and time details.

<img loading="lazy" src={require('../assets/images/kane-ai/features/schedule-tests/3.png').default} alt="testing"  className="doc_img" />

**Step 4:** After making your selections, click **Next** to review a summary of the schedule, including the scheduled date and time.

<img loading="lazy" src={require('../assets/images/kane-ai/features/schedule-tests/4.png').default} alt="testing"  className="doc_img" />

**Step 5:** In the **Build Parameters** box, you can define your desired concurrency for the tests. Click on the **Advanced Configurations** button to configure additional settings such as [Self-maintenance](/support/docs/kaneai-healing-and-dynamic-test/), network throttling, URL replacement, visual regression, accessibility testing, and [report generation](/support/docs/kaneai-hyperexecute-test-run-execution/#reports). Finally, click **Schedule Test Run** to create a recurring schedule.

:::info Which settings a schedule shows
A schedule made of **Classic** test cases shows the full Advanced Configurations panel. A schedule whose test cases are all **New Experience**, on Chrome desktop or a mobile app, can use Evidence Reporting, which shows a shorter **Test Configurations** panel with [Self-maintenance](/support/docs/kaneai-healing-and-dynamic-test/) instead. Retry on Failure is available in both.

In a new Evidence Reporting schedule, [Adaptive Heal](/support/docs/kaneai-healing-and-dynamic-test/#adaptive-heal) is on by default for Chrome desktop tests. Existing schedules keep the settings they were saved with. If you turn on **Email Evidence Report link** under **Reports**, the recipients get a link to that run's Evidence Report after every scheduled run.
:::

<img loading="lazy" src={require('../assets/images/kane-ai/features/schedule-tests/5.png').default} alt="testing"  className="doc_img" />

**Step 6:** Click on any existing schedule to view detailed information, including a summary of test outcomes, passed and failed cases, and their respective instances. This helps in easily reviewing and proceeding with the tests.

## Step 1: Open the Test Runs Section
***

Navigate to **Test Manager**, select your project, and open the **Test Runs** section.

<img loading="lazy" src={require('../assets/images/kane-ai/features/schedule-tests/test-run-one.png').default} alt="Scheduling a KaneAI test run"  className="doc_img" />

**Result:** The Test Runs section lists your existing test runs.

## Step 2: Create a Schedule
***

Click the three dots next to a test run and select **Create Schedule**. Alternatively, open the **Scheduled runs** section to view all existing schedules, then click **Create a Scheduled Run**.

<img loading="lazy" src={require('../assets/images/kane-ai/features/schedule-tests/2.png').default} alt="Scheduling a KaneAI test run"  className="doc_img" />

**Result:** The schedule creation form opens.

## Step 3: Enter Schedule Details
***

Enter the **Schedule Name**, select the existing test run you want to schedule, and set the date and time.

<img loading="lazy" src={require('../assets/images/kane-ai/features/schedule-tests/3.png').default} alt="Scheduling a KaneAI test run"  className="doc_img" />

**Result:** The schedule is defined with your selected test run and timing.

## Step 4: Review the Summary
***

Click **Next** to review a summary of the schedule, including the scheduled date and time.

<img loading="lazy" src={require('../assets/images/kane-ai/features/schedule-tests/4.png').default} alt="Scheduling a KaneAI test run"  className="doc_img" />

**Result:** The summary confirms the schedule details before you save.

## Step 5: Set Build Parameters and Schedule
***

In the **Build Parameters** box, define the concurrency for the tests. Click **Advanced Configurations** to configure settings such as [Self-maintenance](/support/docs/kaneai-healing-and-dynamic-test/), network throttling, URL replacement, visual regression, accessibility testing, and [Reports](/support/docs/kaneai-hyperexecute-test-run-execution/#reports). Click **Schedule Test Run** to create the recurring schedule.

:::info Which settings a schedule shows
A schedule made of **Classic** test cases shows the full Advanced Configurations panel. A schedule whose test cases are all **New Experience**, on Chrome desktop or a mobile app, can use Evidence Reporting, which shows a shorter **Test Configurations** panel with [Self-maintenance](/support/docs/kaneai-healing-and-dynamic-test/) instead. Retry on Failure is available in both.

In a new Evidence Reporting schedule, [Adaptive Heal](/support/docs/kaneai-healing-and-dynamic-test/#adaptive-heal) is on by default for Chrome desktop tests. Existing schedules keep the settings they were saved with. If you turn on **Email Evidence Report link** under **Reports**, the recipients get a link to that run's Evidence Report after every scheduled run.
:::

<img loading="lazy" src={require('../assets/images/kane-ai/features/schedule-tests/5.png').default} alt="Scheduling a KaneAI test run"  className="doc_img" />

**Result:** The recurring schedule is created and runs automatically at the set times.

## Step 6: Review a Schedule
***

Click any existing schedule to view its details, including a summary of test outcomes, passed and failed cases, and their instances.

<img loading="lazy" src={require('../assets/images/kane-ai/features/schedule-tests/6.png').default} alt="Scheduling a KaneAI test run"  className="doc_img" />

**Result:** The schedule detail view shows the outcomes of each scheduled run.

## Next Steps
***

Continue with these guides:

- [KaneAI HyperExecute Test Run Execution](/support/docs/kaneai-hyperexecute-test-run-execution/): Create and execute a test run before scheduling it.
- [Test Runs Configurations](/support/docs/test-runs-configurations/): Manage the browser and device configurations a schedule uses.

## Video Explanation

<video class="right-side" width="100%" controls id="vid">
<source src= {require('../assets/images/kane-ai/features/schedule-tests/output.mp4').default} type="video/mp4" />
</video>
