---
id: hyperexecute-smart-ui-sdk-selenium-csharp
title: UI Testing with C# using HyperExecute and SmartUI SDK
hide_title: false
sidebar_label: C#
description: Automate Hyperexecute tests seamlessly! Integrate SmartUI SDK with CSharp for efficient & reliable UI testing. 
keywords:
  - smart ui testing in hyperexecute
  - visual  ui testing,image to image comparison
  - perform visual ui testing online
  - compare image to image
  - smart ui sdk
  - csharp
  - hyperexecute integrations with csharp sdk
url: https://www.testmuai.com/support/docs/hyperexecute-smart-ui-sdk-selenium-csharp/
site_name: TestMu AI
slug: hyperexecute-smart-ui-sdk-selenium-csharp/
canonical: https://www.testmuai.com/support/docs/hyperexecute-smart-ui-sdk-selenium-csharp/

---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import NewTag from '../src/component/newTag';
import CodeBlock from '@theme/CodeBlock';
import {YOUR_LAMBDATEST_USERNAME, YOUR_LAMBDATEST_ACCESS_KEY} from "@site/src/component/keys";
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
      "@id": "https://www.testmuai.com/support/docs/hyperexecute-smart-ui-sdk-selenium-csharp/"
    },
    "headline": "UI Testing with C# using HyperExecute and SmartUI SDK",
    "description": "Automate Hyperexecute tests seamlessly! Integrate SmartUI SDK with CSharp for efficient & reliable UI testing.",
    "url": "https://www.testmuai.com/support/docs/hyperexecute-smart-ui-sdk-selenium-csharp/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "SmartUI",
    "keywords": [
      "smart ui testing in hyperexecute",
      "visual  ui testing,image to image comparison",
      "perform visual ui testing online"
    ],
    "proficiencyLevel": "Beginner",
    "dependencies": "Your TestMu AI Username and Access key; HyperExecute CLI in order to initiate a test execution Job .; Setup the Environmental Variable; HyperExecute YAML file which contains all the necessary instructions.; Login to TestMu AI SmartUI with your credentials..",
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
        "name": "Update the Dependencies",
        "codeSampleType": "code snippet",
        "programmingLanguage": "C#",
        "text": "<ItemGroup>\n    <PackageReference Include=\"LambdaTest.Selenium.Driver\" Version=\"1.0.1\" />\n<\/ItemGroup>"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Configuring your Project",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "\n### Adding SmartUI function to take screenshot\n\nYou can incorporate SmartUI into your custom `Selenium` automation test (any platform) script by adding the `smartuiSnapshot` function in the required segment of selenium script of which we would like to take the screenshot, as shown below: \n  \n```java title=\"LTCloudTest.cs\"\nusing System;\nusing System.Threading.Tasks;\nusing OpenQA.Selenium;\nusing OpenQA.Selenium.Chrome;\nusing LambdaTest.Selenium.Driver;\n\nnamespace LambdaTest.Selenium.TestProject\n{\n  public static class LocalTest{\n    public static async Task Run(){\n      using IWebDriver driver = new ChromeDriver();\n      try {   \n        Console.WriteLine(\"Driver started\");\n        driver.Navigate().GoToUrl(\"Required URL\");\n        // highlight-next-line\n        await SmartUISnapshot.CaptureSnapshot(driver, \"Screenshot Name\"); //utilize this function to take the dom snapshot of your test\n      }catch (Exception ex) {\n        Console.WriteLine(ex);\n      }finally {\n          driver.Quit();\n      }\n    }\n  }\n}"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "testDiscovery",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "\n## Step 5: Execute your Test Suite\n\n> **NOTE :** In case of macOS, if you get a permission denied warning while executing CLI, simply run **`chmod u+x ./hyperexecute`** to allow permission. In case you get a security popup, allow it from your **System Preferences** \u2192 **Security & Privacy** \u2192 **General tab**.\n\nRun the below command in your terminal at the root folder of the project:\n\n```bash\n./hyperexecute --config RELATIVE_PATH_OF_YOUR_YAML_FILE"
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
      "name": "UI Testing with C# using HyperExecute and SmartUI SDK",
      "description": "Automate Hyperexecute tests seamlessly! Integrate SmartUI SDK with CSharp for efficient & reliable UI testing.",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Step 1: Create a SmartUI Project",
          "text": "The first step is to create a project with the application in which we will combine all your builds run on the project. To create a SmartUI Project, follow these steps: Go to Projects page Click on the new project button Select the platform as CLI or Web for executing your SDK tests. Add name of the project, approvers for the changes found, tags for any filter or easy navigation. Click on the Submit. After creating the project, you will get your PROJECT_TOKEN. You need to keep this project token safe as it will be used in the further steps below.",
          "url": "https://www.testmuai.com/support/docs/hyperexecute-smart-ui-sdk-selenium-csharp/#step-1-create-a-smartui-project"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Step 2: Setup Your Test Suite",
          "text": "You can use your own project to configure and test it. For demo purposes, we are using the sample repository. <!-- :::tip Sample repo Download or Clone the code sample for the Selenium - JavaScript framework from the TestMu AI GitHub repository to run the tests on the HyperExecute. Add the following dependencies in your .csproj file You can check the latest version of TestMu AI.Selenium.Driver and update the latest version accordingly. You can configure your project meta information from here, like build name, project name, defining the platform, browser, browser version, your credentials etc. You can incorporate SmartUI into your custom Selenium automation test (any platform) script by adding the smartuiSnapshot function in the required segment of selenium script of which we would like to take the screenshot, as shown below:",
          "url": "https://www.testmuai.com/support/docs/hyperexecute-smart-ui-sdk-selenium-csharp/#step-2-setup-your-test-suite"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Step 3: Setup the CLI in your Test Suite",
          "text": "After cloning / downloading the sample repo, you need to setup the CLI and the environment variables. The CLI is used for triggering the tests on HyperExecute. It is recommend to download the CLI binary on the host system and keep it in the root directory of the suite to perform the tests on HyperExecute. You can download the CLI for your desired platform from the below mentioned links: Now, you need to export your environment variables LTUSERNAME and LTACCESSKEY* that are available in the TestMu AI Profile page. Run the below mentioned commands in your terminal to setup the CLI and the environment variables. {`export LTUSERNAME=\"${ YOURLAMBDATEST_USERNAME()}\" export LTACCESSKEY=\"${ YOURLAMBDATESTACCESS_KEY()}\"`} {`set LTUSERNAME=\"${ YOURLAMBDATEST_USERNAME()}\" set LTACCESSKEY=\"${ YOURLAMBDATESTACCESS_KEY()}\"`}",
          "url": "https://www.testmuai.com/support/docs/hyperexecute-smart-ui-sdk-selenium-csharp/#step-3-setup-the-cli-in-your-test-suite"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Step 4: Configure YAML in your Test Suite",
          "text": "You need to edit the PROJECTTOKEN: \"YOURPROJECT_TOKEN\" flag and enter your project token that show in the SmartUI app after, creating your project.",
          "url": "https://www.testmuai.com/support/docs/hyperexecute-smart-ui-sdk-selenium-csharp/#step-4-configure-yaml-in-your-test-suite"
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "Step 5: Execute your Test Suite",
          "text": "NOTE : In case of macOS, if you get a permission denied warning while executing CLI, simply run chmod u+x ./hyperexecute to allow permission. In case you get a security popup, allow it from your System Preferences \u2192 Security & Privacy \u2192 General tab. Run the below command in your terminal at the root folder of the project: OR use this command if you have not exported your username and access key in the step 3. {./hyperexecute --user ${ YOURLAMBDATESTUSERNAME()} --key ${ YOURLAMBDATESTACCESSKEY()} --config RELATIVEPATHOFYOURYAMLFILE }",
          "url": "https://www.testmuai.com/support/docs/hyperexecute-smart-ui-sdk-selenium-csharp/#step-5-execute-your-test-suite"
        },
        {
          "@type": "HowToStep",
          "position": 6,
          "name": "Step 6: Monitor the Test Execution",
          "text": "Visit the HyperExecute Dashboard and check your Job status. --> \ud83d\udcd5 Learn more about the other supported arguments, how you can handle the dynamic data, and how to capture the screenshot of a specific element",
          "url": "https://www.testmuai.com/support/docs/hyperexecute-smart-ui-sdk-selenium-csharp/#step-6-monitor-the-test-execution"
        }
      ]
    }
  ]) }}
/>

This documentation will guide you step-by-step to execute the [SmartUI](https://www.testmuai.com/visual-ai-testing/) SDK tests on the [HyperExecute platform](/support/docs/getting-started-with-hyperexecute/) using **Selenium - C Sharp**

## Prerequisites

To run the Tests on HyperExecute from your Local System, you are required:

- Your <BrandName /> [Username and Access key](/support/docs/hyperexecute-how-to-get-my-username-and-access-key/)
- [HyperExecute CLI](/support/docs/hyperexecute-cli-run-tests-on-hyperexecute-grid/) in order to initiate a test execution Job .
- Setup the [Environmental Variable](/support/docs/hyperexecute-environment-variable-setup/)
- [HyperExecute YAML](/support/docs/hyperexecute-yaml-version0.2/) file which contains all the necessary instructions.
- Login to [<BrandName /> SmartUI](https://www.testmuai.com/login/?redirectTo=https://smartui.lambdatest.com/) with your credentials.

## Step 1: Create a SmartUI Project

The first step is to create a project with the application in which we will combine all your [builds](/support/docs/smart-ui-build-options/) run on the project. To create a [SmartUI Project](/support/docs/smartui-running-your-first-project/), follow these steps:

1. Go to [Projects page](https://www.testmuai.com/login/?redirectTo=https://smartui.lambdatest.com/)
2. Click on the `new project` button
3. Select the platform as <b>CLI</b> or <b>Web</b> for executing your `SDK` tests.
4. Add name of the project, [approvers](/support/docs/smartui-project-settings/) for the changes found, tags for any filter or easy navigation.
5. Click on the **Submit**.

:::info
After creating the project, you will get your `PROJECT_TOKEN`. You need to keep this project token safe as it will be used in the further steps below.
:::

## Step 2: Setup Your Test Suite

You can use your own project to configure and test it. For demo purposes, we are using the sample repository.

<!-- :::tip Sample repo

Download or Clone the code sample for the Selenium - JavaScript framework from the <BrandName /> GitHub repository to run the tests on the HyperExecute.

<a href="https://github.com/LambdaTest/hyperexecute-smartui-sdk-selenium-csharp" className="github__anchor"><img loading="lazy" src={require('../assets/images/icons/github.png').default} alt="Image" className="doc_img"/> View on GitHub</a>

::: -->

### Update the Dependencies

- Add the following dependencies in your `.csproj` file

<VerifiedTag value="Verified" />

```cs
<ItemGroup>
    <PackageReference Include="LambdaTest.Selenium.Driver" Version="1.0.1" />
</ItemGroup>
```

:::note
You can check the latest version of [<BrandName />.Selenium.Driver]( https://www.nuget.org/packages/LambdaTest.Selenium.Driver) and update the latest version accordingly.
:::

### Configuring your Project
You can configure your project meta information from here, like build name, project name, defining the [platform, browser, browser version](/support/docs/hyperexecute-how-to-configure-os-and-browser/), your credentials etc.

<VerifiedTag value="Verified" />

```javascript title="LTCloudTest.cs"
var capabilities = new JObject {
    ["browserName"] = "Chrome",
    ["browserVersion"] = "latest",
    ["platformName"] = "Windows 10",
    // highlight-next-line
    ["name"] = "<YOUR_PROJECT_NAME>",
    // highlight-next-line
    ["build"] = "<YOUR_BUILD_NAME>",
    ["user"] = username,
    ["accessKey"] = accessKey,
    ["network"] = true,
    ["video"] = true,
    ["console"] = true
};
```

### Adding SmartUI function to take screenshot

You can incorporate SmartUI into your custom [`Selenium` automation](https://www.testmuai.com/selenium-automation/) test (any platform) script by adding the `smartuiSnapshot` function in the required segment of selenium script of which we would like to take the screenshot, as shown below: 
  
<VerifiedTag value="Verified" />

```java title="LTCloudTest.cs"
using System;
using System.Threading.Tasks;
using OpenQA.Selenium;
using OpenQA.Selenium.Chrome;
using LambdaTest.Selenium.Driver;

namespace LambdaTest.Selenium.TestProject
{
  public static class LocalTest{
    public static async Task Run(){
      using IWebDriver driver = new ChromeDriver();
      try {   
        Console.WriteLine("Driver started");
        driver.Navigate().GoToUrl("Required URL");
        // highlight-next-line
        await SmartUISnapshot.CaptureSnapshot(driver, "Screenshot Name"); //utilize this function to take the dom snapshot of your test
      }catch (Exception ex) {
        Console.WriteLine(ex);
      }finally {
          driver.Quit();
      }
    }
  }
}
```

## Step 3: Setup the CLI in your Test Suite

After cloning / downloading the sample repo, you need to setup the CLI and the environment variables.

### Download the HyperExecute CLI

The CLI is used for triggering the tests on HyperExecute. It is recommend to download the CLI binary on the host system and keep it in the root directory of the suite to perform the tests on HyperExecute.

You can download the CLI for your desired platform from the below mentioned links:

| Platform | HyperExecute CLI |
| ---------| ---------------- |
| Windows | https://downloads.lambdatest.com/hyperexecute/windows/hyperexecute.exe |
| MacOS | https://downloads.lambdatest.com/hyperexecute/darwin/hyperexecute |
| Linux | https://downloads.lambdatest.com/hyperexecute/linux/hyperexecute |

### Setup Environment Variable

Now, you need to export your environment variables *LT_USERNAME* and *LT_ACCESS_KEY* that are available in the [<BrandName /> Profile page](https://www.testmuai.com/login/?redirectTo=https://accounts.lambdatest.com/details/profile).

Run the below mentioned commands in your terminal to setup the CLI and the environment variables.

<Tabs className="docs__val">

<TabItem value="bash" label="Linux / MacOS" default>

  <VerifiedTag value="Verified" />

  <div className="lambdatest__codeblock">
    <CodeBlock className="language-bash">
  {`export LT_USERNAME="${ YOUR_LAMBDATEST_USERNAME()}"
export LT_ACCESS_KEY="${ YOUR_LAMBDATEST_ACCESS_KEY()}"`}
  </CodeBlock>
</div>

</TabItem>

<TabItem value="powershell" label="Windows" default>

  <VerifiedTag value="Verified" />

  <div className="lambdatest__codeblock">
    <CodeBlock className="language-powershell">
  {`set LT_USERNAME="${ YOUR_LAMBDATEST_USERNAME()}"
set LT_ACCESS_KEY="${ YOUR_LAMBDATEST_ACCESS_KEY()}"`}
  </CodeBlock>
</div>

</TabItem>
</Tabs>

## Step 4: Configure YAML in your Test Suite

You need to edit the `PROJECT_TOKEN: "YOUR_PROJECT_TOKEN"` flag and enter your project token that show in the SmartUI app after, creating your project. The [HyperExecute YAML guide](/support/docs/deep-dive-into-hyperexecute-yaml/) explains the other flags in the file.

<VerifiedTag value="Verified" />

```yaml title="hyperexecute.yaml"
---
version: 0.1
runson: linux

autosplit: true
concurrency: 1

runtime:
  language: dotnet 
  version: "8.0"

env:
#  PAT: ${{ .secrets.testKey }}
 PROJECT_TOKEN: <YOUR_PROJECT_TOKEN>

cacheKey: '{{ checksum "package-lock.json" }}'
cacheDirectories:
  - node_modules

pre:
  - dotnet clean
  - dotnet build
  - npm install @lambdatest/smartui-cli
  - dotnet restore
  - npx smartui config:create .smartui.json

testDiscovery:
  type: raw
  mode: remote
  command: echo cloud

testRunnerCommand: npx smartui --config .smartui.json exec -- dotnet run $test

jobLabel: ["smart-ui-sdk", "hyperexecute", "selenium", "csharp"]
```

## Step 5: Execute your Test Suite

> **NOTE :** In case of macOS, if you get a permission denied warning while executing CLI, simply run **`chmod u+x ./hyperexecute`** to allow permission. In case you get a security popup, allow it from your **System Preferences** → **Security & Privacy** → **General tab**.

Run the below command in your terminal at the root folder of the project:

<VerifiedTag value="Verified" />

```bash
./hyperexecute --config RELATIVE_PATH_OF_YOUR_YAML_FILE
```

OR use this command if you have not exported your username and access key in the step 3.

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
  <CodeBlock className="language-bash">
    {`./hyperexecute --user ${ YOUR_LAMBDATEST_USERNAME()} --key ${ YOUR_LAMBDATEST_ACCESS_KEY()} --config RELATIVE_PATH_OF_YOUR_YAML_FILE `}
  </CodeBlock>
</div>

## Step 6: Monitor the Test Execution

Visit the [HyperExecute Dashboard](https://www.testmuai.com/login/?redirectTo=https://hyperexecute.lambdatest.com/hyperexecute) and check your Job status. The [HyperExecute status reference](/support/docs/hyperexecute-status/) explains what each status means. To update the reference screenshots later, see [SmartUI baseline management](/support/docs/smartui-baseline-management/). 

<!-- <img loading="lazy" src={require('../assets/images/hyperexecute/integration/lt-products/smart-ui-sdk/selenium-js.png').default} alt="automation-dashboard"  width="1920" height="868" className="doc_img"/> -->

:::tip discover more
📕 Learn more about the other [supported arguments](/support/docs/smartui-selenium-csharp-sdk), how you can [handle the dynamic data](/support/docs/smartui-selenium-csharp-sdk), and how to [capture the screenshot of a specific element](/support/docs/smartui-selenium-csharp-sdk)
