---
id: parallel-playwright-test
title: Run Playwright Tests in Parallel on TestMu AI
hide_title: true
sidebar_label: Parallel Testing
description: Here you can learn how to run parallel tests with Playwright across multiple browser versions on the TestMu AI automation platform.
keywords:
 -  playwright testing
  - playwright e2e testing 
  - playwright mobile testing
  - playwright testing tool
  - playwright testing on testmu ai
  - playwright testing testmu ai
  - playwright parallel tests
  - parallel testing with playwright
  
url: https://www.testmuai.com/support/docs/parallel-testing-with-playwright/
site_name: TestMu AI
slug: parallel-testing-with-playwright/
canonical: https://www.testmuai.com/support/docs/parallel-testing-with-playwright/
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
      "@id": "https://www.testmuai.com/support/docs/parallel-testing-with-playwright/"
    },
    "headline": "Run Playwright Tests in Parallel on TestMu AI",
    "description": "Here you can learn how to run parallel tests with Playwright across multiple browser versions on the TestMu AI automation platform.",
    "url": "https://www.testmuai.com/support/docs/parallel-testing-with-playwright/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Documentation",
    "keywords": [
      "playwright testing",
      "playwright e2e testing",
      "playwright mobile testing"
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
        "name": "Parallel Testing With Playwright",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "codeRepository": "https://github.com/LambdaTest/playwright-sample",
        "text": "git clone https://github.com/LambdaTest/playwright-sample.git\ncd playwright-sample"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Parallel Testing With Playwright",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "const { chromium } = require('playwright')\nconst { expect } = require('@playwright/test')\nconst playwrightClientVersion = require('child_process').execSync('npx playwright --version').toString().trim().split(' ')[1];\n\nconst parallelTests = async (capability) => {\n  console.log('Initialising test:: ', capability['LT:Options']['name'])\n\n  const browser = await chromium.connect({\n    wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capability))}`\n  })\n\n  const page = await browser.newPage()\n\n  await page.goto('https://duckduckgo.com')\n\n  const element = await page.locator(\"[name=\\\"q\\\"]\")\n  await element.click()\n  await element.type('LambdaTest')\n  await element.press('Enter')\n  const title = await page.title()\n\n  try {\n    expect(title).toEqual('LambdaTest at DuckDuckGo')\n    // Mark the test as completed or failed\n    await page.evaluate(_ => {}, `lambdatest_action: ${JSON.stringify({ action: 'setTestStatus', arguments: { status: 'passed', remark: 'Title matched' } })}`)\n  } catch {\n    await page.evaluate(_ => {}, `lambdatest_action: ${JSON.stringify({ action: 'setTestStatus', arguments: { status: 'failed', remark: 'Title not matched' } })}`)\n  }\n\n  await browser.close()\n}\n\n// Capabilities array with the respective configuration for the parallel tests\nconst capabilities = [\n  {\n    'browserName': 'Chrome', // Browsers allowed: `Chrome`, `MicrosoftEdge`, `pw-chromium`, `pw-firefox` and `pw-webkit`\n    'browserVersion': 'latest',\n    'LT:Options': {\n      'playwrightClientVersion': playwrightClientVersion,\n      'platform': 'Windows 10',\n      'build': 'Playwright Sample Build',\n      'name': 'Playwright Sample Test on Windows 10 - Chrome',\n      'user': process.env.LT_USERNAME,\n      'accessKey': process.env.LT_ACCESS_KEY,\n      'network': true,\n      'video': true,\n      'console': true\n    }\n  },\n  {\n    'browserName': 'MicrosoftEdge',\n    'browserVersion': 'latest',\n    'LT:Options': {\n      'playwrightClientVersion': playwrightClientVersion,\n      'platform': 'macOS Ventura',\n      'build': 'Playwright Sample Build',\n      'name': 'Playwright Sample Test on macOS Ventura - MicrosoftEdge',\n      'user': process.env.LT_USERNAME,\n      'accessKey': process.env.LT_ACCESS_KEY,\n      'network': true,\n      'video': true,\n      'console': true\n    }\n  },\n  {\n    'browserName': 'Chrome',\n    'browserVersion': 'latest',\n    'LT:Options': {\n      'playwrightClientVersion': playwrightClientVersion,\n      'platform': 'macOS Sonoma',\n      'build': 'Playwright Sample Build',\n      'name': 'Playwright Sample Test on macOS Sonoma - Chrome',\n      'user': process.env.LT_USERNAME,\n      'accessKey': process.env.LT_ACCESS_KEY,\n      'network': true,\n      'video': true,\n      'console': true\n    }\n  }]\n\ncapabilities.forEach(async (capability) => {\n  await parallelTests(capability)\n})"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 3",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "node playwright-parallel.js"
      }
    ],
    "dateModified": "2026-09-09T19:13:32+05:30"
  }) }}
/>

# Parallel Testing With Playwright
* * *

<BrandName /> allows you to perform parallel testing with Playwright across real browsers and OS to run your End-to-End (E2E) testing at scale and automate several test cases simultaneously. You can run one test case across various browsers, or you can run multiple test case scenarios in the same browser with different browser versions.


Shown below are the steps on running parallel tests with Playwright on the <BrandName /> platform. 

1. Clone the [<BrandName />-Playwright GitHub repository](https://github.com/LambdaTest/playwright-sample) and switch to the cloned directory.

<VerifiedTag value="Verified" />

```js
git clone https://github.com/LambdaTest/playwright-sample.git
cd playwright-sample
```

2. Install the npm dependencies. The current Playwright release needs Node.js 20 or later.

```bash
npm install
```

3. Set `LT_USERNAME` and `LT_ACCESS_KEY` as [environment variables](/support/docs/using-environment-variables-for-authentication-credentials/). The script reads both.

Once you are done with the above-mentioned steps, you can run your parallel tests with Playwright on <BrandName />. 

The test script below searches for 'LambdaTest' on DuckDuckGo.

<VerifiedTag value="Verified" />

```js
const { chromium } = require('playwright')
const { expect } = require('@playwright/test')
const playwrightClientVersion = require('child_process').execSync('npx playwright --version').toString().trim().split(' ')[1];

const parallelTests = async (capability) => {
  console.log('Initialising test:: ', capability['LT:Options']['name'])

  const browser = await chromium.connect({
    wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capability))}`
  })

  const page = await browser.newPage()

  await page.goto('https://duckduckgo.com')

  const element = await page.locator("[name=\"q\"]")
  await element.click()
  await element.type('LambdaTest')
  await element.press('Enter')
  const title = await page.title()

  try {
    expect(title).toEqual('LambdaTest at DuckDuckGo')
    // Mark the test as completed or failed
    await page.evaluate(_ => {}, `lambdatest_action: ${JSON.stringify({ action: 'setTestStatus', arguments: { status: 'passed', remark: 'Title matched' } })}`)
  } catch {
    await page.evaluate(_ => {}, `lambdatest_action: ${JSON.stringify({ action: 'setTestStatus', arguments: { status: 'failed', remark: 'Title not matched' } })}`)
  }

  await browser.close()
}

// Capabilities array with the respective configuration for the parallel tests
const capabilities = [
  {
    'browserName': 'Chrome', // Browsers allowed: `Chrome`, `MicrosoftEdge`, `pw-chromium`, `pw-firefox` and `pw-webkit`
    'browserVersion': 'latest',
    'LT:Options': {
      'playwrightClientVersion': playwrightClientVersion,
      'platform': 'Windows 10',
      'build': 'Playwright Sample Build',
      'name': 'Playwright Sample Test on Windows 10 - Chrome',
      'user': process.env.LT_USERNAME,
      'accessKey': process.env.LT_ACCESS_KEY,
      'network': true,
      'video': true,
      'console': true
    }
  },
  {
    'browserName': 'MicrosoftEdge',
    'browserVersion': 'latest',
    'LT:Options': {
      'playwrightClientVersion': playwrightClientVersion,
      'platform': 'macOS Ventura',
      'build': 'Playwright Sample Build',
      'name': 'Playwright Sample Test on macOS Ventura - MicrosoftEdge',
      'user': process.env.LT_USERNAME,
      'accessKey': process.env.LT_ACCESS_KEY,
      'network': true,
      'video': true,
      'console': true
    }
  },
  {
    'browserName': 'Chrome',
    'browserVersion': 'latest',
    'LT:Options': {
      'playwrightClientVersion': playwrightClientVersion,
      'platform': 'macOS Sonoma',
      'build': 'Playwright Sample Build',
      'name': 'Playwright Sample Test on macOS Sonoma - Chrome',
      'user': process.env.LT_USERNAME,
      'accessKey': process.env.LT_ACCESS_KEY,
      'network': true,
      'video': true,
      'console': true
    }
  }]

capabilities.forEach(async (capability) => {
  await parallelTests(capability)
})

```

4. Pass the below command to run the test.

<VerifiedTag value="Verified" />

```
node playwright-parallel.js
```


The <BrandName /> Automation Dashboard is where you can see the results of your Playwright tests after running them on the <BrandName /> platform. 




