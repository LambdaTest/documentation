---
id: smartui-cli-figma-web
title: Getting started with TestMu AI's SmartUI Figma-Web CLI
sidebar_label: Figma-Web CLI
description: In this documentation, learn how to compare your figma designs to live production websites and web applications.
keywords:
  - Visual Regression
  - Visual Regression Testing Guide
  - Visual Regression Test Automation
  - Visual Regression Automation Testing
  - Running Visual Regression Tests
  - Visual Regression Testing Online
  - Run Visual Regression
  - Visual Regression Run Specific Test
  - Visual Regression Testing Environment
  - How to Run Visual Regression Tests

url: https://www.testmuai.com/support/docs/smartui-cli/
slug: smartui-cli-figma-web/
canonical: https://www.testmuai.com/support/docs/smartui-cli-figma-web/

---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import NewTag from '../src/component/newTag';
import CodeBlock from '@theme/CodeBlock';
import {YOUR_LAMBDATEST_USERNAME, YOUR_LAMBDATEST_ACCESS_KEY} from "@site/src/component/keys";
import VerifiedTag from '@site/src/component/verifiedTag';

---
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
      "@id": "https://www.testmuai.com/support/docs/smartui-cli-figma-web/"
    },
    "headline": "Getting started with TestMu AI's SmartUI Figma-Web CLI",
    "description": "In this documentation, learn how to compare your figma designs to live production websites and web applications.",
    "url": "https://www.testmuai.com/support/docs/smartui-cli-figma-web/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "SmartUI",
    "keywords": [
      "Visual Regression",
      "Visual Regression Testing Guide",
      "Visual Regression Test Automation"
    ],
    "proficiencyLevel": "Beginner",
    "dependencies": "Basic understanding of Command Line Interface is required.; Basic understanding of Figma file structuring is required.; Login to TestMu AI SmartUI with your credentials.; Ensure you are using @lambdatest/smartui-cli version 4.1.43 or higher.",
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
        "name": "Install required NPM modules for TestMu AI SmartUI CLI globally or in your project",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "npm install -g @lambdatest/smartui-cli"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Step 1: Install the Dependencies",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "npm install @lambdatest/smartui-cli"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Step 2: Create the design configuration file",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "smartui config:create-figma-web designs.json"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 4",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": ">Note:  Unlike vanilla Figma CLI, designs.json includes browser parameters and auto-fetches viewports of Figma frames for efficient comparison.\n\n### **Step 3:** Configure your Project Token and Figma Token\n\n1. Setup your project token shown in the **SmartUI** app after creating your project.\n\n<Tabs className='docs__val' groupId='language'>\n<TabItem value='MacOS/Linux' label='MacOS/Linux' default>\n\n```bash\nexport PROJECT_TOKEN=\"123456#1234abcd-****-****-****-************\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Step 3: Configure your Project Token and Figma Token",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "set PROJECT_TOKEN=123456#1234abcd-****-****-****-************"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Step 3: Configure your Project Token and Figma Token",
        "codeSampleType": "code snippet",
        "programmingLanguage": "PowerShell",
        "text": "$env:PROJECT_TOKEN=\"123456#1234abcd-****-****-****-************\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 7",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "export FIGMA_TOKEN=\"figd_****************************************\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 8",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "set FIGMA_TOKEN=figd_****************************************"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 9",
        "codeSampleType": "code snippet",
        "programmingLanguage": "PowerShell",
        "text": "$env:FIGMA_TOKEN=\"figd_****************************************\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Step 4: Configure your TestMu AI Credentials",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "export LT_USERNAME=\"YOUR_USERNAME\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Step 4: Configure your TestMu AI Credentials",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "set LT_USERNAME=YOUR_USERNAME"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Step 4: Configure your TestMu AI Credentials",
        "codeSampleType": "code snippet",
        "programmingLanguage": "PowerShell",
        "text": "$env:LT_USERNAME=\"YOUR_USERNAME\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Step 5: Uploading the Figma files on SmartUI Cloud using CLI",
        "codeSampleType": "code snippet",
        "programmingLanguage": "PowerShell",
        "text": "npx smartui upload-figma-web designs.json"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Working example with actual web comparisons",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "codeRepository": "https://github.com/LambdaTest/smartui-figma-web-cli-sample",
        "text": "git clone https://github.com/LambdaTest/smartui-figma-web-cli-sample\ncd smartui-figma-web-cli-sample"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Install the node modules using the command",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "npm i"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Working example with actual web comparisons",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "export PROJECT_TOKEN=\"123456#1234abcd-****-****-****-************\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Working example with actual web comparisons",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "set PROJECT_TOKEN=123456#1234abcd-****-****-****-************"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 18",
        "codeSampleType": "code snippet",
        "programmingLanguage": "PowerShell",
        "text": "$env:PROJECT_TOKEN=\"123456#1234abcd-****-****-****-************\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 19",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "export FIGMA_TOKEN=\"figd_****************************************\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 20",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "set FIGMA_TOKEN=figd_****************************************"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 21",
        "codeSampleType": "code snippet",
        "programmingLanguage": "PowerShell",
        "text": "$env:FIGMA_TOKEN=\"figd_****************************************\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 22",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "npx smartui upload-figma-web designs.json --buildName=FigmaBaseline2"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 23",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "npx smartui --config web-config.json exec --buildName=web-build -- node figma-web-local.js"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Best Practices",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   npx smartui upload-figma-web designs.json --buildName \"v1.0.0\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Figma-uploaded screenshots automatically have .png appended (e.g., homepage.png), so your SDK screenshots must match",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "// \u274c Wrong - will not match Figma screenshot\nsmartuiSnapshot(driver, \"homepage\");\n\n// \u2705 Correct - matches Figma screenshot name\nsmartuiSnapshot(driver, \"homepage.png\");"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 26",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Java",
        "text": "// Java\nSmartUISnapshot.smartuiSnapshot(driver, \"homepage.png\");"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 27",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "// JavaScript\nawait smartuiSnapshot(page, \"homepage.png\");"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 28",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "// JavaScript\ncy.smartuiSnapshot(\"homepage.png\");"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 29",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JSON",
        "text": "{\n  \"figma\": {\n    \"configs\": [\n      {\n        \"figma_file_token\": \"abc12345\",\n        \"figma_ids\": [\"id-1\", \"id-2\"],\n        \"screenshot_names\": [\"homepage.png\", \"about.png\"]  // Include .png extension\n      }\n    ]\n  }\n}"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Figma-uploaded screenshots automatically have .png appended (e.g., homepage.png), so your SDK screenshots must match",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "// \u274c Wrong - will not match Figma screenshot\nsmartuiSnapshot(driver, \"homepage\");\n\n// \u2705 Correct - matches Figma screenshot name\nsmartuiSnapshot(driver, \"homepage.png\");"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Screenshot Naming for SDK Comparisons",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Java",
        "text": "// Java\nSmartUISnapshot.smartuiSnapshot(driver, \"homepage.png\");"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Screenshot Naming for SDK Comparisons",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "// JavaScript\nawait smartuiSnapshot(page, \"homepage.png\");"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 33",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "// JavaScript\ncy.smartuiSnapshot(\"homepage.png\");"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 34",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JSON",
        "text": "{\n  \"figma\": {\n    \"configs\": [\n      {\n        \"figma_file_token\": \"abc12345\",\n        \"figma_ids\": [\"id-1\", \"id-2\"],\n        \"screenshot_names\": [\"homepage.png\", \"about.png\"]  // Include .png extension\n      }\n    ]\n  }\n}"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Troubleshooting",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   echo $FIGMA_TOKEN"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Solutions",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   echo $PROJECT_TOKEN"
      }
    ],
    "dateModified": "2026-09-29T12:00:00+05:30"
  }) }}
/>

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Steps to run your first test",
      "description": "In this documentation, learn how to compare your figma designs to live production websites and web applications.",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Step 1: Install the Dependencies",
          "text": "Install required NPM modules for TestMu AI SmartUI CLI globally or in your project: Global Installation (Recommended): Local Installation:",
          "url": "https://www.testmuai.com/support/docs/smartui-cli-figma-web/#step-1-install-the-dependencies"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Step 2: Create the design configuration file",
          "text": "Once, the designs file will be created, you will be seeing the sample pre-filled configuration in the designs.json file: Note: Unlike vanilla Figma CLI, designs.json includes browser parameters and auto-fetches viewports of Figma frames for efficient comparison.",
          "url": "https://www.testmuai.com/support/docs/smartui-cli-figma-web/#step-2-create-the-design-configuration-file"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Step 3: Configure your Project Token and Figma Token",
          "text": "Setup your project token shown in the SmartUI app after creating your project. Setup your personal access token for Figma to authenticate Figma with SmartUI.",
          "url": "https://www.testmuai.com/support/docs/smartui-cli-figma-web/#step-3-configure-your-project-token-and-figma-token"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Step 4: Configure your TestMu AI Credentials",
          "text": "Please read the following table for more information about the configuration file:",
          "url": "https://www.testmuai.com/support/docs/smartui-cli-figma-web/#step-4-configure-your-testmu-ai-credentials"
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "Step 5: Uploading the Figma files on SmartUI Cloud using CLI",
          "text": "You can now execute tests for Visual Testing for Figma objects using the following options:",
          "url": "https://www.testmuai.com/support/docs/smartui-cli-figma-web/#step-5-uploading-the-figma-files-on-smartui-cloud-using-cli"
        }
      ]
    }
  ]) }}
/>

SmartUI Figma-Web CLI checks whether your live pages match their Figma designs.

With SmartUI Figma-Web CLI, you can seamlessly perform visual regression testing of your Figma designs on SmartUI using your command line, identifying discrepancies between your designs and live websites. This guide will walk you through the process of running successful Figma-Web Visual tests using SmartUI CLI.

## Prerequisites for running SmartUI Figma CLI

- Basic understanding of Command Line Interface is required.
- Basic understanding of Figma file structuring is required.
- Login to [<BrandName /> SmartUI](https://www.testmuai.com/login/?redirectTo=https://smartui.lambdatest.com/) with your credentials.
- Ensure you are using `@lambdatest/smartui-cli` version 4.1.43 or higher. The `auto_detect_height` option needs version 4.1.92 or higher.

:::note
If you face any problems executing tests with SmartUI-CLI `versions >= v4.x.x`, upgrade your Node.js version to `v20.3` or above.
:::

The following steps will guide you in running your visual tests for Figma files on <BrandName /> platform using SmartUI CLI.

## Understanding Figma Tokens

| Token                | Where It’s Used | Description                                                                 |
|----------------------|------------------|-----------------------------------------------------------------------------|
| `FIGMA_TOKEN`        | Env Variable     | Your Figma **Personal Access Token** to authenticate with the Figma API    |
| `figma_file_token`   | `designs.json`   | Figma **file ID**, extracted from the Figma file URL                       |
| `figma_ids`          | `designs.json`   | List of **frame or node IDs** you want to compare visually                 |

> Example Figma URL:
> `https://www.figma.com/file/abc12345/file-name?node-id=2417-58969`
> - `figma_file_token`: `abc12345`
> - `figma_ids`: `2417-58969`

---

## Create a SmartUI CLI Project

The first step is to create a project with the application in which we will combine all your builds run on the project. To create a SmartUI Project, follow these steps:

1. Go to [Projects page](https://www.testmuai.com/login/?redirectTo=https://smartui.lambdatest.com/)
2. Click on the `new project` button
3. Select the platform as <b>CLI</b> for executing your `CLI` tests.
4. Add name of the project, approvers for the changes found, tags for any filter or easy navigation.
5. Click on the **Submit**.

## Steps to run your first test

### **Step 1**: Install the Dependencies

Install required NPM modules for `TestMu AI SmartUI CLI` globally or in your project:

**Global Installation (Recommended):**

<VerifiedTag value="Verified" />

```bash
npm install -g @lambdatest/smartui-cli
```

**Local Installation:**

<VerifiedTag value="Verified" />

```bash
npm install @lambdatest/smartui-cli
```

### **Step 2:** Create the design configuration file

<VerifiedTag value="Verified" />

```
smartui config:create-figma-web designs.json
```
Once, the `designs` file will be created, you will be seeing the sample pre-filled configuration in the `designs.json` file:

<VerifiedTag value="Verified" />

```json title="/smartui-cli-figma-project/designs.json"
{
  "web": {
    "browsers": [
      "chrome",
      "firefox",
      "safari",
      "edge"
    ]
  },
  "figma": {
    "depth": 2, //Optional. Remove it to capture only figma_ids; each extra level adds more screenshots and Figma API calls
    "configs": [
      {
        "figma_file_token": "<token>",
        "figma_ids": [
          "id-1",
          "id-2"
        ],
        "screenshot_names": [
          "homepage",
          "about"
        ]
      },
      {
        "figma_file_token": "<token>",
        "figma_ids": [
          "id-3",
          "id-4"
        ],
        "screenshot_names": [
          "xyz",
          "abc"
        ]
      }
    ]
  }
}
```

The note after `//` explains `depth`. Delete it before you use the file, because the CLI reads plain JSON.
>Note:  Unlike vanilla Figma CLI, designs.json includes browser parameters and auto-fetches viewports of Figma frames for efficient comparison.

### **Step 3:** Configure your Project Token and Figma Token

1. Setup your project token shown in the **SmartUI** app after creating your project.

<VerifiedTag value="Verified" />

<Tabs className='docs__val' groupId='language'>
<TabItem value='MacOS/Linux' label='MacOS/Linux' default>

```bash
export PROJECT_TOKEN="123456#1234abcd-****-****-****-************"
```

</TabItem>
<TabItem value='Windows' label='Windows - CMD'>

```bash
set PROJECT_TOKEN=123456#1234abcd-****-****-****-************
```

</TabItem>
<TabItem value='PowerShell' label='PowerShell'>

```powershell
$env:PROJECT_TOKEN="123456#1234abcd-****-****-****-************"
```

</TabItem>
</Tabs>

2. Setup your [personal access token for Figma](https://help.figma.com/hc/en-us/articles/8085703771159-Manage-personal-access-tokens) to authenticate Figma with SmartUI.

<VerifiedTag value="Verified" />

<Tabs className='docs__val' groupId='language'>
<TabItem value='MacOS/Linux-1' label='MacOS/Linux' default>

```bash
export FIGMA_TOKEN="figd_****************************************"
```

</TabItem>
<TabItem value="Windows-1" label='Windows - CMD'>

```bash
set FIGMA_TOKEN=figd_****************************************
```

</TabItem>
<TabItem value="PowerShell-1" label='PowerShell'>

```powershell
$env:FIGMA_TOKEN="figd_****************************************"
```

</TabItem>
</Tabs>

### **Step 4:** Configure your <BrandName /> Credentials

<VerifiedTag value="Verified" />

<Tabs className='docs__val' groupId='language'>
<TabItem value='MacOS/Linux-2' label='MacOS/Linux' default>

```bash
export LT_USERNAME="YOUR_USERNAME"
```

</TabItem>
<TabItem value="Windows-2" label='Windows - CMD'>

```bash
set LT_USERNAME=YOUR_USERNAME
```

</TabItem>
<TabItem value="PowerShell-2" label='PowerShell'>

```powershell
$env:LT_USERNAME="YOUR_USERNAME"
```

</TabItem>
</Tabs>

<img loading="lazy" src={require('../assets/images/smart-visual-testing/project-token-primer.webp').default} alt="cmd" width="768" height="373" className='doc_img'/>

#### SmartUI CLI Design Config Options

Please read the following table for more information about the configuration file:

| Config Key     | Description                                                                                                                        | Usage     |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------- | --------- |
| figma_file_token       | File token for your required Figma file. You can use multiple figma files in the same configuration.| Mandatory |
| figma_ids  | Comma separated list of nodes that you care about in the document. If specified, only a subset of the document will be returned corresponding to the nodes listed, their children, and everything between the root node and the listed nodes. | Optional |
| depth (int)    | Optional. Leave it out to capture only the frames listed in `figma_ids`. If you set it above 1, every node down to that depth in the fetched tree also becomes a screenshot: `2` adds the top-level frames, and each extra level adds every child layer inside them. More screenshots means more Figma API requests; see [Figma API usage and rate limits](#figma-api-usage-and-rate-limits). | Optional |
| screenshot_names | Names for the screenshots, in the same order as `figma_ids`. If you set it, give one name for every ID. | Optional |
| screenshot_viewports | Viewport for each frame, in the same order as `figma_ids`: `[width]` or `[width, height]`. If you set it, give one viewport for every ID. Leave it out to use each frame's own size. | Optional |
| auto_detect_height (boolean) | Controls whether the frame height is added to the stored viewport. `true` (default) stores the screenshot as width x frame height. `false` stores it as the width alone, so it matches a full-page web screenshot of the same width. The width comes from `screenshot_viewports`, or from the frame itself if you leave that out. See [Compare tall Figma frames with full-page screenshots](#compare-tall-figma-frames-with-full-page-screenshots). | Optional |

### **Step 5:** Uploading the Figma files on SmartUI Cloud using CLI

You can now execute tests for `Visual Testing for Figma objects` using the following options:

<VerifiedTag value="Verified" />

```powershell
npx smartui upload-figma-web designs.json
```

#### Optional Flags

| Flag | Description |
| ---- | ----------- |
| `--buildName <buildName>` | Assign a custom name to the build. |
| `--markBaseline` | Mark the uploaded Figma screenshots as the baseline. |
| `--fetch-results [filename]` | Wait for the build to finish and write its results to a JSON file. Give a file name, for example `results.json`, or leave it out to write `<build_id>.json`. The file has three parts: `screenshots` (grouped by screenshot name), `build` and `project`, in the same format as the results file described in [Fetch results](/support/docs/smartui-sdk-fetch-results/#step-4-understanding-the-results). Empty fields are left out. The file includes your project token, so do not commit it or share it publicly. |

```powershell
npx smartui upload-figma-web designs.json --buildName "figma-baseline" --markBaseline --fetch-results results.json
```

#### Results file example

This example shows one changed, one approved and one new screenshot. All names, IDs and URLs are made up.

```json title="results.json"
{
  "screenshots": {
    "homepage.png": [
      {
        "screenshot_name": "homepage.png",
        "captured_image": "https://example.com/build-2/homepage-chrome-1920.png",
        "baseline_image": "https://example.com/build-1/homepage-chrome-1920.png",
        "compared_image": "https://example.com/build-2/compared/homepage-chrome-1920.png",
        "browser_name": "chrome",
        "viewport": "1920",
        "mismatch_percentage": 4.76,
        "status": "Changes found"
      }
    ],
    "about.png": [
      {
        "screenshot_name": "about.png",
        "captured_image": "https://example.com/build-2/about-chrome-1920.png",
        "baseline_image": "https://example.com/build-1/about-chrome-1920.png",
        "compared_image": "https://example.com/build-2/compared/about-chrome-1920.png",
        "browser_name": "chrome",
        "viewport": "1920",
        "mismatch_percentage": 0,
        "status": "Approved",
        "approved_by": "system"
      }
    ],
    "pricing.png": [
      {
        "screenshot_name": "pricing.png",
        "captured_image": "https://example.com/build-2/pricing-chrome-1920.png",
        "browser_name": "chrome",
        "viewport": "1920",
        "mismatch_percentage": 0,
        "status": "new-screenshot"
      }
    ]
  },
  "build": {
    "build_id": "00000000-0000-0000-0000-000000000002",
    "build_name": "figma-build-2",
    "baseline": false,
    "build_type": "smartui-cli",
    "build_status_ind": "completed",
    "build_status": "pending-approval",
    "commitId": "abc1234",
    "branch": "main",
    "commitAuthor": "Jane Doe",
    "commitMessage": "Update homepage banner",
    "comparisonStrategy": "strict"
  },
  "project": {
    "project_id": "00000000-0000-0000-0000-000000000001",
    "name": "my-figma-project",
    "username": "janedoe",
    "project_type": "smartui-cli",
    "projectCategory": "web",
    "platform": "cli",
    "project_token": "<your-project-token>"
  }
}
```

- `build_status_ind` says whether the build has finished. `build_status` is the review result.
- A new screenshot has no `baseline_image` or `compared_image`, and its mismatch shows as 0.
- Empty fields are left out.

### Working example with actual web comparisons

1. Please clone the following sample GitHub repo (`https://github.com/LambdaTest/smartui-figma-web-cli-sample`).

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/smartui-figma-web-cli-sample
cd smartui-figma-web-cli-sample
```
2. Install the node modules using the command:

<VerifiedTag value="Verified" />

```bash
npm i
```
3. Configure your project token and Figma token

- Setup your project token shown in the **SmartUI** app after creating your project.

<VerifiedTag value="Verified" />

<Tabs className='docs__val' groupId='language'>
<TabItem value='MacOS/Linux-3' label='MacOS/Linux' default>

```bash
export PROJECT_TOKEN="123456#1234abcd-****-****-****-************"
```

</TabItem>
<TabItem value="Windows-3" label='Windows - CMD'>

```bash
set PROJECT_TOKEN=123456#1234abcd-****-****-****-************
```

</TabItem>
<TabItem value='PowerShell-3' label='PowerShell'>

```powershell
$env:PROJECT_TOKEN="123456#1234abcd-****-****-****-************"
```

</TabItem>
</Tabs>

- Setup your [personal access token for Figma](https://help.figma.com/hc/en-us/articles/8085703771159-Manage-personal-access-tokens) to authenticate Figma with SmartUI.

<VerifiedTag value="Verified" />

<Tabs className='docs__val' groupId='language'>
<TabItem value='MacOS/Linux-4' label='MacOS/Linux' default>

```bash
export FIGMA_TOKEN="figd_****************************************"
```

</TabItem>
<TabItem value="Windows-4" label='Windows - CMD'>

```bash
set FIGMA_TOKEN=figd_****************************************
```

</TabItem>
<TabItem value='PowerShell-4' label='PowerShell'>

```powershell
$env:FIGMA_TOKEN="figd_****************************************"
```

</TabItem>
</Tabs>

4. Create your figma baseline

<VerifiedTag value="Verified" />

```bash
npx smartui upload-figma-web designs.json --buildName=FigmaBaseline2
```
5. Execute your functional test script (Selenium Nodejs in this sample)

<VerifiedTag value="Verified" />

```
npx smartui --config web-config.json exec --buildName=web-build -- node figma-web-local.js
```

>**Points to Consider**
> - The browsers listed in the Figma configuration are used solely to enable comparisons between your designs and their corresponding live webpages.
> - Websites may exhibit browser-specific behaviors. To account for these variations, it is recommended to create distinct designs tailored for each browser, if necessary.

## Compare tall Figma frames with full-page screenshots

A Figma frame of a whole page is often much taller than a browser window, for example 1512 x 5710 px. To compare it with a full-page screenshot of your website, set `auto_detect_height` to `false` for that frame. This option needs `@lambdatest/smartui-cli` version 4.1.92 or higher.

### Why the screenshots do not match by default

SmartUI matches a Figma screenshot to a web screenshot by name, browser, and viewport.

- A Figma frame is stored with the frame height added, `1512x5710`, whether you leave out `screenshot_viewports` or give a width-only viewport, `[1512]`.
- A full-page web screenshot captured with a width-only viewport, `[1512]`, is stored as `1512`.

The two viewports differ, so the web screenshot is not compared with the Figma baseline and shows up as a new screenshot.

### Configuration

Add `auto_detect_height: false` to the entry in `figma.configs`:

```json title="designs.json"
{
  "web": {
    "browsers": ["chrome"]
  },
  "figma": {
    "configs": [
      {
        "figma_file_token": "<token>",
        "figma_ids": ["id-1"],
        "screenshot_names": ["homepage"],
        "auto_detect_height": false
      }
    ]
  }
}
```

To store the screenshot under a different width than the frame's own, add a width-only viewport for each frame, for example `"screenshot_viewports": [[1512]]`.

Capture the website at the same width, without a height, so that SmartUI takes a full-page screenshot:

```json title="web-config.json"
{
  "web": {
    "browsers": ["chrome"],
    "viewports": [[1512]]
  }
}
```

Then upload the Figma baseline and run your tests as shown in [Working example with actual web comparisons](#working-example-with-actual-web-comparisons). In your test, name the screenshot `homepage.png`. SmartUI adds `.png` to Figma screenshot names, so `homepage` in `screenshot_names` is stored as `homepage.png`.

### How the viewport is stored

For a Figma frame of 1512 x 5710 px:

| `screenshot_viewports` | `auto_detect_height` | Stored viewport |
|------------------------|----------------------|-----------------|
| Not set | Not set or `true` | `1512x5710` |
| Not set | `false` | `1512` |
| `[[1512]]` | Not set or `true` | `1512x5710` |
| `[[1512]]` | `false` | `1512` |
| `[[1512, 900]]` | Any | `1512x900` |

:::note
- With `auto_detect_height` set to `false`, SmartUI never adds the frame height. It has no effect when you give both a width and a height.
- `auto_detect_height` is `true` by default.
- The value must be `true` or `false`. Any other value, such as `"no"`, stops the upload with `Invalid figma-web config; Invalid figma config; auto_detect_height must be true/false`.
:::

## Best Practices

<Tabs className='docs__val' groupId='best-practices'>
<TabItem value='build-names' label='Build Names' default>

**Build Names**

<VerifiedTag value="Verified" />

```bash
   npx smartui upload-figma-web designs.json --buildName "v1.0.0"
   ```

</TabItem>
<TabItem value='screenshot-names' label='Screenshot Names' >

**Screenshot Names**

- Good: `homepage-hero`, `login-form`, `dashboard-sidebar`
   - Avoid: `test1`, `screenshot`, `design-1`
   - Ensure `screenshot_names` in your config match the order of `figma_ids`

</TabItem>
<TabItem value='branch-names' label='Screenshot Names for SDK Comparisons' >

**Screenshot Naming for SDK Comparisons**

**Critical**: When comparing Figma designs with live implementations captured via SDKs, add `.png` extension to your SDK screenshot names.

SmartUI adds `.png` to every Figma screenshot name, so `homepage` in `screenshot_names` is stored as `homepage.png`. Your SDK screenshot names must match the stored names:

**In your SDK code:**

<VerifiedTag value="Verified" />

```javascript
// ❌ Wrong - will not match Figma screenshot
smartuiSnapshot(driver, "homepage");

// ✅ Correct - matches Figma screenshot name
smartuiSnapshot(driver, "homepage.png");
```

**Example for different frameworks:**

<VerifiedTag value="Verified" />

<Tabs className='docs__val' groupId='framework'>
<TabItem value='selenium' label='Selenium' default>

<VerifiedTag value="Verified" />

```java
// Java
SmartUISnapshot.smartuiSnapshot(driver, "homepage.png");
```

</TabItem>
<TabItem value='playwright' label='Playwright'>

<VerifiedTag value="Verified" />

```javascript
// JavaScript
await smartuiSnapshot(page, "homepage.png");
```

</TabItem>
<TabItem value='cypress' label='Cypress'>

<VerifiedTag value="Verified" />

```javascript
// JavaScript
cy.smartuiSnapshot("homepage.png");
```

</TabItem>
</Tabs>

**Configuration Example:**

<VerifiedTag value="Verified" />

```json
{
  "figma": {
    "configs": [
      {
        "figma_file_token": "abc12345",
        "figma_ids": ["id-1", "id-2"],
        "screenshot_names": ["homepage", "about"]
      }
    ]
  }
}
```

This ensures that Figma screenshots (e.g., `homepage.png`) match SDK screenshots (e.g., `homepage.png`) in the dashboard.

### Branch Names

### Screenshot Naming for SDK Comparisons

**Critical**: When comparing Figma designs with live implementations captured via SDKs, add `.png` extension to your SDK screenshot names.

SmartUI adds `.png` to every Figma screenshot name, so `homepage` in `screenshot_names` is stored as `homepage.png`. Your SDK screenshot names must match the stored names:

**In your SDK code:**

<VerifiedTag value="Verified" />

```javascript
// ❌ Wrong - will not match Figma screenshot
smartuiSnapshot(driver, "homepage");

// ✅ Correct - matches Figma screenshot name
smartuiSnapshot(driver, "homepage.png");
```

**Example for different frameworks:**

<VerifiedTag value="Verified" />

<Tabs className='docs__val' groupId='framework'>
<TabItem value='selenium-1' label='Selenium' default>

<VerifiedTag value="Verified" />

```java
// Java
SmartUISnapshot.smartuiSnapshot(driver, "homepage.png");
```

</TabItem>
<TabItem value='playwright-1' label='Playwright'>

<VerifiedTag value="Verified" />

```javascript
// JavaScript
await smartuiSnapshot(page, "homepage.png");
```

</TabItem>
<TabItem value='cypress-1' label='Cypress'>

<VerifiedTag value="Verified" />

```javascript
// JavaScript
cy.smartuiSnapshot("homepage.png");
```

</TabItem>
</Tabs>

**Configuration Example:**

<VerifiedTag value="Verified" />

```json
{
  "figma": {
    "configs": [
      {
        "figma_file_token": "abc12345",
        "figma_ids": ["id-1", "id-2"],
        "screenshot_names": ["homepage", "about"]
      }
    ]
  }
}
```

This ensures that Figma screenshots (e.g., `homepage.png`) match SDK screenshots (e.g., `homepage.png`) in the dashboard.

</TabItem>
</Tabs>

## Figma API usage and rate limits

Every upload calls the Figma REST API with your `FIGMA_TOKEN`, and Figma limits how many calls a token can make. When the limit is reached, Figma answers with HTTP 429 and SmartUI cannot fetch your frames.

### Requests one upload makes

For each entry in `figma.configs`, `upload-figma-web` makes:

| Figma API call | How many |
|----------------|----------|
| `GET /v1/files/<file>` | 2 (one to check the token and file before the build is created, one to read the frames) |
| `GET /v1/images/<file>` | 1 for every 10 frames it renders |

For example, a configuration with two files and 25 frames in each makes 2 x (2 + 3) = 10 Figma API calls. The number of frames rendered is the `figma_ids` you list, plus every node that `depth` adds, so a large `depth` value on a big file multiplies the image calls.

### What happens when Figma returns 429

SmartUI does not wait and retry a rate-limited call, so the upload stops at the first 429. What you see depends on which call hit the limit:

- **While checking the token and file**: the command fails with Figma's reason, for example `Figma API rate limit reached for your token. Your file is on the 'starter' plan tier ... and your token's rate-limit bucket is 'low'`.
- **While reading frames or rendering images**: the build has already been created, so the task title still reads `Web Figma images uploaded successfully to SmartUI`, but the printed result is `{"error": "Failed to process Web Figma Screenshots"}` and the build has no Figma screenshots. Treat that output as a failed upload.

### How to stay under the limit

- Leave `depth` out, and list only the frames you compare in `figma_ids`.
- Wait before retrying. Figma's limits reset over minutes, not seconds, so an immediate re-run usually fails again.
- Avoid re-running the Figma upload in every pipeline run when the designs have not changed.
- Use a token that belongs to an Editor seat on a paid Figma plan. Figma puts tokens of View or Collab seats, and files on the free Starter plan, in its lowest rate-limit bucket.
- Check Figma's own [rate limit documentation](https://developers.figma.com/docs/rest-api/rate-limits/) for the current limits of your plan.

## Troubleshooting

<VerifiedTag value="Verified" />

<Tabs className='docs__val' groupId='troubleshooting'>
<TabItem value='verify-figma-token' label='Verify Figma Token' default>

Verify Figma Token

```bash
   echo $FIGMA_TOKEN
   ```
   Ensure the token is valid and has not expired. Generate a new token from [Figma Settings](https://www.figma.com/settings).

</TabItem>
<TabItem value='check-file-token' label='Check File Token' >

Check File Token

- Verify the `figma_file_token` in your `designs.json` matches the file ID from the Figma URL
   - Ensure you have access to the Figma file

</TabItem>
<TabItem value='validate-node-ids' label='Validate Node IDs' >

Validate Node IDs

- Confirm `figma_ids` in your configuration are valid
   - Check that the nodes exist in the Figma file
**Symptoms**:
- Figma screenshots don't match web screenshots
- Comparison shows mismatches even when designs are identical
**Solutions**:

</TabItem>
<TabItem value='figma-rate-limit' label='Figma Rate Limit (429)' >

Figma Rate Limit (429)

- The command fails with `Figma API rate limit reached for your token`, or it reports success but prints `{"error": "Failed to process Web Figma Screenshots"}`
   - Both mean Figma refused a request from your token. See [Figma API usage and rate limits](#figma-api-usage-and-rate-limits) for how many requests an upload makes and how to reduce them

</TabItem>
<TabItem value='check-screenshot-names' label='Check Screenshot Names' >

Check Screenshot Names

- Ensure SDK screenshots include `.png` extension (e.g., `homepage.png`)
   - Verify screenshot names match exactly between Figma config and SDK code
   - Ensure `screenshot_names` array matches the order of `figma_ids`

</TabItem>
<TabItem value='verify-frame-sizes' label='Verify Frame Sizes' >

Verify Frame Sizes

- Ensure frame dimensions are consistent across uploads
   - Check that viewport sizes match between Figma frames and browser captures
   - Use the same browser viewport sizes in both Figma config and SDK config
   - If a full-page web screenshot shows as new instead of being compared with a tall Figma frame, see [Compare tall Figma frames with full-page screenshots](#compare-tall-figma-frames-with-full-page-screenshots)

</TabItem>
<TabItem value='check-build-names' label='Check Build Names' >

Check Build Names

- Give the Figma upload and the SDK run different `--buildName` values. The same name adds the screenshots to one build
   - Verify builds are in the same project

</TabItem>
<TabItem value='browser-specific-issues' label='Browser-Specific Issues' >

Browser-Specific Issues

- Different browsers may render differently
   - Consider creating browser-specific Figma designs if needed
   - Ensure browser list in Figma config matches browsers used in SDK tests
**Symptoms**:
- "Invalid project token" error
- Uploads fail with authentication errors
**Solutions**:

</TabItem>
<TabItem value='verify-project-token' label='Verify Project Token' >

Verify Project Token

```bash
   echo $PROJECT_TOKEN
   ```
   Ensure the token is set correctly and matches your SmartUI project.

</TabItem>
<TabItem value='check-project-type' label='Check Project Type' >

Check Project Type

- Ensure project is created as **CLI** type
   - Verify project exists in SmartUI dashboard
If you encounter issues not covered here:
- Review the [Comprehensive Troubleshooting Guide](/support/docs/smartui-troubleshooting-guide) for detailed solutions
- Check [Figma CLI Documentation](/support/docs/smartui-cli-figma) for basic Figma workflows
- Visit [<BrandName /> Support](https://www.testmuai.com/support/docs/) for additional resources
- Contact support at support@testmuai.com or use [24/7 Chat Support](https://www.testmuai.com/support/docs/)

</TabItem>
</Tabs>


## Additional Resources

- [Comprehensive Troubleshooting Guide](/support/docs/smartui-troubleshooting-guide)
- [Figma CLI Documentation](/support/docs/smartui-cli-figma)
- [Figma-App CLI Documentation](/support/docs/smartui-cli-figma-app)
- [Baseline Management](/support/docs/smartui-baseline-management)
- [Running Your First Project](/support/docs/smartui-running-your-first-project)
- [SmartUI API Documentation](https://www.testmuai.com/support/api-doc/)

### View SmartUI Results

You can see the SmartUI dashboard to view the results. This will help you identify the Mismatches from the existing `Baseline` build and do the required visual testing.

<img loading="lazy" src={require('../assets/images/smart-visual-testing/smartui-sdk-results-primer.webp').default} alt="cmd" width="768" height="373" className='doc_img'/>

<nav aria-label='breadcrumbs'>
  <ul className='breadcrumbs'>
    <li className='breadcrumbs__item'>
      <a className='breadcrumbs__link' target="_self" href={BRAND_URL}>
        Home
      </a>
    </li>
    <li className='breadcrumbs__item'>
      <a className='breadcrumbs__link' target="_self" href={`${BRAND_URL}/support/docs/`}>
        Support
      </a>
    </li>
    <li className='breadcrumbs__item breadcrumbs__item--active'>
      <span className='breadcrumbs__link'> SmartUI Figma-Web CLI </span>
    </li>
  </ul>
</nav>
