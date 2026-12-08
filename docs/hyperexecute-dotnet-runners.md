---
id: hyperexecute-dotnet-runners
title: HyperExecute .NET Runners (MSTest and NUnit)
hide_title: false
sidebar_label: .NET Runners (MSTest & NUnit)
description: Run MSTest and NUnit test suites on HyperExecute with YAML v0.2 framework-based remote test discovery — no discovery command or testRunnerCommand needed.
keywords:
  - TestMu AI Hyperexecute
  - TestMu AI Hyperexecute help
  - TestMu AI Hyperexecute documentation
  - hyperexecute dotnet
  - hyperexecute mstest
  - hyperexecute nunit
  - remote test discovery
url: https://www.testmuai.com/support/docs/hyperexecute-dotnet-runners/
site_name: HyperExecute .NET Runners (MSTest and NUnit)
slug: hyperexecute-dotnet-runners/
canonical: https://www.testmuai.com/support/docs/hyperexecute-dotnet-runners/
---

import VerifiedTag from '@site/src/component/verifiedTag';

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [{
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.testmuai.com"
    },{
      "@type": "ListItem",
      "position": 2,
      "name": "Support",
      "item": "https://www.testmuai.com/support/docs/"
    },{
      "@type": "ListItem",
      "position": 3,
      "name": "HyperExecute .NET Runners (MSTest and NUnit)",
      "item": "https://www.testmuai.com/support/docs/hyperexecute-dotnet-runners/"
    }]
  })
}}
></script>

# HyperExecute .NET Runners (MSTest and NUnit)

* * *

HyperExecute YAML [Version 0.2](/support/docs/hyperexecute-yaml-version0.2/) supports framework-based **remote test discovery** for .NET: declare a `framework` block and HyperExecute discovers your MSTest or NUnit tests on the worker from the built assembly, then shards them across your `concurrency` automatically. You do not write a grep-based discovery command or a `testRunnerCommand`.

Shared v0.2 concepts and the full `framework` field reference live on the [YAML Version 0.2](/support/docs/hyperexecute-yaml-version0.2/) page. This page covers the two .NET framework names, how they discover and shard tests, how to point them at your project, and complete sample configurations.

## Quick Start

```yaml
version: "0.2"
runson: linux

autosplit: true
concurrency: 4

pre:
  - dotnet build -c Release

framework:
  name: dotnet/nunit     # or dotnet/mstest
  discoveryMode: remote

runtime:
  language: dotnet
  version: "8.0"
```

Run it with the [HyperExecute CLI](/support/docs/hyperexecute-cli-run-tests-on-hyperexecute-grid/):

```bash
./hyperexecute --user $LT_USERNAME --key $LT_ACCESS_KEY --config .hyperexecute.yaml
```

That is the whole configuration for a single-project repository: no discovery command, no `testRunnerCommand`, and no project or assembly paths — the runner locates your test project and built assembly itself.

## Supported Frameworks

| Runner | Test framework | Discovery modes | Discovery types |
|:--|:--|:--|:--|
| `dotnet/mstest` | MSTest (`MSTest.TestAdapter`) | `remote` only | `method` (default), `class` |
| `dotnet/nunit` | NUnit (`NUnit3TestAdapter`) | `remote` only | `method` (default), `class` |

Your test project must reference the matching test adapter package (`MSTest.TestAdapter` or `NUnit3TestAdapter`) — the same packages `dotnet test` needs.

:::info
The runner routes each test by the adapter that discovered it, not by the `framework.name` suffix. A project that references both the MSTest and NUnit adapters runs correctly under either name, with all tests retained.
:::

## `framework` Parameters for .NET

| Parameter | Values | Default | Notes |
|:--|:--|:--|:--|
| `name` | `dotnet/mstest`, `dotnet/nunit` | — | Mandatory. |
| `discoveryMode` | `remote` | `remote` | The .NET runners are remote-only. Requesting `local` discovery fails with `framework dotnet/... only supports remote discovery`. |
| `discoveryType` | `method`, `class` | `method` | Shard grain — see below. `xmltest` is TestNG-only and is rejected for .NET. |
| `flags` | Array | *(empty)* | Only needed for multi-project repositories — see [Pointing at Your Project](#pointing-at-your-project). |

### `discoveryType` — Shard Grain

| Value | Shard grain | When to use |
|:--|:--|:--|
| `method` | One shard per test method | Default. Finest split, best load balancing. |
| `class` | One shard per test class (class-atomic) | Suites where methods in a class share state: `[ClassInitialize]`, `[OneTimeSetUp]`, NUnit `[Order]`. |

The declared `discoveryType` applies to both discovery and every execution shard.

**Data-driven tests** (`[DataRow]`, `[TestCase]`, `[DynamicData]`, `[TestCaseSource]`) are discovered at **method grain**: all rows of a parameterized method form one shard and always run together on one worker, while the dashboard still reports one result row per data row. Discovery counts can therefore be lower than `dotnet test --list-tests`, which lists one entry per row — the executed totals match.

## Build in `pre:` — the Runner Never Builds

HyperExecute drives your **already-built** assembly; it never builds, restores, or modifies your project. Your `pre:` step must produce the DLL:

```yaml
pre:
  - dotnet build -c Release
```

NuGet packages are cached between runs automatically, keyed on your project files. The runner binary itself is provisioned on the worker by HyperExecute — there is nothing to install or reference from your repository.

## Pointing at Your Project

For a **single-project repository you need no flags**. The runner finds the `.csproj` (searching the repository tree, skipping `bin`/`obj`) and resolves the built assembly by evaluating the project with MSBuild — so `Directory.Build.props`, a custom `OutputPath`, `UseArtifactsOutput`, and multi-targeting all resolve correctly.

The runner never guesses: if several projects or several built assemblies are found, the job fails with a clear error listing the candidates instead of picking one.

| Repository shape | What to pass |
|:--|:--|
| Single test project — anywhere in the repo, any output layout | nothing |
| Multiple `.csproj` files | `--project <path-to-csproj>` |
| Multiple built candidates (e.g. both Debug and Release built) | `--assembly <path-to-dll>` |

Flags go in `framework.flags` and apply to both discovery and execution:

```yaml
framework:
  name: dotnet/nunit
  discoveryMode: remote
  flags:
    - --project
    - Tests/MyTests.csproj
```

## Runtime Selection and Supported Versions

Pick the worker's .NET runtime with the `runtime` block:

```yaml
runtime:
  language: dotnet
  version: "8.0"     # "6.0" is also validated
```

| Requirement | Detail |
|:--|:--|
| .NET (Core) test projects | `net5.0` and above |
| .NET Framework test projects | `net462` and above, Windows workers only |
| End-of-life runtimes (e.g. `netcoreapp3.1`) | Rejected by a preflight check with a clear error — retarget `net6.0`+ |

### OS Coverage

`runson: linux`, `win`, `win11`, and `mac` are all supported and validated. On Windows workers, set short NuGet cache paths to keep file paths well under the Windows path-length limit:

```yaml
env:
  NUGET_PACKAGES: 'C:\nuget_global_cache'
  NUGET_HTTP_CACHE_PATH: 'C:\nuget_http_cache'
  NUGET_PLUGINS_CACHE_PATH: 'C:\nuget_plugins_cache'
```

## YAML Validation

HyperExecute validates v0.2 .NET configs at submit time (and under `hyperexecute --validate`), so mistakes fail fast with a clear message instead of producing an empty or broken job:

| Mistake | Error |
|:--|:--|
| A legacy `testDiscovery:` block alongside `framework.discoveryMode: remote` | `remove the legacy testDiscovery block; v0.2 remote discovery is driven by framework.discoveryMode` |
| `discoveryType` not in the supported set (e.g. `xmltest`) | `Invalid value provided for discovery type for framework nunit` |
| `concurrency` (or `parallelism`) negative | `concurrency must be a positive integer (got: -1)` |

:::caution Do not mix v0.1 and v0.2 discovery
A v0.2 remote-discovery config must **not** contain a `testDiscovery:` section — that field belongs to the legacy v0.1 flow. Only `framework.discoveryMode: remote` together with `autosplit: true` drives v0.2 remote discovery.
:::

## Sample Configurations

Three public sample repositories are maintained with v0.2 configs you can copy, including per-OS variants:

| Repository | Stack | Runtime | Grain |
|:--|:--|:--|:--|
| [nunit-selenium-hyperexecute-sample](https://github.com/LambdaTest/nunit-selenium-hyperexecute-sample) | NUnit + Selenium | net8.0 | method |
| [dotnet_playwright_hyperexecute_sample](https://github.com/LambdaTest/dotnet_playwright_hyperexecute_sample) | NUnit + Playwright (CDP) | net8.0 | method |
| [hypertest-c-sharp-demo](https://github.com/LambdaTest/hypertest-c-sharp-demo) | NUnit + Selenium | net6.0 | class |

### NUnit + Selenium (Method Grain)

<VerifiedTag value="Verified" />

```yaml
---
version: "0.2"
runson: linux

autosplit: true
concurrency: 2

env:
  NUGET_PACKAGES: '/home/ltuser/.nuget/packages/'
  NUGET_HTTP_CACHE_PATH: '/home/ltuser/.local/share/NuGet/v3-cache'
  NUGET_PLUGINS_CACHE_PATH: '/home/ltuser/.local/share/NuGet/plugins-cache'

pre:
  - dotnet restore
  - dotnet build -c Release --no-restore

framework:
  name: dotnet/nunit
  discoveryMode: remote
  discoveryType: method

retryOnFailure: true
maxRetries: 1

runtime:
  language: dotnet
  version: "8.0"
```

### NUnit + Playwright on Windows

Playwright tests that connect to the CDP endpoint need a worker-local `playwright` npm package matching your `Microsoft.Playwright` NuGet version on **Windows and macOS** workers (Linux workers ship it preinstalled). Without it, test SetUp fails with `failed to setup CDP grid: non-200 status code: 500`.

<VerifiedTag value="Verified" />

```yaml
---
version: "0.2"
runson: win

autosplit: true
concurrency: 3

globalTimeout: 90
testSuiteTimeout: 90
testSuiteStep: 90

retryOnFailure: true
maxRetries: 1

env:
  HYPEREXECUTE_PLATFORM: "Windows 10"
  NUGET_PACKAGES: 'C:\nuget_global_cache'
  NUGET_HTTP_CACHE_PATH: 'C:\nuget_http_cache'
  NUGET_PLUGINS_CACHE_PATH: 'C:\nuget_plugins_cache'

pre:
  # the CDP grid session needs a worker-local playwright matching the
  # Microsoft.Playwright NuGet version in the csproj
  - npm install playwright@1.49.0 --save-exact
  - dotnet build -c Release

framework:
  name: dotnet/nunit
  discoveryMode: remote
  discoveryType: method

runtime:
  language: dotnet
  version: "8.0"
```

### Class-Grain Sharding (net6.0)

One shard per test class — here 100 tests in 10 classes become 10 class-atomic shards over 5 workers:

<VerifiedTag value="Verified" />

```yaml
---
version: "0.2"
runson: linux

autosplit: true
concurrency: 5

globalTimeout: 90
testSuiteTimeout: 90
testSuiteStep: 90

# Selenium shards emit output in batches; keep the idle monitor from
# killing a quiet-but-working scenario.
idleTimeout: 900

retryOnFailure: true
maxRetries: 1

pre:
  - dotnet build HyperTestDemos.sln -c Release

framework:
  name: dotnet/nunit
  discoveryMode: remote
  discoveryType: class

runtime:
  language: dotnet
  version: "6.0"
```

## Tips for Selenium / Grid Jobs

- Long shards that emit output in batches can trip the idle monitor — set `idleTimeout: 900`.
- Keep per-worker parallelism sane: NUnit `[assembly: LevelOfParallelism(N)]` × `concurrency` = concurrent grid sessions. If you hit session-create timeouts, lower one of them.

## Troubleshooting

| Symptom | Cause | Fix |
|:--|:--|:--|
| Config rejected: `remove the legacy testDiscovery block…` | v0.2 config still carries a v0.1 `testDiscovery:` section | Delete the `testDiscovery:` block; keep only `framework.discoveryMode: remote` |
| Discovery fails: "anchor … resolves to N .csproj" | Multiple projects in the repository | Add `--project <csproj>` to `framework.flags` |
| Discovery fails: "found N built assembly candidates" | Several configurations or target frameworks built (e.g. Debug and Release) | Pass `--assembly <dll>` to disambiguate |
| Discovery fails with an unsupported-runtime error | Project targets an end-of-life runtime (e.g. `netcoreapp3.1`) | Retarget `net6.0`+ and match the `runtime:` block |
| Zero tests discovered; failing task | Build step missing from `pre:`, or the assembly has no test adapter | Verify `pre:` builds the project and it references `NUnit3TestAdapter` / `MSTest.TestAdapter` |
| Playwright SetUp fails on win/mac: `failed to setup CDP grid: non-200 status code: 500` | No worker-local playwright npm package for the CDP session | Add `npm install playwright@<Microsoft.Playwright version> --save-exact` to `pre:` |
| Shards killed with "idle inactivity" while tests run | Batched output with long quiet stretches | Set `idleTimeout` (e.g. `900`) |
| Grid session-create timeouts | Too many concurrent sessions (`LevelOfParallelism` × `concurrency`) | Lower one of them |

## Frequently Asked Questions

**Do I need a discovery command or `testRunnerCommand`?**
No. The `framework` block replaces both. `baseCommand` is not normally needed for .NET either.

**Does the runner build my project?**
Never. It drives the assembly your `pre:` step built, and makes no change to your project or build.

**How are parameterized tests counted?**
Discovery shows one entry per test method; execution reports one result per data row. A method's rows always run together on one worker.

**Can I still use my v0.1 YAML?**
Yes — v0.1 configs keep working unchanged. v0.2 remote discovery is the recommended path for new .NET projects.
