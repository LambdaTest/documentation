---
id: getting-started-with-xcui-testing
title: "XCUI Testing on Real iOS Devices: Quickstart"
sidebar_label: "Run First Test"
description: Run XCUITest automation for your iOS apps across 5000+ real devices and OS combinations on TestMu AI, from app upload to viewing results.
keywords:
  - xcuitest
  - app test automation
  - testmu ai xcuitest
  - framework on testmu ai
  - app testing xcuitest
  - app testing
  - real devices
url: https://www.testmuai.com/support/docs/getting-started-with-xcuitest/
site_name: TestMu AI
slug: getting-started-with-xcuitest/
canonical: https://www.testmuai.com/support/docs/getting-started-with-xcuitest/
toc_max_heading_level: 2
---

import CodeBlock from '@theme/CodeBlock';
import {YOUR_LAMBDATEST_USERNAME, YOUR_LAMBDATEST_ACCESS_KEY} from "@site/src/component/keys";
import BrandName, { BRAND_URL } from '@site/src/component/BrandName';
import CookieTrackingLogin from '@site/src/component/CookieTracking';
import RealDeviceTag from '@site/src/component/realDevice';
import VirtualDeviceTag from '@site/src/component/virtualDevice';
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
      "@id": "https://www.testmuai.com/support/docs/getting-started-with-xcuitest/"
    },
    "headline": "XCUI Testing on Real iOS Devices: Quickstart",
    "description": "Master XCUITest automation with TestMu AI! Learn to run scripts, utilize capabilities, and execute tests on real iOS devices effortlessly. Get started now!",
    "url": "https://www.testmuai.com/support/docs/getting-started-with-xcuitest/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "App Automation",
    "keywords": [
      "xcuitest",
      "app test automation",
      "testmu ai xcuitest"
    ],
    "proficiencyLevel": "Beginner",
    "dependencies": "Your TestMu AI Username and Access key.; Access to an iOS app (.ipa) and an XCUI Test app (.ipa file)..",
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
        "name": "Step 3: Executing The Test (Linux / MacOS)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "curl --location --request POST 'https://mobile-api.lambdatest.com/framework/v1/xcui/build' \\\n--header 'Authorization: Basic BASIC_AUTH_TOKEN' \\\n--header 'Content-Type: application/json' \\\n--data-raw '{\n  \"app\": \"APP_ID\",\n  \"testSuite\": \"TEST_SUITE_ID\",\n  \"device\":  [\"iPhone 11-14\"],\n  \"video\": true,\n  \"queueTimeout\": 10800,\n  \"idleTimeout\": 150,\n  \"devicelog\": true,\n  \"network\": false,\n  \"build\": \"Proverbial-XCUITest\"\n}'"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Windows",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "curl --location --request POST \"https://mobile-api.lambdatest.com/framework/v1/xcui/build\" ^\n--header \"Authorization: Basic BASIC_AUTH_TOKEN\" ^\n--header \"Content-Type: application/json\" ^\n--data \"{\\\"app\\\":\\\"APP_ID\\\",\\\"testSuite\\\":\\\"TEST_SUITE_ID\\\",\\\"device\\\":[\\\"iPhone 15-17\\\"],\\\"video\\\":true,\\\"queueTimeout\\\":10800,\\\"idleTimeout\\\":150,\\\"devicelog\\\":true,\\\"network\\\":false,\\\"build\\\":\\\"Proverbial-XCUITest\\\"}\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Linux / MacOS",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "curl --location --request POST 'https://mobile-api.lambdatest.com/framework/v1/xcui/build' \\\n--header 'Authorization: Basic BASIC_AUTH_TOKEN' \\\n--header 'Content-Type: application/json' \\\n--data-raw '{\n  \"app\": \"APP_ID\",\n  \"testSuite\": \"TEST_SUITE_ID\",\n  \"device\":  [\"iPhone 11-14.0\"],\n  \"isVirtualDevice\": true,\n  \"video\": true,\n  \"queueTimeout\": 10800,\n  \"idleTimeout\": 150,\n  \"devicelog\": true,\n  \"network\": false,\n  \"build\": \"Proverbial-XCUITest\"\n}'"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Windows",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "curl --location --request POST \"https://mobile-api.lambdatest.com/framework/v1/xcui/build\" ^\n--header \"Authorization: Basic BASIC_AUTH_TOKEN\" ^\n--header \"Content-Type: application/json\" ^\n--data \"{\\\"app\\\":\\\"APP_ID\\\",\\\"testSuite\\\":\\\"TEST_SUITE_ID\\\",\\\"device\\\":[\\\"iPhone 15-17.0\\\"],\\\"isVirtualDevice\\\":true,\\\"video\\\":true,\\\"queueTimeout\\\":10800,\\\"idleTimeout\\\":150,\\\"devicelog\\\":true,\\\"network\\\":false,\\\"build\\\":\\\"Proverbial-XCUITest\\\"}\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Running Tests in Parallel (Linux / MacOS)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "curl --location --request POST 'https://mobile-api.lambdatest.com/framework/v1/xcui/build' \\\n--header 'Authorization: Basic BASIC_AUTH_TOKEN' \\\n--header 'Content-Type: application/json' \\\n--data-raw '{\n  \"app\": \"APP_ID\",\n  \"testSuite\": \"TEST_SUITE_ID\",\n  \"device\": [\"iPhone 11-14\",\"iPhone 12 Pro-15\",\"iPhone X-13\"],\n  \"video\": true,\n  \"queueTimeout\": 10800,\n  \"idleTimeout\": 150,\n  \"devicelog\": true,\n  \"network\": false,\n  \"build\": \"Proverbial-XCUITest\"\n}'"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Windows",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "curl --location --request POST \"https://mobile-api.lambdatest.com/framework/v1/xcui/build\" ^\n--header \"Authorization: Basic BASIC_AUTH_TOKEN\" ^\n--header \"Content-Type: application/json\" ^\n--data \"{\\\"app\\\":\\\"APP_ID\\\",\\\"testSuite\\\":\\\"TEST_SUITE_ID\\\",\\\"device\\\":[\\\"iPhone 11-14\\\",\\\"iPhone 12 Pro-15\\\",\\\"iPhone X-13\\\"],\\\"video\\\":true,\\\"queueTimeout\\\":10800,\\\"idleTimeout\\\":150,\\\"devicelog\\\":true,\\\"network\\\":false,\\\"build\\\":\\\"Proverbial-XCUITest\\\"}\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Linux / MacOS",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "curl --location --request POST 'https://mobile-api.lambdatest.com/framework/v1/xcui/build' \\\n--header 'Authorization: Basic BASIC_AUTH_TOKEN' \\\n--header 'Content-Type: application/json' \\\n--data-raw '{\n  \"app\": \"APP_ID\",\n  \"testSuite\": \"TEST_SUITE_ID\",\n  \"device\":  [\"iPhone 11-14.0\",\"iPhone 12 Pro-15.0\",\"iPhone X-13.0\"],\n  \"isVirtualDevice\": true,\n  \"video\": true,\n  \"queueTimeout\": 10800,\n  \"idleTimeout\": 150,\n  \"devicelog\": true,\n  \"network\": false,\n  \"build\": \"Proverbial-XCUITest\"\n}'"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Windows",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "curl --location --request POST \"https://mobile-api.lambdatest.com/framework/v1/xcui/build\" ^\n--header \"Authorization: Basic BASIC_AUTH_TOKEN\" ^\n--header \"Content-Type: application/json\" ^\n--data \"{\\\"app\\\":\\\"APP_ID\\\",\\\"testSuite\\\":\\\"TEST_SUITE_ID\\\",\\\"device\\\":[\\\"iPhone 11-14.0\\\",\\\"iPhone 12 Pro-15.0\\\",\\\"iPhone X-13.0\\\"],\\\"video\\\":true,\\\"queueTimeout\\\":10800,\\\"isVirtualDevice\\\":true,\\\"idleTimeout\\\":150,\\\"devicelog\\\":true,\\\"network\\\":false,\\\"build\\\":\\\"Proverbial-XCUITest\\\"}\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "The xcuitest-skill package includes",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "xcuitest-skill/\n\u251c\u2500\u2500 SKILL.md\n\u2514\u2500\u2500 reference/\n    \u251c\u2500\u2500 playbook.md\n    \u2514\u2500\u2500 advanced-patterns.md"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Install a XCUITest Agent Skill using the command below",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "codeRepository": "https://github.com/LambdaTest/agent-skills",
        "text": "# Clone the repo and copy the skill you need\ngit clone https://github.com/LambdaTest/agent-skills.git\ncp -r agent-skills/xcuitest-skill .claude/skills/\n\n# Or for Cursor / Copilot\ncp -r agent-skills/xcuitest-skill .cursor/skills/"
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
      "name": "Running Your First Test: A Step-by-Step Guide",
      "description": "Master XCUITest automation with TestMu AI! Learn to run scripts, utilize capabilities, and execute tests on real iOS devices effortlessly. Get started now!",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Step 1: Upload Your Application",
          "text": "To begin testing, upload your iOS application (.ipa file) to TestMu AI's servers. You'll use our REST API for this process. Authentication : You'll need your TestMu AI Username and AccessKey. Combine them in the format Username:AccessKey. Uploading the App : Use cURL command to send a request to our API. The request should include the path to your application file (appFile). import Tabs from '@theme/Tabs'; import TabItem from '@theme/TabItem'; {curl -u \"${ YOURLAMBDATESTUSERNAME()}:${ YOURLAMBDATESTACCESS_KEY()}\" --location --request POST 'https://manual-api.lambdatest.com/app/uploadFramework' --form 'appFile=@\"\"' --form 'type=\"xcuit-ios\"'} {curl -u \"${ YOURLAMBDATESTUSERNAME()}:${ YOURLAMBDATESTACCESS_KEY()}\" -X POST \"https://manual-api.lambdatest.com/app/uploadFramework\" -F \"appFile=@\"\"\" -F \"type=\"xcuit-ios\"\"} Provide the path of your iOS application in the above URL in place of `` Response of above cURL will be a JSON object containing the App URL of the format - lt://APP123456789123456789 and will be used in the last step.",
          "url": "https://www.testmuai.com/support/docs/getting-started-with-xcuitest/#step-1-upload-your-application"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Step 2: Upload Your Test Suite",
          "text": "Upload your iOS test suite (.ipa) file to TestMu AI servers using our REST API. The following sample cURL command shows how to upload a test suite: {curl -u \"${ YOURLAMBDATESTUSERNAME()}:${ YOURLAMBDATESTACCESS_KEY()}\" --location --request POST 'https://manual-api.lambdatest.com/app/uploadFramework' --form 'appFile=@\"\"' --form 'type=\"xcuit-ios\"'} {curl -u \"${ YOURLAMBDATESTUSERNAME()}:${ YOURLAMBDATESTACCESS_KEY()}\" --location --request POST \"https://manual-api.lambdatest.com/app/uploadFramework\" --form \"appFile=@\"\"\" --form \"type=\\\"xcuit-ios\\\"\"} Provide the path of your iOS test suite in the above URL in place of `` Response of above cURL will be a JSON object containing the App URL of the format - lt://APP123456789123456789 and will be used in the last step.",
          "url": "https://www.testmuai.com/support/docs/getting-started-with-xcuitest/#step-2-upload-your-test-suite"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Step 3: Executing The Test",
          "text": "You will need base64 encoded authentication in order to execute your XCUITest automation test suite. Enter your username:accesskey in Basic Authentication Header Generator to generate your auth token. Take note of the base64 encoded authentication which needs to be added in the next step. {${ YOURLAMBDATESTUSERNAME()}:${ YOURLAMBDATESTACCESS_KEY()}} Once you have uploaded your app and test suite, you can execute your test by running the following command: On Windows, run the following curl command from Command Prompt (cmd.exe). The command is formatted for the Windows CMD terminal and may require different syntax if executed from PowerShell or another shell. Before running the command, replace BASICAUTHTOKEN, APPID, and TESTSUITE_ID with your actual LambdaTest credentials and resource IDs obtained from the above curl commands.",
          "url": "https://www.testmuai.com/support/docs/getting-started-with-xcuitest/#step-3-executing-the-test"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Step 4: View Test Execution",
          "text": "Once you have run your tests, you can view the test execution along with logs. You will be able to see the test cases passing or failing. You can view the same at TestMu AI Automation.",
          "url": "https://www.testmuai.com/support/docs/getting-started-with-xcuitest/#step-4-view-test-execution"
        }
      ]
    }
  ]) }}
/>

<RealDeviceTag value="Real Device" /> <VirtualDeviceTag value="Virtual Device" />

Run XCUITest, Apple's XCTest-based UI testing framework, on <BrandName /> to test your iOS apps across 50,000+ real devices and OS combinations, or on virtual devices. Upload your app and XCUITest test suite as .ipa files, set capabilities such as the device, video and timeouts, trigger the build with one REST API call, and review results on the dashboard.

Developed by Apple, XCUITest is a UI testing framework for iOS applications, commonly used for End-to-End (E2E) testing of app user flows. It is built on top of XCTest, an integrated test framework in Apple's Xcode IDE. <BrandName /> lets you perform automated app testing of your iOS apps using XCUITest across 50,000+ real devices and OS combinations. To learn the framework itself, read the [XCUITest tutorial](https://www.testmuai.com/xcuitest/).

## Prerequisites

- Your <BrandName /> [Username and Access key](https://www.testmuai.com/login/?redirectTo=https://accounts.lambdatest.com/security).
- Access to an **iOS** app (.ipa) and an **XCUI Test** app (.ipa file).

:::tip

If you do not have any **iOS** app (.ipa) and an **XCUI Test** app (.ipa) file, you can run your sample tests on <BrandName /> by using our sample :link: [iOS app](https://prod-mobile-artefacts.lambdatest.com/assets/docs/proverbial_ios.ipa) and a sample :link: [XCUI Test](https://prod-mobile-artefacts.lambdatest.com/assets/docs/proverbial_ios_xcuitest.ipa).

:::

## Build the App and Test Suite .ipa Files

You need two .ipa files: your app and the XCUITest test suite (the test runner). Build both in Xcode with **Generic iOS Device** or **Any iOS Device (arm64)** as the device target.

**App .ipa**

1. Go to **Product** > **Clean**, then **Product** > **Archive**.
2. Select the archive, click **Distribute App** and choose an **Ad Hoc**, **Enterprise** or **Development** export. Set **App Thinning** to None, and clear **Rebuild from Bitcode** and **Include manifest for over-the-air installation**.
3. Choose your distribution certificate and provisioning profile, then save the exported .ipa file.

**Test suite .ipa**

1. Check that your UI test targets are in **Target Membership** and are selected for the **Test** build action of your Xcode build scheme.
2. Go to **Product** > **Build For** > **Testing**.
3. Find the generated .app file in the **Products** directory of your Xcode project and package it as an .ipa file:

```bash
mkdir Payload
cp -r <YOUR_TEST_RUNNER>.app Payload/
zip -r <YOUR_TEST_SUITE>.ipa Payload
```

Set the same **iOS Deployment Target** in **Build Settings** for the app and the test runner. If they differ, the tests run locally but cannot run on <BrandName /> real devices. The full steps, including how to package the app itself from a .app bundle, are in [How to Create iOS IPA Files](/support/docs/ios-ipa-files-xcui/).

## Running Your First Test: A Step-by-Step Guide

### Step 1: Upload Your Application

To begin testing, upload your iOS application (.ipa file) to <BrandName />'s servers. You'll use our **REST API** for this process.

- **Authentication :** You'll need your <BrandName /> Username and AccessKey. Combine them in the format `Username:AccessKey`.
- **Uploading the App :** Use **cURL command** to send a request to our API. The request should include the path to your application file (**appFile**).

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs className="docs__val">

<TabItem value="bash" label="Linux / MacOS" default>

  <VerifiedTag value="Verified" />

  <div className="lambdatest__codeblock">
    <CodeBlock className="language-bash">
  {`curl -u "${ YOUR_LAMBDATEST_USERNAME()}:${ YOUR_LAMBDATEST_ACCESS_KEY()}" --location --request POST 'https://manual-api.lambdatest.com/app/uploadFramework' --form 'appFile=@"<PATH_OF_YOUR_iOS_APP>"' --form 'type="xcuit-ios"'`}
  </CodeBlock>
</div>

</TabItem>

<TabItem value="powershell" label="Windows" default>

  <VerifiedTag value="Verified" />

  <div className="lambdatest__codeblock">
    <CodeBlock className="language-powershell">
{`curl -u "${ YOUR_LAMBDATEST_USERNAME()}:${ YOUR_LAMBDATEST_ACCESS_KEY()}" -X POST "https://manual-api.lambdatest.com/app/uploadFramework" -F "appFile=@"<PATH_OF_YOUR_iOS_APP>"" -F "type="xcuit-ios""`}
  </CodeBlock>
</div>

</TabItem>
</Tabs>

:::info
- Provide the path of your iOS application in the above URL in place of `<PATH_OF_YOUR_iOS_APP>`
- Response of above cURL will be a **JSON** object containing the `App URL` of the format - `lt://APP123456789123456789` and will be used in the last step.
:::

### Step 2: Upload Your Test Suite

Upload your iOS test suite (.ipa) file to <BrandName /> servers using our REST API.

The following sample cURL command shows how to upload a test suite:

<Tabs className="docs__val">

<TabItem value="bash" label="Linux / MacOS" default>

  <VerifiedTag value="Verified" />

  <div className="lambdatest__codeblock">
    <CodeBlock className="language-bash">
  {`curl -u "${ YOUR_LAMBDATEST_USERNAME()}:${ YOUR_LAMBDATEST_ACCESS_KEY()}" --location --request POST 'https://manual-api.lambdatest.com/app/uploadFramework' --form 'appFile=@"<PATH_OF_YOUR_TEST_SUITE_APP>"' --form 'type="xcuit-ios"'`}
  </CodeBlock>
</div>

</TabItem>

<TabItem value="powershell" label="Windows" default>

  <VerifiedTag value="Verified" />

  <div className="lambdatest__codeblock">
    <CodeBlock className="language-powershell">
{`curl -u "${ YOUR_LAMBDATEST_USERNAME()}:${ YOUR_LAMBDATEST_ACCESS_KEY()}" --location --request POST "https://manual-api.lambdatest.com/app/uploadFramework" --form "appFile=@"<PATH_OF_YOUR_TEST_SUITE_APP>"" --form "type=\"xcuit-ios\""`}
  </CodeBlock>
</div>

</TabItem>
</Tabs>

:::info
- Provide the path of your iOS test suite in the above URL in place of `<PATH_OF_YOUR_TEST_SUITE_APP>`
- Response of above cURL will be a **JSON** object containing the `App URL` of the format - `lt://APP123456789123456789` and will be used in the last step.
:::

### Step 3: Executing The Test

- You will need **base64 encoded authentication** in order to execute your XCUITest automation test suite. Enter your `username:accesskey` in **[Basic Authentication Header Generator](https://mixedanalytics.com/knowledge-base/api-connector-encode-credentials-to-base-64/)** to generate your auth token.

Take note of the base64 encoded authentication which needs to be added in the next step.

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
    <CodeBlock className="language-powershell">
{`${ YOUR_LAMBDATEST_USERNAME()}:${ YOUR_LAMBDATEST_ACCESS_KEY()}`}
  </CodeBlock>
</div>

- Once you have uploaded your app and test suite, you can execute your test by running the following command:

:::note
* On Windows, run the following `curl` command from **Command Prompt (cmd.exe)**. The command is formatted for the Windows CMD terminal and may require different syntax if executed from PowerShell or another shell.
* Before running the command, replace `BASIC_AUTH_TOKEN`, `APP_ID`, and `TEST_SUITE_ID` with your actual <BrandName /> credentials and resource IDs obtained from the above curl commands.
:::

<Tabs className="docs__val">

<TabItem value="real-device" label="Real Device" default>

<Tabs className="docs__val">

<TabItem value="bash" label="Linux / MacOS" default>
  <VerifiedTag value="Verified" />

  <div className="lambdatest__codeblock">
    <CodeBlock className="language-bash">

```bash
curl --location --request POST 'https://mobile-api.lambdatest.com/framework/v1/xcui/build' \
--header 'Authorization: Basic BASIC_AUTH_TOKEN' \
--header 'Content-Type: application/json' \
--data-raw '{
  "app": "APP_ID",
  "testSuite": "TEST_SUITE_ID",
  "device":  ["iPhone 11-14"],
  "video": true,
  "queueTimeout": 10800,
  "idleTimeout": 150,
  "devicelog": true,
  "network": false,
  "build": "Proverbial-XCUITest"
}'
```

</CodeBlock>
</div>
</TabItem>

<TabItem value="powershell" label="Windows" default>
  <VerifiedTag value="Verified" />

  <div className="lambdatest__codeblock">
    <CodeBlock className="language-powershell">

```bash
curl --location --request POST "https://mobile-api.lambdatest.com/framework/v1/xcui/build" ^
--header "Authorization: Basic BASIC_AUTH_TOKEN" ^
--header "Content-Type: application/json" ^
--data "{\"app\":\"APP_ID\",\"testSuite\":\"TEST_SUITE_ID\",\"device\":[\"iPhone 15-17\"],\"video\":true,\"queueTimeout\":10800,\"idleTimeout\":150,\"devicelog\":true,\"network\":false,\"build\":\"Proverbial-XCUITest\"}"
```
  </CodeBlock>
</div>
</TabItem>

</Tabs>
</TabItem>

<TabItem value="virtual-device" label="Virtual Device" default>

<Tabs className="docs__val">

<TabItem value="bash" label="Linux / MacOS" default>
  <div className="lambdatest__codeblock">
    <CodeBlock className="language-bash">

```bash
curl --location --request POST 'https://mobile-api.lambdatest.com/framework/v1/xcui/build' \
--header 'Authorization: Basic BASIC_AUTH_TOKEN' \
--header 'Content-Type: application/json' \
--data-raw '{
  "app": "APP_ID",
  "testSuite": "TEST_SUITE_ID",
  "device":  ["iPhone 11-14.0"],
  "isVirtualDevice": true,
  "video": true,
  "queueTimeout": 10800,
  "idleTimeout": 150,
  "devicelog": true,
  "network": false,
  "build": "Proverbial-XCUITest"
}'
```

</CodeBlock>
</div>
</TabItem>

<TabItem value="powershell" label="Windows" default>
  <div className="lambdatest__codeblock">
    <CodeBlock className="language-powershell">

```bash
curl --location --request POST "https://mobile-api.lambdatest.com/framework/v1/xcui/build" ^
--header "Authorization: Basic BASIC_AUTH_TOKEN" ^
--header "Content-Type: application/json" ^
--data "{\"app\":\"APP_ID\",\"testSuite\":\"TEST_SUITE_ID\",\"device\":[\"iPhone 15-17.0\"],\"isVirtualDevice\":true,\"video\":true,\"queueTimeout\":10800,\"idleTimeout\":150,\"devicelog\":true,\"network\":false,\"build\":\"Proverbial-XCUITest\"}"
```

</CodeBlock>
</div>
</TabItem>
</Tabs>

</TabItem>
</Tabs>

To [trigger this build from Xcode Cloud](https://www.testmuai.com/blog/xcode-cloud/), call both APIs from a `ci_post_xcodebuild.sh` script.

### Step 4: View Test Execution

Once you have run your tests, you can view the test execution along with logs. You will be able to see the test cases passing or failing. You can view the same at <a href="https://www.testmuai.com/login/" onClick={CookieTrackingLogin}><BrandName /> Automation</a>.

<img loading="lazy" src={require('../assets/images/xcui/xcui-test.jpeg').default} alt="Image" width="521" height="268" className="doc_img"/>

To check results from a script or CI job, call the API that [returns the status of each test in a build](/support/docs/app-testing-apis/#fetching-per-test-session-details-of-a-build).

## Build Request Capabilities

The build request body takes the capabilities below. The values in the commands above are examples: replace them with your own.

| Capability | Type | What it does |
|---|---|---|
| `app` | String | The app ID returned by the app upload, in the format `lt://APP123456789123456789`. |
| `testSuite` | String | The test suite ID returned by the test suite upload. |
| `device` | Array | The devices to run on, each in `DeviceName-OSVersion` format, for example `["iPhone 11-14"]`. Pass several devices to run in parallel. |
| `isVirtualDevice` | Boolean | Set to `true` to run the build on virtual devices instead of real devices. |
| `video` | Boolean | Records a video of every test in the build. |
| `queueTimeout` | Integer | Time in seconds after which the build times out from the queue. |
| `idleTimeout` | Integer | Maximum running time of a test in the build, in seconds. |
| `devicelog` | Boolean | Captures device logs. |
| `network` | Boolean | Captures network logs. |
| `build` | String | The build name shown on the dashboard. |

For geolocation, GPS location, tunnels, Bluetooth, retries, region and the other options, see [XCUI Supported Capabilities](/support/docs/xcui-supported-capabilities/).

## Running Tests in Parallel

You can run tests in parallel on multiple devices by passing the device name in comma separated format in the execute command as show below:

:::note
* On Windows, run the following `curl` command from **Command Prompt (cmd.exe)**. The command is formatted for the Windows CMD terminal and may require different syntax if executed from PowerShell or another shell.
* Before running the command, replace `BASIC_AUTH_TOKEN`, `APP_ID`, and `TEST_SUITE_ID` with your actual <BrandName /> credentials and resource IDs obtained from the above curl commands.
:::

<Tabs className="docs__val">

<TabItem value="real-device" label="Real Device" default>

<Tabs className="docs__val">

<TabItem value="bash" label="Linux / MacOS" default>
  <VerifiedTag value="Verified" />

  <div className="lambdatest__codeblock">
    <CodeBlock className="language-bash">

```bash
curl --location --request POST 'https://mobile-api.lambdatest.com/framework/v1/xcui/build' \
--header 'Authorization: Basic BASIC_AUTH_TOKEN' \
--header 'Content-Type: application/json' \
--data-raw '{
  "app": "APP_ID",
  "testSuite": "TEST_SUITE_ID",
  "device": ["iPhone 11-14","iPhone 12 Pro-15","iPhone X-13"],
  "video": true,
  "queueTimeout": 10800,
  "idleTimeout": 150,
  "devicelog": true,
  "network": false,
  "build": "Proverbial-XCUITest"
}'
```

</CodeBlock>
</div>
</TabItem>

<TabItem value="powershell" label="Windows" default>
  <VerifiedTag value="Verified" />

  <div className="lambdatest__codeblock">
    <CodeBlock className="language-powershell">

```bash
curl --location --request POST "https://mobile-api.lambdatest.com/framework/v1/xcui/build" ^
--header "Authorization: Basic BASIC_AUTH_TOKEN" ^
--header "Content-Type: application/json" ^
--data "{\"app\":\"APP_ID\",\"testSuite\":\"TEST_SUITE_ID\",\"device\":[\"iPhone 11-14\",\"iPhone 12 Pro-15\",\"iPhone X-13\"],\"video\":true,\"queueTimeout\":10800,\"idleTimeout\":150,\"devicelog\":true,\"network\":false,\"build\":\"Proverbial-XCUITest\"}"
```
  </CodeBlock>
</div>
</TabItem>

</Tabs>
</TabItem>

<TabItem value="virtual-device" label="Virtual Device" default>

<Tabs className="docs__val">

<TabItem value="bash" label="Linux / MacOS" default>
  <div className="lambdatest__codeblock">
    <CodeBlock className="language-bash">

```bash
curl --location --request POST 'https://mobile-api.lambdatest.com/framework/v1/xcui/build' \
--header 'Authorization: Basic BASIC_AUTH_TOKEN' \
--header 'Content-Type: application/json' \
--data-raw '{
  "app": "APP_ID",
  "testSuite": "TEST_SUITE_ID",
  "device":  ["iPhone 11-14.0","iPhone 12 Pro-15.0","iPhone X-13.0"],
  "isVirtualDevice": true,
  "video": true,
  "queueTimeout": 10800,
  "idleTimeout": 150,
  "devicelog": true,
  "network": false,
  "build": "Proverbial-XCUITest"
}'
```

</CodeBlock>
</div>
</TabItem>

<TabItem value="powershell" label="Windows" default>
  <div className="lambdatest__codeblock">
    <CodeBlock className="language-powershell">

```bash
curl --location --request POST "https://mobile-api.lambdatest.com/framework/v1/xcui/build" ^
--header "Authorization: Basic BASIC_AUTH_TOKEN" ^
--header "Content-Type: application/json" ^
--data "{\"app\":\"APP_ID\",\"testSuite\":\"TEST_SUITE_ID\",\"device\":[\"iPhone 11-14.0\",\"iPhone 12 Pro-15.0\",\"iPhone X-13.0\"],\"video\":true,\"queueTimeout\":10800,\"isVirtualDevice\":true,\"idleTimeout\":150,\"devicelog\":true,\"network\":false,\"build\":\"Proverbial-XCUITest\"}"
```

</CodeBlock>
</div>
</TabItem>
</Tabs>

</TabItem>
</Tabs>

To run only some of your tests, upload an XCTestPlan file and pass its ID in the `xctestplan` capability, as described in [filter XCUITest runs with an XCTestPlan file](/support/docs/xctestplan/). XCTestPlan and filters cannot be used in the same build. To split a large suite into shards that run in parallel on real devices, see [Sharding for XCUI](/support/docs/sharding-rd-hyperexec/), which needs App Automation and HyperExecute plans on your account.

## Troubleshooting

If a build does not start or your tests do not run as expected, check these points first:

- **Device target:** both .ipa files are built with **Generic iOS Device** or **Any iOS Device (arm64)** as the device target.
- **iOS Deployment Target:** the app and the test runner use the same iOS Deployment Target. When they differ, the tests run locally but cannot run on <BrandName /> real devices.
- **Test targets:** your UI test targets are in **Target Membership** and selected for the **Test** build action of your scheme.
- **IDs and token:** `app` and `testSuite` hold the `lt://` IDs returned by the two upload calls, and `BASIC_AUTH_TOKEN` is the base64 encoding of `username:accesskey`.
- **Windows shell:** run the build command from Command Prompt (cmd.exe). PowerShell and other shells may need different syntax.
- **Geolocation and tunnel:** `geoLocation` and `tunnel` are mutually exclusive, so pass only one of them in a build request.
- **GPS coordinates:** latitude must be between -90 and 90 and longitude between -180 and 180, or the build returns an "Invalid GPS location" error.
- **App re-signing:** `resignApp: false` works only for apps built for enterprise distribution and is not supported on virtual devices.
- **XCTestPlan:** XCTestPlan and filters cannot be used in the same build.

