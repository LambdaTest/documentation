---
id: getting-started-with-cypress-testing
title: How to Run Your First Cypress Test on TestMu AI
sidebar_label: "Run First Test"
hide_title: true
toc_max_heading_level: 2
description: "Run your first Cypress test on the TestMu AI cloud grid: clone the sample project, set credentials, configure capabilities, and view your results."
keywords:
  - run cypress test on testmu ai
  - cypress testing guide
  - cypress cloud testing
  - run cypress tests in parallel
  - lambdatest cypress cli

url: https://www.testmuai.com/support/docs/getting-started-with-cypress-testing/
site_name: TestMu AI
slug: getting-started-with-cypress-testing/
canonical: https://www.testmuai.com/support/docs/getting-started-with-cypress-testing/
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
      "@id": "https://www.testmuai.com/support/docs/getting-started-with-cypress-testing/"
    },
    "headline": "How to Run Your First Cypress Test on TestMu AI",
    "description": "Run your first Cypress test on the TestMu AI cloud grid: clone the sample project, set credentials, configure capabilities, and view your results.",
    "url": "https://www.testmuai.com/support/docs/getting-started-with-cypress-testing/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Web Automation",
    "keywords": [
      "run cypress test on testmu ai",
      "cypress testing guide",
      "cypress cloud testing",
      "run cypress tests in parallel"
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
        "name": "Clone the sample project",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "codeRepository": "https://github.com/LambdaTest/Cypress-Cloud",
        "text": "git clone https://github.com/LambdaTest/Cypress-Cloud.git\ncd Cypress-Cloud"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Install the TestMu AI Cypress CLI",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "npm install -g lambdatest-cypress-cli"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "lambdatest-config.json in the Cypress-Cloud sample",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JSON",
        "codeRepository": "https://github.com/LambdaTest/Cypress-Cloud",
        "text": "{\n  \"lambdatest_auth\": {\n    \"username\": \"<Your LambdaTest username>\",\n    \"access_key\": \"<Your LambdaTest access key>\"\n  },\n  \"browsers\": [\n    { \"browser\": \"Chrome\", \"platform\": \"Windows 11\", \"versions\": [\"latest\"] },\n    { \"browser\": \"Firefox\", \"platform\": \"Windows 11\", \"versions\": [\"latest\"] }\n  ],\n  \"run_settings\": {\n    \"build_name\": \"Cypress-Cloud sample\",\n    \"parallels\": 2,\n    \"specs\": \"./cypress/e2e/examples/*.spec.js\",\n    \"npm_dependencies\": {\n      \"cypress\": \"16.5.1\"\n    }\n  }\n}"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Run the test",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "lambdatest-cypress run --sync=true"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Run your tests in parallel using the CLI",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "lambdatest-cypress run --parallels 5"
      }
    ],
    "dateModified": "2026-09-27T00:00:00+05:30"
  }) }}
/>

# How to Run Your First Cypress Test on TestMu AI
***

If you already write Cypress tests, running your End-to-End (E2E) testing on TestMu AI lets you execute those same tests across multiple browser versions on the cloud instead of a single local browser. You do it by cloning the sample project, setting your credentials, configuring capabilities in `lambdatest-config.json`, and running the test with the TestMu AI Cypress CLI.

## Prerequisites
***

Set up the following before you run the test so the CLI can authenticate and locate your project.

:::tip Sample repo

Clone the TestMu AI sample Cypress Cloud repo used in this document to follow along with the same files shown here. <a href="https://github.com/LambdaTest/Cypress-Cloud" className="github__anchor"><img loading="lazy" src={require('../assets/images/icons/github.png').default} alt="TestMu AI Cypress Cloud sample repository on GitHub" className="doc_img"/> View on GitHub</a>

:::

Complete these three steps to prepare your environment for the first run.

1. Clone the TestMu AI Cypress-Cloud GitHub repo and navigate to the cloned directory.

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/Cypress-Cloud.git
cd Cypress-Cloud
```

2. To run Cypress tests, set your TestMu AI username and access key in the environment variables. You can get them from the TestMu AI Automation Dashboard.

**Windows**

<VerifiedTag value="Verified" />

```js
set LT_USERNAME=YOUR_LAMBDATEST_USERNAME
set LT_ACCESS_KEY=YOUR_LAMBDATEST_ACCESS_KEY
```

**macOS/Linux**

<VerifiedTag value="Verified" />

```js
export LT_USERNAME="YOUR_LAMBDATEST_USERNAME"
export LT_ACCESS_KEY="YOUR_LAMBDATEST_ACCESS_KEY"
```
3. Install Node.js version 22 or higher (Cypress 16 needs Node.js 22, 24 or 26 and newer). You can download it from the [official Node.js website](https://nodejs.org/en/download/).

## Authentication
***

TestMu AI reads your credentials in one of three ways. When more than one is set, this order of precedence applies: **CLI arguments > `lambdatest-config.json` > environment variables**.

**Environment variables:** set `LT_USERNAME` and `LT_ACCESS_KEY` as shown in [Prerequisites](#prerequisites).

| Env variable | Accepted value |
| --- | --- |
| `LT_USERNAME` | Your TestMu AI username |
| `LT_ACCESS_KEY` | Your TestMu AI access key |

**`lambdatest-config.json`:** set them under the `lambdatest_auth` block:

<VerifiedTag value="Verified" />

```json title="lambdatest-config.json"
"lambdatest_auth": {
   "username": "<your username>",
   "access_key": "<your access key>"
}
```

**CLI arguments:** pass them on the `run` command (these override the other two methods):

| Arg | Shorthand | Value |
| --- | --- | --- |
| `--username` | `--user` | Your TestMu AI username |
| `--access_key` | `--ak` | Your TestMu AI access key |

<VerifiedTag value="Verified" />

```bash
lambdatest-cypress run --username=<your username> --ak=<your access key>
```

## Running Your First Test
***

Follow these steps to run the sample's Cypress tests on the TestMu AI platform. Run them from the `Cypress-Cloud` folder you cloned in [Prerequisites](#prerequisites).

1. Install the TestMu AI Cypress CLI using the below command.

<VerifiedTag value="Verified" />

```bash
npm install -g lambdatest-cypress-cli
```

2. The sample already has a `lambdatest-config.json` file with the auth, browsers and run settings. It runs the specs in `cypress/e2e/examples` with Cypress 16.5.1 on the latest Chrome and Firefox on Windows 11. You do not need to run `npm install` locally, because the tests run on the cloud. The key parts:

<VerifiedTag value="Verified" />

```json title="lambdatest-config.json"
{
  "lambdatest_auth": {
    "username": "<Your LambdaTest username>",
    "access_key": "<Your LambdaTest access key>"
  },
  "browsers": [
    { "browser": "Chrome", "platform": "Windows 11", "versions": ["latest"] },
    { "browser": "Firefox", "platform": "Windows 11", "versions": ["latest"] }
  ],
  "run_settings": {
    "build_name": "Cypress-Cloud sample",
    "parallels": 2,
    "specs": "./cypress/e2e/examples/*.spec.js",
    "npm_dependencies": {
      "cypress": "16.5.1"
    }
  }
}
```

The CLI fills the `<Your LambdaTest username>` and `<Your LambdaTest access key>` placeholders from `LT_USERNAME` and `LT_ACCESS_KEY`, so leave them as they are. For Cypress 10 and newer, the CLI finds `cypress.config.js` on its own, so the file has no `cypress_config_file` key.

:::tip Using your own Cypress project
Run `lambdatest-cypress init` in your project folder to generate a `lambdatest-config.json`, then set the browsers, specs and Cypress version. Do not run it in the sample folder: it replaces the sample's file with placeholder values. See the [Cypress CLI commands](/support/docs/cypress-cli-commands/).
:::

3. Pass the below command to run the test. `--sync=true` makes the CLI wait for the build to finish and print the result.

<VerifiedTag value="Verified" />

```bash
lambdatest-cypress run --sync=true
```

4. Visit the TestMu AI Automation dashboard to view your test results. The CLI also prints a link to view the Cypress test build.

<img loading="lazy" src={require('../assets/images/cypressten/cypress-test-results.webp').default} alt="TestMu AI Automation Dashboard showing a passed Cypress test with command logs and a video of the run" width="1450" height="776" className="doc_img"/>

## Run Your Tests in Parallel
***

Once your first test runs, you can execute multiple Cypress tests at once to cut total run time. Configure parallel execution in either of two ways.

**Using the CLI:** pass the `--parallels` flag with the number of sessions:

<VerifiedTag value="Verified" />

```bash
--parallels <number of parallel sessions>
```

For example, to run your Cypress tests on 5 parallel sessions:

<VerifiedTag value="Verified" />

```bash
lambdatest-cypress run --parallels 5
```

**Using `lambdatest-config.json`:** set the `parallels` key under `run_settings`:

<VerifiedTag value="Verified" />

```json
{
  "run_settings": {
    "parallels": 5
  }
}
```

:::info NOTE
The number of parallel tests running at a time depends on the concurrency plan of your TestMu AI account. If you request more parallel tests than your plan allows, the extra tests are queued and run as running tests finish. For example, on a 5-session plan, running 50 tests runs 5 at a time and queues the other 45.
:::

## Testing Locally Hosted or Privately Hosted Projects
***

To test locally hosted websites on the TestMu AI platform, set up the [TestMu AI tunnel](/docs/testing-locally-hosted-pages/) and run commands using the CLI, or use [UnderPass](/docs/underpass-tunnel-application/), the TestMu AI GUI-based desktop app. Once the TestMu AI tunnel or UnderPass is set up and started, you can use Cypress to test locally hosted websites.

Next, activate the tunnel capability in the `lambdatest-config.json` file under the `tunnel_settings` section as shown below.

<VerifiedTag value="Verified" />

```json 
  "tunnel_settings": {
		"tunnel": true,
		"tunnel_name": "LT_Tunnel"
	}
```

You can provide the name of the **TestMu AI tunnel** as per your requirements.

## Related Cypress Guides
***

Continue with the guides below to generate, configure, and scale your Cypress runs on TestMu AI.

- [Generate Cypress tests with AI coding assistants](/support/docs/cypress-agent-skills/) using Cypress Agent Skills.
- [Reference the Cypress CLI commands](/support/docs/cypress-cli-commands/) for the full lambdatest-cypress command and flag list.
- [Check the supported browsers and OS](/support/docs/supported-browsers-and-os/) to see the versions and platforms you can target.


