---
id: hyperexecute-performance-sla-trends-compare
title: SLA Criteria, Trends and Job Comparison for JMeter Performance Tests
hide_title: false
sidebar_label: SLA, Trends and Compare
description: Set pass/fail SLA rules on a HyperExecute JMeter project, see each job's SLA result, track response time, errors and throughput across runs in Trends, and compare up to five jobs against a baseline.
keywords:
  - hyperexecute performance testing
  - jmeter sla
  - sla criteria
  - performance test pass fail
  - performance trends
  - compare jobs
  - baseline
  - response time percentile
  - hyperexecute
  - testmu ai
url: https://www.testmuai.com/support/docs/hyperexecute-performance-sla-trends-compare/
site_name: TestMu AI
slug: hyperexecute-performance-sla-trends-compare/
canonical: https://www.testmuai.com/support/docs/hyperexecute-performance-sla-trends-compare/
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
      "@id": "https://www.testmuai.com/support/docs/hyperexecute-performance-sla-trends-compare/"
    },
    "headline": "SLA Criteria, Trends and Job Comparison for JMeter Performance Tests",
    "description": "Set pass/fail SLA rules on a HyperExecute JMeter project, see each job's SLA result, track response time, errors and throughput across runs in Trends, and compare up to five jobs against a baseline.",
    "url": "https://www.testmuai.com/support/docs/hyperexecute-performance-sla-trends-compare/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "HyperExecute",
    "keywords": [
      "hyperexecute performance testing",
      "jmeter sla",
      "sla criteria",
      "performance trends",
      "compare jobs",
      "baseline"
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
    "datePublished": "2026-12-16T12:00:00+05:30",
    "dateModified": "2026-12-16T12:00:00+05:30"
  }) }}
/>

A JMeter job on HyperExecute ends as **Completed** whether its p95 response time was 200 ms or 2 seconds. SLA criteria, Trends and Compare answer the two questions that come after every run:

- **Did this run meet our targets?** Define pass/fail rules (SLA criteria) once per project. HyperExecute checks every job against them after it ends and shows the SLA result next to the job in the Jobs list. The SLA result is information only: it never changes the job's status.
- **Is it better or worse than before?** **Trends** plots response time, error rate and throughput across your recent jobs. **Compare** lays up to five jobs over each other, with differences measured against a baseline job you choose.

These features work on [JMeter performance projects](/support/docs/hyperexecute-run-jmeter-tests/). Gatling and k6 projects don't have them yet.

:::note
SLA criteria, Trends and Compare are being rolled out gradually. If your JMeter project has no **Manage SLA** option or no **Trends** and **Compare** tabs, contact support.
:::

## Set SLA Criteria {#set-sla-criteria}

SLA criteria are rules that describe when a job's SLA result **fails**. The SLA result passes when none of its rules fail. For example, the rule *All labels · Response Time P95 · greater than · 800 ms* fails when the 95th percentile response time across all requests is above 800 ms. The job's own status stays as it is.

Rules belong to the project, so every job in the project is checked against the same rules.

1. Open your JMeter project.
2. Click the **⋯** (more project actions) menu in the project header and select **Manage SLA**. The menu shows how many rules the project has.
3. Each row in the **Manage SLA** drawer is one rule. On a project with no rules, the drawer opens with three rows for **All labels**: Response Time P90, P95 and P99. Fill in their thresholds, change them, or delete them. Nothing is saved until you click **Save SLA**.
4. For each rule, set:
   - **Element Label**: **All labels** to check the whole job, or one sampler or transaction name from your test plan. The list shows the labels from the project's recent completed jobs, and you can type a label that hasn't run yet.
   - **KPI**: the metric to check (see the table below).
   - **Fail When**: equal to (`=`), not equal to (`≠`), greater than (`>`) or less than (`<`).
   - **Threshold**: a number, 0 or more, in the KPI's unit.
5. Click **Add new SLA** to add more rules. A project can have up to 100 rules.
6. Click **Save SLA**.

<img loading="lazy" src={require('../assets/images/hyperexecute/frameworks/performance_testing/sla/manage-sla.png').default} alt="Manage SLA drawer with three SLA rules, each with an element label, KPI, fail-when condition and threshold" width="1920" height="1045" className="doc_img"/>

If a project has rules that the drawer can't edit, for example rules created through the API with a KPI that the drawer doesn't offer, the drawer says how many there are. They stay in place when you save.

:::info
Changes apply only to jobs started after you save. A job keeps the rules it started with, so editing the rules never changes the result of a past job.
:::

### Supported KPIs {#supported-kpis}

| KPI | Unit | What is checked |
|---|---|---|
| Response Time P90 | ms | 90th percentile response time |
| Response Time P95 | ms | 95th percentile response time |
| Response Time P99 | ms | 99th percentile response time |
| Error Rate | per second | Failed requests per second over the job |
| Error Percentage | % | Share of requests that failed. JMeter assertion failures count as errors. |
| Throughput | req/s | Average requests per second |
| Network Latency | ms | Average time to the first byte of the response |
| Connection Time | ms | Average time to open the connection |

The values are the same ones the job's **Request Stats** report shows for that label.

A rule that repeats the label, KPI and condition of another rule is marked as a duplicate. Two rules on the same label and KPI with different conditions, such as `> 100` and `< 50`, are separate rules.

### Import rules from another project {#import-rules}

To reuse the rules of another JMeter project:

1. In **Manage SLA**, click **Import from another project**.
2. Select the source project. The list shows the other JMeter projects you can access and how many rules each has. Use search to find projects beyond the first 100.
3. Click **Import SLA**. The imported rules are added to the rules already in the drawer:
   - If a rule with the same label, KPI and condition already exists, only its threshold is updated to the imported value.
   - All other rules are added as new rows.

   A note tells you how many rules were updated and how many were added.
4. Click **Save SLA**. The import itself saves nothing.

The import is blocked if the new rows would take the project over 100 rules. Rules whose threshold is only updated don't count towards the limit.

## How Jobs Are Evaluated {#how-jobs-are-evaluated}

- The SLA result is separate from the job status. A job whose SLA fails still shows **Completed**, and the exit code of a HyperExecute CLI run is unchanged. The SLA result is shown alongside the job, in the Jobs list and in Trends.
- HyperExecute checks a job's rules **after the job ends**, never while it runs. A rule never stops a running job.
- The result is usually ready about 1 minute after the job ends. If the job's metrics can't be read yet, HyperExecute retries, and after 24 hours without metrics it gives up and marks the job as not evaluated.
- Only **completed** jobs have their rules checked. A job that failed, was aborted or timed out isn't evaluated, but the metrics from the part that ran are kept for Trends and Compare.
- The SLA result **passes** when every rule passes or has no data, and **fails** when at least one rule fails.
- A rule whose label doesn't appear in the job has **No data**. It doesn't fail the SLA result.
- The result is final. Editing the rules later doesn't re-evaluate past jobs.

## SLA Status in the Jobs List {#sla-status}

Each JMeter job in the project's **Jobs** list shows its SLA status:

| SLA status | When it shows |
|---|---|
| *(no status)* | The job is still running. SLA is evaluated after the job ends. |
| **Pending** | The job has ended and the result isn't ready yet, usually for about 1 minute. |
| **Passed or failed**, with rule counts | The job was evaluated. The status shows how many rules passed and how many failed. Rules with no data aren't counted. |
| **Skipped** | The job wasn't evaluated. Hover over the status to see why: the job was aborted, the job errored or didn't complete, or its metrics were unavailable. |
| **Ran without SLA** | The project had no SLA rules when the job started. |

Hover over or click the rule counts to see the job's actual value for each rule. Each rule shows its KPI, and its element label when it isn't **All labels**. Failed rules are listed first. Click **View passed** to list the passed rules and the rules with no data as well.

<img loading="lazy" src={require('../assets/images/hyperexecute/frameworks/performance_testing/sla/jobs-list-sla-status.png').default} alt="Jobs list of a JMeter project showing the SLA status of each job, with the rules popover open on a job that passed one rule and failed one" width="1920" height="1045" className="doc_img"/>

## Set a Baseline Job {#set-a-baseline}

A baseline is the job you treat as the reference for good performance, such as the last run before a release. Each project has one baseline. It's used in two places:

- **Trends** draws the baseline as a reference line and shows how many virtual users the baseline ran with.
- **Compare** shows each job's difference from the baseline.

To set it, use either option:

- In the project's **Jobs** list, open the **⋯** menu of a job and select **Set as baseline**.
- In the **Compare** tab, click **Set as Baseline** next to a job in the jobs list.

Confirm in the dialog. It names the current baseline, if there is one, and the new baseline replaces it.

<img loading="lazy" src={require('../assets/images/hyperexecute/frameworks/performance_testing/sla/set-baseline-dialog.png').default} alt="Confirmation dialog for setting a job as the project baseline, naming the current baseline job" width="1920" height="1045" className="doc_img"/>

Only **completed** jobs can be the baseline. The baseline job is tagged in the Jobs list, and its menu shows **Current baseline**.

:::note
A job that ended before SLA criteria were enabled for your organization has no saved metrics. When you set it as the baseline, HyperExecute reads its metrics from storage once. If they are no longer stored, the request is refused with a message that explains why.
:::

## Track Performance with Trends {#trends}

Open the **Trends** tab of your JMeter project to see how performance moves from job to job. It has three charts:

- **Response Time**: P95 or average, in ms. Switch between them on the chart.
- **Error Rate**: the percentage of requests that failed.
- **Throughput**: average requests per second.

Each point is a job, shown with its job status (Completed, Failed, Aborted, Timeout and so on), the same as on the Jobs page. The legend lists only the statuses in that chart. Hover over a point to see the job, its SLA result, its virtual users (and the baseline's, when they differ), how it was triggered and when it started. Expand a chart to see it larger, with the baseline's value and a table of the plotted jobs: each job's value, status, SLA result, virtual users, trigger and start time.

<img loading="lazy" src={require('../assets/images/hyperexecute/frameworks/performance_testing/sla/trends-tab.png').default} alt="Trends tab of a JMeter project with Response Time, Error Rate and Throughput charts across the last jobs, each point marked with its job status, and a baseline line" width="1920" height="1045" className="doc_img"/>

Use the filters to choose which jobs to plot:

| Filter | Options |
|---|---|
| Trigger | **CI & Dashboard** (default), **CI** (jobs started from the HyperExecute CLI, GitHub Actions or Azure Pipelines) or **Dashboard** (all other jobs, including scheduled workflow runs) |
| Number of jobs | **Last 10** (default), **Last 20** or **Last 50** |
| Label | **All Labels** (default) or one sampler or transaction name |
| Status | Any ended job status. The filter is applied before the number of jobs, so **Last 10** with **Failed** shows the last 10 failed jobs. |

Trends shows only jobs that have performance data. A job stopped before it generated any load has none, so **Last 10** can show fewer than 10 jobs. Jobs that ended before SLA criteria were enabled for your organization don't have saved metrics either, so they don't appear.

In Trends, the SLA result of a job that didn't complete reads **Not evaluated** with the job status, for example *Not evaluated: job aborted*.

## Compare Jobs {#compare}

Open the **Compare** tab of your JMeter project to see two to five jobs side by side.

1. In the jobs list on the left, select the jobs to compare. Search by job, filter by job status or job label, and scroll to load older jobs.
2. Select between 2 and 5 jobs. A job can be selected when it completed or when it has performance data from the part that ran. Running jobs aren't listed. Jobs without performance data can't be selected.
3. Review the three panels:
   - **Response Time**: Avg., P90, P95 and P99, in ms.
   - **Error Percentage**: average, minimum and maximum.
   - **Throughput**: average, minimum and maximum requests per second.

   Each panel overlays the jobs on one chart, with time measured from each job's start, and lists every job's values in a table below.
4. To focus on part of the run, such as the steady state after ramp-up, drag the **Time window since job start** slider. The charts and tables update to that window.
5. To compare one sampler or transaction instead of all labels, pick it from the panel's **All Labels** list. Each panel has its own.
6. **Baseline Diff.**, on by default, shows each job's difference from the baseline, marked as better or worse. A lower response time or error percentage, and a higher throughput, count as better. Differences show only when the baseline job is one of the selected jobs. If the project has no baseline, set one of the selected jobs as baseline from the jobs list.

<img loading="lazy" src={require('../assets/images/hyperexecute/frameworks/performance_testing/sla/compare-tab.png').default} alt="Compare tab with three jobs selected, the time window slider and the Response Time panel overlaying the jobs on time since job start" width="1920" height="974" className="doc_img"/>

Compare reads each job's detailed metrics. Once a job's detailed data is no longer kept, its panels show that the data is no longer available, although the job still appears in Trends.

## Limitations {#limitations}

- Only JMeter projects support SLA criteria, Trends and Compare. Gatling and k6 projects don't.
- Rules are checked once, after the job ends. Stopping a running job on an SLA breach isn't supported, and past jobs can't be re-evaluated with new rules.
- Thresholds are fixed values. Rules relative to the baseline, such as "baseline + 10%", aren't available.
- SLA results are evaluated on the same metrics that the job's reports show. They don't change how metrics are collected.
- An SLA failure doesn't change the job status or the HyperExecute CLI exit code, so it can't fail a CI pipeline.

## Frequently Asked Questions {#faqs}

### Why does my job show Ran without SLA after I added rules?

Rules apply only to jobs started after you save them. A job that was already running, or that started before you clicked **Save SLA**, keeps the rules it started with, which were none.

### Does a failed SLA mark my job as failed?

No. The job status is independent of the SLA result. A job whose SLA fails still shows **Completed**. The SLA result is shown next to the job as extra information.

### Why was my job's SLA skipped instead of failed?

Only completed jobs have their rules checked. A job that was aborted, errored or timed out is skipped, and so is a job whose metrics couldn't be read within 24 hours. Hover over the status to see the reason.

### Why does a rule show No data?

The rule's label didn't appear in that job, for example because the sampler was renamed or disabled in the test plan. A rule with no data doesn't fail the SLA result and isn't counted in the rule totals.

### Why can't I select a job in Compare?

Compare needs performance data. A job that was stopped before it generated load has none. Jobs that ended before SLA criteria were enabled for your organization and didn't complete have no saved data either.

### Can I set an aborted or failed job as the baseline?

No. Only completed jobs can be the baseline. You can still compare aborted, failed or timed-out jobs that have performance data.
