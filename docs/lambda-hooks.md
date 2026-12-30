---
id: lambda-hooks
title: How to Use Lambda Hooks in Selenium on TestMu AI
toc_max_heading_level: 2
hide_title: true
sidebar_label: "Lambda Hooks"
description: Use Lambda Hooks in Selenium and Playwright tests on TestMu AI to set test status, manage files, throttle the network, and more.
keywords:
  - lambda hooks selenium commands
  - lambda hooks playwright
  - set test status pass fail
  - download file selenium grid
  - lambda-status hook usage
  - selenium javascript executor hooks
  - lambdatest_action playwright
image: /assets/images/og-images/automation-testing-og.png
url: https://www.testmuai.com/support/docs/lambda-hooks/
site_name: TestMu AI
slug: lambda-hooks/
canonical: https://www.testmuai.com/support/docs/lambda-hooks/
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
      "@id": "https://www.testmuai.com/support/docs/lambda-hooks/"
    },
    "headline": "How to Use Lambda Hooks in Selenium on TestMu AI",
    "description": "Use Lambda Hooks in Selenium and Playwright tests on TestMu AI to set test status, manage files, throttle the network, and more.",
    "url": "https://www.testmuai.com/support/docs/lambda-hooks/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Web Automation",
    "keywords": [
      "lambda hooks selenium commands",
      "lambda hooks playwright",
      "set test status pass fail",
      "download file selenium grid",
      "selenium javascript executor hooks"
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
        "name": "Selenium — pass the hook as a string to the JavascriptExecutor",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Java",
        "text": "((JavascriptExecutor) driver).executeScript(\"lambda-status=passed\");"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Some Selenium hooks (AutoHeal, Lighthouse, accessibility scan) instead take a JSON payload via the lambdatest_executor form",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Java",
        "text": "driver.executeScript(\"lambdatest_executor:{\\\"action\\\":\\\"lambda-heal-start\\\"}\");"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Playwright — pass a lambdatest_action JSON payload as the argument of an (empty) page.evaluate call",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "await page.evaluate(_ => {}, `lambdatest_action: ${JSON.stringify({ action: 'setTestStatus', arguments: { status: 'passed', remark: 'Title matched' } })}`);"
      }
    ],
    "dateModified": "2026-11-23T12:00:00+05:30"
  }) }}
/>

# How to Use Lambda Hooks in Selenium on TestMu AI

---

TestMu AI offers a set of hooks (Lambda Hooks) that you can use to modify your automation test cases and perform multiple operations in your automation scripts: set the test status, verify downloaded files, throttle the network, capture screenshots, and more.

Hooks are grouped into three categories so you can quickly find what applies to your framework:

- **Common Lambda Hooks**: capabilities available in both Selenium and Playwright sessions
- **Selenium-only Lambda Hooks**: available only via the Selenium JavascriptExecutor
- **Playwright-only Lambda Hooks**: available only in Playwright (and other CDP-based) sessions

## How Lambda Hooks Are Invoked

---

The invocation syntax differs by framework.

**Selenium**: pass the hook as a string to the JavascriptExecutor:

<VerifiedTag value="Verified" />

```java
((JavascriptExecutor) driver).executeScript("lambda-status=passed");
```

Some Selenium hooks (AutoHeal, Lighthouse, accessibility scan) instead take a JSON payload via the `lambdatest_executor` form:

<VerifiedTag value="Verified" />

```java
driver.executeScript("lambdatest_executor:{\"action\":\"lambda-heal-start\"}");
```

**Playwright**: pass a `lambdatest_action` JSON payload as the argument of an (empty) `page.evaluate` call:

<VerifiedTag value="Verified" />

```javascript
await page.evaluate(_ => {}, `lambdatest_action: ${JSON.stringify({ action: 'setTestStatus', arguments: { status: 'passed', remark: 'Title matched' } })}`);
```

## Common Lambda Hooks (Selenium & Playwright)

---

These capabilities are available in both frameworks. Note that the hook name and syntax differ per framework, so use the form shown for your framework. For example, the `lighthouseReport` hook lets you generate Lighthouse reports for any URL during a session.

| Hook | Selenium | Playwright | Description |
| ---- | --------- | ---------- | ----------- |
| **lambda-status** | `driver.executeScript("lambda-status=passed");`<br /><br />Supported values: `passed`, `failed`, `skipped`, `ignored`, `unknown`, `error` | Use the `setTestStatus` action (also supports a remark shown on the dashboard):<br /><br />`await page.evaluate(_ => {}, 'lambdatest_action: {"action": "setTestStatus", "arguments": {"status": "passed", "remark": "Title matched"}}');` | Mark the test passed / failed (also skipped, ignored, unknown, error). |
| **lambda-testCase-start / lambda-testCase-end** | `driver.executeScript("lambda-testCase-start=login flow");`<br /><br />`// ...test steps...`<br /><br />`driver.executeScript("lambda-testCase-end=login flow");` | `await page.evaluate(_ => {}, 'lambdatest_action: {"action": "lambda-testCase-start", "arguments": {"name": "login flow"}}');`<br /><br />`// ...test steps...`<br /><br />`await page.evaluate(_ => {}, 'lambdatest_action: {"action": "lambda-testCase-end", "arguments": {"name": "login flow"}}');` | Group commands into test cases<br /><br />(annotations in the command-logs view). |
| **lambdaUpdateName** | `driver.executeScript("lambdaUpdateName=TestName");` | `await page.evaluate(_ => {}, 'lambdatest_action: {"action": "lambdaUpdateName", "arguments": {"name": "TestName"}}');` | Update the test name during execution. |
| **lambda-unbound-ping** | `driver.executeScript("lambda-unbound-ping=lambdatest.com");` | Use the `lambda-unbound-ping` action via the `lambdatest_action` pattern. | Fetch IPs from the outbound domain. |
| **lighthouseReport** | `driver.executeScript("lambdatest_executor:{\"action\":\"lighthouseReport\"}");`<br /><br />Lighthouse reports are also generated automatically on navigation when the `performance` capability is enabled. | `await page.evaluate(_ => {}, 'lambdatest_action: {"action": "lighthouseReport"}');` | Generate a Lighthouse performance report. |
| **lambda-accessibility-scan** | `driver.executeScript("lambdatest_executor:{\"action\":\"lambda-accessibility-scan\"}");` | Use the `lambda-accessibility-scan` action via the `lambdatest_action` pattern. | Run an accessibility scan. |

## Selenium-Only Lambda Hooks

---

These hooks work only through the Selenium JavascriptExecutor and are not available in Playwright sessions. Some behaviors that these hooks toggle at runtime can also be enabled up front through [Selenium automation capabilities](/support/docs/selenium-automation-capabilities/).

| Hook | Description | Example |
| ---- | ----------- | ------- |
| **lambda-file-exists** | Check whether the downloaded file exists in the test machine. | `((JavascriptExecutor) driver).executeScript("lambda-file-exists=file-name.file_format");` |
| **lambda-file-stats** | Retrieve file metadata such as md5 code, modified time, name and size. | `((JavascriptExecutor) driver).executeScript("lambda-file-stats=file-name.file_format");` |
| **lambda-file-content** | Download file content using base64 encoding. | `((JavascriptExecutor) driver).executeScript("lambda-file-content=file-name.file_format");` |
| **lambda-file-list** | List down the file in download directory. | `print(driver.execute_script("lambda-file-list={match string with filename}"));`<br /><br />`ie:print(driver.execute_script("lambda-file-list=sample"));`<br /><br />**Response:** List of files in downloads dir starting with sample |
| **lambda-files-delete** | Deletes the file in the download directory in the virtual machines (VMs). | `driver.executeScript("lambda-files-delete=file1.csv,file2.csv");` |
| **lambda-name** | For changing the test name. | `((JavascriptExecutor) driver).executeScript("lambda-name=TestName");`<br /><br />`((JavascriptExecutor) driver).executeScript("lambda-name=" + "name from hooks");` |
| **lambda-build** | For updating the build name. | `executeScript("lambda-build=BUILD_NAME");` |
| **lambda-action** | Used to mark a test as passed/failed. Moreover, it allows the option to include a failure reason, which will be visible on the TestMu AI Automation Dashboard inside the session view. | `Map<String, String> action = new HashMap();action.put("status", "failed"); action.put("reason", "tmp reason"); driver.executeScript("lambda-action", action);`<br /><br />`((JavascriptExecutor) driver).executeScript("lambda-action=" + "Lambda Error");` |
| **lambda-perform-keyboard-events** | You can simulate keyboard shortcuts like **ctrl + c**, **ctrl + v** in automation test scenarios. This hook is supported on both Windows and MacOS. | `js.executeScript("lambda-perform-keyboard-events:tab");` |
| **lambda-breakpoint** | Aborts the test execution to use the live interaction feature. | `driver.executeScript("lambda-breakpoint=true");` |
| **lambda-screenshot** | Captures a screenshot at that point in the test, even when `visual` is set to `false`. See [Capture Screenshots on Demand](#capture-screenshots-on-demand). | `driver.executeScript("lambda-screenshot=true");` |
| **lambda-throttle-network** | Throttles network speed during test execution. | `executeScript("lambda-throttle-network","Regular 4G")` |
| **lambda-ping** | Fetches the IPs of the domain. | `driver.executeScript("lambda-ping=lambdatest.com");` |
| **lambda-exceptions** | Uploads the exceptions for tests that are captured on the console. | `driver.executeScript('lambda-exceptions', [[message]])` |
| **lambda-get-clipboard** | Prints the clipboard data on the console. | `driver.executeScript("lambda-get-clipboard");` |
| **lambda-set-clipboard** | Sets the clipboard data. | `driver.executeScript("lambda-set-clipboard=text to paste");` |
| **lambda-clear-clipboard** | Clears the data of the clipboard. | `driver.executeScript("lambda-clear-clipboard");` |
| **lambda:network** | Fetches the network log entries in array format during session. | `driver.execute_script("lambda:network");`- Fetch the network log from last fetch request time to current time.<br /><br />`driver.execute_script("lambda:network=all");`- Fetch from start of test session to current time. |
| **lambda:network=full.har** | Fetches the complete network HAR log at runtime during the test session. | **Syntax :** `driver.execute_script("lambda:network=full.har");`<br /><br />**Note :**<br />**Required Capabilities:** Both `network` and `network.full.har` must be set to `true` in your test capabilities |
| **lambda-test-tags** | Dynamically update your test tags for a test session which can be used to organize and filter your test results. | **Syntax :** `driver.executeScript("lambda-test-tags", "Tag 1,Tag 3,Tag 2");`<br /><br />**Limitations :**<br />**1. Maximum Character Length per Tag:** Each tag can have up to 50 characters.<br />**2. Maximum Number of Tags:** A maximum of 15 tags can be assigned to a single test session. |
| **lambda-heal-start* / *lambda-heal-stop** | Enables / disables [AutoHeal with hooks](/support/docs/auto-healing/) for the portion of the test between the two calls, so locator failures are healed automatically. | `driver.execute_script('lambdatest_executor:{"action":"lambda-heal-start"}')`<br /><br />`// ...steps with dynamic locators...`<br /><br />`driver.execute_script('lambdatest_executor:{"action":"lambda-heal-stop"}')` |

## Capture Screenshots on Demand

---

Use the `lambda-screenshot` hook to capture a screenshot exactly where you need one, without turning on visual logs for the whole test. Keep `visual` set to `false` (or leave it out) and call the hook at each point you want a screenshot. Each call captures one screenshot.

<VerifiedTag value="Verified" />

```python
driver.execute_script("lambda-screenshot=true")
```

<VerifiedTag value="Verified" />

```java
((JavascriptExecutor) driver).executeScript("lambda-screenshot=true");
```

<VerifiedTag value="Verified" />

```javascript
await driver.executeScript("lambda-screenshot=true", []);
```

No extra capability is required. The value is case sensitive: only lowercase `true` captures a screenshot, and `lambda-screenshot=TRUE` is ignored without an error.

### How the Hook Behaves

| Scenario | Result |
| -------- | ------ |
| `visual: false` and `lambda-screenshot=true` | One screenshot for each hook call. |
| `visual: false` and `lambda-screenshot=false` | No screenshot. |
| `visual: false` and no hook | No screenshots. |
| `visual: true` and `lambda-screenshot=true` | A screenshot for every command, as usual. Hook calls are also captured, without duplicates. |
| Screenshot capture fails | The test does not fail. The failure is logged and the test continues. |

### Where to Find the Screenshots

Hook screenshots appear in the same places as visual log screenshots:

- **Command Logs**: the command row for the hook links to its screenshot.
- **Meta Data → Media**: a `<testId>.zip` file is listed next to the video, ready to download.
- **API**: `GET https://api.lambdatest.com/automation/api/v1/sessions/{sessionId}/screenshots` returns the URL of the zip file.

Screenshots are named `<testId>-0`, `<testId>-1`, and so on, in the order they were captured. The zip file sorts them by name, so after 10 screenshots they are listed as `-0, -1, -10, -11, …, -2`.

### Supported Platforms

- Chrome, Edge and Firefox on Windows, macOS and Linux, including desktop web tests on HyperExecute.
- Android Chrome and iOS Safari on real devices.
- Chrome on Android emulators and Safari on iOS simulators.

For native and hybrid apps, see [Lambda Hooks for Appium](/support/docs/appium-testmu-hooks/#capture-screenshots-on-demand).

## Playwright-Only Lambda Hooks

---

These hooks are available only in Playwright (and other CDP-based) sessions, using the `lambdatest_action` pattern.

| Hook | Description |
| ---- | ----------- |
| *getTestDetails* | Returns details of the running test, such as the test ID and session information.<br /><br />`await page.evaluate(_ => {}, 'lambdatest_action: {"action": "getTestDetails"}');` |
| *lambdaSetBrowserPosition* | Sets the browser window position (useful when running multiple browser windows in a single session).<br /><br />`await page.evaluate(_ => {}, 'lambdatest_action: {"action": "lambdaSetBrowserPosition"}');` |

> **Note**: These hooks only work if you are connected to your TestMu AI Hub URL. If you use these hooks on any other platform, you might see the error: `javascript error: Invalid left-hand side in assignment`

## Next Steps
---

Continue with these related guides:

- [Generate Multiple Lighthouse Reports](/support/docs/generate-multiple-lighthouse-reports/)
- [Selenium Automation Capabilities](/support/docs/selenium-automation-capabilities/)

