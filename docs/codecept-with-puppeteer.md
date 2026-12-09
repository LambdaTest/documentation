---
id: puppeteer-codecept
title: Run Puppeteer Tests Using CodeceptJS
hide_title: true
toc_max_heading_level: 2
sidebar_label: CodeceptJS
description: Learn how to integrate and run your Puppeteer tests using CodeceptJS across multiple browser versions on the TestMu AI platform.
keywords:
  - puppeteer testing with codeceptjs
  - puppeteer codecept
  - puppeteer mocha
  - automation testing with puppeteer
  - how to use puppeteer for testing
  - test puppeteer
  - puppeteer testing tutorial
  - puppeteer testing testmu ai

url: https://www.testmuai.com/support/docs/puppeteer-testing-with-codecept/
site_name: TestMu AI
slug: puppeteer-testing-with-codecept/
canonical: https://www.testmuai.com/support/docs/puppeteer-testing-with-codecept/
---
import BrandName, { BRAND_URL } from '@site/src/component/BrandName';
import VerifiedTag from '@site/src/component/verifiedTag';


# Puppeteer Testing With CodeceptJS
* * *

Learn how to run your Puppeteer tests with CodeceptJS across real browsers and operating systems on the <BrandName /> platform. 

## Prerequisites
***

1. Install [Node.js](https://nodejs.org/) 22.12 or newer. You can use your own project to configure and test it. For demo purposes, we are using the sample repository.

:::tip Sample repo
Download or clone the code sample for the Puppeteer Codecept from the <BrandName /> GitHub repository to run the tests.

<a href="https://github.com/LambdaTest/puppeteer-sample" className="github__anchor"><img loading="lazy" src={require('../assets/images/icons/github.png').default} alt="Image" className="doc_img"/> View on GitHub</a>
:::

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/puppeteer-sample.git
cd puppeteer-sample/puppeteer-codecept
```

2. Install the npm dependencies.

```bash
npm install
```

3. To run Puppeteer tests with CodeceptJS, set your <BrandName /> username and access key in the environment variables. Click the **Access Key** button at the top-right of the Automation Dashboard to access it.

<img loading="lazy" src={require('../assets/images/auth_lt.png').default} alt="Image" width="1444" height="703"  className="doc_img"/>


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

## Running Tests Using CodeceptJS
--- 

>**Test Scenario**: The below test script searches <BrandName /> on DuckDuckGo and verifies the website title.

1. Navigate to the `codecept.conf.js` file in the `puppeteer-codecept` directory.


<VerifiedTag value="Verified" />

```js
import { setHeadlessWhen } from '@codeceptjs/configure';

// turn on headless mode when running with HEADLESS=true environment variable
// export HEADLESS=true && npx codeceptjs run
setHeadlessWhen(process.env.HEADLESS);

const caps_chrome = {
  browserName: 'Chrome',
  browserVersion: 'latest',
  'LT:Options': {
    platform: 'Windows 10',
    build: 'Sample Puppeteer-Codecept',
    name: 'Puppeteer-Codecept test on Chrome',
    resolution: '1366x768',
    user: process.env.LT_USERNAME,
    accessKey: process.env.LT_ACCESS_KEY,
    network: true
  }
};

const caps_edge = {
  browserName: 'MicrosoftEdge',
  browserVersion: 'latest',
  'LT:Options': {
    platform: 'Windows 10',
    build: 'Sample Puppeteer-Codecept',
    name: 'Puppeteer-Codecept test on Edge',
    resolution: '1366x768',
    user: process.env.LT_USERNAME,
    accessKey: process.env.LT_ACCESS_KEY,
    network: true
  }
};

export const config = {
  tests: './specs/*.spec.js',
  output: './output',
  helpers: {
    Puppeteer: {
      chrome: {
        browserWSEndpoint: `wss://cdp.lambdatest.com/puppeteer?capabilities=${encodeURIComponent(JSON.stringify(caps_chrome))}`,
        "ignoreHTTPSErrors": true
      },
      // CodeceptJS 4.2 looks up the page body in the background after each navigation; on a remote browser the next step can run before it is found
      waitForAction: 1000
    }
  },
  include: {
    I: './steps_file.js'
  },
  bootstrap: null,
  mocha: {},
  name: 'codeceptjs-example',
  plugins: {
    pauseOnFail: {},
    retryFailedStep: {
      enabled: true
    }
  }
}
```

2. Now pass the below command to run your test.

```bash
npm test
```

3. Visit the [<BrandName /> Web Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build) to see your test results.
