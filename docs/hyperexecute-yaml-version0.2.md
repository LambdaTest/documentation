---
id: hyperexecute-yaml-version0.2
title: "HyperExecute YAML v0.2: framework, flags and discovery config"
hide_title: false
sidebar_label: HyperExecute Yaml Version 0.2
description: Learn more about HyperExecute YAML 0.2
keywords:
  - TestMu AI Hyperexecute
  - TestMu AI Hyperexecute help
  - TestMu AI Hyperexecute documentation
url: https://www.testmuai.com/support/docs/hyperexecute-yaml-version0.2/
site_name: Hyperexecute Yaml Version 0.2
slug: hyperexecute-yaml-version0.2/
canonical: https://www.testmuai.com/support/docs/hyperexecute-yaml-version0.2/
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
      "@id": "https://www.testmuai.com/support/docs/hyperexecute-yaml-version0.2/"
    },
    "headline": "HyperExecute YAML v0.2: framework, flags and discovery config",
    "description": "Learn more about HyperExecute YAML 0.2",
    "url": "https://www.testmuai.com/support/docs/hyperexecute-yaml-version0.2/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Documentation",
    "keywords": [
      "TestMu AI Hyperexecute",
      "TestMu AI Hyperexecute help",
      "TestMu AI Hyperexecute documentation"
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
        "name": "name",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "framework:\n  name: \"maven/testng\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "name",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "appium: true\nframework:\u00a0\n\u00a0\u00a0name: \"maven/testng\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Both Maven and Gradle build tools are supported for the Java runners",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "framework:\n  name: gradle/testng"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "flags",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "framework:\n  name: \"maven/testng\"\n  flags: [\"-Dplatname=win\", \"-Dgroups=selenium-test\"]"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "discoveryFlags",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "framework:\n  name: \"maven/testng\"\n  discoveryFlags: [\"-Dgroups=selenium-test\"]"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "runnerFlags",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "framework:\n  name: \"maven/testng\"\n  runnerFlags: [\"-Dgroups=database\"]"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "discoveryType",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "framework:\n  name: maven/testng\n  #highlight-next-line\n  discoveryType: method\n  # instead of method you can also use xmltest or class as a discovery type\n  flags:\n    - \"-Dplatname=win\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "discoveryMode",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "framework:\n  name: gradle/testng\n  #highlight-next-line\n  discoveryMode: remote"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "workingDirectory",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "framework:\n  name: maven/testng\n  discoveryType: method\n  workingDirectory: src/main\n  flags:\n    - \"-Dplatname=win\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "defaultReports",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "framework:\n  name: maven/testng\n  defaultReports: false\n  flags:\n    - \"-Dplatname=win\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Our platform supports the following three regions",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "framework:\n  args:\n    region: us"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "To generate artifacts for your Espresso tests, add the artifacts: true flag in your YAML file",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "framework:\n  args:\n    artifacts: true"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "language",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "framework:\n  args:\n    language: es"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "locale",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "framework:\n  args:\n    locale: ES"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "mitmProxy",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "framework:\n  args:\n    mitmProxy: true"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Sample Yaml Version 0.2",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "---\nversion: 0.2\nrunson: win\n\nautosplit: true\nconcurrency: 2\n\npre:\n  # Skip execution of the tests in the pre step\n  - mvn dependency:resolve\n\nframework:\n  name: maven/testng\n  flags:\n    - \"-Dplatname=win\"\n  discoveryFlags: [\"-Dgroups=selenium-test\"]\n  runnerFlags: [\"-Dgroups=database\"]\n  discoveryType: method\n  discoveryMode: remote\n  workingDirectory: src/main\n  defaultReports: false\n  args:\n    region: ap\n    language: es\n    locale: es\n    mitmProxy: true\n\nretryOnFailure: true\nmaxRetries: 1\n\npost:\n  - ls target/surefire-reports/\n\nmergeArtifacts: true\nuploadArtefacts:\n - name: ExecutionSnapshots\n   path:\n    - target/surefire-reports/html/**"
      }
    ],
    "dateModified": "2026-11-11T14:00:00+05:30"
  }) }}
/>
This version introduces several new features and improvements over Version 0.1. This documentation outlines the changes and provides guidance on when to use Version 0.2 instead of Version 0.1.

:::info
- Currently supported frameworks are **maven/testng**, **maven/junit4**, **maven/junit5**, **maven/spock**, **gradle/testng**, **gradle/junit4**, **gradle/junit5**, **gradle/spock**, **dotnet/mstest**, and **dotnet/nunit**. See the per-family pages for runner details: [Java Runners (Maven and Gradle)](/support/docs/hyperexecute-java-runners/) and [.NET Runners (MSTest and NUnit)](/support/docs/hyperexecute-dotnet-runners/).
- Version 0.2 supports all the fields available in Version 0.1, except for [`testDiscovery`](/support/docs/deep-dive-into-hyperexecute-yaml/#testdiscovery) and [`testRunnerCommand`](/support/docs/deep-dive-into-hyperexecute-yaml/#testrunnercommand)
- The new [`framework`](/support/docs/hyperexecute-yaml-version0.2/#framework) flag has been introduced to configure the test framework.
:::

:::info On-premise deployments
On-prem, use `runson: linux` or `runson: win` and set `discoveryMode: remote`. See the [On-Premise User Guide](/support/docs/hyperexecute-on-premise-user-guide/#step-4-prepare-your-yaml).
:::

## Why to use HyperExecute YAML Version 0.2?

- The new framework feature supports caching by default. You do not have to specify any directories to cache for faster performance. If you adds the [`cacheKey`](/support/docs/deep-dive-into-hyperexecute-yaml/#cachekey) and [`cacheDirectories`](/support/docs/deep-dive-into-hyperexecute-yaml/#cachedirectories) keys in your yaml, the default caching gets disabled and preference is given to user specified cache.
- In Version 0.2, the support for [matrix mode](/support/docs/hyperexecute-matrix-multiplexing-strategy/) has been removed, and only [static discovery](/support/docs/deep-dive-into-hyperexecute-yaml/#mode) is available. This means that the discovery command will run on your system rather than in a matrix.
- Since the support for [`testRunnerCommand`](/support/docs/deep-dive-into-hyperexecute-yaml/#testrunnercommand) is removed, the test orchestration will be managed automatically.

## ```framework```

The ```framework``` field in HyperExecute YAML Version 0.2 allows you to configure the test framework settings. It provides more flexibility and customization options for your testing needs with the following parameters.

| Parameters | Type | Mandatory | Description|
|:---|:--|:---|:---|
| [name](#name) | String | Yes | You need to specify which testing framework you are using in your repo.|
| [flags](#flags) | Array | No | Command line flags to pass to the custom runner for both test discovery and execution.|
| [discoveryFlags](#discoveryflags) | Array | No | Command line flags to pass to the custom runner for test discovery only.|
| [runnerFlags](#runnerflags) | Array | No | Command line flags to pass to the custom runner for test execution only. |
| [discoveryType](#discoverytype) | String | No | Specifies the type of test discovery to use. Supported values are "method" and "class". The default is "method".|
| [discoveryMode](#discoverymode) | String | No | Specifies where the test discovery runs. Supported values are "local" and "remote".|
| [workingDirectory](#workingdirectory) | String | No | Specifies the working directory where all discovery and execution commands will be executed.|
| [defaultReports](#defaultreports) | Boolean | No | Specifies whether to create default reports for the specified framework.|
| [region](#region) | String | No | Specifies in which region you want to spin your appium tests.|
| [artifacts](#artifacts) | Boolean | No | Specifies whether to generate artifacts or not |
| [language](#language) | String | No | Specifies the device’s system language for the test session. This determines the language in which your app’s UI and strings will be displayed. |
| [locale](#locale) | String | No | Defines the regional format settings such as date, time, currency, and number conventions. |
| [mitmProxy](#mitmproxy) | Boolean | No | Capture network logs directly from emulator sessions using MITM. |

### `name`
Specifies the testing framework used in your repository.

<VerifiedTag value="Verified" />

```yaml
framework:
  name: "maven/testng"
``` 

To enable maven runner with Appium, you have to pass `appium: true` before the `framework` field

<VerifiedTag value="Verified" />

```yaml
appium: true
framework: 
  name: "maven/testng"
```

Two runner families are supported, each with a dedicated page covering its runners, discovery modes, prerequisites, and complete sample configurations:

| Family | Runners | Details |
|:--|:--|:--|
| **Java** (Maven & Gradle) | `maven/testng`, `maven/junit4`, `maven/junit5`, `maven/spock`, `gradle/testng`, `gradle/junit4`, `gradle/junit5`, `gradle/spock` | [Java Runners (Maven and Gradle)](/support/docs/hyperexecute-java-runners/) |
| **.NET** | `dotnet/mstest`, `dotnet/nunit` | [.NET Runners (MSTest and NUnit)](/support/docs/hyperexecute-dotnet-runners/) |

<VerifiedTag value="Verified" />

```yaml
framework:
  name: gradle/testng
```

### `flags`
Specifies the command line flags to pass to the custom runner for both test discovery and execution.

<VerifiedTag value="Verified" />

```yaml
framework:
  name: "maven/testng"
  flags: ["-Dplatname=win", "-Dgroups=selenium-test"]
```

### `discoveryFlags`
Specifies the command line flags to pass to the custom runner for test discovery only.

<VerifiedTag value="Verified" />

```yaml
framework:
  name: "maven/testng"
  discoveryFlags: ["-Dgroups=selenium-test"]
```

### `runnerFlags`
Specifies the command line flags to pass to the custom runner for test execution only.

<VerifiedTag value="Verified" />

```yaml
framework:
  name: "maven/testng"
  runnerFlags: ["-Dgroups=database"]
```

### `discoveryType`
Specifies the level at which user wants to discover the tests. Supported values are "method" and "class". The default is "method".

<VerifiedTag value="Verified" />

```yaml
framework:
  name: maven/testng
  #highlight-next-line
  discoveryType: method
  # instead of method you can also use xmltest or class as a discovery type
  flags:
    - "-Dplatname=win"
```
:::info
- For **maven/testng** and **gradle/testng** the supported discovery types are **method, class** and **xmltest**. The default is **method**.
- For all other Java runners (**maven/junit4**, **maven/junit5**, **maven/spock**, **gradle/junit4**, **gradle/junit5**, **gradle/spock**) the supported discovery types are **method** and **class**. The default is **method**.
- For **dotnet/mstest** and **dotnet/nunit** the supported discovery types are **method** and **class**. The default is **method**.

See the full per-runner matrices on the [Java Runners](/support/docs/hyperexecute-java-runners/#discoverytype-matrix) and [.NET Runners](/support/docs/hyperexecute-dotnet-runners/#discoverytype--shard-grain) pages.
:::

### `discoveryMode`
Specifies where the test discovery runs. Supported values are `local` and `remote`.

- **`local`**: Test discovery runs on the same machine as the HyperExecute CLI and needs the framework dependencies available locally.
- **`remote`**: Test discovery runs on a dedicated remote Virtual Machine instead of your local machine. This centralizes discovery, shares the cache across execution tasks, and removes the need to install the framework dependencies locally. See [discovery modes](/support/docs/deep-dive-into-hyperexecute-yaml/#mode) for more details.

<VerifiedTag value="Verified" />

```yaml
framework:
  name: gradle/testng
  #highlight-next-line
  discoveryMode: remote
```

:::info
Remote discovery is supported for all runners. The `gradle/*` runners, `maven/spock`, and the .NET runners (`dotnet/mstest`, `dotnet/nunit`) are **remote-only** — requesting `local` discovery for them fails. The Maven TestNG/JUnit runners default to `local` and opt into remote.

See the per-runner mode matrices on the [Java Runners](/support/docs/hyperexecute-java-runners/#supported-runners-and-discovery-modes) and [.NET Runners](/support/docs/hyperexecute-dotnet-runners/#supported-frameworks) pages.
:::

### `workingDirectory`
<!-- Specifies the working directory where all discovery and execution commands will be executed. -->

The `working directory` specifies the location of the directory in which all test discovery and execution commands will be run, as well as the location of any files or directories that are created as a result of the command execution.  If the `workingDirectory` option is not specified, then the working directory will be the directory where the YAML file is located.

<VerifiedTag value="Verified" />

```yaml
framework:
  name: maven/testng
  discoveryType: method
  workingDirectory: src/main
  flags:
    - "-Dplatname=win"
```

### `defaultReports`
Specifies whether to create default reports for the specified framework.

<VerifiedTag value="Verified" />

```yaml
framework:
  name: maven/testng
  defaultReports: false
  flags:
    - "-Dplatname=win"
```

### `region`

The region parameter specifies the region or location where the Appium tests will be executed. Our platform supports the following three regions:

- ap (Asia-Pacific)
- us (United States)
- eu (European Union)

> The region parameter should always be defined under the `args` parameter, as shown in the below sample code.

<VerifiedTag value="Verified" />

```yaml
framework:
  args:
    region: us
```

### `artifacts`

To generate artifacts for your Espresso tests, add the `artifacts: true` flag in your YAML file:

<VerifiedTag value="Verified" />

```yaml
framework:
  args:
    artifacts: true
```

> 📕 Learn [how to perform group-based test discovery in TestNG](/support/docs/hyperexecute-how-to-perform-group-based-test-discovery-in-testng)


### `language`

Specifies the device’s system language for the test session. This determines the language in which your app’s UI and strings will be displayed.

<VerifiedTag value="Verified" />

```yaml
framework:
  args:
    language: es
```

### `locale`

Defines the regional format settings such as date, time, currency, and number conventions.

<VerifiedTag value="Verified" />

```yaml
framework:
  args:
    locale: ES
```


### `mitmProxy`

You can now capture network logs directly from emulator sessions using MITM. This enhancement enables deeper debugging of API calls, request/response payloads, and overall network traffic during test execution.

<VerifiedTag value="Verified" />

```yaml
framework:
  args:
    mitmProxy: true
```


## Sample Yaml Version 0.2

<VerifiedTag value="Verified" />

```yaml
---
version: 0.2
runson: win

autosplit: true
concurrency: 2

pre:
  # Skip execution of the tests in the pre step
  - mvn dependency:resolve

framework:
  name: maven/testng
  flags:
    - "-Dplatname=win"
  discoveryFlags: ["-Dgroups=selenium-test"]
  runnerFlags: ["-Dgroups=database"]
  discoveryType: method
  discoveryMode: remote
  workingDirectory: src/main
  defaultReports: false

retryOnFailure: true
maxRetries: 1

post:
  - ls target/surefire-reports/

mergeArtifacts: true
uploadArtefacts:
 - name: ExecutionSnapshots
   path:
    - target/surefire-reports/html/**
```

:::note
The `args` values (`region`, `artifacts`, `language`, `locale`, `mitmProxy`) documented above are **Appium/mobile only** — do not add them to a web job.

Complete, independently valid samples for every runner and use case live on the family pages: [Java sample configurations](/support/docs/hyperexecute-java-runners/#sample-configurations) and [.NET sample configurations](/support/docs/hyperexecute-dotnet-runners/#sample-configurations).
:::