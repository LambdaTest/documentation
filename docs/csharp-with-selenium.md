---
id: csharp-with-selenium
title: How to Run Selenium Tests With C# on TestMu AI
toc_max_heading_level: 2
hide_title: true
sidebar_label: "C#"
description: Run C# Selenium tests on the TestMu AI cloud grid across 10,000+ browsers. Covers NUnit, MSTest, xUnit, and Reqnroll (the maintained SpecFlow successor).
keywords:
  - run C# Selenium tests cloud
  - C# Selenium grid setup
  - C# Selenium WebDriver tutorial
  - Selenium C# cross browser testing
  - C# automation testing online
  - nunit mstest specflow xunit selenium
image: /assets/images/og-images/automation-testing-og.png
url: https://www.testmuai.com/support/docs/c-with-selenium-running-c-automation-scripts-on-testmu-selenium-grid/
site_name: TestMu AI
slug: c-with-selenium-running-c-automation-scripts-on-testmu-selenium-grid/
canonical: https://www.testmuai.com/support/docs/c-with-selenium-running-c-automation-scripts-on-testmu-selenium-grid/
---
import CodeBlock from '@theme/CodeBlock';
import {YOUR_LAMBDATEST_USERNAME, YOUR_LAMBDATEST_ACCESS_KEY} from "@site/src/component/keys";
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import BrandName, { BRAND_URL } from '@site/src/component/BrandName';
import VerifiedTag from '@site/src/component/verifiedTag';
import ScrollToQueryParam from '@site/src/component/ScrollToQueryParam';



<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/c-with-selenium-running-c-automation-scripts-on-testmu-selenium-grid/"
    },
    "headline": "How to Run Selenium Tests With C# on TestMu AI",
    "description": "Run C# Selenium tests on the TestMu AI cloud grid across 10,000+ browsers. Covers NUnit, MSTest, xUnit, and Reqnroll (the maintained SpecFlow successor).",
    "url": "https://www.testmuai.com/support/docs/c-with-selenium-running-c-automation-scripts-on-testmu-selenium-grid/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Web Automation",
    "keywords": [
      "run C# Selenium tests cloud",
      "C# Selenium grid setup",
      "C# Selenium WebDriver tutorial",
      "nunit mstest specflow xunit selenium"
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
        "name": "An LT:Options object passing your browser and OS choices to the grid",
        "codeSampleType": "code snippet",
        "programmingLanguage": "C#",
        "text": "var browserOptions = new ChromeOptions();\nbrowserOptions.PlatformName = \"Windows 10\";\nbrowserOptions.BrowserVersion = \"latest\";\n\nvar ltOptions = new Dictionary<string, object>\n{\n    { \"username\", LT_USERNAME },\n    { \"accessKey\", LT_ACCESS_KEY },\n    { \"project\", \"Demo LT\" },\n    { \"w3c\", true }\n};\nbrowserOptions.AddAdditionalOption(\"LT:Options\", ltOptions);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Clone the NUnit sample GitHub project",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "codeRepository": "https://github.com/LambdaTest/CSharp-NUnit-Selenium",
        "text": "git clone https://github.com/LambdaTest/CSharp-NUnit-Selenium\ncd CSharp-NUnit-Selenium"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Set your browser and OS in the NUnit LT:Options object",
        "codeSampleType": "code snippet",
        "programmingLanguage": "C#",
        "text": "var browserOptions = new ChromeOptions();\nbrowserOptions.PlatformName = \"Windows 10\";\nbrowserOptions.BrowserVersion = \"latest\";\n\nvar ltOptions = new Dictionary<string, object>\n{\n    { \"build\", \"NUnit Build\" },\n    { \"name\", \"NUnit Test\" },\n    { \"w3c\", true }\n};\nbrowserOptions.AddAdditionalOption(\"LT:Options\", ltOptions);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Run the NUnit test",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "dotnet test"
      }
    ],
    "dateModified": "2026-09-09T19:13:32+05:30"
  }) }}
/>

# How to Run Selenium Tests With C# on TestMu AI
---


Run your C# Selenium tests on the TestMu AI cloud grid across 10,000+ browser/device combinations. The setup is the same for every framework: you connect to the grid and pass your capabilities. This guide covers that shared flow once, then gives you a per-framework quickstart in the tabs below.

## Prerequisites
---

Complete these before running any framework below.

1. [Create a TestMu AI account](https://www.testmuai.com/register/?redirectTo=https://automation.lambdatest.com/build) if you don't have one.
2. Get your **Username** and **Access Key** from the [TestMu AI Dashboard](https://www.testmuai.com/login/?redirectTo=https://accounts.lambdatest.com/dashboard).
3. Install the [.NET SDK](https://dotnet.microsoft.com/download) for the framework you use: the NUnit sample needs version 8 or newer, the xUnit and Reqnroll samples target .NET 8, and the MSTest sample targets .NET Core 3.0.
4. Install the [Selenium WebDriver C# bindings](https://www.selenium.dev/downloads/).

## Set Your Credentials
---

Every framework authenticates the same way: your Username and Access Key are read from environment variables. Set them once. Pick your operating system:

<VerifiedTag value="Verified" />

<Tabs className="docs__val" groupId="os">

<TabItem value="macos" label="macOS / Linux" default>

<div className="lambdatest__codeblock">
    <CodeBlock className="language-bash">
  {`export LT_USERNAME="${ YOUR_LAMBDATEST_USERNAME()}"
export LT_ACCESS_KEY="${ YOUR_LAMBDATEST_ACCESS_KEY()}"`}
  </CodeBlock>
</div>

</TabItem>

<TabItem value="win-cmd" label="Windows (CMD)">

<div className="lambdatest__codeblock">
    <CodeBlock className="language-batch">
  {`set LT_USERNAME=${ YOUR_LAMBDATEST_USERNAME()}
set LT_ACCESS_KEY=${ YOUR_LAMBDATEST_ACCESS_KEY()}`}
  </CodeBlock>
</div>

</TabItem>

</Tabs>

## How the Sample Test Works
---

With Selenium 4, you connect to the grid and pass your browser and OS choices through an `LT:Options` object. The MSTest and SpecFlow samples still use Selenium 3 and set the same choices another way, shown in their tabs.

<VerifiedTag value="Verified" />

```csharp
var browserOptions = new ChromeOptions();
browserOptions.PlatformName = "Windows 10";
browserOptions.BrowserVersion = "latest";

var ltOptions = new Dictionary<string, object>
{
    { "username", LT_USERNAME },
    { "accessKey", LT_ACCESS_KEY },
    { "project", "Demo LT" },
    { "w3c", true }
};
browserOptions.AddAdditionalOption("LT:Options", ltOptions);
```

What changes between frameworks is only the test runner and how you launch it. That is what each tab covers.

:::tip
Use the [Capabilities Generator](https://www.testmuai.com/capabilities-generator/) to build an `LT:Options` block for any browser, version, and OS combination.
:::

## Run a Test in Your Framework
---

Each tab lists the framework-specific pieces. Clone the matching repo (it contains the full, ready-to-run project), then build and run.

<ScrollToQueryParam param="framework" targetId="run-a-test-in-your-framework" />

<Tabs className="docs__val" groupId="csharp-framework" queryString="framework">

<TabItem value="nunit" label="NUnit" default>

NUnit runs with `dotnet test` on Windows, macOS and Linux. It needs the [.NET SDK](https://dotnet.microsoft.com/download) 8 or newer.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/CSharp-NUnit-Selenium):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/CSharp-NUnit-Selenium
cd CSharp-NUnit-Selenium
```

2. Set your browsers and operating systems in the `[TestFixture("chrome", "latest", "Windows 11")]` lines at the top of `NUnitSelenium/NUnitSeleniumTests.cs`. Put other settings, such as the build name, in the `LT:Options` object:

<VerifiedTag value="Verified" />

```csharp
var browserOptions = new ChromeOptions();
browserOptions.PlatformName = "Windows 10";
browserOptions.BrowserVersion = "latest";

var ltOptions = new Dictionary<string, object>
{
    { "build", "NUnit Build" },
    { "name", "NUnit Test" },
    { "w3c", true }
};
browserOptions.AddAdditionalOption("LT:Options", ltOptions);
```

3. Run the test:

<VerifiedTag value="Verified" />

```bash
dotnet test
```

The test then appears on the [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). A green status confirms it passed.

</TabItem>

<TabItem value="mstest" label="MSTest">

MSTest requires .NET Core SDK 3.0.0 and runs via `dotnet test` or the Test Explorer. Before you run it, change `||` to `??` in the sample's `src/test/LocalMSTest.cs`, because C# does not allow `||` between strings.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/MSTest-Selenium-Sample):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/MSTest-Selenium-Sample
cd MSTest-Selenium-Sample
```

2. Set your browser and OS in `src/test/LocalMSTest.cs`. Each `DataRow` is one browser, version and operating system:

<VerifiedTag value="Verified" />

```csharp
[DataRow("chrome", "72.0", "Windows 10")]
[DataRow("MicrosoftEdge", "18.0", "Windows 10")]

capabilities.SetCapability("browserName", browser);
capabilities.SetCapability("version", version);
capabilities.SetCapability("platform", os);
capabilities.SetCapability("build", "MSTest Build");
capabilities.SetCapability("name", "MSTest Test");
```

3. Run the test:

<VerifiedTag value="Verified" />

```bash
dotnet test MS-Test-Cross-Browser.csproj
```

The test then appears on the [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). A green status confirms it passed.

</TabItem>

<TabItem value="specflow" label="SpecFlow">

:::warning Deprecated
SpecFlow is no longer actively maintained. For current C# BDD testing, use the **Reqnroll** framework instead (see the Reqnroll tab), its actively-maintained open-source successor.
:::

SpecFlow is BDD for .NET: you write Gherkin feature files, and step definitions drive WebDriver. Requires SpecFlow installed.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/SpecFlow-Selenium-Sample):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/SpecFlow-Selenium-Sample
cd SpecFlow-Selenium-Sample
```

2. Set your browsers and operating systems in `App.config`. The `environments` section holds one block for each browser:

<VerifiedTag value="Verified" />

```xml title="App.config"
<capabilities>
  <single>
    <add key="build" value="specflow-LambdaTest-Parallel-2" />
    <add key="name" value="single_test" />
  </single>
</capabilities>

<environments>
  <chrome>
    <add key="browserName" value="Chrome" />
    <add key="browserVersion" value="78.0" />
    <add key="platformName" value="Win10" />
  </chrome>
</environments>
```

3. Build the solution, then run in the Test Explorer (use **Run All** for parallel tests).

The test then appears on the [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). A green status confirms it passed.

</TabItem>

<TabItem value="xunit" label="xUnit">

xUnit reads its capabilities and environments from a `config.json`, filtered by profile.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/CSharp-xUnit-Selenium):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/CSharp-xUnit-Selenium
cd CSharp-xUnit-Selenium
```

2. Set your browsers in `XUnit-LambdaTest/config.json`. Replace the `user` and `key` values with your actual credentials, or have them read from the `LT_USERNAME` and `LT_ACCESS_KEY` environment variables you set earlier:

<VerifiedTag value="Verified" />

```json title="config.json"
{
  "server": "hub.lambdatest.com",
  "user": "LT_USERNAME",
  "key": "LT_ACCESS_KEY",
  "capabilities": {
    "lt:options": {
      "buildName": "xunit build",
      "sessionName": "lambdatest xunit sample test",
      "visual": "true",
      "plugin": "xunit:sample",
      "tunnel": "false"
    }
  },
  "environments": [
    { "browserName": "chrome" },
    { "browserName": "firefox" },
    { "browserName": "safari" }
  ]
}
```

3. Run a single test, or the parallel profile:

<VerifiedTag value="Verified" />

```bash
dotnet clean
dotnet test --filter "profile=single"
dotnet test --filter "profile=parallel"
```

The test then appears on the [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). A green status confirms it passed.

</TabItem>

<TabItem value="reqnroll" label="Reqnroll">

Reqnroll is the actively-maintained, open-source successor to SpecFlow. It is a BDD framework for .NET: you write Gherkin feature files, and step definitions drive WebDriver. It needs the .NET SDK 8. Reqnroll itself comes with the sample as a NuGet package. Set the `EXEC_PLATFORM` environment variable to `cloud`, so the sample reports pass or fail to the dashboard.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/reqnroll-automation-sample):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/reqnroll-automation-sample
cd reqnroll-automation-sample/selenium_4
```

2. Set your browser and OS in `Support/DriverFactory.cs`. Your credentials come from the `LT_USERNAME` and `LT_ACCESS_KEY` environment variables you set earlier.
3. Build and run the tests using the project Makefile:

<VerifiedTag value="Verified" />

```bash
make clean
make build
make reqnroll-automation-test
```

The test then appears on the [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). A green status confirms it passed.

</TabItem>

</Tabs>

## View Your Results
---

Your test results appear on the TestMu AI Automation Dashboard.

Your test results, including video and command-by-command execution, appear on the [TestMu AI Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). Set the `network` capability to `true` to add network logs.

**Next steps:** If this is your first run, walk through [running your first Selenium test](/support/docs/testmu-running-your-first-selenium-test/) end to end. From there, explore the full set of [Selenium automation capabilities](/support/docs/selenium-automation-capabilities/) you can pass to the grid, learn how to [debug your Selenium tests](/support/docs/debugging-options/), and organize and [filter your Selenium tests](/support/docs/filter-your-selenium-tests/) as your suite grows.

## Next Steps
---

Continue with these related guides:

- [Running Your First Selenium Test](/support/docs/testmu-running-your-first-selenium-test/)
- [Selenium Automation Capabilities](/support/docs/selenium-automation-capabilities/)
- [Debugging Options](/support/docs/debugging-options/)
- [Filter Your Selenium Tests](/support/docs/filter-your-selenium-tests/)

