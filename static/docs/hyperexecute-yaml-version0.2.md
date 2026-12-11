# HyperExecute Yaml Version 0.2

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

This version introduces several new features and improvements over Version 0.1. This documentation outlines the changes and provides guidance on when to use Version 0.2 instead of Version 0.1.

- Currently supported frameworks are **maven/testng**, **maven/junit4**, **maven/junit5**, **maven/spock**, **gradle/testng**, **gradle/junit4**, **gradle/junit5**, **gradle/spock**, **dotnet/mstest**, and **dotnet/nunit**. See the per-family pages for runner details: [Java Runners (Maven and Gradle)](https://www.testmuai.com/support/docs/hyperexecute-java-runners/) and [.NET Runners (MSTest and NUnit)](https://www.testmuai.com/support/docs/hyperexecute-dotnet-runners/).
- Version 0.2 supports all the fields available in Version 0.1, except for [`testDiscovery`](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#testdiscovery) and [`testRunnerCommand`](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#testrunnercommand)
- The new [`framework`](https://www.testmuai.com/support/docs/hyperexecute-yaml-version0.2/#framework) flag has been introduced to configure the test framework.

**On-premise deployments**
On-prem, use `runson: linux` or `runson: win` and set `discoveryMode: remote`. See the [On-Premise User Guide](https://www.testmuai.com/support/docs/hyperexecute-on-premise-user-guide/#step-4-prepare-your-yaml).

## Why to use HyperExecute YAML Version 0.2?

- The new framework feature supports caching by default. You do not have to specify any directories to cache for faster performance. If you adds the [`cacheKey`](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#cachekey) and [`cacheDirectories`](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#cachedirectories) keys in your yaml, the default caching gets disabled and preference is given to user specified cache.
- In Version 0.2, the support for [matrix mode](https://www.testmuai.com/support/docs/hyperexecute-matrix-multiplexing-strategy/) has been removed, and only [static discovery](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#mode) is available. This means that the discovery command will run on your system rather than in a matrix.
- Since the support for [`testRunnerCommand`](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#testrunnercommand) is removed, the test orchestration will be managed automatically.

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

```yaml
framework:
  name: "maven/testng"
```

To enable maven runner with Appium, you have to pass `appium: true` before the `framework` field

```yaml
appium: true
framework: 
  name: "maven/testng"
```

Two runner families are supported, each with a dedicated page covering its runners, discovery modes, prerequisites, and complete sample configurations:

| Family | Runners | Details |
|:--|:--|:--|
| **Java** (Maven & Gradle) | `maven/testng`, `maven/junit4`, `maven/junit5`, `maven/spock`, `gradle/testng`, `gradle/junit4`, `gradle/junit5`, `gradle/spock` | [Java Runners (Maven and Gradle)](https://www.testmuai.com/support/docs/hyperexecute-java-runners/) |
| **.NET** | `dotnet/mstest`, `dotnet/nunit` | [.NET Runners (MSTest and NUnit)](https://www.testmuai.com/support/docs/hyperexecute-dotnet-runners/) |

```yaml
framework:
  name: gradle/testng
```

### `flags`
Specifies the command line flags to pass to the custom runner for both test discovery and execution.

```yaml
framework:
  name: "maven/testng"
  flags: ["-Dplatname=win", "-Dgroups=selenium-test"]
```

### `discoveryFlags`
Specifies the command line flags to pass to the custom runner for test discovery only.

```yaml
framework:
  name: "maven/testng"
  discoveryFlags: ["-Dgroups=selenium-test"]
```

### `runnerFlags`
Specifies the command line flags to pass to the custom runner for test execution only.

```yaml
framework:
  name: "maven/testng"
  runnerFlags: ["-Dgroups=database"]
```

### `discoveryType`
Specifies the level at which user wants to discover the tests. Supported values are "method" and "class". The default is "method".

```yaml
framework:
  name: maven/testng
  #highlight-next-line
  discoveryType: method
  # instead of method you can also use xmltest or class as a discovery type
  flags:
    - "-Dplatname=win"
```

- For **maven/testng** and **gradle/testng** the supported discovery types are **method, class** and **xmltest**. The default is **method**.
- For all other Java runners (**maven/junit4**, **maven/junit5**, **maven/spock**, **gradle/junit4**, **gradle/junit5**, **gradle/spock**) the supported discovery types are **method** and **class**. The default is **method**.
- For **dotnet/mstest** and **dotnet/nunit** the supported discovery types are **method** and **class**. The default is **method**.

See the full per-runner matrices on the [Java Runners](https://www.testmuai.com/support/docs/hyperexecute-java-runners/#discoverytype-matrix) and [.NET Runners](https://www.testmuai.com/support/docs/hyperexecute-dotnet-runners/#discoverytype--shard-grain) pages.

### `discoveryMode`
Specifies where the test discovery runs. Supported values are `local` and `remote`.

- **`local`**: Test discovery runs on the same machine as the HyperExecute CLI and needs the framework dependencies available locally.
- **`remote`**: Test discovery runs on a dedicated remote Virtual Machine instead of your local machine. This centralizes discovery, shares the cache across execution tasks, and removes the need to install the framework dependencies locally. See [discovery modes](https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#mode) for more details.

```yaml
framework:
  name: gradle/testng
  #highlight-next-line
  discoveryMode: remote
```

Remote discovery is supported for all runners. The `gradle/*` runners, `maven/spock`, and the .NET runners (`dotnet/mstest`, `dotnet/nunit`) are **remote-only** — requesting `local` discovery for them fails. The Maven TestNG/JUnit runners default to `local` and opt into remote.

See the per-runner mode matrices on the [Java Runners](https://www.testmuai.com/support/docs/hyperexecute-java-runners/#supported-runners-and-discovery-modes) and [.NET Runners](https://www.testmuai.com/support/docs/hyperexecute-dotnet-runners/#supported-frameworks) pages.

### `workingDirectory`

The `working directory` specifies the location of the directory in which all test discovery and execution commands will be run, as well as the location of any files or directories that are created as a result of the command execution.  If the `workingDirectory` option is not specified, then the working directory will be the directory where the YAML file is located.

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

```yaml
framework:
  args:
    region: us
```

### `artifacts`

To generate artifacts for your Espresso tests, add the `artifacts: true` flag in your YAML file:

```yaml
framework:
  args:
    artifacts: true
```

> 📕 Learn [how to perform group-based test discovery in TestNG](https://www.testmuai.com/support/docs/hyperexecute-how-to-perform-group-based-test-discovery-in-testng)

### `language`

Specifies the device’s system language for the test session. This determines the language in which your app’s UI and strings will be displayed.

```yaml
framework:
  args:
    language: es
```

### `locale`

Defines the regional format settings such as date, time, currency, and number conventions.

```yaml
framework:
  args:
    locale: ES
```

### `mitmProxy`

You can now capture network logs directly from emulator sessions using MITM. This enhancement enables deeper debugging of API calls, request/response payloads, and overall network traffic during test execution.

```yaml
framework:
  args:
    mitmProxy: true
```

## Sample Yaml Version 0.2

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

The `args` values (`region`, `artifacts`, `language`, `locale`, `mitmProxy`) documented above are **Appium/mobile only** — do not add them to a web job.

Complete, independently valid samples for every runner and use case live on the family pages: [Java sample configurations](https://www.testmuai.com/support/docs/hyperexecute-java-runners/#sample-configurations) and [.NET sample configurations](https://www.testmuai.com/support/docs/hyperexecute-dotnet-runners/#sample-configurations).
