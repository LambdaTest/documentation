---
id: analytics-kpi-definitions
title: KPI and Metric Definitions
sidebar_label: KPI Definitions
description: What every KPI and metric on the Insights pages, reports and emails counts, from Test Insights and Build Insights to App Profiling, usage reports and KPI threshold alerts.
keywords:
  - analytics
  - insights
  - kpi definitions
  - metric definitions
  - test health
  - test insights
  - build insights
  - app profiling
  - usage report
url: https://www.testmuai.com/support/docs/analytics-kpi-definitions/
site_name: TestMu AI
slug: analytics-kpi-definitions/
canonical: https://www.testmuai.com/support/docs/analytics-kpi-definitions/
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
      "@id": "https://www.testmuai.com/support/docs/analytics-kpi-definitions/"
    },
    "headline": "KPI and Metric Definitions",
    "description": "What every KPI and metric on the Insights pages, reports and emails counts, from Test Insights and Build Insights to App Profiling, usage reports and KPI threshold alerts.",
    "url": "https://www.testmuai.com/support/docs/analytics-kpi-definitions/",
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
      "kpi definitions",
      "metric definitions",
      "test health",
      "test insights",
      "build insights",
      "app profiling",
      "usage report"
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
    "datePublished": "2026-12-03T12:00:00+05:30",
    "dateModified": "2026-12-03T12:00:00+05:30"
  }) }}
/>

This page explains what each KPI and metric in <BrandName /> Insights counts: on the Insights pages, in the reports and in the Insights emails. Use it when two numbers look different, or when you want to know whether a number counts tests or runs.

## Terms used on this page {#terms}

| Term | Meaning |
|---|---|
| **Test** | A test name. All runs with the same test name count as one test. |
| **Run** | One execution of a test. A test that ran 5 times counts as 5 runs. |
| **Retry** | A run that was retried. Each attempt is stored as its own run; the last attempt is the **final attempt**. |
| **Final attempt** | The last attempt of a run. Pages that count each test execution once, after retries, count only final attempts. See [Unique Instances and Retry Detection](/support/docs/analytics-unique-instances-retry-detection/). |
| **Failed** | A run whose result is exactly *failed*. Results such as error, lambda error or timeouts are counted under **Others**, not **Failed**. |

## Insights weekly email {#weekly-email}

All numbers cover the last 7 full days, up to the end of yesterday (UTC). The percentage next to a number is the change from the 7 days before.

| KPI | What is counted | Counts |
|---|---|---|
| **Total Test Run Time** | Total time spent running tests, in hours: the sum of the duration of every run | Hours |
| **Test Execution** | Runs in the week, including retried attempts, split into **Passed**, **Failed**, **Completed** and **Others** (any other result, such as error, timeout, stopped or cancelled) | Runs |
| **New Failures** | Tests that failed at least once this week and did not fail last week. Only tests that ran in both weeks are counted. | Tests |
| **Consistent Failures** | Tests that failed at least once in both this week and last week | Tests |
| **Unstable** | Tests with more than one result in the week (for example, passed and failed), or whose only result was a lambda error, queue timeout or idle timeout | Tests |
| **Flaky** | Runs marked flaky by flaky test detection | Runs, not distinct tests |
| **Retried** | Runs that were retried, that is, every attempt that was not the final attempt | Runs, not distinct tests |
| **Test Runs By Products** | The **Test Execution** runs split by product: Web Automation, App Automation, HyperExecute, Real Time and Real Device | Runs |
| **Web / App Platform Coverage** | Runs per operating system, split into web and app tests. Web and App together add up to **Test Execution**. | Runs |

:::note
**Unstable** and **Flaky** use automation data only (Web Automation, App Automation and HyperExecute). All other weekly KPIs also include Real Time and Real Device.
:::

## Automation Daily Test Summary email {#daily-email}

All numbers cover the previous calendar day, 00:00 to 23:59 UTC. The email has one section each for Web Automation, App Automation and HyperExecute, and a section appears only if that product had runs that day.

| KPI | What is counted | Counts |
|---|---|---|
| **Total Tests** | Automation runs in the day, including retried attempts | Runs |
| **Total Builds** | Distinct builds those runs belong to | Builds |
| **Total Time** | Total time spent running tests: the sum of the duration of every run in the day | Time |
| **Status counts** | Runs in the day for each result, such as Passed, Failed, Completed and Stopped. Only results that occurred that day are listed. | Runs |

:::note
This email covers automation only. Manual Real Time and Real Device sessions are not included.
:::

## Test Insights {#test-insights}

[Test Insights](/support/docs/analytics-test-insights/) shows the health of each test across runs.

### Test Stability Snapshot {#test-stability-snapshot}

The tiles count **all attempts**, including retries, in the date range.

| Metric | What is counted | Counts |
|---|---|---|
| **Total Unique Tests** | Tests that ran at least once | Tests |
| **Total Instances** | Final attempts, so each test execution is counted once after retries | Runs |
| **Total Retries** | Attempts that were retried, that is, every attempt that was not the final one | Runs |
| **Consistently Passing** | Tests whose every run passed | Tests |
| **Consistently Failing** | Tests whose every run failed | Tests |
| **Unstable Tests** | Tests with more than one result, or whose only result was a lambda error, queue timeout or idle timeout. A test that failed and then passed on retry is unstable. | Tests |
| **Consistently Completing**, **Consistently Error**, **Consistently Cancelled**, **Consistently Skipped**, **Consistently Stopped** | Tests whose every run ended in that one result | Tests |

:::tip
**Consistent Failures** in the weekly email and **Consistently Failing** here are different. Consistent Failures means a test failed at least once in each of two weeks. Consistently Failing means every run of the test failed.
:::

### Tests table {#test-insights-tests-table}

The table counts **final attempts only**.

| Metric | What is counted | Counts |
|---|---|---|
| **Total** | Final attempts of the test | Runs |
| **Passed** / **Failed** | Final attempts of the test that passed / failed | Runs |
| **Others** | Final attempts with any other result, such as error or timeout | Runs |
| **Duration** | Duration of the test's most recent run | Time |

### Test details {#test-details}

When **Show Unique Instances** is on (the default), the test details page counts final attempts only.

| Metric | What is counted | Counts |
|---|---|---|
| **Pass Rate** | Runs of this test that passed, as a percentage of all its runs in the date range | % |
| **Total Runs** | Runs of this test in the date range | Runs |
| **Avg Duration** | Average duration of those runs | Time |
| **Browsers** / **OS** | Runs split by browser / operating system | Runs |
| **Duration Trend** | Average duration of the test's last 8 passed runs. The percentage compares the newer half of those runs with the older half; up means slower. | Time |
| **Failure Categories** | Runs per failure category | Runs |

## Build Insights {#build-insights}

[Build Insights](/support/docs/analytics-build-insights/) shows the health of each build. A build name groups every build run with that name.

### Build list {#build-list}

The build list counts **final attempts only**.

| Metric | What is counted | Counts |
|---|---|---|
| **Duration** | Run time of the latest build. Parallel tests are not double counted. | Time |
| **Last Build Summary** | Tests in the latest build split into **Passed**, **Failed** and **Others**, counting each test's final attempt once | Tests |

### Build details {#build-details}

With **Latest Build** checked (the default), the tiles count the build you opened.

| Metric | What is counted | Counts |
|---|---|---|
| **Unique Tests** | Distinct tests in the build | Tests |
| **Test Instances** | Test sessions in the build, counting only each session's final attempt | Runs |
| **Retries** | Attempts that were retried | Runs |
| **Anomalies** | Final attempts flagged as a performance anomaly | Runs |
| **Flaky** / **New Failures** / **Always Failing** | Final attempts carrying the **Flaky**, **New Failure** or **Always Failing** [smart tag](/support/docs/analytics-smart-tags-test-intelligence/) | Runs |
| **vs prior build** | The change in a tile's value from the most recent other build with the same name, in %. Not shown when the earlier build's value is 0. | % |
| **Failure Categories** | Failed runs split by failure category. Failed runs without a category show as **No failure categories**. | Runs |
| **Stability** | Pass rate per day, counting final attempts only | % |
| **Browsers** / **OS** | Runs split by browser version / OS version | Runs |

**Failure Categories** and **Stability** cover every build with this name in the date range, whether or not **Latest Build** is checked.

In **Test Cases** view, the tiles count **test case executions**, not distinct test cases. A test case that ran 3 times counts 3. **Browsers** and **OS** in this view cover every build with this name in the date range.

### Build comparison {#build-comparison}

[Build comparison](/support/docs/analytics-build-comparison/) compares a **Compare** build with a **Base** build, using final attempts. Two runs are the same test when they share the test name, OS version, browser version, resolution and device.

| Metric | What is counted | Counts |
|---|---|---|
| **Pass Rate** | Pass rate of the Compare build. The arrow shows the difference from the Base build, in percentage points. | % |
| **New Failures** | Tests failing in Compare that were not failing in Base, plus failing tests that exist only in Compare | Tests |
| **Fixed Instances** | Tests failing in Base that passed in Compare | Tests |
| **Consistent Failures** | Tests failing in both builds | Tests |
| **Stable Instances** | Tests that passed in both builds | Tests |
| **No Change** | Tests in both builds with the same result, other than failing | Tests |
| **Additional Tests** | Tests only in the Compare build | Tests |
| **Dropped Tests** | Tests only in the Base build | Tests |

Here, *failing* means failed, error, lambda error, queue timeout or idle timeout.

## App Profiling {#app-profiling}

[App Profiling](/support/docs/insights-app-profiling/) measures app performance on real devices. Each run stores its own average, minimum, maximum and P90 for every metric.

### Performance Overview {#performance-overview}

Each tile is the average across all runs in scope, with every run weighted equally.

| Metric | What is counted | Counts |
|---|---|---|
| **Avg CPU** | CPU used by the app | % |
| **Avg Memory** | Memory used by the app | MB |
| **Avg FPS** | Frames rendered per second | fps |
| **Avg Cold Startup** | Time to launch the app when it is not already running | ms |

### Trends {#app-profiling-trends}

Each point is one run.

| Metric | What is counted | Counts |
|---|---|---|
| **CPU App** / **CPU System** | Average CPU used by the app / by the whole device | % |
| **App Memory** / **System Memory** | Average memory used by the app / in use on the whole device | MB |
| **Current FPS** | Average frames per second | fps |
| **Frozen Frames** / **Janky Frames** | Average frozen / janky (slow) frames per second | Frames |
| **Battery** | Battery charge used by the end of the run. Runs that report no battery data are left out. | mAh |
| **Battery Power** | Average power draw | W |
| **Temperature** | Average battery temperature. Runs with no reading are left out. | °C |
| **Network Upload** / **Network Download** | Average data the app uploaded / downloaded per second | MB |
| **Disk Read** | Average data read from disk per second | MB/s |
| **Device Performance Matrix** | Per device model, the average of each run's CPU, memory and FPS, and **Sessions**, the number of runs on that device | Per device |

The **Min**, **Max** and **Avg** under each chart are the lowest, highest and average of the plotted points.

### Comparison {#app-profiling-comparison}

[Comparison](/support/docs/insights-app-profiling-comparison/) shows the selected runs side by side.

| Metric | What is counted | Counts |
|---|---|---|
| **Avg.** / **Min.** / **Max.** / **P90** | For each run: the average, lowest, highest and 90th-percentile value | Per metric |
| **Baseline difference** | Each run's value minus the baseline run's value | Per metric |

## Reports {#reports}

### Usage Report {#usage-report}

[Usage Report](/support/docs/insights-usage-report/) counts usage per product. **Tests** here counts every run, including retried attempts.

| Metric | What is counted | Counts |
|---|---|---|
| **Total Users** | Distinct users who ran at least one test on the product | Users |
| **Total Tests** | Runs on the product | Runs |
| **Total Duration** | Total execution time of the product's runs | Hours |
| **Frequency** | Average tests per user: Total Tests divided by Total Users, rounded up | Runs per user |
| **KaneAI (New Authoring)** | Test Manager test cases generated with KaneAI and created in the date range | Test cases |
| **Δ vs** / **% vs** (Group by month) | The change in tests from the previous month, as a number / as a percentage | Runs / % |

### Project Report {#project-report}

[Project Report](/support/docs/analytics-project-report/) counts runs across your projects.

| Metric | What is counted | Counts |
|---|---|---|
| **Total Tests** | Web Automation, App Automation and HyperExecute runs plus Smart UI screenshots in the date range. Real Time and Real Device manual sessions are not included. | Runs |
| **Test Velocity** | **Total Tests** divided by the number of days in the range | Runs per day |
| **Passed (%)** / **Failed (%)** | Runs that passed / failed, as a share of all runs. For Smart UI: **Approved (%)**. | % |
| **Anomalies** | Runs flagged as a performance anomaly | Runs |
| **Browser Compatibility** / **Device Performance** | Pass rate for each of the 5 browsers / devices with the most runs | % |
| **Success Rate** | Runs in the project that passed, as a share of all its runs | % |
| **Unstable Tests** | Tests in the project with more than one result, or whose only result was a queue timeout or lambda error. The number beside it is the change from the previous period of the same length. | Tests |

### Sub Organizations {#sub-organizations}

[Sub Organization widgets](/support/docs/analytics-sub-organization-widgets/) show usage across your sub-organizations.

| Metric | What is counted | Counts |
|---|---|---|
| **Concurrency** (in **Sub Organizations Concurrency Utilization**) | The highest number of tests running at the same time in each sub-organization | Tests |
| **Queued** (in **Sub Organizations Concurrency Utilization**) | The highest number of tests waiting in the queue at the same time in each sub-organization | Tests |
| **Accessibility Scans** (in **Accessibility Scans by Sub-Org**) | Distinct accessibility scans run by each sub-organization | Scans |

## KPI threshold alerts {#kpi-threshold-alerts}

[KPI threshold alerts](/support/docs/analytics-kpi-threshold-alerts/) watch five KPIs over a window you choose and alert when a count goes above your limit.

| KPI | What is counted | Counts |
|---|---|---|
| **New Failures** | Tests that ran in both the current window and the window before it, and failed only in the current one | Tests |
| **Consistent Failures** | Tests that failed in both the current window and the window before it | Tests |
| **Unstable** | Tests with more than one result, or whose only result was a lambda error, queue timeout or idle timeout | Tests |
| **Flaky** | Runs flagged as flaky | Runs, not distinct tests |
| **Retried** | Runs that were retried | Runs, not distinct tests |

## Related

- [Unique Instances and Retry Detection](/support/docs/analytics-unique-instances-retry-detection/) — how final attempts and retries are counted.
- [Smart Tags](/support/docs/analytics-smart-tags-test-intelligence/) — the Flaky, New Failure, Always Failing and Performance Anomaly tags.
- [KPI Threshold Alerts](/support/docs/analytics-kpi-threshold-alerts/) — set up alerts on test-health KPIs.
