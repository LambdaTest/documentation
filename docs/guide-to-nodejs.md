---
id: guide-to-nodejs
title: Guide:Running NodeJS Tests On Cloud Selenium Grid
hide_title: true
sidebar_label: Quick Guide To Run Node.js
description: Guide to running Node.js and Selenium test scripts on TestMu AI Selenium automation grid online. Automated cross browser testing online using Selenium and Node.js on 3000+ browsers on cloud.
keywords:
  - testmu ai automation using Node.js
  - Node.js and Selenium automation
  - Node.js documentation testmu ai
  - node.js and selenium tutorial
  - node.js and testmu ai tutorial
  - node.js on testmu ai selenium grid
  - getting started with node.js and selenium
  - selenium testing using node.js
  - node.js selenium scripts
image: /assets/images/og-images/selenium-testing-og.png
url: https://www.testmuai.com/support/docs/quick-guide-to-run-node-js-tests-on-testmu-selenium-grid/
site_name: TestMu AI
slug: quick-guide-to-run-node-js-tests-on-testmu-selenium-grid/
canonical: https://www.testmuai.com/support/docs/quick-guide-to-run-node-js-tests-on-testmu-selenium-grid/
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
      "@id": "https://www.testmuai.com/support/docs/quick-guide-to-run-node-js-tests-on-testmu-selenium-grid/"
    },
    "headline": "Guide:Running NodeJS Tests On Cloud Selenium Grid",
    "description": "Guide to running Node.js and Selenium test scripts on TestMu AI Selenium automation grid online. Automated cross browser testing online using Selenium and Node.js on 3000+ browsers on cloud.",
    "url": "https://www.testmuai.com/support/docs/quick-guide-to-run-node-js-tests-on-testmu-selenium-grid/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Documentation",
    "keywords": [
      "testmu ai automation using Node.js",
      "Node.js and Selenium automation",
      "Node.js documentation testmu ai"
    ],
    "proficiencyLevel": "Beginner",
    "dependencies": "The first step is to download and install Node.js and node package manager or npm. We recommend using the latest version of node.js.; You can download it from official NodeJS website.; If you have npm already installed, you may want to upgrade it to the latest version. Here the code you can run in your terminal to upgrade npm..",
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
        "name": "Sample Node.js & Selenium Automation Script",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "/*\n    LambdaTest selenium automation sample example\n    Configuration\n    ----------\n    username: Username can be found at automation dashboard\n    accessKey:  AccessKey can be generated from automation dashboard or profile section\n \n    Result\n    -------\n    Execute NodeJS Automation Tests on LambdaTest Cloud Grid \n*/\nconst webdriver = require('selenium-webdriver');\n\n// username: Username can be found at automation dashboard\nconst username = process.env.LT_USERNAME;\n \n// AccessKey:  AccessKey can be generated from automation dashboard or profile section\nconst accessKey = process.env.LT_ACCESS_KEY;\n\nasync function todoTest() {\n    // Setup Input capabilities, Know more about LamdbdaTest Capabilities: https://www.lambdatest.com/capabilities-generator/\n    const capabilities = {\n        \"browserName\": \"Chrome\",\n        // \"browserVersion\": \"latest\", #Uncomment to Specify Browser Version \n        \"LT:Options\": {\n            name: 'NodeJS Get Set Go', // name of the test\n            build: 'NodeJS Loves LambdaTest', // name of the build\n            \"project\": \"Build-With-LambdaTtest\",\n            \"w3c\": true,\n            \"plugin\": \"NodeJS\",\n            \"customData\": {\n                \"buildNumber\": \"1234\",\n                \"environment\": \"Staging\",\n                \"apiVersion\": \"v1.2.3\",\n                \"releaseTag\": \"v1.2.3-rc1\"\n            },\n\n        }\n    }\n\n    const gridUrl = 'https://' + username + ':' + accessKey + '@hub.lambdatest.com/wd/hub';\n\n    // Setup and build selenium driver object\n    const driver = new webdriver.Builder()\n        .usingServer(gridUrl)\n        .withCapabilities(capabilities)\n        .build();\n\n    try {\n        // Navigate to a URL, click on the first and second list items and add a new one in the list.\n        await driver.get('https://www.testmuai.com/selenium-playground/todo-app/');\n        await driver.findElement(webdriver.By.name('li1')).click();\n        console.log(\"Successfully clicked first list item.\");\n        await driver.findElement(webdriver.By.name('li2')).click();\n        console.log(\"Successfully clicked second list item.\");\n\n        await driver.findElement(webdriver.By.id('sampletodotext')).sendKeys('Complete Lambdatest Tutorial\\n');\n        await driver.findElement(webdriver.By.id('addbutton')).click();\n        console.log(\"Successfully added a new task.\");\n        await driver.executeScript('lambda-status=passed');\n    } catch (err) {\n        console.log(\"test failed with reason \" + err);\n        await driver.executeScript('lambda-status=failed');\n    } finally {\n        await driver.quit();\n    }\n}\n\ntodoTest();"
      }
    ],
    "dateModified": "2026-06-09T15:09:24+05:30"
  }) }}
/>

# Quick Guide To Run Node.js Tests On Cloud Selenium Grid
***

<BrandName />’s [Selenium grid](https://www.testmuai.com/blog/why-selenium-grid-is-ideal-for-automated-browser-testing/) enables you to perform end-to-end automation tests on a secure, reliable, and scalable Selenium cloud infrastructure. You can run your Node.js automation test scripts on 3000+ browser and operating system environments giving you higher test coverage and significantly less built times. This document will help you quickly get started with running your Node.js test scripts on the <BrandName /> Selenium automation grid.

## Prerequisites
***

- The first step is to download and install Node.js and node package manager or npm. We recommend using the latest version of node.js.

- You can download it from [official NodeJS website](https://nodejs.org/en/).

- If you have npm already installed, you may want to upgrade it to the latest version. Here the code you can run in your terminal to upgrade npm.

        npm install npm@latest -g

## Installing Selenium Dependencies For Node.js
***

The next step is to install Selenium dependencies for Node.js using npm. Here’s the command that you can run:

        npm i selenium-webdriver

## Sample Node.js & Selenium Test To Get You Started
***

Once you have installed the necessary dependencies, you are all set to run your Node.js automation scripts on the <BrandName /> Selenium grid. To get started, you can try out the code below. It’s a simple Node.js script that opens a sample to-do app, ticks the first two items, and adds a new one. You can also fork it from our [Node.js GitHub repository](https://github.com/LambdaTest/nodejs-selenium-sample). Make sure to create the JS file in the same folder where you have downloaded Selenium.


## Sample Node.js & Selenium Automation Script
***

The code reads your username and access key from the `LT_USERNAME` and `LT_ACCESS_KEY` environment variables, so set both before you run it. You can find your username and access key using the key icon on the [Automation dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/) or in your [Profile](https://www.testmuai.com/login/?redirectTo=https://accounts.lambdatest.com/details/profile) section.

<VerifiedTag value="Verified" />

```javascript
/*
    LambdaTest selenium automation sample example
    Configuration
    ----------
    username: Username can be found at automation dashboard
    accessKey:  AccessKey can be generated from automation dashboard or profile section
 
    Result
    -------
    Execute NodeJS Automation Tests on LambdaTest Cloud Grid 
*/
const webdriver = require('selenium-webdriver');

// username: Username can be found at automation dashboard
const username = process.env.LT_USERNAME;
 
// AccessKey:  AccessKey can be generated from automation dashboard or profile section
const accessKey = process.env.LT_ACCESS_KEY;

async function todoTest() {
    // Setup Input capabilities, Know more about LamdbdaTest Capabilities: https://www.lambdatest.com/capabilities-generator/
    const capabilities = {
        "browserName": "Chrome",
        // "browserVersion": "latest", #Uncomment to Specify Browser Version 
        "LT:Options": {
            name: 'NodeJS Get Set Go', // name of the test
            build: 'NodeJS Loves LambdaTest', // name of the build
            "project": "Build-With-LambdaTtest",
            "w3c": true,
            "plugin": "NodeJS",
            "customData": {
                "buildNumber": "1234",
                "environment": "Staging",
                "apiVersion": "v1.2.3",
                "releaseTag": "v1.2.3-rc1"
            },

        }
    }

    const gridUrl = 'https://' + username + ':' + accessKey + '@hub.lambdatest.com/wd/hub';

    // Setup and build selenium driver object
    const driver = new webdriver.Builder()
        .usingServer(gridUrl)
        .withCapabilities(capabilities)
        .build();

    try {
        // Navigate to a URL, click on the first and second list items and add a new one in the list.
        await driver.get('https://www.testmuai.com/selenium-playground/todo-app/');
        await driver.findElement(webdriver.By.name('li1')).click();
        console.log("Successfully clicked first list item.");
        await driver.findElement(webdriver.By.name('li2')).click();
        console.log("Successfully clicked second list item.");

        await driver.findElement(webdriver.By.id('sampletodotext')).sendKeys('Complete Lambdatest Tutorial\n');
        await driver.findElement(webdriver.By.id('addbutton')).click();
        console.log("Successfully added a new task.");
        await driver.executeScript('lambda-status=passed');
    } catch (err) {
        console.log("test failed with reason " + err);
        await driver.executeScript('lambda-status=failed');
    } finally {
        await driver.quit();
    }
}

todoTest();
```
You can execute the test from your terminal through this command.

        node index.js

Do note the use of the remote webdriver here. We have passed browser environment configurations through the capabilities class. You can set the environment details as per your requirements.

To set up your own choice of environment for the test in the code, you can leverage our Capability Generator tool.

<div className="download_btn mb-10">
<a href="https://www.testmuai.com/capabilities-generator/">TestMu AI Capability Generator Tool</a>
</div>

> **Tear Down**: The tear down method helps the <BrandName /> platform understand when the test’s execution is finished. It’s important to tear down each test, or else it will give timeout errors.

