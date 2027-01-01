---
id: analytics-allure-api-widgets
title: Allure Test Insights with HyperExecute
sidebar_label: Allure Test Insights
description: Test Insights by executing test cases using the Allure report with HyperExecute
keywords:
  - analytics
url: https://www.testmuai.com/support/docs/analytics-allure-api-widgets/
site_name: TestMu AI
slug: analytics-allure-api-widgets/
canonical: https://www.testmuai.com/support/docs/analytics-allure-api-widgets/
---

import NewTag from '../src/component/newTag';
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
      "@id": "https://www.testmuai.com/support/docs/analytics-allure-api-widgets/"
    },
    "headline": "Allure Test Insights with HyperExecute",
    "description": "Test Insights by executing test cases using the Allure report with HyperExecute",
    "url": "https://www.testmuai.com/support/docs/analytics-allure-api-widgets/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Insights",
    "keywords": [
      "analytics"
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
    "dateModified": "2026-09-09T19:10:37+05:30"
  }) }}
/>
The `Allure Test Insights` module helps you to get an overview of the test execution results using the Allure. This widget provides insights into the test execution results, test status, and test duration.

<div className="ytframe">
<div className="youtube" data-embed="21XtN5PSMNI" data-loading-attribute="eager">
  <div className="play-button"></div>
</div>
</div>

## How To Use Allure Test Insights?

:::note Please Note
The `Allure Test Insights` widget is available for the `HyperExecute` product only. You need to have access to the `HyperExecute` product to use these widgets.

Additionally, you need to have the Allure report generated for your test cases within the `HyperExecute` YAML file changes and add the job label for the test cases to be displayed in the widget.

Read more about the [HyperExecute Reports](/docs/allure-reports/) product to get started.
:::

You can check the Allure Test Insights for your test environments by following the below steps:

- Navigate to the `Insights` module from the left navigation menu.
- Create a new `Custom` dashboard or select an existing dashboard.
- Click on the `HyperExecute` product.
- Search for the `Allure Test` widgets from the list of available widgets.
- Add the required widget to your dashboard.



## What are the Key Insights Provided by Allure Test Insights Widget?

The `Allure Test Insights` widget provides the following key insights:

- **Test Execution Results**: The test execution results for the test cases executed using the Allure report.
- **Test Status**: The status of the test cases executed using the Allure report.
- **Test Duration**: The duration of the test cases executed using the Allure report.
- **Test Suite**: The suite in which the test cases were executed using the Allure report.
- **Test Method**: The method in which the test cases were executed using the Allure report.
- **Job Labels**: The job labels associated with the test cases executed using the Allure report.
- **Test History**: The history of the test cases executed using the Allure report.

<img
loading="lazy"
src={require('../assets/images/analytics/api-test-report.webp').default}
alt="cmd"
width="800"
height="400"
className="doc_img"
/>

## Allure Test Trends

The `Allure Test Trends` widget provides insights into the test execution results, test status, and test duration for the test cases executed using the Allure report. This widget helps you to get an overview of the test execution results and identify the bottlenecks in the test execution process.

<img
loading="lazy"
src={require('../assets/images/analytics/api-test-trends.webp').default}
alt="cmd"
width="800"
height="400"
className="doc_img"
/>

### Use Cases of Allure Test Trends Widget
- Get insights about the time series trends of the test execution count. 
- Identify the trends of the tests run over a period of time.
- Monitor for any anomalies in the test execution counts.


## Allure Suite Stability

The `Allure Suite Stability` widget provides insights into the health of the test suites executed using the Allure report. This widget helps you to get an overview of the test suite health and identify the test suites that require attention.

<img
loading="lazy"
src={require('../assets/images/analytics/api-suite-health.webp').default}
alt="cmd"
width="800"
height="400"
className="doc_img"
/>

### Use Cases of Allure Suite Stability Widget
- Get insights into the health of the test suites executed using the Allure report.
- Identify the test suites that require attention based on the test status.
- Monitor the test suite health trends over time.

## Allure Tests Stability

The `Allure Tests Stability` widget lists the individual tests executed using the Allure report. For each test, it shows the latest status, the maximum, minimum and average duration, and the statuses of its recent runs. Select a test to open its details.

<img
loading="lazy"
src={require('../assets/images/analytics/api-tests-stability.webp').default}
alt="Allure Tests Stability widget"
width="800"
height="400"
className="doc_img"
/>

### Use Cases of Allure Tests Stability Widget
- Find the tests that fail or change status often across recent runs.
- Compare the maximum, minimum and average duration of each test to spot slow or inconsistent tests.
- Open a test's details to investigate its failures.

## Allure Test Status Ratio

The `Allure Test Status Ratio` widget provides insights into the test status ratio for the test cases executed using the Allure report. This widget helps you to get an overview of the test status ratio and identify the test cases that require attention.

<img
loading="lazy"
src={require('../assets/images/analytics/api-test-status.webp').default}
alt="cmd"
width="800"
height="400"
className="doc_img"
/>

### Use Cases of Allure Test Status Ratio Widget
- Get insights into the test status ratio for the test cases executed using the Allure report.
- Check for any anomalies in the test status ratio and identify the test cases that require attention.
- Monitor the test status ratio trends over time and take corrective actions.

## Allure Test Duration

The `Allure Test Duration` widget provides insights into the average test duration for the test cases executed using the Allure report. This widget helps you to get an overview of the test duration and identify the test cases that require attention.

<img
loading="lazy"
src={require('../assets/images/analytics/api-time-trends.webp').default}
alt="cmd"
width="800"
height="400"
className="doc_img"
/>

### Use Cases of Allure Test Duration Widget
- Get insights into the average test duration for the test cases executed using the Allure report.
- Identify the test cases with high test duration and optimize the test execution process.
- Monitor the test duration trends over time and reduce the test duration for better efficiency.

## Support and Assistance

We understand that adopting new technologies can sometimes be challenging. If you encounter any difficulties or have questions regarding the Allure API Insights with HyperExecute, our dedicated support team is here to assist you. Feel free to reach out to our [24/7 customer support](mailto:support@testmuai.com) for expert guidance and troubleshooting. We are committed to ensuring your success and providing you with the best possible experience while using the Allure API Insights with HyperExecute.

Embrace the future of data analysis with the Allure API Insights with HyperExecute and unlock the full potential of your data. Start exploring, asking questions, and discovering valuable insights today!

