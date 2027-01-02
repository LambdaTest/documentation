---
id: semaphore-ci-integration
title: Semaphore CI Integration With TestMu AI
hide_title: true
sidebar_label: Semaphore
description: Boost market delivery with TestMu AI's integration with Semaphore CI and automate tests on a cloud grid with 3000+ real browsers seamlessly.
keywords:
  - testmu ai integrations
  - testmu ai integrations with ci/cd tools
  - ci/cd tools
  - continuous integration
  - continuous delivery
  - continuous integration tools
  - semaphore ci
url: https://www.testmuai.com/support/docs/semaphore-integration-with-testmu/
site_name: TestMu AI
slug: semaphore-integration-with-testmu/
canonical: https://www.testmuai.com/support/docs/semaphore-integration-with-testmu/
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
      "@id": "https://www.testmuai.com/support/docs/semaphore-integration-with-testmu/"
    },
    "headline": "Semaphore CI Integration With TestMu AI",
    "description": "Boost market delivery with TestMu AI's integration with Semaphore CI and automate tests on a cloud grid with 3000+ real browsers seamlessly.",
    "url": "https://www.testmuai.com/support/docs/semaphore-integration-with-testmu/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Integration",
    "keywords": [
      "testmu ai integrations",
      "testmu ai integrations with ci/cd tools",
      "ci/cd tools"
    ],
    "proficiencyLevel": "Beginner",
    "dependencies": "Global Dependencies; A Git or GitHub repository; Download and install node.js and node package manager or npm.; If you have npm already installed, you may want to upgrade it to the latest version. Here the code you can run in your terminal to upgrade npm.; TestMu AI Authentication Credentials; Be aware of your TestMu AI authentication credentials, i.e., your TestMu AI username, access key, and HubURL. You need to set them up as your environment variables. You can retrieve them from your TestMu AI automation dashboard by clicking on the key icon near the help button..",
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
        "name": "Prerequisites",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "    $ brew install node"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Prerequisites",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "    npm install npm@latest -g"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Prerequisites",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "    export LT_USERNAME=\"<YOUR_LAMBDATEST_USERNAME>\"\n    export LT_ACCESS_KEY=\"<YOUR_LAMBDATEST_ACCESS_KEY>\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Integrating TestMu AI With Semaphore CI",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "version: v1.0\nname: Run Protractor Test In LambdaTest\nagent:\n  machine:\n    type: e1-standard-2\n    os_image: ubuntu2204\nexecution_time_limit:\n  hours: 3\n\nblocks:\n\n  - name: Run Tests\n    task:\n      secrets:\n        - name: <your-secret-name> # Holds LT_USERNAME and LT_ACCESS_KEY\n      jobs:\n      - name: Run Protractor\n        commands:\n          - checkout\n\n          - npm install\n          - node node_modules/protractor/bin/protractor single.conf.js"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Then Capabilities Generator at TestMu AI will provide you with the below program",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "var capabilities = {\n    \"build\" : \"your build name\", //You can edit this and assign a build name\n    \"name\" : \"your test name\", // Assign a name to your Test\n    \"platform\" : \"Windows 8.1\", // The operating system on which you want to test your website\n    \"browserName\" : \"Firefox\", // The browser on which you want to test\n    \"version\" : \"62.0\", // The browser version which you've selected to perform the test upon\n    \"resolution\" : \"1280x1024\", // The resolution in which you want to run the test as per your operating system\n    \"selenium_version\" : \"3.11.0\", //The version of Selenium on which the test will run\n    \"visual\" : true,\n    \"firefox.driver\" : \"v0.21.0\"\n}"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Testing Locally Hosted or Privately Hosted Projects",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "# Example of .semaphore/semaphore.yml for Lambda Tunnel\nversion: v1.0\nname: Run Protractor Test In LambdaTest\nagent:\n  machine:\n    type: e1-standard-2\n    os_image: ubuntu2204\nexecution_time_limit:\n  hours: 3\n\nblocks:\n\n  - name: Run Tests\n    task:\n      secrets:\n        - name: <your-secret-name> # Holds LT_USERNAME and LT_ACCESS_KEY\n      jobs:\n      - name: Run Protractor through the tunnel\n        commands:\n          - checkout\n          - wget https://downloads.lambdatest.com/tunnel/v3/linux/64bit/LT_Linux.zip\n          - sudo apt-get install -y unzip\n          - unzip -o LT_Linux.zip\n          - ./LT --user \"$LT_USERNAME\" --key \"$LT_ACCESS_KEY\" &\n          - sleep 30\n          - npm install\n          - node node_modules/protractor/bin/protractor single.conf.js"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Parallel Testing",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "node ./node_modules/protractor/bin/protractor parallel.conf.js"
      }
    ],
    "dateModified": "2026-06-09T15:09:24+05:30"
  }) }}
/>

# Semaphore CI Integration With <BrandName />
* * *
Semaphore is a hosted continuous integration and deployment service used to test and deploy software projects hosted on GitHub and BitBucket. See Semaphore's pricing page for what the free plan includes.
<BrandName /> now integrates with Semaphore CI to boost your go-to-market delivery. Perform automated cross browser testing hand in hand with your CI/CD pipeline and ensure your web-app renders seamlessly on 3,000+ real browsers and browser versions. Using <BrandName /> Selenium Grid, you can fully automate your continuous testing process and trim down your test cycles significantly.

## Prerequisites
***
We will be performing a demonstration by using the Protractor framework

* Global Dependencies

    * A [Git or GitHub](https://github.com/) repository
    * Download and install node.js and node package manager or npm.
    To install node.js with homebrew, use the below command.

    <VerifiedTag value="Verified" />

    ```
    $ brew install node
    ```
    * If you have npm already installed, you may want to upgrade it to the latest version. Here the code you can run in your terminal to upgrade npm.

    <VerifiedTag value="Verified" />

    ```
    npm install npm@latest -g
    ```

* <BrandName /> Authentication Credentials

    * Be aware of your <BrandName /> authentication credentials, i.e., your <BrandName /> username, access key, and HubURL. You need to set them up as your environment variables. You can retrieve them from your <BrandName /> automation dashboard by clicking on the key icon near the help button.

    <VerifiedTag value="Verified" />

    ```
    export LT_USERNAME="<YOUR_LAMBDATEST_USERNAME>"
    export LT_ACCESS_KEY="<YOUR_LAMBDATEST_ACCESS_KEY>"
    ```

## Integrating <BrandName /> With Semaphore CI
***
A few changes in the .semaphore/semaphore.yml are all you need to integrate <BrandName /> With Semaphore CI. According to your test configurations, these changes would include replacing the environment variables such as access key, username, grid config, and so on.

Here is a sample config file for integrating your <BrandName /> account with your Semaphore CI instance. You can also find the below code at our [GitHub repository of Semaphore](https://github.com/LambdaTest/protractor-selenium-semaphore-sample).

<VerifiedTag value="Verified" />

```js
version: v1.0
name: Run Protractor Test In LambdaTest
agent:
  machine:
    type: e1-standard-2
    os_image: ubuntu2204
execution_time_limit:
  hours: 3

blocks:

  - name: Run Tests
    task:
      secrets:
        - name: <your-secret-name> # Holds LT_USERNAME and LT_ACCESS_KEY
      jobs:
      - name: Run Protractor
        commands:
          - checkout

          - npm install
          - node node_modules/protractor/bin/protractor single.conf.js
```

<BrandName /> offers a Selenium [Desired Capabilities Generator](https://www.testmuai.com/capabilities-generator/) to fetch coded values for your desired test configurations.
For Instance, if you select the below configurations:

| FIELDS | SELECTED VALUES |
|-----------|-------------------|
| Operating System | Windows 8.1 |
| Browser | Mozilla Firefox |
| Browser Version | 62.0 |
| Resolution | 1280x1024 |
| Selenium Version | 3.11.0 |

Then Capabilities Generator at <BrandName /> will provide you with the below program:

<VerifiedTag value="Verified" />

```javascript
var capabilities = {
    "build" : "your build name", //You can edit this and assign a build name
    "name" : "your test name", // Assign a name to your Test
    "platform" : "Windows 8.1", // The operating system on which you want to test your website
    "browserName" : "Firefox", // The browser on which you want to test
    "version" : "62.0", // The browser version which you've selected to perform the test upon
    "resolution" : "1280x1024", // The resolution in which you want to run the test as per your operating system
    "selenium_version" : "3.11.0", //The version of Selenium on which the test will run
    "visual" : true,
    "firefox.driver" : "v0.21.0"
}
```

This sample is written for a Selenium 3 client. With a Selenium 4 client, use `browserVersion` and `platformName`, and put the other settings in an `LT:Options` object. See [Selenium 4 capabilities](/support/docs/selenium-automation-capabilities/#selenium-4-capabilities-and-above).

>For more information, refer to our documentation on [Selenium Automation Capabilities](/docs/selenium-automation-capabilities/).

## Testing Locally Hosted or Privately Hosted Projects
***
To help you perform cross browser testing of your locally stored web pages, <BrandName /> provides an SSH(Secure Shell) tunnel connection with the name Lambda Tunnel. With Lambda Tunnel, you can execute a test server inside your Semaphore CI build container to perform automated cross browser testing on browsers offered by Selenium grid on <BrandName />. So you make sure how well your changes look, even before your customers. Curious to know more about Lambda Tunnel?

>Follow our documentation on Lambda Tunnel to know it all. OS-specific instructions to download and set up tunnel binary are at the following links.
>
>- [Documentation For Windows User](/docs/local-testing-for-windows/)
>- [Documentation For Mac User](/docs/local-testing-for-macos/)
>- [Documentation For Linux User](/docs/local-testing-for-linux/)

>**Download the binary file of:**
>
>- [Lambda Tunnel for Windows](https://downloads.lambdatest.com/tunnel/v3/windows/64bit/LT_Windows.zip)
>- [Lambda Tunnel for Mac](https://downloads.lambdatest.com/tunnel/v3/mac/64bit/LT_Mac.zip)
>- [Lambda Tunnel for Linux](https://downloads.lambdatest.com/tunnel/v3/linux/64bit/LT_Linux.zip)

Now, let us take an example of Semaphore.yml for Lambda Tunnel.

<VerifiedTag value="Verified" />

```js
# Example of .semaphore/semaphore.yml for Lambda Tunnel
version: v1.0
name: Run Protractor Test In LambdaTest
agent:
  machine:
    type: e1-standard-2
    os_image: ubuntu2204
execution_time_limit:
  hours: 3

blocks:

  - name: Run Tests
    task:
      secrets:
        - name: <your-secret-name> # Holds LT_USERNAME and LT_ACCESS_KEY
      jobs:
      - name: Run Protractor through the tunnel
        commands:
          - checkout
          - wget https://downloads.lambdatest.com/tunnel/v3/linux/64bit/LT_Linux.zip
          - sudo apt-get install -y unzip
          - unzip -o LT_Linux.zip
          - ./LT --user "$LT_USERNAME" --key "$LT_ACCESS_KEY" &
          - sleep 30
          - npm install
          - node node_modules/protractor/bin/protractor single.conf.js
```

## Parallel Testing
***
Parallel Testing is one of the most demanding features of <BrandName /> Selenium Grid. By parallel testing, you can run more than one test case simultaneously. This means that Parallel testing would allow you to execute numerous automation test cases altogether. You perform a single test scenario across different browsers or run different test scenarios across the same browser but with different browser versions.

To perform automation testing in parallel on Windows, use the below command.

<VerifiedTag value="Verified" />

```
node ./node_modules/protractor/bin/protractor parallel.conf.js
```

Monitor and analyze your test result on the [<BrandName /> Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/). Reliably deploy your code at scale using Semaphore CI integration with <BrandName />, and ensure it looks robust across every browser to provide a seamless user experience to all your visitors. Happy Testing!

