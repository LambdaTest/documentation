---
id: run-webdriverio-automation-scripts-on-lambdatest
title: Selenium With WebDriverIO
sidebar_label: WebDriverIO
description: Run WebDriverIO Selenium automation scripts on TestMu AI cloud grid with 3000+ real browsers and operating systems.
keywords:
  - webdriverio selenium grid testing
  - run webdriverio tests cloud
  - webdriverio selenium cloud execution
  - webdriverio automation setup guide
  - webdriverio parallel testing selenium
image: /assets/images/og-images/selenium-testing-og.png
url: https://www.testmuai.com/support/docs/webdriverio-with-selenium-running-webdriverio-automation-scripts-on-testmu-selenium-grid/
site_name: TestMu AI
slug: webdriverio-with-selenium-running-webdriverio-automation-scripts-on-testmu-selenium-grid/
canonical: https://www.testmuai.com/support/docs/webdriverio-with-selenium-running-webdriverio-automation-scripts-on-testmu-selenium-grid/
---

import CodeBlock from '@theme/CodeBlock';
import {YOUR_LAMBDATEST_USERNAME, YOUR_LAMBDATEST_ACCESS_KEY} from "@site/src/component/keys";
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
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
      "@id": "https://www.testmuai.com/support/docs/webdriverio-with-selenium-running-webdriverio-automation-scripts-on-testmu-selenium-grid/"
    },
    "headline": "Selenium With WebDriverIO",
    "description": "Run WebDriverIO Selenium automation scripts on TestMu AI cloud grid with 3000+ real browsers and operating systems.",
    "url": "https://www.testmuai.com/support/docs/webdriverio-with-selenium-running-webdriverio-automation-scripts-on-testmu-selenium-grid/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Documentation",
    "keywords": [
      "webdriverio selenium grid testing",
      "run webdriverio tests cloud",
      "webdriverio selenium cloud execution"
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
        "name": "Step 1: Clone the Sample Project",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "codeRepository": "https://github.com/LambdaTest/webdriverio-selenium",
        "text": "git clone https://github.com/LambdaTest/webdriverio-selenium.git\ncd webdriverio-selenium"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Install the required dependencies",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "npm install"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Step 3: Configure Your Test Capabilities",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "\nexports.config = {\n  user: process.env.LT_USERNAME || \"YOUR LAMBDATEST USERNAME\",\n  key: process.env.LT_ACCESS_KEY || \"YOUR LAMBDATEST ACCESS KEY\",\n\n    updateJob: false,\n    specs: [\"../tests/specs/single_test.js\"],\n    exclude: [],\n\n    capabilities: [\n      {\n        browserName: \"chrome\",\n        browserVersion: \"latest\",\n        platformName: \"Windows 10\",\n        name: \"webdriverIO-single_test\",\n        build: \"webdriverIO-lambdatest\",\n        visual: false,\n        video: true,\n        console: false,\n        network: false,\n        accessibility: false,\n      },\n    ],\n\n    logLevel: \"info\",\n    coloredLogs: true,\n    screenshotPath: \"./errorShots/\",\n    baseUrl: \"\",\n    waitforTimeout: 10000,\n    connectionRetryTimeout: 90000,\n    connectionRetryCount: 3,\n    path: \"/wd/hub\",\n    hostname: \"hub.lambdatest.com\",\n    port: 80,\n\n    framework: \"mocha\",\n    mochaOpts: {\n      ui: \"bdd\",\n      timeout: 20000,\n    },\n  };"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Step 4: Run the Test",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "npm run single"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Step 4: Run the Test",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "npm run parallel"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Install the skill",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "codeRepository": "https://github.com/LambdaTest/agent-skills",
        "text": "git clone https://github.com/LambdaTest/agent-skills.git\ncp -r agent-skills/webdriverio-skill .claude/skills/\n\n# For Cursor / Copilot\ncp -r agent-skills/webdriverio-skill .cursor/skills/"
      }
    ],
    "dateModified": "2026-09-09T19:13:32+05:30"
  }) }}
/>

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Selenium With WebDriverIO",
      "description": "Run WebDriverIO Selenium automation scripts on TestMu AI cloud grid with 3000+ real browsers and operating systems.",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Step 1: Clone the Sample Project",
          "text": "Clone the TestMu AI WebDriverIO Selenium sample repository to your local machine. Install the required dependencies:",
          "url": "https://www.testmuai.com/support/docs/webdriverio-with-selenium-running-webdriverio-automation-scripts-on-testmu-selenium-grid/#step-1-clone-the-sample-project"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Step 2: Set Your Credentials",
          "text": "Set your TestMu AI username and access key as environment variables. {`export LTUSERNAME=\"${ YOURLAMBDATEST_USERNAME()}\" export LTACCESSKEY=\"${ YOURLAMBDATESTACCESS_KEY()}\"`} {`set LTUSERNAME=\"${ YOURLAMBDATEST_USERNAME()}\" set LTACCESSKEY=\"${ YOURLAMBDATESTACCESS_KEY()}\"`}",
          "url": "https://www.testmuai.com/support/docs/webdriverio-with-selenium-running-webdriverio-automation-scripts-on-testmu-selenium-grid/#step-2-set-your-credentials"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Step 3: Configure Your Test Capabilities",
          "text": "Update the capabilities in conf/single.conf.js to define the browser and platform settings. Generate capabilities for your test requirements with the Capabilities Generator.",
          "url": "https://www.testmuai.com/support/docs/webdriverio-with-selenium-running-webdriverio-automation-scripts-on-testmu-selenium-grid/#step-3-configure-your-test-capabilities"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Step 4: Run the Test",
          "text": "Execute the test using the following command. Single test: Parallel tests:",
          "url": "https://www.testmuai.com/support/docs/webdriverio-with-selenium-running-webdriverio-automation-scripts-on-testmu-selenium-grid/#step-4-run-the-test"
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "Step 5: View Your Results",
          "text": "After running the test, view your results on the TestMu AI Automation Dashboard. The dashboard provides: Video recordings of each test session Screenshots of each command, if you set the visual capability to true (it is off by default) Console logs from the browser, if you set the console capability to true Network logs for debugging, if you set the network capability to true Detailed command logs",
          "url": "https://www.testmuai.com/support/docs/webdriverio-with-selenium-running-webdriverio-automation-scripts-on-testmu-selenium-grid/#step-5-view-your-results"
        }
      ]
    }
  ]) }}
/>

---

Run WebDriverIO tests on the TestMu AI cloud grid. This guide covers setup, running a sample test, configuring capabilities, and testing locally hosted pages.

:::tip Sample repo
All the code used in this guide is available in the sample repository.

<div style={{display: 'flex', justifyContent: 'flex-start'}}>
<a href="https://github.com/LambdaTest/webdriverio-selenium" className="github__anchor" target="_blank"><img loading="lazy" src={require('../assets/images/icons/github.png').default} alt="Image" className="doc_img"/> View on GitHub</a>
</div>
:::

## Prerequisites
---
Complete these steps before running WebDriverIO Selenium tests on TestMu AI.

1. Create a [TestMu AI account](https://www.testmuai.com/register/?redirectTo=https://accounts.lambdatest.com/dashboard) and get your username and access key from the dashboard.
2. Install a current LTS version of **NodeJS** from [nodejs.org](https://nodejs.org/en/).
3. Install **npm** from the [official npm website](https://www.npmjs.com/).
4. Download [Selenium JavaScript bindings](https://www.selenium.dev/downloads/) from the official website.

## Step 1: Clone the Sample Project
---
Clone the TestMu AI WebDriverIO Selenium sample repository to your local machine.

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/webdriverio-selenium.git
cd webdriverio-selenium
```

Install the required dependencies:

<VerifiedTag value="Verified" />

```bash
npm install
```

## Step 2: Set Your Credentials
---
Set your TestMu AI username and access key as environment variables.

<Tabs className="docs__val">

<TabItem value="bash" label="macOS / Linux" default>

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
  {`set LT_USERNAME=${ YOUR_LAMBDATEST_USERNAME()}
set LT_ACCESS_KEY=${ YOUR_LAMBDATEST_ACCESS_KEY()}`}
  </CodeBlock>
</div>

</TabItem>
</Tabs>

## Step 3: Configure Your Test Capabilities
---
Update the capabilities in `conf/single.conf.js` to define the browser and platform settings.

<VerifiedTag value="Verified" />

```js

exports.config = {
  user: process.env.LT_USERNAME || "YOUR LAMBDATEST USERNAME",
  key: process.env.LT_ACCESS_KEY || "YOUR LAMBDATEST ACCESS KEY",

    updateJob: false,
    specs: ["../tests/specs/single_test.js"],
    exclude: [],

    capabilities: [
      {
        browserName: "chrome",
        browserVersion: "latest",
        platformName: "Windows 10",
        name: "webdriverIO-single_test",
        build: "webdriverIO-lambdatest",
        visual: false,
        video: true,
        console: false,
        network: false,
        accessibility: false,
      },
    ],

    logLevel: "info",
    coloredLogs: true,
    screenshotPath: "./errorShots/",
    baseUrl: "",
    waitforTimeout: 10000,
    connectionRetryTimeout: 90000,
    connectionRetryCount: 3,
    path: "/wd/hub",
    hostname: "hub.lambdatest.com",
    port: 80,

    framework: "mocha",
    mochaOpts: {
      ui: "bdd",
      timeout: 20000,
    },
  };
```

:::tip
Generate capabilities for your test requirements with the [Capabilities Generator](https://www.testmuai.com/capabilities-generator/).
:::

## Step 4: Run the Test
---
Execute the test using the following command.

**Single test:**

<VerifiedTag value="Verified" />

```bash
npm run single
```

**Parallel tests:**

<VerifiedTag value="Verified" />

```bash
npm run parallel
```

## Step 5: View Your Results
---
After running the test, view your results on the [TestMu AI Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build).

The dashboard provides:
- Video recordings of each test session
- Screenshots of each command, if you set the `visual` capability to `true` (it is off by default)
- Console logs from the browser, if you set the `console` capability to `true`
- Network logs for debugging, if you set the `network` capability to `true`
- Detailed command logs

## Run WebDriverIO Tests Using Agent Skills
---

Use AI coding assistants to generate and run WebDriverIO tests with the TestMu AI Agent Skill.

The [webdriverio-skill](https://github.com/LambdaTest/agent-skills/tree/main/webdriverio-skill) is part of [TestMu AI Agent Skills](https://github.com/LambdaTest/agent-skills/) - structured packages that teach AI coding assistants how to write production-grade test automation.

Install the skill:

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/agent-skills.git
cp -r agent-skills/webdriverio-skill .claude/skills/

# For Cursor / Copilot
cp -r agent-skills/webdriverio-skill .cursor/skills/
```

:::tip
Install all available framework skills at once by cloning the repository directly into your tool's skills directory (e.g., `.claude/skills/`, `.cursor/skills/`).
:::

