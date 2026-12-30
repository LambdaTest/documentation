---
id: running-javascript-test-scripts-on-lambdatest
title: How to Run Selenium Tests With JavaScript on TestMu AI
toc_max_heading_level: 2
hide_title: true
sidebar_label: "JavaScript"
description: Run JavaScript Selenium tests on TestMu AI across 10,000+ browsers. Covers Mocha, Nightwatch, WebdriverIO, Jest, CucumberJS, Jasmine, and more.
keywords:
  - javascript selenium grid testing
  - run javascript selenium tests cloud
  - selenium webdriver javascript setup
  - javascript browser automation tutorial
  - javascript selenium cloud execution
  - mocha nightwatch webdriverio jest cucumberjs selenium
image: /assets/images/og-images/selenium-testing-og.png
url: https://www.testmuai.com/support/docs/javascript-with-selenium-running-javascript-automation-scripts-on-testmu-selenium-grid/
site_name: TestMu AI
slug: javascript-with-selenium-running-javascript-automation-scripts-on-testmu-selenium-grid/
canonical: https://www.testmuai.com/support/docs/javascript-with-selenium-running-javascript-automation-scripts-on-testmu-selenium-grid/
---

import CodeBlock from '@theme/CodeBlock';
import {YOUR_LAMBDATEST_USERNAME, YOUR_LAMBDATEST_ACCESS_KEY} from "@site/src/component/keys";
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import BrandName, { BRAND_URL } from '@site/src/component/BrandName';
import VerifiedTag from '@site/src/component/verifiedTag';
import CookieTrackingLogin from '@site/src/component/CookieTracking';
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
      "@id": "https://www.testmuai.com/support/docs/javascript-with-selenium-running-javascript-automation-scripts-on-testmu-selenium-grid/"
    },
    "headline": "How to Run Selenium Tests With JavaScript on TestMu AI",
    "description": "Run JavaScript Selenium tests on TestMu AI across 10,000+ browsers. Covers Mocha, Nightwatch, WebdriverIO, Jest, CucumberJS, Jasmine, and more.",
    "url": "https://www.testmuai.com/support/docs/javascript-with-selenium-running-javascript-automation-scripts-on-testmu-selenium-grid/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Web Automation",
    "keywords": [
      "javascript selenium grid testing",
      "run javascript selenium tests cloud",
      "selenium webdriver javascript setup",
      "javascript selenium cloud execution"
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
        "name": "A minimal capabilities object passing your browser and OS choices to the grid",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "const capabilities = {\n\n  browserName: 'chrome',\n  browserVersion: 'latest',\n  'LT:Options': {\n    platformName: 'Windows 10',\n    build: 'NodeJS build',\n    name: 'Test 1',\n    network: true,\n    visual: true,\n    console: true,\n    video: true\n  }\n}"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Clone the Mocha sample GitHub project",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "codeRepository": "https://github.com/LambdaTest/mocha-selenium-sample",
        "text": "git clone https://github.com/LambdaTest/mocha-selenium-sample\ncd mocha-selenium-sample"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Set your browser and OS in conf/single.conf.js",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "exports.capabilities = {\n\n  'browserName': 'chrome',\n  'browserVersion': 'latest',\n  'LT:Options': {\n    'platformName': 'Windows 10',\n    'build': 'Mocha-Selenium-Sample',\n    'name': 'Your Test Name',\n    'visual': false,\n    'network': false,\n    'console': false,\n    'tunnel': false\n  }\n};"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Install dependencies and run the test",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "npm install\nnpm run single"
      }
    ],
    "dateModified": "2026-09-09T19:13:32+05:30"
  }) }}
/>

# How to Run Selenium Tests With JavaScript on TestMu AI
---


Run your JavaScript Selenium tests on the TestMu AI cloud grid across 10,000+ browser/device combinations. The setup is the same for every framework: you connect to the grid and pass your capabilities. This guide covers that shared flow once, then gives you a per-framework quickstart in the tabs below.

## Prerequisites
---

Before running any framework below, you need a TestMu AI account, your credentials, Node.js and npm, and the Selenium JavaScript bindings.

1. [Create a TestMu AI account](https://www.testmuai.com/register/?redirectTo=https://automation.lambdatest.com/build) if you don't have one.
2. Get your **Username** and **Access Key** from the [TestMu AI Dashboard](https://www.testmuai.com/login/?redirectTo=https://accounts.lambdatest.com/dashboard).
3. Install [Node.js](https://nodejs.org/en/) (a current LTS version) and npm.
4. Install the [Selenium JavaScript bindings](https://www.selenium.dev/downloads/).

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

Every framework below connects to the grid at `hub.lambdatest.com/wd/hub` and passes your browser and OS choices through a capabilities object. A minimal one looks like this:

<VerifiedTag value="Verified" />

```js
const capabilities = {

  browserName: 'chrome',
  browserVersion: 'latest',
  'LT:Options': {
    platformName: 'Windows 10',
    build: 'NodeJS build',
    name: 'Test 1',
    network: true,
    visual: true,
    console: true,
    video: true
  }
}
```

What changes between frameworks is only how those capabilities are wired in: an inline object, a `.conf.js` file, or a runner config. That is what each tab covers.

:::tip
Use the [Capabilities Generator](https://www.testmuai.com/capabilities-generator/) to build a capabilities block for any browser, version, and OS combination.
:::

## Run a Test in Your Framework
---

Each tab lists the framework-specific pieces. Clone the matching repo (it contains the full, ready-to-run project), set your browser and OS in its config, then run.

<ScrollToQueryParam param="framework" targetId="run-a-test-in-your-framework" />

<Tabs className="docs__val" groupId="js-framework" queryString="framework">

<TabItem value="mocha" label="Mocha" default>

Mocha reads its capabilities from a `conf/single.conf.js` file.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/mocha-selenium-sample):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/mocha-selenium-sample
cd mocha-selenium-sample
```

2. Set your browser and OS in `conf/single.conf.js`:

<VerifiedTag value="Verified" />

```js title="conf/single.conf.js"
exports.capabilities = {

  'browserName': 'chrome',
  'browserVersion': 'latest',
  'LT:Options': {
    'platformName': 'Windows 10',
    'build': 'Mocha-Selenium-Sample',
    'name': 'Your Test Name',
    'visual': false,
    'network': false,
    'console': false,
    'tunnel': false
  }
};
```

The file in the sample still has the old names, such as `platform` and `build`, at the top level. Selenium 4 drops them there without an error, so use the `LT:Options` form above.

3. Install the project dependencies:

<VerifiedTag value="Verified" />

```bash
npm install
```

4. Run the test:

<VerifiedTag value="Verified" />

```bash
npm run single
```

The test then appears on the [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). A green status confirms it passed.

</TabItem>

<TabItem value="nightwatch" label="Nightwatch">

Nightwatch reads its grid setup from `nightwatch.json` in the cloned project.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/nightwatch-selenium-sample):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/nightwatch-selenium-sample
cd nightwatch-selenium-sample
```

2. Set your browser and OS in `nightwatch.json`. The `nightwatch.conf.js` file only adds your credentials to it.
3. Install the project dependencies:

<VerifiedTag value="Verified" />

```bash
npm install
```

4. Run the test:

<VerifiedTag value="Verified" />

```bash
npm run single
```

The test then appears on the [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). A green status confirms it passed.

</TabItem>

<TabItem value="webdriverio" label="WebdriverIO">

WebdriverIO reads user, key, and capabilities from `conf/single.conf.js`.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/webdriverio-selenium):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/webdriverio-selenium
cd webdriverio-selenium
```

2. Set your browser and OS in `conf/single.conf.js`:

<VerifiedTag value="Verified" />

```js title="conf/single.conf.js"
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

3. Install the project dependencies:

<VerifiedTag value="Verified" />

```bash
npm install
```

4. Run the test:

<VerifiedTag value="Verified" />

```bash
npm run single
```

The test then appears on the [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). A green status confirms it passed.

</TabItem>

<TabItem value="jest" label="Jest">

Jest defines capabilities inline in the test file, so there is no separate config to edit.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/jest-selenium-webdriver-sample):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/jest-selenium-webdriver-sample
cd jest-selenium-webdriver-sample
```

2. Set your browser and OS in the capabilities object:

<VerifiedTag value="Verified" />

```js
const capabilities = {
  "browserName": "Chrome",
  "browserVersion": "latest",
  "LT:Options": {
    "platformName": "Windows 10",
    "project": "Jest-Lambdatest-Project",
    "build": "jest-lambdatest-build",
    "w3c": true,
    "plugin": "node_js-jest"
  }
}
```

3. Install the project dependencies:

<VerifiedTag value="Verified" />

```bash
npm install
```

4. Run the test:

<VerifiedTag value="Verified" />

```bash
npm test single.test.js
```

The test then appears on the [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). A green status confirms it passed.

</TabItem>

<TabItem value="cucumberjs" label="CucumberJS">

CucumberJS runs BDD feature files, with grid capabilities set in `conf/single.conf.js`.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/NodeJs-Cucumber-Selenium):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/NodeJs-Cucumber-Selenium
cd NodeJs-Cucumber-Selenium
```

2. Set your browser and OS in `conf/single.conf.js`:

<VerifiedTag value="Verified" />

```js title="conf/single.conf.js"
capabilities: [
  {
    browserName: 'chrome',
    browserVersion: 'latest',
    'LT:Options': {
      platformName: 'Windows 10',
      name: 'cucumber-js-single-test',
      build: 'cucumber-js-LambdaTest-single'
    }
  }
]
```

3. Install the project dependencies:

<VerifiedTag value="Verified" />

```bash
npm install
```

4. Run the test:

<VerifiedTag value="Verified" />

```bash
npm run single
```

The test then appears on the [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). A green status confirms it passed.

</TabItem>

<TabItem value="jasmine" label="Jasmine">

Jasmine runs through Karma, which defines cloud browsers in `customLaunchers` inside `karma.conf.js`.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/karma-jasmine-sample):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/karma-jasmine-sample
cd karma-jasmine-sample
```

2. Set your browser and OS in `karma.conf.js`:

<VerifiedTag value="Verified" />

```js title="karma.conf.js"
customLaunchers: {
  Win11_chrome_latest: {
    base: 'WebDriver',
    config: {
      hostname: 'hub.lambdatest.com',
      port: 80
    },
    browserName: 'chrome',
    platform: 'Windows 11',
    version: 'latest',
    build: 'Jasmine Unit Test Demo',
    name: 'Karma jasmine Sample',
    tunnel: true,
    tunnelName: tunnelName,
    user: user,
    accessKey: accessKey,
    pseudoActivityInterval: 15000
  }
}
```

3. Install the project dependencies:

<VerifiedTag value="Verified" />

```bash
npm install
```

4. Run the test:

<VerifiedTag value="Verified" />

```bash
npm test
```

The test then appears on the [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). A green status confirms it passed.

</TabItem>

<TabItem value="karma" label="Karma">

Karma with Angular CLI defines cloud browsers in `customLaunchers` inside `src/karma.conf.js`. The sample needs Node.js 20.19 or later, and starts and stops a tunnel for you.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/angular-karma-sample):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/angular-karma-sample
cd angular-karma-sample
```

2. Set your browser and OS in `src/karma.conf.js`:

<VerifiedTag value="Verified" />

```js title="src/karma.conf.js"
customLaunchers: {
  chrome: {
    base: 'WebDriver',
    config: { hostname: 'hub.lambdatest.com', port: 80 },
    browserName: 'chrome',
    platform: 'Windows 11',
    version: 'latest',
    build: 'Angular Karma Sample',
    name: 'Angular Karma Sample',
    tunnel: true,
    tunnelName,
    video: true, // capture video for your test
    user,
    accessKey: key,
    pseudoActivityInterval: 15000 // heartbeat so the session is not closed as idle
  }
}
```

3. Install the project dependencies:

<VerifiedTag value="Verified" />

```bash
npm install
```

4. Run the test:

<VerifiedTag value="Verified" />

```bash
npm test
```

The test then appears on the [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). A green status confirms it passed.

</TabItem>

<TabItem value="testcafe" label="TestCafe">

TestCafe connects through an npm plugin rather than a sample repo, so there is nothing to clone.

1. Install TestCafe and the plugin in your project:

<VerifiedTag value="Verified" />

```bash
npm install testcafe testcafe-browser-provider-lambdatest
```

2. Run your test against the grid, naming the browser and OS in the command:

<VerifiedTag value="Verified" />

```bash
npx testcafe "lambdatest:Chrome@74.0:Windows 8" 'path/to/test/file.js'
```

To run the test on several browsers in parallel, pass a comma-separated list of browsers:

<VerifiedTag value="Verified" />

```bash
npx testcafe "lambdatest:Chrome@74.0:Windows 8","lambdatest:Chrome@75.0:Windows 10" "path/to/test/file.js"
```

You can also run the test from code with the TestCafe runner API:

<VerifiedTag value="Verified" />

```js
testCafe
    .createRunner()
    .src('path/to/test/file.js')
    .browsers('lambdatest:Chrome@74.0:Windows 8')
    .run();
```

To list all available browser aliases:

<VerifiedTag value="Verified" />

```bash
npx testcafe -b lambdatest
```

Configure the run with these environment variables:

| VARIABLE            | DESCRIPTION                                                                                                                                                                                                                                                                          |
|---------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| LT_TEST_NAME        | Specify a name for your test on TestMu AI Selenium Grid.                                                                                                                                                                                                                          |
| LT_BUILD            | Specify a name for your build on TestMu AI Selenium Grid.                                                                                                                                                                                                                         |
| LT_CAPABILITY_PATH  | Specify the path of a JSON file that declares additional Desired Capabilities. <br/> `     "Chrome@63.0:Windows 8.1" : {`             <br/>`"network" : true,`         <br/>`"visual" : true,`         <br/>`"timezone" : "UTC+11:00"`     <br/>`}`  <br/>Here, ``Chrome@63.0:Windows 8.1`` represents browser alias. | 
| LT_RESOLUTION       | Perform cross browser testing on a specific screen resolution in the &#36;&lbrace;width&rbrace;x&#36;&lbrace;height&rbrace; format.                                                                                                                                                                                   |
| LT_LOGFILE          | View detailed logs of your automation script execution. Provide a specific path to this file. If you don't provide a path, the logs save in your present working directory by the filename: tunnel.log.                                                            |
| LT_VERBOSE          | Set flag for verbose to either true or false.                                                                                                                                                                                                                                         |
| LT_PROXY_HOST       | A required variable if you perform cross browser testing through proxy. Declare the hostname/IP of proxy.                                                                                                                                |
| LT_PROXY_PORT       | Port of the proxy. Default value for proxy port is 3128.                                                                                                                                                                                                                       |
| LT_PROXY_USER       | Username for connecting to proxy. Required for using 'proxypass'.                                                                                                                                                                                                             |
| LT_PROXY_PASS       | Password for the USERNAME option.                                                                                                                                                                                                                                                    |
| LT_TUNNEL_NAME      | Human readable tunnel identifier (Name of the tunnel).                                                                                                                                                                                                                               |
| LT_DIR              | Path of the local folder you want to test.                                                                                                                                                                                                                                           |
| LT_SELENIUM_VERSION | Browser specific capability.                                                                                                                                                                                                                                                          |
| LT_CONSOLE          | Set flag as true or false.                                                                                                                                                                                                                                                           |
| LT_NETWORK          | Set flag as true or false.                                                                                                                                                                                                                                                           |
| LT_VIDEO            | Set flag as true or false.                                                                                                                                                                                                                                                           |
| LT_SCREENSHOT       | Set flag as true or false.                                                                                                                                                                                                                                                           |
| LT_TIMEZONE         | Configure tests to run on a custom time zone.                                                                                                                                                                                                                                        |
| LT_TUNNEL_NUMBER       |  Number of tunnels to spawn at a time.                                                                                                                                                                                                                                                           |
| LOAD_BALANCED_MODE       | Load Balanced Mode in TestCafe.                                                                                                                                                                                                                                                         |

:::tip
Generate capabilities for your test requirements with the [Capabilities Generator](https://www.testmuai.com/capabilities-generator/).
:::

</TabItem>

<TabItem value="nemojs" label="NemoJS">

NemoJS reads its capabilities from `nemo.config.js`.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/Nemo-Lambdatest-sample):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/Nemo-Lambdatest-sample
cd Nemo-Lambdatest-sample
```

2. Set your browser and OS in `nemo.config.js`:

<VerifiedTag value="Verified" />

```js title="nemo.config.js"
"withCapabilities": [{
  "build": "LT Nemo Sample Tests",
  "name": "LT Nemo sample test",
  "platform": "Windows 10",
  "browserName": "Chrome",
  "version": "latest",
  "user": "env:LT_USERNAME",
  "accessKey": "env:LT_ACCESS_KEY"
}]
```

3. Install the project dependencies:

<VerifiedTag value="Verified" />

```bash
npm install
```

4. Run the test:

<VerifiedTag value="Verified" />

```bash
npx nemo -P chrome
```

The test then appears on the [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). A green status confirms it passed.

</TabItem>

<TabItem value="codeceptjs" label="CodeceptJS">

CodeceptJS uses a WebDriver helper in `codecept.conf.js`, with an optional service to sync test names and statuses to the dashboard.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/lambdatest-codeceptjs-sample):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/lambdatest-codeceptjs-sample
cd lambdatest-codeceptjs-sample
```

2. Set your browser and OS in `codecept.conf.js`:

<VerifiedTag value="Verified" />

```js title="codecept.conf.js"
helpers: {
  WebDriver: {
    url: 'http://google.com/ncr',
    browser: 'chrome',
    host: 'hub.lambdatest.com',
    port: 80,
    user: process.env.LT_USERNAME,
    key: process.env.LT_ACCESS_KEY,
    desiredCapabilities: {
      name: '[CodeceptJS] Automation Sample',
      build: '[CodeceptJS] Automation Sample',
      platformName: 'Windows 11',
      browserName: 'Chrome',
      browserVersion: 'dev'
    }
  }
}
```

3. Install the project dependencies:

<VerifiedTag value="Verified" />

```bash
npm install
```

4. Run the test:

<VerifiedTag value="Verified" />

```bash
npm test
```

The test then appears on the [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). A green status confirms it passed.

</TabItem>

<TabItem value="protractor" label="Protractor">

:::warning Deprecated
Protractor reached end-of-life in August 2023 and is no longer maintained. For new projects, use the actively maintained **WebdriverIO** framework instead (see the WebdriverIO tab).
:::

Protractor reads its grid setup from the config file in the cloned project.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/protractor-selenium-sample):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/protractor-selenium-sample
cd protractor-selenium-sample
```

2. Set your browser and OS in the config file.
3. Install the project dependencies:

<VerifiedTag value="Verified" />

```bash
npm install
```

4. Run the test:

<VerifiedTag value="Verified" />

```bash
npm run single
```

The test then appears on the [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). A green status confirms it passed.

</TabItem>

<TabItem value="wd" label="WD">

:::warning Deprecated
WD is no longer maintained. For new projects, use the actively maintained **WebdriverIO** framework instead (see the WebdriverIO tab).
:::

WD reads its capabilities from `conf/single.conf.js` in the cloned project.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/wd-selenium-sample):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/wd-selenium-sample
cd wd-selenium-sample
```

2. Set your browser and OS in `conf/single.conf.js`.
3. Install the project dependencies:

<VerifiedTag value="Verified" />

```bash
npm install
```

4. Run the test:

<VerifiedTag value="Verified" />

```bash
npm run single
```

The test then appears on the [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). A green status confirms it passed.

</TabItem>

<TabItem value="angular" label="AngularJS">

:::warning Deprecated
AngularJS reached end-of-life in December 2021 and is no longer maintained. For new projects, use the actively maintained **Karma** framework instead (see the Karma tab).
:::

AngularJS runs through Karma, which defines cloud browsers in `customLaunchers` inside `src/karma.conf.js`.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/angular-karma-sample):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/angular-karma-sample
cd angular-karma-sample
```

2. Set your browser and OS in `src/karma.conf.js`.
3. Install the project dependencies:

<VerifiedTag value="Verified" />

```bash
npm install
```

4. Run the test:

<VerifiedTag value="Verified" />

```bash
npm test
```

The test then appears on the [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). A green status confirms it passed.

</TabItem>

</Tabs>

## View Your Results
---

Your test results, including video and command-by-command execution (and network logs, if you set `network` to `true`), appear on the [TestMu AI Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build).

**Next steps:** If this is your first run, walk through [running your first Selenium test](/support/docs/testmu-running-your-first-selenium-test/) end to end. From there, explore the full set of [Selenium automation capabilities](/support/docs/selenium-automation-capabilities/) you can pass to the grid, learn how to [debug your Selenium tests](/support/docs/debugging-options/), and organize and [filter your Selenium tests](/support/docs/filter-your-selenium-tests/) as your suite grows.

## Next Steps
---

Continue with these related guides:

- [Running Your First Selenium Test](/support/docs/testmu-running-your-first-selenium-test/)
- [Selenium Automation Capabilities](/support/docs/selenium-automation-capabilities/)
- [Debugging Options](/support/docs/debugging-options/)
- [Filter Your Selenium Tests](/support/docs/filter-your-selenium-tests/)

