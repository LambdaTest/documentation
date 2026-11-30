---
id: test-run-report
title: Download and Email a Manual Test Run Report
hide_title: true
sidebar_label: Test Run Report (HTML/PDF)
description: Generate an HTML or PDF report of a manual Test Run in Test Manager, with every test instance, step result, tester remark, and screenshot, then download it or email a download link to your stakeholders.
keywords:
  - test run report
  - manual test run report
  - download test run report
  - test execution report pdf
  - test evidence report
  - email test run report
  - test run report with screenshots
  - execution history report
  - csv export test run
  - test manager reports
  - test manager
url: https://www.testmuai.com/support/docs/test-run-report/
site_name: TestMu AI
slug: test-run-report/
canonical: https://www.testmuai.com/support/docs/test-run-report/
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
      "@id": "https://www.testmuai.com/support/docs/test-run-report/"
    },
    "headline": "Download and Email a Manual Test Run Report",
    "description": "Generate an HTML or PDF report of a manual Test Run in Test Manager, with every test instance, step result, tester remark, and screenshot, then download it or email a download link to your stakeholders.",
    "url": "https://www.testmuai.com/support/docs/test-run-report/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Test Manager",
    "keywords": [
      "test run report",
      "manual test run report",
      "download test run report"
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
    "dateModified": "2026-11-30T12:00:00+05:30"
  }) }}
/>

# Download and Email a Manual Test Run Report

## Overview

A Test Run report is a single file that records the results of a manual Test Run, down to each step and the screenshots the testers attached to it. Use it to share proof of what was tested with release managers, clients, or auditors, including people who don't have a Test Manager account.

The report is available as **HTML** or **PDF**. It covers:

- A summary of the run: pass rate, results by status and by configuration, and the requirements and defects linked to the run.
- Every test instance you choose to include, with its configuration, assignee, executor, remarks, and attachments.
- Every step of each test instance, with its result, expected result, tester remark, linked defects, and screenshots.

You can download the report, and you can also email a download link to up to 10 people.

:::info
Test Run reports are currently in slow rollout. If the **Report** button doesn't appear on your manual Test Runs, raise a request to our support team to get early access.
:::

## Which report do I need?

Test Manager has three reports for manual testing. They answer different questions:

| | Test Run Report | Execution History Report | Traceability Report |
|---|---|---|---|
| **Covers** | One manual Test Run | The Test Runs you select, or every result in a date range | Each requirement, through its test cases and executions to the defects they found |
| **Start from** | **Report** in the Test Run header | The project's **Reports** section | The project's **Reports** section |
| **Format** | HTML or PDF | In-app view and CSV | In-app view and CSV |
| **Steps and evidence** | Every step, with tester remarks and screenshots | One CSV row per step, with its status and expected outcome | Not included |
| **Best for** | Proof of testing for a sign-off, a client, or an auditor | Analysing results across runs in a spreadsheet | Showing that every requirement is tested |

This page covers the Test Run Report. For the other two, see [Reports in Test Manager](/support/docs/insights-dashboard/#reports-in-test-manager). KaneAI and automation runs have their own reports: see [Test Run Output](/support/docs/kaneai-test-run-output/) and [HyperExecute Job Reports](/support/docs/hyperexecute-job-reports/).

## Before you begin

- The report is available for manual Test Runs. It isn't offered on Test Runs generated by KaneAI.
- To include screenshots, testers attach them to the test instance or its steps while executing the run. See [Enhancing Test Runs with Test Evidences](/support/docs/test-run-creation-and-management/#5-enhancing-test-runs-with-test-evidences).
- A report is a snapshot of the run at the moment you generate it. If results change later, generate a new report.

## Generate a report

1. Open the Test Run and click **Report** in the run header.
2. In the **Generate & Download Report** panel, choose what the report contains. The options are described in [Report options](#report-options).

<img loading="lazy" src={require('../assets/images/test-run-report/report-drawer.png').default} alt="Generate and Download Report panel open on a manual Test Run, showing the file type, test instances, test steps, and screenshots options" className="doc_img"/>

3. To email the report, turn on **Send email** and add the recipients. See [Email the report](#email-the-report).
4. Click **Download Report**, or **Download & Email Report** when email is on.

The panel closes and the run header shows the report's progress. You can keep working while it generates.

## Report options

| Option | Choices | What it does |
|---|---|---|
| **File type** | **HTML** (default), **PDF** | HTML is an interactive file that opens in any browser, even offline. PDF opens in any PDF reader and is suited to printing or attaching to a sign-off. |
| **Test instances** | **All statuses** (default), or any combination of **Passed**, **Failed**, **Skipped**, **In Progress**, **Not Started**, and **Other statuses** | Limits the test instances listed in the report's test details. The summary always covers the whole run. **Other statuses** covers your custom statuses. |
| **Test steps** | **All steps** (default), **Only failed** | **Only failed** leaves out every step that didn't fail. A test instance with no failed steps says so. |
| **Screenshots** | **Embedded in file** (default), **None** | **Embedded in file** puts the images inside the report, so it opens offline and without signing in. Screenshots are compressed to keep the file small. Attachments that aren't images, such as logs or documents, are listed by name. **None** lists every attachment by name, without images. |

:::warning
Anyone who receives a report with embedded screenshots can see those screenshots, even without a Test Manager account. Choose **None** if the screenshots contain data that shouldn't leave Test Manager.
:::

## Email the report

Turn on **Send email** to send the report to other people when it's ready. Your own email address is added as the first recipient, and you can remove it.

Type or paste email addresses, separated by a comma or a space. A report can be sent to up to 10 recipients. An address that isn't valid, or that is already in the list, isn't added.

<img loading="lazy" src={require('../assets/images/test-run-report/report-drawer-email.png').default} alt="Send email turned on in the report panel, with two recipients added" className="doc_img"/>

Each recipient gets one email with:

- Who shared the report.
- The run name, run status, pass rate, and the number of test instances in each status.
- The report's scope and file type.
- A **Download Report** button and a link to the Test Run.

The download link works for 7 days and doesn't need a Test Manager sign-in, so anyone the email is forwarded to can also download the report. The link to the Test Run opens only for people who have access to it.

To prevent misuse, there is an hourly limit on report emails: up to 50 recipients for each user and 200 recipients for each organization. When a limit is reached, the report is still generated and you can download it and share it yourself.

## Download the report

When the report is ready, the run header shows **Report is generated**, with a link to download the file. If email was on, the message also says how many people it was sent to.

<img loading="lazy" src={require('../assets/images/test-run-report/report-ready.png').default} alt="Run header showing that the report is generated, with a link to download the HTML file" className="doc_img"/>

Click **Download HTML** (or **Download PDF**) to save the file. If you moved to another page while the report was generating, a notification with a **Download** action appears when it's ready.

The file is named after the run and the date, for example `Arrive-Stay-Phase-1-report-2026-11-30.html`.

### How generation works

The report is built in your browser, from the run's data and screenshots.

- You can move to other pages in Test Manager while it generates. Reloading or closing the browser tab stops it, and the browser warns you before you leave.
- Only one report per Test Run can generate at a time. The **Report** button is unavailable until the current one finishes.
- A finished report stays available until you download it or dismiss the message. If you generate a report for another run, the earlier undownloaded report is discarded.
- Test Manager doesn't keep a list of past reports. To get a report again later, generate it again.

### Large reports

- An HTML report larger than 25 MB is delivered as a ZIP file that contains the report and a folder of images. Extract the ZIP before opening the report, so the images load.
- A PDF report stays a single file at any size.
- If a report would be too large to generate in the browser, generation stops with a message. Choose **None** for screenshots, or include fewer test instances, and try again.

## Read the report

### HTML report

The HTML report has two tabs.

**Summary** shows the overall results of the whole run, whatever test instances you chose to include:

- The pass rate, the number of test instances and steps, and the number of test instances in each status.
- **Execution status**: test instances and steps in each status, with their share of the run.
- **Run details**: run name and ID, run status, run type, milestones, when the run was created, steps executed, the report's scope, how many images are embedded, linked issues, and who generated the report and when.
- **Results by configuration**: test instances, passed, failed, skipped, and pass rate for each configuration.
- The requirements and defects linked to the run, with the test instances they relate to. If requirements and defects aren't enabled for your organization, linked issues are listed together. See [Track Bugs and Issues in Test Runs](/support/docs/track-issues-in-test-runs/).

<img loading="lazy" src={require('../assets/images/test-run-report/report-html-summary.png').default} alt="Summary tab of an HTML Test Run report with pass rate, status counts, execution status, and run details" className="doc_img"/>

**Tests** lists the included test instances. Search by test case ID or title, or filter by status, and select a test instance to see its details:

- Test case ID, priority, the test case version that was executed, title, and status.
- Configuration, assignee, executed by, and the step results.
- Description, tester remark, test-level attachments, requirements, and defects.
- Each step with its result, description, expected result, tester remark, defects, and screenshots. Screenshots are labelled as **Evidence** or **Attachment**, and you can click any screenshot to enlarge it.

Use **Previous test** and **Next test** to move through the test instances in order.

<img loading="lazy" src={require('../assets/images/test-run-report/report-html-tests.png').default} alt="Tests tab of an HTML Test Run report showing the test instance list and the details and steps of a failed test instance" className="doc_img"/>

### PDF report

The PDF report contains the same information, laid out for reading and printing. It starts with the summary and a table of the included test instances, followed by the details and steps of each test instance with their screenshots.

### Notes in the report

The report tells the reader when something is missing, instead of leaving it out silently:

| Situation | What the report shows |
|---|---|
| A step has no screenshot | **No screenshot recorded** |
| A screenshot couldn't be loaded | **Screenshot couldn't be included** on the step, and the number of missing screenshots in the summary |
| A test case has no steps | **This test case has no steps** |
| A test instance's steps couldn't be loaded | The number of affected test instances in the summary. Those tests show only their status and configuration |
| Linked issues couldn't be loaded from the issue tracker | A note that the lists of requirements and defects may be incomplete |
| No step in the run has been executed yet | **Nothing has been executed in this run yet.** |

All dates and times in the report show their time zone.

## Troubleshooting

| Problem | What to do |
|---|---|
| The **Report** button isn't on the Test Run | Check that it's a manual Test Run. Reports aren't offered on Test Runs generated by KaneAI. If it's a manual run, raise a request to our support team to get access |
| **Download Report** can't be clicked | The run has no test instances, no status is selected under **Test instances**, or email is on with no recipients |
| Generation stopped with **No test instances have the chosen statuses.** | Select more statuses under **Test instances** and generate again |
| Generation stopped with **This report is too large.** | Choose **None** for screenshots, or include fewer test instances |
| The report was generated, but the email wasn't sent | The hourly email limit may have been reached, or email may be unavailable. Download the report from the run header and share it yourself |
| Some recipients didn't get the email | The run header lists the addresses the email couldn't be sent to. Check them and share the report directly |
| Images don't appear in the HTML report | The report was delivered as a ZIP file. Extract it, then open the HTML file from the extracted folder |
