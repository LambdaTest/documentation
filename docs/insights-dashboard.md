---
id: insights-dashboard
title: Insights Dashboard
hide_title: true
sidebar_label: Insights Dashboard
description: Explore TestMu AI Test Manager's Insights Dashboard for test case counts, automation coverage, and trends, plus Execution and Traceability Reports.
keywords:
  - insights
  - insights dashboard
  - automation coverage
  - test case trends
  - test manager insights
  - execution reports
  - traceability reports
  - execution history report csv
  - test run report pdf
  - test run report with screenshots
  - test manager reports
url: https://www.testmuai.com/support/docs/insights-dashboard/
site_name: TestMu AI
slug: insights-dashboard/
canonical: https://www.testmuai.com/support/docs/insights-dashboard/
---


import BrandName, { BRAND_URL } from '@site/src/component/BrandName';


# Insights Dashboard

The insights section provides a comprehensive project level data overview of key Test Manager features, including Projects, Test Plans, Builds, and Test Cases, available at both the project and organizational levels.

:::note
Archived test cases are excluded from every count and coverage metric on this dashboard. The exclusion applies to historical data as well, so archiving a test case changes the numbers for past periods. Reports you have already generated are not affected. See [Archive and Restore Test Cases](/support/docs/test-case-archive/).
:::

1. The insights is segregated on various parameters such as

- **Total Test Cases:** Provides a count of all test cases created.
- **Manual Test Cases** Number of manual test cases
- **Automated Test Cases** Number of automated test cases.
- **Automation Coverage** Displays the percentage of test cases that are automated.

2. You can filter test cases based on specific date ranges. For instance, you can view data from July 8th to July 25th to analyze trends over that period.

<img loading="lazy" src={require('../assets/images/mobile-app-testing/insights-dashboard.webp').default} alt="Insights dashboard showing total, manual, and automated test case counts with automation coverage"  className="doc_img" width="1600" height="415"/>

3. **Build Summary** provides details of test cases based on status that is whether the test cases have passed, Failed, Skipped or Not Started.

4. **Test Case Summary** provides information on the type of testing that has been chosen for different test cases.

<img loading="lazy" src={require('../assets/images/mobile-app-testing/build-and-test-case-summary.webp').default} alt="Build Summary and Test Case Summary widgets"  className="doc_img" width="1600" height="613"/>

5. **Test Case Trend** graphically represents the count of test cases created over the selected duration, offering a visual insight into test case progression and status.

<img loading="lazy" src={require('../assets/images/mobile-app-testing/test-case-trend.webp').default} alt="Test Case Trend graph over the selected duration"  className="doc_img" width="1600" height="609"/>

6. **Issues Trend** provides an overview of issues linked to all test cases over the selected time frame. This helps in identifying areas that may require attention.

<img loading="lazy" src={require('../assets/images/mobile-app-testing/issues-trend.webp').default} alt="Issues Trend graph over the selected time frame"  className="doc_img" width="1600" height="611"/>

These insights help in monitoring and improving the testing process, ensuring comprehensive coverage and efficient test management.

## Reports in Test Manager

Test Manager provides powerful reporting capabilities to help teams gain actionable insights from their testing activities. With **Execution and Traceability Reports**, you can measure test coverage, track progress, and ensure alignment between requirements, test cases, and defects.

### Which report do I need?

Test Manager has three reports for manual testing. They answer different questions:

| | Test Run Report | Execution History Report | Traceability Report |
|---|---|---|---|
| **Covers** | One manual Test Run | The Test Runs you select, or every result in a date range | Each requirement, through its test cases and executions to the defects they found |
| **Start from** | **Report** in the Test Run header | The project's **Reports** section | The project's **Reports** section |
| **Format** | HTML or PDF | In-app view and CSV | In-app view and CSV |
| **Steps and evidence** | Every step, with tester remarks and screenshots | One CSV row per step, with its status and expected outcome | Not included |
| **Best for** | Proof of testing for a sign-off, a client, or an auditor | Analysing results across runs in a spreadsheet | Showing that every requirement is tested |

This section covers the Execution History and Traceability Reports. For a report of one manual run with its step screenshots, see [Download and Email a Manual Test Run Report](/support/docs/test-run-report/). KaneAI and automation runs have their own reports: see [Test Run Output](/support/docs/kaneai-test-run-output/) and [HyperExecute Job Reports](/support/docs/hyperexecute-job-reports/).

To access the reports you need to go inside the `Reports` section present inside a Project.

<img loading="lazy" src={require('../assets/images/mobile-app-testing/Reports/Reports-listing-page.png').default} alt="Reports Overview" className="doc_img"/>

There are two type of Reports that you can create here:

<img loading="lazy" src={require('../assets/images/mobile-app-testing/Reports/select-report-type.png').default} alt="Reports Overview" className="doc_img"/>

---

### Execution Reports

Execution based reports allow you to analyze the results of your test executions and identify patterns in test execution.

When you create an Execution Report, you have two ways to filter the data:

#### 1. Filter By Test Runs:
This option lets you include the results from specific test runs you select.

<img loading="lazy" src={require('../assets/images/mobile-app-testing/Reports/runs-based-execution-report.png').default} alt="Reports Overview" className="doc_img"
  style={{ width: '60%', height: 'auto'}}/>

#### 2. Filter By Date:
This option allows you to see all test results that were generated within a specific date range.

<img loading="lazy" src={require('../assets/images/mobile-app-testing/Reports/date-based-execution-report.png').default} alt="Reports Overview" className="doc_img"
  style={{ width: '60%', height: 'auto'}}/>

You can optionally add **Description** for the Report too but adding **Name** is mandatory to proceed here.

**Recurring Reports:**
You can select the `Recurring` option, add **Recipients** & **Frequency** to automatically get the mail notification with the reports timely.

This is how the reports will look like:

#### Execution History Report (CSV)

The detailed Execution History Report lists each Test Instance in the selected test run(s) with the following information: Test Case ID and name, execution status, test run name, step count, configuration (platform, OS, and device), mode, executed by, and executed at. Each row includes a link to navigate directly to that test instance in the product.

<img loading="lazy" src={require('../assets/images/mobile-app-testing/Reports/execution-report.png').default} alt="Execution History Report" className="doc_img"/>

**Step-level data in CSV export**

When you download the report as a CSV, each step for every test instance is listed as a separate row, including:

- **Step** — The step description
- **Expected Outcome** — The expected result for that step
- **Step Status** — The execution status of the step, supporting standard statuses (Passed, Failed, Skipped) as well as any custom statuses configured for your project

:::info
Step-level execution tracking in reports is currently in slow rollout. To get early access, raise a request to our support team.
:::

:::tip
 All the Reports can be Downloaded as CSV files.
:::

---

### Traceability Reports (CSV)

Traceability reports provide end-to-end visibility into how your test cases align with business requirements and defects. Each requirement is followed through the test cases linked to it, their executions, and the defects those executions found.

:::info
Requirements and defects are currently in slow rollout. To get early access, raise a request to our support team. Until they are enabled for your organization, the report lists every linked issue together.
:::

<img loading="lazy" src={require('../assets/images/mobile-app-testing/Reports/traceability-requirements-defects.png').default} alt="Traceability report with the Requirement and Defects columns" className="doc_img"/>

The report lists these columns: **Requirement**, **Test Case**, **Status**, **Configuration**, **Test Run**, **Defects**, **Executed By**, and **Executed At**.

- **Requirement**: every issue linked on a test case, whatever its type and tracker, with the test cases linked to it listed under it. Defects are not listed as requirements.
- **Defects**: the defects each execution found, with where each one was raised, on a step or on the test instance.

A requirement that is linked only to a test run, and not to a test case, does not appear in the report.

Search the report by **Requirement ID**, **Test Case Name**, or **Test Case ID**, and filter it by **Executed By**, **Status**, **Test Runs**, and **Defect ID**. The CSV export includes the requirements and the defects. New data may take around 5 minutes to appear in the report.

<img loading="lazy" src={require('../assets/images/mobile-app-testing/Reports/traceability-filters.png').default} alt="Traceability report filters with the Defect ID filter open" className="doc_img"/>

