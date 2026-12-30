---
id: smartui-k6-setup
title: Getting started with SmartUI using K6
sidebar_label: K6
description: In this documentation, learn how to perform Visual Regression testing with K6 on the TestMu AI Automation Cloud across 40+ browser versions.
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

url: https://www.testmuai.com/support/docs/smartui-k6-setup/
site_name: TestMu AI
slug: smartui-k6-setup/
canonical: https://www.testmuai.com/support/docs/smartui-k6-setup/

---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import NewTag from '../src/component/newTag';
import CodeBlock from '@theme/CodeBlock';
import {YOUR_LAMBDATEST_USERNAME, YOUR_LAMBDATEST_ACCESS_KEY} from "@site/src/component/keys";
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
      "@id": "https://www.testmuai.com/support/docs/smartui-k6-setup/"
    },
    "headline": "Getting started with SmartUI using K6",
    "description": "In this documentation, learn how to perform Visual Regression testing with K6 on the TestMu AI Automation Cloud across 40+ browser versions.",
    "url": "https://www.testmuai.com/support/docs/smartui-k6-setup/",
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
    "dependencies": "Basic understanding of K6 is required.; Go to SmartUI and login along with your credentials.; Copy LT_USERNAME and LT_ACCESS_KEY credentials from Access Key button on the top right of the dashboard..",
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
        "name": "Prerequisites for running SmartUI with K6",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "export LT_USERNAME=\"YOUR_USERNAME\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Prerequisites for running SmartUI with K6",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "set LT_USERNAME=YOUR_USERNAME"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Prerequisites for running SmartUI with K6",
        "codeSampleType": "code snippet",
        "programmingLanguage": "PowerShell",
        "text": "$env:LT_USERNAME=YOUR_USERNAME\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Clone the sample GitHub repository",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "codeRepository": "https://github.com/LambdaTest/smartui-k6-sample",
        "text": "git clone https://github.com/LambdaTest/smartui-k6-sample\ncd smartui-k6-sample"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Install the required dependencies",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "npm install @lambdatest/smartui-cli @lambdatest/k6-driver"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Install k6 by referring to the installation guide https://k6.io/docs/get-started/installation/",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "brew install k6"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Step 2: Configure your test with K6 Desired Capabilities",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "winget install k6"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 8",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "export LT_USERNAME=\"YOUR_LAMBDATEST_USERNAME\"\nexport LT_ACCESS_KEY=\"YOUR_LAMBDATEST_ACCESS_KEY\"\nexport PROJECT_TOKEN=\"YOUR_PROJECT_TOKEN\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 9",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "set LT_USERNAME=YOUR_LAMBDATEST_USERNAME\nset LT_ACCESS_KEY=YOUR_LAMBDATEST_ACCESS_KEY\n"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 10",
        "codeSampleType": "code snippet",
        "programmingLanguage": "PowerShell",
        "text": "$env:LT_USERNAME=\"YOUR_LAMBDATEST_USERNAME\"\n$env:LT_ACCESS_KEY=\"YOUR_LAMBDATEST_ACCESS_KEY\"\n$env:PROJECT_TOKEN=\"YOUR_PROJECT_TOKEN\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Create and configure SmartUI config file",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "npx smartui config:create smartui-web.json"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 12",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "\n### **Step 3:** Executing the SmartUI Test Suite\n\nExecute the test using the following command:\n\n```bash\nnpx smartui exec k6 run test.js"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Best Practices",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "const response1 = http.get('https://example.com');\nsmartuiSnapshot(response1, \"HomePage-Header\");\n\nconst response2 = http.get('https://example.com/products');\nsmartuiSnapshot(response2, \"ProductPage-MainContent\");"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 14",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "import { sleep, check } from 'k6';\nimport http from 'k6/http';\nimport { smartuiSnapshot } from '@lambdatest/k6-driver';\n\nconst response = http.get('https://example.com');\ncheck(response, {\n  'status is 200': (r) => r.status === 200,\n});\nsleep(2); // Wait for dynamic content\nsmartuiSnapshot(response, \"Page-Loaded\");"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Verify PROJECT_TOKEN is set correctly",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   echo $PROJECT_TOKEN"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Ensure you're using the SmartUI CLI wrapper",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   npx smartui exec k6 run test.js"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Add explicit waits before screenshots",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "   import { sleep } from 'k6';\n   import http from 'k6/http';\n   import { smartuiSnapshot } from '@lambdatest/k6-driver';\n   \n   const response = http.get('https://example.com');\n   sleep(2); // Wait for content to load\n   smartuiSnapshot(response, 'Screenshot-Name');"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Check response status before taking screenshot",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "   import { check } from 'k6';\n   \n   const response = http.get('https://example.com');\n   check(response, {\n     'status is 200': (r) => r.status === 200,\n   });\n   smartuiSnapshot(response, 'Screenshot-Name');"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Install required dependencies",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   npm install @lambdatest/smartui-cli @lambdatest/k6-driver"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Set PROJECT_TOKEN environment variable",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   export PROJECT_TOKEN=\"YOUR_PROJECT_TOKEN\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Verify K6 is installed",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   k6 version"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Run tests using the SmartUI CLI wrapper",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   npx smartui exec k6 run test.js"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Check screenshot status in response",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "   if (screenshot.screenshotStatus !== \"Approved\") {\n       // Handle non-approved status\n   }"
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
      "name": "Getting started with SmartUI using K6",
      "description": "In this documentation, learn how to perform Visual Regression testing with K6 on the TestMu AI Automation Cloud across 40+ browser versions.",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Step 1: Create a SmartUI Project",
          "text": "The first step is to create a project with the application in which we will combine all your builds run on the project. To create a SmartUI Project, follow these steps: Go to Projects page Click on the new project button Select the platform as Web for executing your K6 tests. Add name of the project, approvers for the changes found, tags for any filter or easy navigation. Click on the Submit. -->",
          "url": "https://www.testmuai.com/support/docs/smartui-k6-setup/#step-1-create-a-smartui-project"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Step 2: Configure your test with K6 Desired Capabilities",
          "text": "Once you have created a SmartUI Project, you can generate screenshots by running automation scripts. Follow the below steps to successfully generate screenshots - Clone the sample GitHub repository: Install the required dependencies: Install k6 by referring to the installation guide https://k6.io/docs/get-started/installation/: Set up the TestMu AI credentials by using the commands below in the terminal. The account details are available on your TestMu AI Profile page. Create and configure SmartUI config file: Add the SmartUI snapshot function to your test file. Create or edit test.js:",
          "url": "https://www.testmuai.com/support/docs/smartui-k6-setup/#step-2-configure-your-test-with-k6-desired-capabilities"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Step 3: Executing the SmartUI Test Suite",
          "text": "Execute the test using the following command: You can check the executed builds over at TestMu AI SmartUI.",
          "url": "https://www.testmuai.com/support/docs/smartui-k6-setup/#step-3-executing-the-smartui-test-suite"
        }
      ]
    }
  ]) }}
/>

---


import BrandName, { BRAND_URL } from '@site/src/component/BrandName';

This guide runs a K6 browser test that takes SmartUI screenshots. You create a SmartUI project, set its name in the K6 capabilities, and run the script.

## Prerequisites for running SmartUI with K6

- Basic understanding of K6 is required.
- Go to [SmartUI](https://www.testmuai.com/login/?redirectTo=https://smartui.lambdatest.com/) and login along with your credentials.
- Copy `LT_USERNAME` and `LT_ACCESS_KEY` credentials from `Access Key` button on the top right of the dashboard.

<VerifiedTag value="Verified" />

<Tabs className='docs__val' groupId='language'>
<TabItem value='MacOS/Linux' label='MacOS/Linux' default>

```bash
export LT_USERNAME="YOUR_USERNAME"
```

</TabItem>
<TabItem value='Windows' label='Windows - CMD'>

```bash
set LT_USERNAME=YOUR_USERNAME
```

</TabItem>
<TabItem value='PowerShell' label='PowerShell'>

```powershell
$env:LT_USERNAME="YOUR_USERNAME"
```

</TabItem>
</Tabs>

The following steps will guide you in running your first Visual Regression test on <BrandName /> platform -

## **Step 1:** Create a SmartUI Project

The first step is to create a project with the application in which we will combine all your **builds** run on the project.
To create a SmartUI Project, follow these steps:

1. Go to [Projects page](https://www.testmuai.com/login/?redirectTo=https://smartui.lambdatest.com/)
2. Click on the `new project` button
3. Select the platform as <b>Web</b> for executing your `K6` tests.
4. Add name of the project, approvers for the changes found, tags for any filter or easy navigation.
5. Click on the **Submit**.

<!-- <img loading="lazy" src={require('../assets/images/uploads/smart-ui-1.webp').default} alt="cmd" width="768" height="373" className='doc_img'/> -->

## **Step 2:** Configure your test with K6 Desired Capabilities

Once you have created a SmartUI Project, you can generate screenshots by running automation scripts. Follow the below steps to successfully generate screenshots -

1. Clone the sample GitHub repository:

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/smartui-k6-sample
cd smartui-k6-sample
```

2. Install **k6 v0.44 or v0.45** from the [k6 releases page](https://github.com/grafana/k6/releases). The sample imports `chromium` from `k6/experimental/browser`, and k6 v0.46 removed that import. The latest version from a package manager cannot run the sample.

3. Set up the <BrandName /> credentials by using the commands below in the terminal. The account details are available on your [<BrandName /> Profile](https://www.testmuai.com/login/?redirectTo=https://accounts.lambdatest.com/details/profile) page.

<VerifiedTag value="Verified" />

<Tabs className='docs__val' groupId='language'>
<TabItem value='MacOS/Linux' label='MacOS/Linux' default>

```bash
export LT_USERNAME="YOUR_LAMBDATEST_USERNAME"
export LT_ACCESS_KEY="YOUR_LAMBDATEST_ACCESS_KEY"

```

</TabItem>
<TabItem value='Windows' label='Windows - CMD'>

```bash
set LT_USERNAME=YOUR_LAMBDATEST_USERNAME
set LT_ACCESS_KEY=YOUR_LAMBDATEST_ACCESS_KEY
```

</TabItem>
<TabItem value='PowerShell' label='PowerShell'>

```powershell
$env:LT_USERNAME="YOUR_LAMBDATEST_USERNAME"
$env:LT_ACCESS_KEY="YOUR_LAMBDATEST_ACCESS_KEY"

```

</TabItem>
</Tabs>

4. Open `k6-smartui.js` and set `smartUIProjectName` to the name of your SmartUI project:

<VerifiedTag value="Verified" />

```javascript title="k6-smartui.js"
const capabilities = {
  "browserName": "Chrome",
  "browserVersion": "latest",
  "LT:Options": {
    "platform": "MacOS Ventura",
    "build": "K6 Build",
    "name": "K6 SmartUI test",
    "user": __ENV.LT_USERNAME,
    "accessKey": __ENV.LT_ACCESS_KEY,
    "smartUIProjectName": "YOUR_SMARTUI_PROJECT_NAME",
  },
};
```

5. Take a screenshot at each point you want to compare. The sample does this with a small function:

<VerifiedTag value="Verified" />

```javascript title="k6-smartui.js"
async function captureSmartUIScreenshot(page, screenshotName) {
  await page.evaluate(_ => {}, `lambdatest_action: ${JSON.stringify({ action: "smartui.takeScreenshot", arguments: { screenshotName: screenshotName } })}`);
}

// In your test, after the page has loaded
await captureSmartUIScreenshot(page, "Homepage");
```

## **Step 3:** Executing the SmartUI Test Suite

Execute the test using the following command:

<VerifiedTag value="Verified" />

```bash
K6_BROWSER_ENABLED=true k6 run k6-smartui.js
```

  - On Windows, run `set K6_BROWSER_ENABLED=true` first, then `k6 run k6-smartui.js`.
  - You can check the executed builds over at [<BrandName /> SmartUI](https://www.testmuai.com/login/?redirectTo=https://smartui.lambdatest.com/).

## Best Practices

<VerifiedTag value="Verified" />

<Tabs className='docs__val' groupId='best-practices'>
<TabItem value='screenshot-naming' label='Screenshot Naming' default>

**Screenshot Naming**

- Use descriptive, consistent names for screenshots
- Include page/component name in screenshot names
- Avoid special characters that might cause issues
- Use consistent naming conventions across your test suite

**Example:**
```javascript
await page.goto('https://example.com');
await captureSmartUIScreenshot(page, "HomePage-Header");

await page.goto('https://example.com/products');
await captureSmartUIScreenshot(page, "ProductPage-MainContent");
```

</TabItem>
<TabItem value='wait-for-page-load' label='Wait for Page Load'>

**Wait for Page Load**

- Always wait for pages to fully load before taking screenshots
- Use `page.waitForTimeout()` to wait for a fixed time
- Consider adding delays for lazy-loaded content

**Example:**
```javascript
await page.goto('https://example.com');
await page.waitForTimeout(2000); // Wait for dynamic content
await captureSmartUIScreenshot(page, "Page-Loaded");
```

</TabItem>
<TabItem value='handle-dynamic-content' label='Handle Dynamic Content'>

**Handle Dynamic Content**

- Ignore or select areas of the page. See [Handling Dynamic Data with DOM Configuration](/support/docs/html-dom-smartui-options/)
- Document why elements are ignored for future reference

</TabItem>
<TabItem value='configuration-management' label='Configuration Management'>

**Configuration Management**

- Keep SmartUI configuration in version control
- Use environment variables for sensitive data
- Document custom configuration choices

</TabItem>
<TabItem value='test-organization' label='Test Organization'>

**Test Organization**

- Group related screenshots in the same build
- Use meaningful build names
- Run tests in consistent environments

</TabItem>
</Tabs>

## Troubleshooting

<VerifiedTag value="Verified" />

<Tabs className='docs__val' groupId='troubleshooting'>
<TabItem value='screenshots-not-appearing-in-dashboard' label='Screenshots Not Appearing in Dashboard' default>

**Issue: Screenshots Not Appearing in Dashboard**

**Symptoms**: Tests run successfully but no screenshots appear in SmartUI dashboard

**Possible Causes**:

- Project name mismatch
- Network connectivity issues
- K6 browser not enabled

**Solutions**:
1. Check that `smartUIProjectName` matches the name of your SmartUI project exactly (case-sensitive)
2. Check that `LT_USERNAME` and `LT_ACCESS_KEY` are set in the same terminal
3. Set `K6_BROWSER_ENABLED=true` when you run k6
4. Check network connectivity to <BrandName /> servers

5. Review test execution logs for error messages

</TabItem>
<TabItem value='project-not-found-error' label='Project Not Found Error'>

**Issue: Project Not Found" Error**

**Symptoms**: Error message indicating project cannot be found

**Possible Causes**:
- Wrong value in `smartUIProjectName`
- Project deleted or renamed
- Credentials of another account

**Solutions**:
1. Verify project exists in SmartUI dashboard
2. Copy the project name from the dashboard into `smartUIProjectName`
3. Check that `LT_USERNAME` and `LT_ACCESS_KEY` belong to the account that owns the project

</TabItem>
<TabItem value='screenshots-show-blank-or-incorrect-content' label='Screenshots Show Blank or Incorrect Content'>

**Issue: Screenshots Show Blank or Incorrect Content**

**Symptoms**: Screenshots captured but show blank pages or incorrect content

**Possible Causes**:
- Page not fully loaded
- JavaScript not executed
- Viewport size issues
- Timing issues

**Solutions**:
1. Wait before the screenshot:
   ```javascript
   await page.goto('https://example.com');
   await page.waitForTimeout(2000); // Wait for content to load
   await captureSmartUIScreenshot(page, 'Screenshot-Name');
   ```

2. Check the video of the session in the Automation dashboard to see what the page showed

3. Check the browser and platform in the capabilities

</TabItem>
<TabItem value='k6-browser-not-enabled' label='K6 Browser Module Error'>

**Issue: k6 Cannot Load the Browser Module**

**Symptoms**: k6 stops with an error about `k6/experimental/browser` or `chromium`

**Possible Causes**:
- The k6 version is v0.46 or later
- `K6_BROWSER_ENABLED` is not set

**Solutions**:


1. Check the k6 version. The sample needs v0.44 or v0.45:
   ```bash
   k6 version
   ```

2. Turn on the browser module when you run the test:
   ```bash
   K6_BROWSER_ENABLED=true k6 run k6-smartui.js
   ```

</TabItem>
<TabItem value='screenshot-status-not-approved' label='Screenshot Status Not Approved'>

**Issue: Screenshot Status Not Approved**

**Symptoms**: Screenshots appear but status is not Approved"

**Possible Causes**:
- Screenshot comparison failed
- Baseline doesn't exist
- Mismatch threshold exceeded

**Solutions**:
1. Check screenshot status in response:
   ```javascript
   if (screenshot.screenshotStatus !== "Approved") {
       // Handle non-approved status
   }
   ```

2. Review comparison results in SmartUI dashboard
3. Verify baseline exists and is correct
4. Adjust pixel threshold if needed

</TabItem>
<TabItem value='screenshot-names-not-matching-baseline' label='Screenshot Names Not Matching Baseline'>

**Issue: Screenshot Names Not Matching Baseline**

**Symptoms**: Screenshots appear as New" instead of comparing with baseline

**Possible Causes**:
- Screenshot name changed
- Baseline doesn't exist
- Name contains special characters

**Solutions**:
1. Ensure screenshot names are consistent across test runs
2. Verify baseline exists in project
3. Avoid special characters in screenshot names
4. Check for case sensitivity issues

**Getting Help**

If you encounter issues not covered here:

- Review the [Comprehensive Troubleshooting Guide](/support/docs/smartui-troubleshooting-guide) for detailed solutions
- Check [SmartUI Configuration Options](/support/docs/smartui-sdk-config-options) documentation
- See [Handling Dynamic Data](/support/docs/smartui-handle-dynamic-data) for dynamic content issues
- Visit [K6 Browser Testing Documentation](/support/docs/k6-browser-testing/) for K6-specific issues
- Visit [<BrandName /> Support](https://www.testmuai.com/support/docs/) for additional resources
- Contact support at support@testmuai.com or use [24/7 Chat Support](https://www.testmuai.com/support/docs/)

</TabItem>
</Tabs>


## Additional Resources

- [Comprehensive Troubleshooting Guide](/support/docs/smartui-troubleshooting-guide)
- [SmartUI Configuration Options](/support/docs/smartui-sdk-config-options)
- [Handling Dynamic Data](/support/docs/smartui-handle-dynamic-data)
- [Handling Lazy Loading](/support/docs/smartui-handle-lazy-loading)
- [Baseline Management](/support/docs/smartui-baseline-management)
- [Running Your First Project](/support/docs/smartui-running-your-first-project)
- [K6 Browser Testing Documentation](/support/docs/k6-browser-testing/)
- [SmartUI API Documentation](https://www.testmuai.com/support/api-doc/)

For additional information about K6 framework please explore the documentation [here](/support/docs/k6-browser-testing/)

## Advanced Options for Screenshot Comparison

**Build Configuration** - If you have multiple screenshots running the same test suite and want to run the comparison for the same test suite, want to add a build as a baseline from your test suite or need to access more SmartUI Build Config Options, click [here](/support/docs/smart-ui-build-options/).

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
      <span className='breadcrumbs__link'> SmartUI K6 Setup </span>
    </li>
  </ul>
</nav>

## Advanced Options for Screenshot Comparison

**Build Configuration** - If you have multiple screenshots running the same test suite and want to run the comparison for the same test suite, want to add a build as a baseline from your test suite or need to access more SmartUI Build Config Options, click [here](/support/docs/smart-ui-build-options/).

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
      <span className='breadcrumbs__link'> SmartUI K6 Setup </span>
    </li>
  </ul>
</nav>
