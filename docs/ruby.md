---
id: ruby
title: How to Run Selenium Tests With Ruby on TestMu AI
toc_max_heading_level: 2
hide_title: true
sidebar_label: "Ruby"
description: "Run Ruby Selenium tests on the TestMu AI cloud grid across 10,000+ browsers. Covers Capybara, RSpec, and Test::Unit."
keywords:
  - ruby selenium grid setup
  - run ruby tests on cloud
  - ruby selenium webdriver tutorial
  - ruby cross browser testing
  - ruby selenium automation example
  - capybara rspec testunit selenium
image: /assets/images/og-images/selenium-testing-og.png

url: https://www.testmuai.com/support/docs/ruby-with-selenium-running-ruby-automation-scripts-on-testmu-selenium-grid/
site_name: TestMu AI
slug: ruby-with-selenium-running-ruby-automation-scripts-on-testmu-selenium-grid/
canonical: https://www.testmuai.com/support/docs/ruby-with-selenium-running-ruby-automation-scripts-on-testmu-selenium-grid/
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
      "@id": "https://www.testmuai.com/support/docs/ruby-with-selenium-running-ruby-automation-scripts-on-testmu-selenium-grid/"
    },
    "headline": "How to Run Selenium Tests With Ruby on TestMu AI",
    "description": "Run Ruby Selenium tests on the TestMu AI cloud grid across 10,000+ browsers. Covers Capybara, RSpec, and Test::Unit.",
    "url": "https://www.testmuai.com/support/docs/ruby-with-selenium-running-ruby-automation-scripts-on-testmu-selenium-grid/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Web Automation",
    "keywords": [
      "ruby selenium grid setup",
      "run ruby tests on cloud",
      "ruby selenium webdriver tutorial",
      "capybara rspec testunit selenium"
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
        "name": "A capabilities hash passing your browser and OS choices to the grid",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Ruby",
        "text": "lt_options = {\n  \"build\" => \"Ruby Selenium Build\",\n  \"name\" => \"Ruby Selenium Test\",\n  \"platformName\" => \"Windows 10\",\n  \"video\" => true\n}\n\noptions = Selenium::WebDriver::Options.chrome\noptions.browser_version = \"latest\"\noptions.add_option('LT:Options', lt_options)"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Clone the Capybara sample GitHub project",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "codeRepository": "https://github.com/LambdaTest/Capybara-Cucumber-Ruby",
        "text": "git clone https://github.com/LambdaTest/Capybara-Cucumber-Ruby\ncd Capybara-Cucumber-Ruby"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Set your browser and OS in the Capybara capabilities hash",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Ruby",
        "text": "common_caps:\n  \"build\": \"capybara-lambdatest\"\n  \"name\": \"single-Test\"\n\nbrowser_caps:\n  -\n    \"browserName\": \"chrome\"\n    \"version\": \"latest\"\n    \"platform\": \"Windows 11\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Install dependencies and run a single test, or in parallel",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "bundle install\nbundle exec rake single\nbundle exec rake parallel"
      }
    ],
    "dateModified": "2026-09-09T19:13:32+05:30"
  }) }}
/>

# How to Run Selenium Tests With Ruby on TestMu AI
---


Run your Ruby Selenium tests on the TestMu AI cloud grid across 10,000+ browser/device combinations. The setup is the same for every framework: you connect to the grid and pass your capabilities. This guide covers that shared flow once, then gives you a per-framework quickstart in the tabs below.

## Prerequisites
---

1. [Create a TestMu AI account](https://www.testmuai.com/register/?redirectTo=https://automation.lambdatest.com/build) if you don't have one.
2. Get your **Username** and **Access Key** from the [TestMu AI Dashboard](https://www.testmuai.com/login/?redirectTo=https://accounts.lambdatest.com/dashboard).
3. Install [Ruby](https://www.ruby-lang.org/en/downloads/) and the `gem` package manager.
4. Install the `selenium-webdriver` gem (and `parallel_tests` for parallel runs), pulled in by the sample projects via Bundler.

To install Ruby from the terminal:

<VerifiedTag value="Verified" />

```bash
# macOS (Homebrew)
brew install ruby

# Ubuntu / Debian
sudo apt-get install ruby-full
```

On Windows, use the [RubyInstaller](https://rubyinstaller.org/downloads/).

## Set Your Credentials
---

Your Username and Access Key are read from environment variables, set once per operating system.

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

With Selenium 4, you connect to the grid and pass your browser and OS choices through an `LT:Options` hash:

<VerifiedTag value="Verified" />

```ruby
lt_options = {
  "build" => "Ruby Selenium Build",
  "name" => "Ruby Selenium Test",
  "platformName" => "Windows 10",
  "video" => true
}

options = Selenium::WebDriver::Options.chrome
options.browser_version = "latest"
options.add_option('LT:Options', lt_options)
```

What changes between frameworks is only how the test is structured and launched. That is what each tab covers.

:::tip
Use the [Capabilities Generator](https://www.testmuai.com/capabilities-generator/) to build a capabilities block for any browser, version, and OS combination.
:::

## Run a Test in Your Framework
---

Each tab lists the framework-specific pieces. Clone the matching repo (it contains the full, ready-to-run project), then run.

<ScrollToQueryParam param="framework" targetId="run-a-test-in-your-framework" />

<Tabs className="docs__val" groupId="ruby-framework" queryString="framework">

<TabItem value="capybara" label="Capybara" default>

Capybara runs with Cucumber for BDD-style tests, driven by Bundler and Rake tasks.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/Capybara-Cucumber-Ruby):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/Capybara-Cucumber-Ruby
cd Capybara-Cucumber-Ruby
```

2. Set your browser and OS in `config/single.config.yml`:

<VerifiedTag value="Verified" />

```yaml title="config/single.config.yml"
common_caps:
  "build": "capybara-lambdatest"
  "name": "single-Test"

browser_caps:
  -
    "browserName": "chrome"
    "version": "latest"
    "platform": "Windows 11"
```

3. Install the project dependencies:

<VerifiedTag value="Verified" />

```bash
bundle install
```

4. Run a single test, or in parallel:

<VerifiedTag value="Verified" />

```bash
bundle exec rake single
bundle exec rake parallel
```

The test then appears on the [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). A green status confirms it passed.

</TabItem>

<TabItem value="rspec" label="RSpec">

RSpec loads capabilities from config YAML files and passes them to the remote WebDriver, run via Rake tasks.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/RSpec-Selenium-Sample):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/RSpec-Selenium-Sample
cd RSpec-Selenium-Sample
```

2. Set your browser and OS in `config/single.config.yml`, or in `config/parallel.config.yml` for parallel runs.
3. Install the project dependencies:

<VerifiedTag value="Verified" />

```bash
bundle install
```

4. Run a single test, or in parallel:

<VerifiedTag value="Verified" />

```bash
bundle exec rake single
bundle exec rake parallel
```

The test then appears on the [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build). A green status confirms it passed.

</TabItem>

<TabItem value="testunit" label="Test::Unit">

Test::Unit runs a Ruby test file directly, with the browser and OS set in `config.conf`, and no Bundler task runner.

1. Clone the [sample GitHub project](https://github.com/LambdaTest/Ruby-UnitTest-Selenium):

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/Ruby-UnitTest-Selenium
cd Ruby-UnitTest-Selenium
```

2. Set your browser and OS in `config.conf`:

<VerifiedTag value="Verified" />

```text title="config.conf"
LT_OPERATING_SYSTEM = Windows 10
LT_BROWSER=chrome
LT_BROWSER_VERSION=latest
```

Environment variables with the same names win over this file.

3. Install the project dependencies:

<VerifiedTag value="Verified" />

```bash
bundle install
```

4. Run the test:

<VerifiedTag value="Verified" />

```bash
ruby LambdaTest.rb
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

