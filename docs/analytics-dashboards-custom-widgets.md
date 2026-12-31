---
id: dashboards-custom-widgets
title: Custom Widgets in TestMu AI Analytics Dashboards
sidebar_label: Create Custom Widgets
description: A powerful tool to visualize your test data and gain insights into your testing process.
keywords:
  - analytics
  - dashboards
  - custom widgets
  - data visualization
  - custom dashboards
  - test data

url: https://www.testmuai.com/support/docs/dashboards-custom-widgets/
site_name: TestMu AI
slug: dashboards-custom-widgets/
canonical: https://www.testmuai.com/support/docs/dashboards-custom-widgets/
---

import NewTag from '../src/component/newTag';
import BrandName, { BRAND_URL } from '@site/src/component/BrandName';
import CookieTrackingLogin from '@site/src/component/CookieTracking';



<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/dashboards-custom-widgets/"
    },
    "headline": "Custom Widgets in TestMu AI Analytics Dashboards",
    "description": "A powerful tool to visualize your test data and gain insights into your testing process.",
    "url": "https://www.testmuai.com/support/docs/dashboards-custom-widgets/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Documentation",
    "keywords": [
      "analytics",
      "dashboards",
      "custom widgets"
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
    "dateModified": "2026-08-15T19:26:04+05:30"
  }) }}
/>

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Common Steps for Creating Custom Widgets",
      "description": "The following steps are common to all custom widget types. After completing these steps, proceed to the widget-specific configuration based on your chosen visualization type.",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Step 1: Navigate to Insights",
          "text": "Log in to your LambdaTest account. Navigate to the Insights section from the left sidebar or visit https://analytics.lambdatest.com/. Click on the Dashboards tab.",
          "url": "https://www.testmuai.com/support/docs/dashboards-custom-widgets/#step-1-navigate-to-insights"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Step 2: Create a New Dashboard or Select Existing",
          "text": "Click on the + Create New button located at the top right of the dashboard list. From the dropdown menu, select Custom Widgets.",
          "url": "https://www.testmuai.com/support/docs/dashboards-custom-widgets/#step-2-create-a-new-dashboard-or-select-existing"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Step 3: Choose a Product",
          "text": "Select the product for which you want to create the widget. Available options include: Web Automation: Visualize web testing data App Automation: Analyze mobile testing data HyperExecute: Monitor HyperExecute test runs Real Time Testing: Visualize real-time testing data Real Device Testing: Analyze real device testing data Smart UI Testing: Visualize Smart UI testing data",
          "url": "https://www.testmuai.com/support/docs/dashboards-custom-widgets/#step-3-choose-a-product"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Step 4: Select Data Source",
          "text": "Choose the data source that will power your widget: Tests: Visualize test execution data including pass/fail rates, test counts, and execution times Auto Heal: Visualize Auto Heal statistics and trends (available for Web Automation and HyperExecute only)",
          "url": "https://www.testmuai.com/support/docs/dashboards-custom-widgets/#step-4-select-data-source"
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "Step 5: Configure Filters (Optional)",
          "text": "Use filters to narrow down your data based on specific requirements: Click + Add a Filter to add filter criteria. Select a Key from the dropdown (e.g., browser, OS, resolution, custom data). Choose an Operator (equals, contains, greater than, etc.). Select or enter the Value to filter by. Add multiple filters as needed to refine your dataset. Use filters to focus on specific release versions, custom parameters, or other attributes. This helps create more targeted and actionable visualizations.",
          "url": "https://www.testmuai.com/support/docs/dashboards-custom-widgets/#step-5-configure-filters-optional"
        }
      ]
    }
  ]) }}
/>
Custom widgets in <BrandName /> Analytics Dashboards allow you to create personalized visualizations of your test data. This feature enables you to gain insights into your testing process and make data-driven decisions.

<div className="ytframe">
<div className="youtube" data-embed="DEY1hhEme6Q" data-loading-attribute="eager">
  <div className="play-button"></div>
</div>
</div>

:::tip
You can also let AI CoPilot build a custom widget for you — describe the insight you want and the agent proposes a widget for your approval. See [Building Widgets with CoPilot](/docs/analytics-dashboard-copilot/#building-widgets-with-copilot) <NewTag value="BETA" bgColor="#ffec02" color="#000" /> — contact [support@testmuai.com](mailto:support@testmuai.com) to have it enabled for your organization.
:::

## Prerequisites

Before creating a custom widget, ensure you have:

1. An active <BrandName /> account with access to Insights
2. Executed tests on the <BrandName /> platform to generate data
3. Access to the Custom Widgets feature

## Common Steps for Creating Custom Widgets

The following steps are common to all custom widget types. After completing these steps, proceed to the widget-specific configuration based on your chosen visualization type.

### Step 1: Navigate to Insights

1. Log in to your <a href="https://www.testmuai.com/login/" onClick={CookieTrackingLogin}><BrandName /> account</a>.
2. Navigate to the **Insights** section from the left sidebar or visit [https://analytics.lambdatest.com/](https://analytics.lambdatest.com/).
3. Click on the **Dashboards** tab.

### Step 2: Create a New Dashboard or Select Existing

1. Click on the **+ Create New** button located at the top right of the dashboard list.
2. From the dropdown menu, select **Custom Widgets**.

### Step 3: Choose a Product

Select the product for which you want to create the widget. Available options include:

- **Web Automation**: Visualize web testing data
- **App Automation**: Analyze mobile testing data
- **HyperExecute**: Monitor HyperExecute test runs
- **Real Time Testing**: Visualize real-time testing data
- **Real Device Testing**: Analyze real device testing data
- **Smart UI Testing**: Visualize Smart UI testing data
- **Test Manager**: Visualize test run data

### Step 4: Select Data Source

Choose the data source that will power your widget:

- **Tests**: Visualize test execution data including pass/fail rates, test counts, and execution times
- **Auto Heal**: Visualize Auto Heal statistics and trends (available for Web Automation and HyperExecute only)

### Step 5: Configure Filters (Optional)

Use filters to narrow down your data based on specific requirements:

1. Click **+ Add a Filter** to add filter criteria.
2. Select a **Key** from the dropdown (e.g., browser, OS, resolution, custom data).
3. Choose an **Operator** (equals, contains, greater than, etc.).
4. Select or enter the **Value** to filter by.
5. Add multiple filters as needed to refine your dataset.

:::tip
Use filters to focus on specific release versions, custom parameters, or other attributes. This helps create more targeted and actionable visualizations.
:::

### Next Steps: Widget-Specific Configuration

After completing the common steps above, proceed to configure your specific widget type:

- **[Heatmap Widgets](/docs/analytics-heatmap-widgets)**: Create heatmap visualizations to identify patterns across multiple dimensions
- **[Bar and Line Chart Widgets](/docs/analytics-bar-line-widgets)**: Create bar and line charts to visualize trends and comparisons
- **[Table Widgets](/docs/analytics-table-widgets)**: Create structured tables with multiple columns and aggregations

## Features of Custom Widgets

### Supported Products 

- **Web Automation**: Create custom widgets to visualize web testing data, including test execution times, pass/fail rates, and more.
- **App Automation**: Visualize mobile testing data, including device usage, OS versions, and app performance metrics.
- **HyperExecute**: Create custom widgets to monitor your HyperExecute test runs, including execution times, pass/fail rates, and more.
- **Real Time Testing**: Visualize real-time testing data, including browser and OS usage, test execution times, and more.
- **Real Device Testing**: Create custom widgets to monitor your real device testing data, including device usage, OS versions, and app performance metrics.
- **Smart UI Testing**: Visualize your Smart UI testing data, including test execution times, pass/fail rates, and more.

### Advanced Filters and Options

- **Select Keys**: Choose the keys you want to visualize in your custom widget. You can select multiple keys to create a more comprehensive view of your data.
- **Choose Operators**: Select the operators you want to apply to your data. This allows you to filter and manipulate your data to create the desired visualization.
- **Select Values**: Choose the values you want to visualize in your custom widget. This allows you to create a more focused view of your data.

### Latest Execution per Test Case <NewTag value="New" /> {#latest-execution-per-test-case}

For **Test Manager** widgets on **Test Run** data, you can count each test case once, by the status of its most recent execution in the selected date range. Without it, every execution is counted, so a test case that ran ten times adds ten to the totals.

1. Select **Test Manager** as the product and **Test Run** as the data source.
2. Under **Filter Data**, tick **Latest execution per test case**.
3. Choose the visualisation and fields as usual. The preview now counts each test case once.

<img loading="lazy" src={require('../assets/images/analytics/custom-widget-latest-execution-per-test-case.webp').default} alt="Latest execution per test case ticked in the custom widget builder, with a pie chart preview by test run instance status" className="doc_img"/>

- The option is available only for Test Manager widgets on Test Run data.
- Filters on other fields, such as project or priority, decide which executions are considered. A status filter applies to the latest execution: filtering on **Failed** shows the test cases whose latest execution failed.
- For a data-driven test case, the latest run counts once, with the worst status among its rows.
- The setting is saved with the widget. To change it, open **Configure Widget**.
- Drill-down is not yet available for widgets that use this option.
- The option supports up to 50,000 test cases in the selected range. For more, narrow the date range or add filters.

## Available Visualization Types

Custom widgets support multiple visualization types, each optimized for different use cases:

- **[Heatmap Widgets](/docs/analytics-heatmap-widgets)**: Visualize data density and relationships across multiple dimensions using color intensity and box sizes
- **[Bar Chart Widgets](/docs/analytics-bar-line-widgets)**: Compare values across categories using rectangular bars
- **[Line Chart Widgets](/docs/analytics-bar-line-widgets)**: Track trends and changes over time using connected data points
- **[Table Widgets](/docs/analytics-table-widgets)**: Display structured data with multiple columns, aggregations, and grouping options
- **Pie Chart**: Visualize the distribution of values across categories (documentation coming soon)
- **Billboard**: Display key metrics prominently on your dashboard (documentation coming soon)


## Available Keys for Custom Widgets

The following keys are available for configuring custom widgets across all visualization types. The availability of specific keys depends on the selected product and data source. These keys can be used for filtering, grouping, axis configuration, and column definitions depending on your widget type.

:::note
Choose keys that represent categorical dimensions (like browser, OS, project name) for grouping and comparisons, and numeric or countable fields for aggregations. For time-based trends, use timestamp fields.
:::

<details>
<summary><strong>Web Automation Keys</strong></summary>

The following keys are available for Web Automation widgets:

| Key | Description | Recommended Use |
|-----|-------------|-----------------|
| `browser` | Browser name (Chrome, Firefox, Edge, Safari, etc.) | Grouping, filtering, X-axis |
| `browser_version` | Browser version number | Grouping, filtering |
| `build_name` | Build name identifier | Grouping, filtering, row identifier |
| `build_status` | Status of the build | Grouping |
| `buildtag_name` | Build tag name | Grouping, filtering |
| `create_timestamp` | Test creation timestamp | X-axis (time trends) |
| `custom_data.isFlakyTest` | Flaky test indicator from custom data | Grouping, filtering |
| `custom_data.product` | Product identifier from custom data | Grouping, filtering |
| `device` | Device name/type | Grouping, filtering |
| `duration` | Test execution duration | Y-axis (with aggregation), column (with aggregation) |
| `end_time` | Test end timestamp | X-axis (time trends) |
| `failure_category` | Category of test failures | Grouping |
| `os` | Operating system (Windows, macOS, Linux) | Grouping, filtering, X-axis |
| `os_version` | Operating system version | Grouping, filtering |
| `product` | Product name | Grouping, filtering |
| `project_name` | Project name | Grouping, filtering, row identifier |
| `resolution` | Screen resolution | Grouping, filtering |
| `start_time` | Test start timestamp | X-axis (time trends) |
| `status` | Test status (passed, failed, etc.) | Grouping (most common) |
| `test_id` | Test identifier | Y-axis (with Count aggregation), column (with Count aggregation) |
| `test_name` | Test case name | Row identifier, filtering |
| `test_type` | Type of test | Grouping, filtering |
| `testtag_name` | Test tag name | Grouping, filtering |
| `username` | User who executed the test | Grouping, filtering |

**Custom Data Keys**: Any custom data keys you've defined in your test capabilities can also be used.

</details>

<details>
<summary><strong>App Automation Keys</strong></summary>

The following keys are available for App Automation widgets:

| Key | Description | Recommended Use |
|-----|-------------|-----------------|
| `app_name` | Application name | Row identifier, grouping |
| `app_type` | Type of application | Grouping |
| `brand` | Device brand name | Grouping, filtering |
| `build_name` | Build name identifier | Row identifier, grouping |
| `build_status` | Status of the build | Grouping |
| `build_type` | Type of build | Grouping |
| `create_timestamp` | Test creation timestamp | X-axis (time trends) |
| `custom_data.isFlakyTest` | Flaky test indicator from custom data | Grouping, filtering |
| `device` | Device name/model | Row identifier, grouping |
| `duration` | Test execution duration | Y-axis (with aggregation), column (with aggregation) |
| `end_time` | Test end timestamp | X-axis (time trends) |
| `failure_category` | Category of test failures | Grouping |
| `os` | Mobile OS (Android, iOS) | Grouping, filtering, X-axis |
| `os_version` | OS version number | Grouping, filtering |
| `product` | Product name | Grouping, filtering |
| `project_name` | Project name | Row identifier, grouping |
| `start_time` | Test start timestamp | X-axis (time trends) |
| `status` | Test status (passed, failed, etc.) | Grouping (most common) |
| `test_id` | Test identifier | Y-axis (with Count aggregation), column (with Count aggregation) |
| `test_name` | Test case name | Row identifier, filtering |
| `test_type` | Type of test | Grouping, filtering |
| `username` | User who executed the test | Grouping, filtering |

**Custom Data Keys**: Any custom data keys you've defined in your test capabilities can also be used.

</details>

<details>
<summary><strong>HyperExecute Keys</strong></summary>

The following keys are available for HyperExecute widgets:

| Key | Description | Recommended Use |
|-----|-------------|-----------------|
| `app_name` | Application name (for app tests) | Row identifier, grouping |
| `app_type` | Type of application | Grouping |
| `browser` | Browser name | Grouping, filtering |
| `browser_version` | Browser version number | Grouping, filtering |
| `build_name` | Build name identifier | Row identifier, grouping |
| `build_status` | Status of the build | Grouping |
| `buildtag_name` | Build tag name | Grouping, filtering |
| `create_timestamp` | Test creation timestamp | X-axis (time trends) |
| `custom_data.product` | Product identifier from custom data | Grouping, filtering |
| `device` | Device name/type | Grouping, filtering |
| `duration` | Test execution duration | Y-axis (with aggregation), column (with aggregation) |
| `end_time` | Test end timestamp | X-axis (time trends) |
| `failure_category` | Category of test failures | Grouping |
| `job_created_at` | Job creation timestamp | X-axis (time trends) |
| `job_labels` | Job labels | Grouping |
| `job_status` | Status of the HyperExecute job | Grouping |
| `job_test_type` | Type of test in the job | Grouping |
| `os` | Operating system | Grouping, filtering |
| `os_version` | Operating system version | Grouping, filtering |
| `product` | Product name | Grouping, filtering |
| `project_name` | Project name | Row identifier, grouping |
| `resolution` | Screen resolution | Grouping, filtering |
| `stage_name` | Stage name in the job | Grouping |
| `stage_status` | Status of the stage | Grouping |
| `stage_type` | Type of stage | Grouping |
| `start_time` | Test start timestamp | X-axis (time trends) |
| `status` | Test status (passed, failed, etc.) | Grouping (most common) |
| `test_id` | Test identifier | Y-axis (with Count aggregation), column (with Count aggregation) |
| `test_name` | Test case name | Row identifier, filtering |
| `test_type` | Type of test | Grouping, filtering |
| `testtag_name` | Test tag name | Grouping, filtering |
| `username` | User who executed the test | Grouping, filtering |

**Custom Data Keys**: Any custom data keys you've defined in your test capabilities can also be used.

</details>

## Use Cases for Custom Widgets

Custom widgets can be used for various purposes, including:
- **Tracking Test Execution**: Visualize the number of tests executed, passed, and failed over time to monitor your testing progress.
- **Analyzing Test Performance**: Identify trends in test execution times and pinpoint areas for improvement.
- **Monitoring Browser and OS Usage**: Gain insights into the most popular browsers and operating systems used in your tests to optimize your testing strategy.
- **Comparing Test Results**: Compare test results across different environments or configurations to identify discrepancies and ensure consistent performance.
- **Visualizing Test Coverage**: Create visualizations to understand the coverage of your tests across different features or components of your application.

For detailed widget-specific use cases and examples, see:
- [Heatmap Widget Use Cases](/docs/analytics-heatmap-widgets#use-cases-for-heatmap-widgets)
- [Bar and Line Chart Use Cases](/docs/analytics-bar-line-widgets#use-cases-for-bar-and-line-chart-widgets)
- [Table Widget Use Cases](/docs/analytics-table-widgets#use-cases-for-table-widgets)

## Private/Dedicated Device Widgets

If your organization uses **Private Real Devices** (dedicated devices), you can create custom widgets to track usage and performance specifically for those devices. All private device widgets use the filter `is_dedicated = Equals = true` to scope data to dedicated devices only.

Since the custom widget builder scopes data per product, you will need to create **separate widgets for each product** (e.g., App Automation and Real Device) to get a complete view.

### Recommended Widget Configurations

#### Testing by Device (Table)

Get a per-device breakdown showing test count and total duration on each dedicated device.

| Property | Value |
|----------|-------|
| Visualization | Table |
| Column | `device` |
| Measures | `test_id` (Count), `duration` (Sum) |
| Filter | `is_dedicated` = Equals = `true` |

Create one widget for **App Automation** and one for **Real Device** testing.

#### Testing by Type: Table

Get a product-level summary (e.g., "App Automation Real Device", "Manual App Testing Real Device") for dedicated devices.

| Property | Value |
|----------|-------|
| Visualization | Table |
| Column | `product` |
| Measures | `test_id` (Count), `duration` (Sum) |
| Filter | `is_dedicated` = Equals = `true` |

Create one widget for **App Automation** and one for **Real Device** testing.

#### Testing by Type: Bar Chart

Same data as the table above, rendered as a bar chart for visual comparison.

| Property | Value |
|----------|-------|
| Visualization | Bar |
| X-axis | `product` |
| Y-axis (Measure) | `duration` (Sum) |
| Filter | `is_dedicated` = Equals = `true` |

Create one widget for **App Automation** and one for **Real Device** testing.

The screenshot below shows a sample Private Real Device dashboard with all six widgets configured:

<img loading="lazy" src={require('../assets/images/analytics/private-device-dashboard.jpg').default} alt="Private Real Device Dashboard" width="1400" height="700" className="doc_img"/>

> If you have any questions or need assistance with creating custom widgets, please reach out to our support team at [support@testmuai.com](mailto:support@testmuai.com) or visit our [Support Center](https://www.testmuai.com/support/docs/).

