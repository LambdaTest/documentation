---
id: php-framework
title: How to Run Selenium Tests With PHP on TestMu AI
toc_max_heading_level: 2
hide_title: true
sidebar_label: "PHP"
description: Run PHP Selenium tests on the TestMu AI cloud grid across 10,000+ browsers. Covers Behat, Laravel Dusk, Codeception, and PHPUnit.
keywords:
  - php selenium grid setup
  - run php tests on cloud
  - php selenium webdriver tutorial
  - php cross browser testing
  - selenium php automation example
  - php remote selenium testing
  - behat laravel codeception phpunit selenium
image: /assets/images/og-images/selenium-testing-og.png

url: https://www.testmuai.com/support/docs/php-with-selenium-running-php-automation-scripts-on-testmu-selenium-grid/
site_name: TestMu AI
slug: php-with-selenium-running-php-automation-scripts-on-testmu-selenium-grid/
canonical: https://www.testmuai.com/support/docs/php-with-selenium-running-php-automation-scripts-on-testmu-selenium-grid/
---

import CodeBlock from '@theme/CodeBlock';
import {YOUR_LAMBDATEST_USERNAME, YOUR_LAMBDATEST_ACCESS_KEY} from "@site/src/component/keys";
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import BrandName, { BRAND_URL } from '@site/src/component/BrandName';
import VerifiedTag from '@site/src/component/verifiedTag';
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
      "@id": "https://www.testmuai.com/support/docs/php-with-selenium-running-php-automation-scripts-on-testmu-selenium-grid/"
    },
    "headline": "How to Run Selenium Tests With PHP on TestMu AI",
    "description": "Run PHP Selenium tests on the TestMu AI cloud grid across 10,000+ browsers. Covers Behat, Laravel Dusk, Codeception, and PHPUnit.",
    "url": "https://www.testmuai.com/support/docs/php-with-selenium-running-php-automation-scripts-on-testmu-selenium-grid/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Web Automation",
    "keywords": [
      "php selenium grid setup",
      "run php tests on cloud",
      "php selenium webdriver tutorial",
      "behat laravel codeception phpunit selenium"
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
        "name": "A capabilities array passing your browser and OS choices to the grid",
        "codeSampleType": "code snippet",
        "programmingLanguage": "PHP",
        "text": "$capabilities = array(\n    \"build\" => \"your build name\",\n    \"name\" => \"your test name\",\n    \"platform\" => \"Windows 10\",\n    \"browserName\" => \"Chrome\",\n    \"version\" => \"latest\"\n);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Clone the Behat sample GitHub project",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "codeRepository": "https://github.com/LambdaTest/behat-selenium-sample",
        "text": "git clone https://github.com/LambdaTest/behat-selenium-sample\ncd behat-selenium-sample"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Set your browser and OS in the Behat config",
        "codeSampleType": "code snippet",
        "programmingLanguage": "PHP",
        "text": "return (new Config())\n    ->withProfile((new Profile('default'))\n        ->withSuite((new Suite('default'))\n            ->addContext('FeatureContext', [\n                'parameters' => [\n                    'server' => 'hub.lambdatest.com',\n                    'user' => 'YOUR_LAMBDATEST_USERNAME',\n                    'key' => 'YOUR_LAMBDATEST_ACCESS_KEY',\n                    'capabilities' => [\n                        'build' => 'behat-selenium-sample',\n                        'name' => 'single-behat-test',\n                    ],\n                    'environments' => [\n                        [\n                            'browserName' => 'chrome',\n                            'browserVersion' => 'latest',\n                            'platformName' => 'Windows10',\n                        ],\n                    ],\n                ],\n            ])));"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Install dependencies and run a single test, or in parallel",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "composer install\ncomposer single\ncomposer parallel"
      }
    ],
    "dateModified": "2026-09-09T19:13:32+05:30"
  }) }}
/>

# How to Run Selenium Tests With PHP on TestMu AI
---


Run your PHP Selenium tests on the TestMu AI cloud grid across 10,000+ browser/device combinations. The setup is the same for every framework: you connect to the grid and pass your capabilities. This guide covers that shared flow once, then gives you a per-framework quickstart in the tabs below.

## Prerequisites
---

Before you start, you need a TestMu AI account with your credentials, plus PHP, Composer, and the Selenium WebDriver for PHP installed.

1. [Create a TestMu AI account](https://www.testmuai.com/register/?redirectTo=https://automation.lambdatest.com/build) if you don't have one.
2. Get your **Username** and **Access Key** from the [TestMu AI Dashboard](https://www.testmuai.com/login/?redirectTo=https://accounts.lambdatest.com/dashboard).
3. Install the latest [PHP](https://www.php.net/downloads) and [Composer](https://getcomposer.org/).
4. Install the Selenium WebDriver for PHP (pulled in by the sample projects via Composer).

On macOS Monterey and later, PHP is not preinstalled. Install [Homebrew](https://brew.sh/), then install PHP:

<VerifiedTag value="Verified" />

```bash
brew install php
```

On Windows, download PHP from [windows.php.net](https://windows.php.net/download/) and add it to your system `PATH`. See the [PHP Windows installation guide](https://www.php.net/manual/en/install.windows.php).

To run `composer` from any directory after downloading it, move `composer.phar` onto your `PATH`:

<VerifiedTag value="Verified" />

```bash
mv composer.phar /usr/local/bin/composer
```

For Windows, follow the [Composer Windows installation guide](https://getcomposer.org/doc/00-intro.md#installation-windows).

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

Every framework below connects to the grid and passes your browser and OS choices through a capabilities array:

<VerifiedTag value="Verified" />

```php
$capabilities = array(
    "build" => "your build name",
    "name" => "your test name",
    "platform" => "Windows 10",
    "browserName" => "Chrome",
    "version" => "latest"
);
```

What changes between frameworks is only how those capabilities are supplied: a PHP config file, a suite file, or an inline setup class. That is what each tab covers.

:::tip
Use the [Capabilities Generator](https://www.testmuai.com/capabilities-generator/) to build a capabilities block for any browser, version, and OS combination.
:::

## Run a Test in Your Framework
---

Each tab lists the framework-specific pieces. Clone the matching repo (it contains the full, ready-to-run project), then run.

<ScrollToQueryParam param="framework" targetId="run-a-test-in-your-framework" />

<Tabs className="docs__val" groupId="php-framework-tab" queryString="framework">

<TabItem value="behat" label="Behat" default>

Behat is BDD for PHP: feature files plus step definitions, with the grid config in a PHP file.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/behat-selenium-sample):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/behat-selenium-sample
cd behat-selenium-sample
```

2. Set your browser and OS in `config/single.conf.php`. The parts to edit are:

<VerifiedTag value="Verified" />

```php title="config/single.conf.php"
return (new Config())
    ->withProfile((new Profile('default'))
        ->withSuite((new Suite('default'))
            ->addContext('FeatureContext', [
                'parameters' => [
                    'server' => 'hub.lambdatest.com',
                    'user' => 'YOUR_LAMBDATEST_USERNAME',
                    'key' => 'YOUR_LAMBDATEST_ACCESS_KEY',
                    'capabilities' => [
                        'build' => 'behat-selenium-sample',
                        'name' => 'single-behat-test',
                    ],
                    'environments' => [
                        [
                            'browserName' => 'chrome',
                            'browserVersion' => 'latest',
                            'platformName' => 'Windows10',
                        ],
                    ],
                ],
            ])));
```

The sample reads `user` and `key` from the `LT_USERNAME` and `LT_ACCESS_KEY` environment variables you set in the [Set Your Credentials](#set-your-credentials) section.

3. Install the dependencies:

<VerifiedTag value="Verified" />

```bash
composer install
```

4. Run a single test, or in parallel:

<VerifiedTag value="Verified" />

```bash
composer single
composer parallel
```

The test then appears on the [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). A green status confirms it passed.

</TabItem>

<TabItem value="laravel" label="Laravel">

Laravel Dusk provides a fluent browser-automation API. Credentials and the grid live in the project's `.env` and `tests/DuskTestCase.php`.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/php-laravel-dusk-todo):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/php-laravel-dusk-todo
cd php-laravel-dusk-todo
```

2. Set your browser and OS in the `$capabilities` array:

<VerifiedTag value="Verified" />

```php
$capabilities = array(
    "build" => "LaravelDusk Build",
    "name" => "LaravelDusk Build",
    "platform" => "Windows 10",
    "browserName" => "Chrome",
    "version" => "latest"
);
```

3. Install the dependencies:

<VerifiedTag value="Verified" />

```bash
composer install
```

4. Run the test:

<VerifiedTag value="Verified" />

```bash
php artisan dusk
```

The test then appears on the [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). A green status confirms it passed.

</TabItem>

<TabItem value="codeception" label="Codeception">

Codeception configures the grid in its acceptance suite's WebDriver module, with credentials in the host URL.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/codeception-selenium-sample):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/codeception-selenium-sample
cd codeception-selenium-sample
```

2. Set your browser and OS in the acceptance suite config:

<VerifiedTag value="Verified" />

```yaml title="acceptance.suite.yml"
actor: AcceptanceTester
modules:
  enabled:
    - WebDriver:
        url: 'https://www.testmuai.com/'
        host: '%LT_USERNAME%:%LT_ACCESS_KEY%@hub.lambdatest.com'
        port: 80
        browser: firefox
        capabilities:
          name: 'Codeception Example'
          build: 'codeception-sample'
          browser: 'firefox'
          platform: 'Windows 10'
          version: 'latest'
```

In the `host` value, `%LT_USERNAME%` and `%LT_ACCESS_KEY%` are your `LT_USERNAME` and `LT_ACCESS_KEY` environment variables set in the [Set Your Credentials](#set-your-credentials) section.

3. Install the dependencies:

<VerifiedTag value="Verified" />

```bash
composer install
```

4. Run the test:

<VerifiedTag value="Verified" />

```bash
./vendor/bin/codecept run --steps
```

The test then appears on the [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). A green status confirms it passed.

</TabItem>

<TabItem value="phpunit" label="PHPUnit">

PHPUnit keeps capabilities inline in `LambdaTestSetup.php`, with Composer scripts for single and parallel runs.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/Php-PhpUnit-Selenium):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/Php-PhpUnit-Selenium
cd Php-PhpUnit-Selenium
```

2. Set your browser and OS in the `$capabilities` array (`LambdaTestSetup.php`):

<VerifiedTag value="Verified" />

```php
$capabilities = array(
    "build" => "Sample PHPUnit Build",
    "name" => "Sample PHPUnit Test",
    "platform" => "Windows 10",
    "browserName" => "Chrome",
    "version" => "latest"
);
```

3. Install the dependencies:

<VerifiedTag value="Verified" />

```bash
composer install
```

4. Run a single test, in parallel, or both:

<VerifiedTag value="Verified" />

```bash
composer single
composer parallel
composer test
```

The test then appears on the [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). A green status confirms it passed.

</TabItem>

</Tabs>

## View Your Results
---

Your test results, including video and command-by-command execution, appear on the [TestMu AI Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). Set the `network` capability to `true` to add network logs.

**Next steps:** If this is your first run, walk through [running your first Selenium test](/support/docs/testmu-running-your-first-selenium-test/) end to end. From there, explore the full set of [Selenium automation capabilities](/support/docs/selenium-automation-capabilities/) you can pass to the grid, learn how to [debug your Selenium tests](/support/docs/debugging-options/), and organize and [filter your Selenium tests](/support/docs/filter-your-selenium-tests/) as your suite grows.

## Next Steps
---

Continue with these related guides:

- [Running Your First Selenium Test](/support/docs/testmu-running-your-first-selenium-test/)
- [Selenium Automation Capabilities](/support/docs/selenium-automation-capabilities/)
- [Debugging Options](/support/docs/debugging-options/)
- [Filter Your Selenium Tests](/support/docs/filter-your-selenium-tests/)
- [Run your first PHP test on the Selenium grid](/support/docs/quick-guide-to-run-php-tests-on-testmu-selenium-grid/)
