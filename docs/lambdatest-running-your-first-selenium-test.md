---
id: lambdatest-running-your-first-selenium-test
title: How to Run Your First Selenium Test on TestMu AI
toc_max_heading_level: 2
hide_title: true
sidebar_label: "Run First Test"
description: "Run your first Selenium test on the TestMu AI cloud grid: clone a sample project, set credentials, configure capabilities, and view results."
keywords:
  - selenium first test
  - run selenium test online
  - selenium cloud testing
  - selenium python pytest
  - testmu ai selenium tutorial
  - selenium getting started
  - cross browser testing selenium
image: /assets/images/og-images/automation-testing-og.png
url: https://www.testmuai.com/support/docs/testmu-running-your-first-selenium-test/
site_name: TestMu AI
slug: testmu-running-your-first-selenium-test/
canonical: https://www.testmuai.com/support/docs/testmu-running-your-first-selenium-test/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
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
      "@id": "https://www.testmuai.com/support/docs/testmu-running-your-first-selenium-test/"
    },
    "headline": "Run Your First Selenium Test",
    "description": "Run your first Selenium test on the TestMu AI cloud grid using Python and pytest. Clone a sample project, set credentials, configure capabilities, and view results.",
    "url": "https://www.testmuai.com/support/docs/testmu-running-your-first-selenium-test/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Web Automation",
    "keywords": [
      "selenium first test",
      "run selenium test online",
      "selenium cloud testing",
      "selenium python pytest"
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
        "codeRepository": "https://github.com/LambdaTest/pytest-selenium-sample",
        "text": "git clone https://github.com/LambdaTest/pytest-selenium-sample\ncd pytest-selenium-sample"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Step 4: Configure Your Test Capabilities",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Python",
        "text": "chrome_options = webdriver.ChromeOptions()\noption = {\n    \"platform\": \"Windows 10\",\n    \"version\": \"latest\",\n    \"name\": test_name,\n    \"Build\": build,\n    \"video\": True,\n    \"visual\": True,\n    \"network\": True,\n    \"console\": True\n}\nchrome_options.set_capability(\"LT:Options\", option)\nbrowser = webdriver.Remote(\n    command_executor=selenium_endpoint,\n    options=chrome_options\n)"
      }
    ],
    "dateModified": "2026-12-14T12:00:00+05:30"
  }) }}
/>

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Run Your First Selenium Test",
      "description": "Run your first Selenium test on the TestMu AI cloud grid using Python and pytest. Clone a sample project, set credentials, configure capabilities, and view results.",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Step 1: Clone the Sample Project",
          "text": "Pull the sample repo to your local machine and navigate into the project directory.",
          "url": "https://www.testmuai.com/support/docs/testmu-running-your-first-selenium-test/#step-1-clone-the-sample-project"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Step 2: Install Dependencies",
          "text": "Install the project's Python dependencies, including Selenium, pytest, and pytest-xdist for parallel runs, from requirements.txt.",
          "url": "https://www.testmuai.com/support/docs/testmu-running-your-first-selenium-test/#step-2-install-dependencies"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Step 3: Set Your Credentials",
          "text": "Add your TestMu AI credentials as environment variables so the test can authenticate with the grid. Copy your Username and Access Key from the Password & Security page of Account Settings in your Profile and export them as LT_USERNAME and LT_ACCESS_KEY.",
          "url": "https://www.testmuai.com/support/docs/testmu-running-your-first-selenium-test/#step-3-set-your-credentials"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Step 4: Configure Your Test Capabilities",
          "text": "Define which browser, version, and OS your test runs on. The sample keeps its capabilities in conftest.py inside the driver fixture. Use the Capabilities Generator to auto-generate the configuration for your target browser and OS.",
          "url": "https://www.testmuai.com/support/docs/testmu-running-your-first-selenium-test/#step-4-configure-your-test-capabilities"
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "Step 5: Run the Test",
          "text": "Trigger the test from your terminal. Run a single test with pytest -s, or run in parallel with pytest-xdist using pytest -s -n=2.",
          "url": "https://www.testmuai.com/support/docs/testmu-running-your-first-selenium-test/#step-5-run-the-test"
        },
        {
          "@type": "HowToStep",
          "position": 6,
          "name": "Step 6: View Your Results",
          "text": "Check the Automation Dashboard to see the video recording, screenshots, console logs, network logs, and Selenium command logs for each session.",
          "url": "https://www.testmuai.com/support/docs/testmu-running-your-first-selenium-test/#step-6-view-your-results"
        }
      ]
    }
  ]) }}
/>

# How to Run Your First Selenium Test on TestMu AI
---


To run your first automated Selenium test on TestMu AI, clone the pytest sample, set your username and access key as the `LT_USERNAME` and `LT_ACCESS_KEY` environment variables, choose a browser and OS in `conftest.py`, and run `pytest`. The test runs on the TestMu AI cloud grid, and its video, screenshots and logs appear in the Automation Dashboard.

This guide walks you through running sample Selenium End-to-End (E2E) testing on the TestMu AI cloud grid using Python and the pytest framework.

:::tip Sample repo
All the code used in this guide is available in the sample repository. Clone it to get started.

<div style={{display: 'flex', justifyContent: 'flex-start'}}>
<a href="https://github.com/LambdaTest/pytest-selenium-sample" className="github__anchor" target="_blank"><img loading="lazy" src={require('../assets/images/icons/github.png').default} alt="Image" className="doc_img"/> View on GitHub</a>
</div>
:::

## Prerequisites
---

Make sure you have the following set up before you start.

1. [Create a TestMu AI account](https://www.testmuai.com/register/?redirectTo=https://automation.lambdatest.com/build) if you don't have one.
2. Get your **Username** and **Access Key** from **Profile > Account Settings > [Password & Security](https://accounts.lambdatest.com/security/username-accesskey)**.
3. Install [Python](https://www.python.org/downloads/) 3.10 or later (`pip` is included).

## Step 1: Clone the Sample Project
---

Pull the sample repo to your local machine and navigate into the project directory.

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/pytest-selenium-sample
cd pytest-selenium-sample
```

## Step 2: Install Dependencies
---

Install the project's Python dependencies, including Selenium, pytest, and pytest-xdist (for parallel runs), from `requirements.txt`.

<VerifiedTag value="Verified" />

```bash
pip install -r requirements.txt
```

## Step 3: Set Your Credentials
---

Add your TestMu AI credentials as environment variables so the test can authenticate with the grid.

In your TestMu AI account, go to **Profile > Account Settings > [Password & Security](https://accounts.lambdatest.com/security/username-accesskey)**. Copy your **Username** and **Access Key**, then set them as environment variables:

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
  {`$env:LT_USERNAME="${ YOUR_LAMBDATEST_USERNAME()}"
$env:LT_ACCESS_KEY="${ YOUR_LAMBDATEST_ACCESS_KEY()}"`}
  </CodeBlock>
</div>

</TabItem>
</Tabs>

Your tests connect to the TestMu AI grid at the following hub URL:

<VerifiedTag value="Verified" />

```
https://{username}:{accessKey}@hub.lambdatest.com/wd/hub
```

## Step 4: Configure Your Test Capabilities
---

Define which browser, version, and OS your test runs on.

The sample keeps its capabilities in `conftest.py`, inside the `driver` fixture that starts the browser session. Here is the configuration from the sample:

<VerifiedTag value="Verified" />

```python title="conftest.py"
chrome_options = webdriver.ChromeOptions()
option = {
    "platform": "Windows 10",
    "version": "latest",
    "name": test_name,
    "Build": build,
    "video": True,
    "visual": True,
    "network": True,
    "console": True
}
chrome_options.set_capability("LT:Options", option)
browser = webdriver.Remote(
    command_executor=selenium_endpoint,
    options=chrome_options
)
```

Within the fixture, `selenium_endpoint`, `test_name`, and `build` are derived from your credentials, the test parameters, and the `BUILD` environment variable.

You can customize these values to test on any browser, version, or OS. Use the [Capabilities Generator](https://www.testmuai.com/capabilities-generator/) to auto-generate the capabilities code for your target configuration.

:::note
For the full list of supported capabilities, see [Selenium automation capabilities](/support/docs/selenium-automation-capabilities/).
:::

:::tip Keep credentials out of the hub URL
Since Selenium 4.27, the Python bindings warn "Embedding username and password in URL could be insecure, use ClientConfig instead" when the hub URL carries your credentials. Selenium 4.26 and later let you connect to the plain hub URL and pass the credentials in a `ClientConfig` instead:

```python
from os import environ
from selenium import webdriver
from selenium.webdriver.remote.client_config import ClientConfig

hub_url = "https://hub.lambdatest.com/wd/hub"
client_config = ClientConfig(
    remote_server_addr=hub_url,
    username=environ.get("LT_USERNAME"),
    password=environ.get("LT_ACCESS_KEY"),
)
browser = webdriver.Remote(
    command_executor=hub_url,
    options=chrome_options,
    client_config=client_config,
)
```
:::

## Step 5: Run the Test
---

Trigger the test from your terminal. Run a single test, or run in parallel with `pytest-xdist`:

<Tabs className="docs__val">

<TabItem value="single" label="Single Test" default>

  <VerifiedTag value="Verified" />

  <div className="lambdatest__codeblock">
    <CodeBlock className="language-bash">
  {`pytest -s tests/lt_sample_todo.py`}
  </CodeBlock>
</div>

</TabItem>

<TabItem value="parallel" label="Parallel Test" default>

  <VerifiedTag value="Verified" />

  <div className="lambdatest__codeblock">
    <CodeBlock className="language-bash">
  {`pytest -s -n=2 tests/lt_sample_todo.py`}
  </CodeBlock>
</div>

</TabItem>
</Tabs>

## Step 6: View Your Results
---

Check the Automation Dashboard to see exactly what happened during your test.

Visit the [TestMu AI Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build) to see your test results. Each session includes:

- **Video recording** of the full test execution
- **Screenshots** of each command, if you set the `visual` capability to `true` (it is off by default)
- **Console logs** from the browser
- **Network logs** for every request and response
- **Selenium command logs** showing each driver action

<img loading="lazy" src={require('../assets/images/selenium/running-first-test/run-first-test.png').default} alt="TestMu AI Automation Dashboard showing test results"  className="doc_img"/>

## Next Steps
---

Continue with these related guides:

- [Selenium Automation Capabilities](/support/docs/selenium-automation-capabilities/)
- [Debugging Options](/support/docs/debugging-options/)
- [Filter Your Selenium Tests](/support/docs/filter-your-selenium-tests/)
- [Selenium Agent Skills](/support/docs/selenium-agent-skills/)

