---
id: analytics-test-case-insights
title: Test Case Insights
sidebar_label: Test Case Insights
description: Gain insights into test case execution and performance with TestMu AI's analytics to optimize your testing strategy and enhance software quality.
keywords:
  - analytics
url: https://www.testmuai.com/support/docs/analytics-test-case-insights/
site_name: TestMu AI
slug: analytics-test-case-insights/
canonical: https://www.testmuai.com/support/docs/analytics-test-case-insights/
---
import BrandName, { BRAND_URL } from '@site/src/component/BrandName';
import VerifiedTag from '@site/src/component/verifiedTag';



<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/analytics-test-case-insights/"
    },
    "headline": "Test Case Insights",
    "description": "Gain insights into test case execution and performance with TestMu AI's analytics to optimize your testing strategy and enhance software quality.",
    "url": "https://www.testmuai.com/support/docs/analytics-test-case-insights/",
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
    "proficiencyLevel": "Beginner",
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
    "hasPart": [
      {
        "@type": "SoftwareSourceCode",
        "name": "To start a test case, use the lambda-testCase-start hook",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Java",
        "text": "// To start a test case\n((JavascriptExecutor) driver).executeScript(\"lambda-testCase-start={Your Test Case Name}\");"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "To end a test case, use the lambda-testCase-end hook",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Java",
        "text": "// To end a test case\n((JavascriptExecutor) driver).executeScript(\"lambda-testCase-end={Your Test Case Name}\");"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "To start a test case, use the lambda-testCase-start hook",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Java",
        "text": "// To start a test case\n((JavascriptExecutor) driver).executeScript(\"lambda-testCase-start={Your Test Case Name}\");"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "To end a test case, use the lambda-testCase-end hook",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Java",
        "text": "// To end a test case\n((JavascriptExecutor) driver).executeScript(\"lambda-testCase-end={Your Test Case Name}\");\n"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Capture by WebHook",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "const testCaseName = \"Name of the test case\";\n\n// For Stage of test case `START`\nawait driver.executeScript(`lambda-testCase-start=${testCaseName}`);\n\n// For Stage of test case `END`\nawait driver.executeScript(`lambda-testCase-end=${testCaseName}`);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Step 2 - Add the code to lambdatest-setup file",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "\n#### Step 3 - Execute the tests using HyperExecute\n\nYou can now, execute the tests on our `HyperExecute` platform and you can see the results captured in the `Test Case Widgets` on the dashboards.\n\n## Capture by NPM Package for WebdriverIO\n\nYou can capture the test case insights by using the NPM Package. You need to add the following `NPM Package` in your test script. Here is the link to the NPM package: [wdio-lambdatest-test-case-analytics-service](https://www.npmjs.com/package/wdio-lambdatest-test-case-analytics-service)\n\n:::caution\nThe package currently only supports for `WebdriverIO` framework. We will be adding support for other frameworks soon.\n:::\n\n```bash\nnpm i wdio-lambdatest-test-case-analytics-service"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Capture by NPM Package for WebdriverIO",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "exports.config = {\n  // ...\n  services: [\n    [\"lambdatest-test-case-analytics\", {}], // Add the service\n    // ... other services\n  ],\n  // ...\n};"
      }
    ],
    "dateModified": "2026-09-09T19:10:37+05:30"
  }) }}
/>

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Capture by Playwright reporter",
      "description": "Gain insights into test case execution and performance with TestMu AI's analytics to optimize your testing strategy and enhance software quality.",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Step 1 - Configure your reporter in YAML",
          "text": "You can capture the test case insights by using the reporter configuration in your YAML file for capturing and seeing the test cases in our test case widgets on dashboard. Here is a link to documentation for setting up the reporter for PlaywrightJS: Click here",
          "url": "https://www.testmuai.com/support/docs/analytics-test-case-insights/#step-1---configure-your-reporter-in-yaml"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Step 2 - Add the code to lambdatest-setup file",
          "text": "Once, you have setup the reporter then the following code snippet should be added to your lambdatest-setup.js config.",
          "url": "https://www.testmuai.com/support/docs/analytics-test-case-insights/#step-2---add-the-code-to-lambdatest-setup-file"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Step 3 - Execute the tests using HyperExecute",
          "text": "You can now, execute the tests on our HyperExecute platform and you can see the results captured in the Test Case Widgets on the dashboards.",
          "url": "https://www.testmuai.com/support/docs/analytics-test-case-insights/#step-3---execute-the-tests-using-hyperexecute"
        }
      ]
    }
  ]) }}
/>

Analyzing the test case level insights of your test automation execution on <BrandName /> is now easier than ever with the `Test Case Insights` module. The user can easily find information about the count, and type of the test cases through the highly customizable widgets.

## Prerequisites For Insights:

1. You should have an active <BrandName /> account.
2. You should han active subscription plan with HyperExecute or App Automation.
3. You should have executed at least one test on the <BrandName /> HyperExecute / App Automation platform.

## How To Access Test Case Insights?

1. Go to the `Insights` tab on the left navigation bar and click on the `Create New`.
2. Select the `Custom Dashboard` option from the menu.
3. Now, search for `Test Case` widgets in the `Web Automation, App Automation & HyperExecute` products.
4. Add the widgets to the dashboard by clicking on the `Add Widget` button.

<!-- <img loading="lazy" src={require('../assets/images/analytics/test-case-widgets-dashboard.webp').default} alt="cmd" width="800" height="400" className="doc_img"/> -->

## Capture Test Case Insights for Web Automation

### Capture by WebHook

You can use LambdaHooks to start and end a test case within a single Selenium session.

#### Test Case Start

To start a test case, use the `lambda-testCase-start` hook:

<VerifiedTag value="Verified" />

```java
// To start a test case
((JavascriptExecutor) driver).executeScript("lambda-testCase-start={Your Test Case Name}");
```

#### Test Case End

To end a test case, use the `lambda-testCase-end` hook:

<VerifiedTag value="Verified" />

```java
// To end a test case
((JavascriptExecutor) driver).executeScript("lambda-testCase-end={Your Test Case Name}");
```

## Capture Test Case Insights for App Automation

### Capture by WebHook

You can use LambdaHooks to start and end a test case within a single Appium session.

#### Test Case Start

To start a test case, use the `lambda-testCase-start` hook:

<VerifiedTag value="Verified" />

```java
// To start a test case
((JavascriptExecutor) driver).executeScript("lambda-testCase-start={Your Test Case Name}");
```

#### Test Case End

To end a test case, use the `lambda-testCase-end` hook:

<VerifiedTag value="Verified" />

```java
// To end a test case
((JavascriptExecutor) driver).executeScript("lambda-testCase-end={Your Test Case Name}");

```

These hooks are supported for App Automation on both Real Devices and Virtual Devices.

#### Test Case Status

By default, a test case is marked **Failed** if any command between its start and end hooks fails. To report the real result from your framework instead, for example when a command passed on retry or was expected to fail, use the `lambda-testCase-status` hook before `lambda-testCase-end`:

```java
// To mark the open test case as passed or failed
((JavascriptExecutor) driver).executeScript("lambda-testCase-status=passed");
```

The status you send overrides the derived status in the Test Case Insights widgets. If you never call the hook, the derived status is used as before. The hook does not change the session status.

To know more about the hooks and how to use them, you can refer to the [LambdaHooks for Appium](/support/docs/appium-testmu-hooks/#differentiating-test-cases-in-single-session) documentation.

## Capture Test Case Insights for HyperExecute

### Capture by WebHook

You can capture the test case insights by using the WebHook. You need to add the following `WebHook` in your test script.

<VerifiedTag value="Verified" />

```javascript
const testCaseName = "Name of the test case";

// For Stage of test case `START`
await driver.executeScript(`lambda-testCase-start=${testCaseName}`);

// For Stage of test case `END`
await driver.executeScript(`lambda-testCase-end=${testCaseName}`);

```

### Capture by Playwright reporter 

#### Step 1 - Configure your reporter in YAML

You can capture the test case insights by using the `reporter` configuration in your `YAML` file for capturing and seeing the test cases in our test case widgets on dashboard. 

Here is a link to documentation for setting up the reporter for `PlaywrightJS`: [Click here](/docs/playwright-html-report/#step-1-update-your-playwright-configuration)

#### Step 2 - Add the code to lambdatest-setup file

Once, you have setup the `reporter` then the following code snippet should be added to your `lambdatest-setup.js` config. 

<VerifiedTag value="Verified" />

```js title="lambdatest-setup.js"
try {
        const response = JSON.parse(await ltPage.evaluate(
          (_, data) => {
            return window.eval(data)
          },
          `lambdatest_action: ${JSON.stringify({ action: 'getTestDetails' })}`
        ))

        if (response?.data?.test_id) {
          testInfo.annotations.push({
            type: 'lt_test_id',
            description: response.data.test_id,
          })
          console.log('LambdaTest Test ID:', response.data.test_id)
        }
      } catch (err) {
        console.warn('Could not fetch LambdaTest test details:', err.message)
      }
```

#### Step 3 - Execute the tests using HyperExecute

You can now, execute the tests on our `HyperExecute` platform and you can see the results captured in the `Test Case Widgets` on the dashboards.

## Capture by NPM Package for WebdriverIO

You can capture the test case insights by using the NPM Package. You need to add the following `NPM Package` in your test script. Here is the link to the NPM package: [wdio-lambdatest-test-case-analytics-service](https://www.npmjs.com/package/wdio-lambdatest-test-case-analytics-service)

:::caution
The package currently only supports for `WebdriverIO` framework. We will be adding support for other frameworks soon.
:::

<VerifiedTag value="Verified" />

```bash
npm i wdio-lambdatest-test-case-analytics-service
```

Now, once the package has been installed, you need to add the following code in your `wdio.conf.js` file.

<VerifiedTag value="Verified" />

```javascript
exports.config = {
  // ...
  services: [
    ["lambdatest-test-case-analytics", {}], // Add the service
    // ... other services
  ],
  // ...
};
```

Once, you have completed the configuration and start executing your tests on the `HyperExecute` platform, you will be able to see the test case insights on the `Test Case Insights` module.

## Test Case Insights Widgets

### Test Cases Stability Snapshot

You can analyze the health of your test cases by using the `Test Cases Stability Snapshot` widget. The widget will display the total number of test cases success, failed. The widget will be displayed in card view and you can also view the details of the test cases by clicking on the `View Details` button.

<img loading="lazy" src={require('../assets/images/analytics/test-case-health-snapshot.webp').default} alt="cmd" width="800" height="400" className="doc_img"/>

### Test Case Group View

You can analyze the test cases by their group by using the `Test Case Group View` widget. The widget will display the total number of test cases in each group. The widget will be displayed in card view and you can also view the details of the test cases by clicking on the `View Details` button.

<img loading="lazy" src={require('../assets/images/analytics/test-cases-view.webp').default} alt="cmd" width="800" height="400" className="doc_img"/>

### Test cases in builds

Once test cases are captured, you can also analyze them build by build — with history, drilldowns, smart tags, flakiness, failure categories and anomaly notifications. See [Test Cases in Build Insights](/support/docs/analytics-build-insights-test-cases/).

## Test Case Use Cases

The user can use the `Test Case Insights` module to analyze the test case level insights of their test automation execution on <BrandName />. The user can use the module to analyze the following use cases:

- Analyze the test case level insights of your test automation execution on <BrandName />.
- Check the health of your test cases.
- Detect the test cases that are failing frequently.
- Drill down to the test cases for faster debugging.
