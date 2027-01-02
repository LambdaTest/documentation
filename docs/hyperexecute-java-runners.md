---
id: hyperexecute-java-runners
title: HyperExecute Java Runners (Maven and Gradle)
hide_title: false
sidebar_label: Java Runners (Maven & Gradle)
description: Run TestNG, JUnit 4, JUnit 5, and Spock test suites on HyperExecute with YAML v0.2 — Maven and Gradle runners, local and remote test discovery.
keywords:
  - TestMu AI Hyperexecute
  - TestMu AI Hyperexecute help
  - TestMu AI Hyperexecute documentation
  - hyperexecute maven
  - hyperexecute gradle
  - hyperexecute testng
  - hyperexecute junit
  - hyperexecute spock
  - remote test discovery
url: https://www.testmuai.com/support/docs/hyperexecute-java-runners/
site_name: HyperExecute Java Runners (Maven and Gradle)
slug: hyperexecute-java-runners/
canonical: https://www.testmuai.com/support/docs/hyperexecute-java-runners/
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
      "name": "HyperExecute Java Runners (Maven and Gradle)",
      "item": "https://www.testmuai.com/support/docs/hyperexecute-java-runners/"
    }]
  })
}}
></script>

# HyperExecute Java Runners (Maven and Gradle)

* * *

To run a Java test suite with HyperExecute YAML [version 0.2](/support/docs/hyperexecute-yaml-version0.2/), set the `framework` field to a Maven or Gradle runner, such as `maven/testng`. Below you can see which runners exist, where their discovery runs (local vs remote), which `discoveryType` values each supports, the Gradle-specific constraints, and complete sample configurations.

Shared v0.2 concepts and the full `framework` field reference live on the [YAML Version 0.2](/support/docs/hyperexecute-yaml-version0.2/) page.

## Supported Runners and Discovery Modes

Test discovery runs in either **local** mode (on the machine running the HyperExecute CLI — the default for the Maven runners) or **remote** mode (on HyperExecute). In remote mode the discovery runs on HyperExecute rather than your machine, and execution is sharded across your `concurrency` / `autosplit` settings. Enable it by setting `discoveryMode: remote` on the `framework`.

| Runner | Build tool | Test framework | Discovery modes |
|:--|:--|:--|:--|
| `maven/testng` | Maven | TestNG | `local` (default) or `remote` |
| `maven/junit4` | Maven | JUnit 4 | `local` (default) or `remote` |
| `maven/junit5` | Maven | JUnit 5 | `local` (default) or `remote` |
| `maven/spock` | Maven | Spock | `remote` only |
| `gradle/testng` | Gradle | TestNG | `remote` only |
| `gradle/junit4` | Gradle | JUnit 4 | `remote` only |
| `gradle/junit5` | Gradle | JUnit 5 | `remote` only |
| `gradle/spock` | Gradle | Spock | `remote` only |

:::info Remote-only runners
All `gradle/*` runners and `maven/spock` support **remote discovery only** — a job requesting local discovery for these fails with `framework <name> only supports remote discovery`. The Maven TestNG/JUnit runners default to local and opt into remote via `discoveryMode: remote`.
:::

<VerifiedTag value="Verified" />

```yaml
framework:
  name: gradle/testng
  discoveryMode: remote
```

## `discoveryType` Matrix

The default is **method** for all Java runners, and the declared type behaves identically in local and remote discovery mode.

- `method` — one unit per test method (finest sharding).
- `class` — one unit per test class.
- `xmltest` — one unit per `<test>` entry in your TestNG suite XML (TestNG only). Use it when you already drive tests via a `testng.xml` with grouped or parameterized `<test>` blocks and want to shard at that level.

| Runner | Supported `discoveryType` (default in bold) |
|:--|:--|
| `maven/testng`, `gradle/testng` | **method**, class, xmltest |
| `maven/junit4`, `maven/junit5`, `maven/spock`, `gradle/junit4`, `gradle/junit5`, `gradle/spock` | **method**, class |

<VerifiedTag value="Verified" />

```yaml
framework:
  name: maven/testng
  discoveryType: method
  flags:
    - "-Dplatname=win"
```

## `baseCommand`

The **full invocation prefix** (build tool + goal/task) that replaces the default command. Defaults to `mvn test` for Maven runners and `gradle test` for Gradle runners when unset. The override replaces the *entire* prefix — supply the complete command, not a bare goal or task name. Framework flags and mode arguments are appended after it.

Set it inside the `framework` block:

```yaml
# maven — run the verify phase instead of test (or `mvn -o test` for offline mode)
framework:
  name: maven/testng
  baseCommand: mvn verify
```

```yaml
# gradle — run a custom Test task via the project's wrapper
framework:
  name: gradle/junit5
  discoveryMode: remote
  baseCommand: ./gradlew integrationTest
```

:::caution
Do **not** set a bare task or goal name such as `baseCommand: integrationTest`. The value must start with the build tool (`mvn`, `gradle`, or `./gradlew`), otherwise the generated command is invalid.
:::

## Gradle Prerequisites and Constraints

- **Gradle 7.0 or higher** and **JDK 8 or higher**. Builds on older Gradle versions fail fast with a clear error.
- Apply the `java` plugin in your `build.gradle` (the `groovy` plugin for Spock).
- The default Test task is `test`. To run a custom Test task, override the whole invocation with `baseCommand` (see above). If your project uses the Gradle wrapper, use `./gradlew …` — the override replaces the tool as well as the task.
- Kotlin DSL and multi-project builds are supported.
- HyperExecute injects its Gradle integration via an init script; it coexists with any `-I` scripts you pass and needs no change to your `build.gradle`.

## Spock

Spock runs on the JUnit Platform, so `gradle/spock` and `maven/spock` are executed by the JUnit 5 engine internally. You still write `gradle/spock` / `maven/spock` in your YAML — the mapping is automatic. No Spock-specific YAML is needed beyond a standard Spock 2.x project. For `maven/spock`, the project needs a Spock 2.x / JUnit Platform (Surefire JUnit 5 provider) setup.

## Sample Configurations

### Local Discovery — Full maven/testng Job

<VerifiedTag value="Verified" />

```yaml
---
version: 0.2
globalTimeout: 150
testSuiteTimeout: 150
testSuiteStep: 150

runson: win

autosplit: true
retryOnFailure: true

maxRetries: 1
concurrency: 5

pre:
  # Skip execution of the tests in the pre step
  - mvn dependency:resolve

post:
  - ls target/surefire-reports/

mergeArtifacts: true

uploadArtefacts:
 - name: ExecutionSnapshots
   path:
    - target/surefire-reports/html/**

framework:
  name: maven/testng
  defaultReports: false
  flags:
    - "-Dplatname=win"
```

### Remote Discovery — maven/testng

Also applies to `maven/junit4` / `maven/junit5` — change only the `name`.

<VerifiedTag value="Verified" />

```yaml
---
version: 0.2
runson: linux
concurrency: 4
autosplit: true
pre:
  - mvn dependency:resolve
framework:
  name: maven/testng
  discoveryMode: remote
```

### gradle/testng

<VerifiedTag value="Verified" />

```yaml
---
version: 0.2
runson: linux
concurrency: 4
autosplit: true
framework:
  name: gradle/testng
  discoveryMode: remote
```

### gradle/junit5

Use `name: gradle/junit4` for JUnit 4.

<VerifiedTag value="Verified" />

```yaml
---
version: 0.2
runson: linux
concurrency: 4
autosplit: true
framework:
  name: gradle/junit5
  discoveryMode: remote
```

### gradle/spock

The build applies the `groovy` plugin and uses Spock 2.x.

<VerifiedTag value="Verified" />

```yaml
---
version: 0.2
runson: linux
concurrency: 4
autosplit: true
framework:
  name: gradle/spock
  discoveryMode: remote
```

### maven/spock

<VerifiedTag value="Verified" />

```yaml
---
version: 0.2
runson: linux
concurrency: 4
autosplit: true
pre:
  - mvn dependency:resolve
framework:
  name: maven/spock
  discoveryMode: remote
```

### TestNG XML-Suite Discovery (`discoveryType: xmltest`)

<VerifiedTag value="Verified" />

```yaml
---
version: 0.2
runson: linux
concurrency: 4
autosplit: true
framework:
  name: gradle/testng
  discoveryMode: remote
  discoveryType: xmltest
```

### Custom Gradle Test Task via `baseCommand`

<VerifiedTag value="Verified" />

```yaml
---
version: 0.2
runson: linux
concurrency: 4
autosplit: true
framework:
  name: gradle/junit5
  discoveryMode: remote
  baseCommand: ./gradlew integrationTest
```

## Caching

The framework feature caches by default — you do not need to specify any directories. **Maven** runners cache the entire `~/.m2` directory; **Gradle** runners cache `~/.gradle/caches`, so subsequent tasks run faster.

Setting **both** [`cacheKey`](/support/docs/deep-dive-into-hyperexecute-yaml/#cachekey) and [`cacheDirectories`](/support/docs/deep-dive-into-hyperexecute-yaml/#cachedirectories) disables the default caching entirely and your configuration takes over.

Maven:

```yaml
cacheKey: '{{ checksum "pom.xml" }}'
cacheDirectories:
  - ~/.m2
```

Gradle:

```yaml
cacheKey: '{{ checksum "build.gradle" }}'
cacheDirectories:
  - ~/.gradle/caches
```

## Group-Based Test Discovery in TestNG

```java
import org.testng.annotations.*;

public class GroupIntegrationTest {

    @BeforeGroups("database")
    public void setupDB() {
        System.out.println("setupDB()");
    }

    @AfterGroups("database")
    public void cleanDB() {
        System.out.println("cleanDB()");
    }

    @Test(groups = "selenium-test")
    public void runSelenium() {
        System.out.println("runSelenium()");
    }

    @Test(groups = "selenium-test")
    public void runSelenium1() {
        System.out.println("runSelenium()1");
    }

    @Test(groups = "database")
    public void testConnectOracle() {
        System.out.println("testConnectOracle()");
    }

    @Test(groups = "database")
    public void testConnectMsSQL() {
        System.out.println("testConnectMsSQL");
    }

}
```

Add this flag in `discoveryFlags`:

```
-Dgroups=database
```

It discovers only the tests belonging to the group **database**. Use comma-separated values to specify multiple groups. Likewise, `excludedGroups` runs all but a certain set of groups:

```
-DexcludedGroups=database
```

You can also specify `groups` or `excludedGroups` in `pom.xml` itself:

```xml
<plugins>
    [...]
      <plugin>
        <groupId>org.apache.maven.plugins</groupId>
        <artifactId>maven-surefire-plugin</artifactId>
        <version>2.22.1</version>
        <configuration>
          <groups>database,selenium-test</groups>
        </configuration>
      </plugin>
    [...]
</plugins>
```

For `gradle/testng`, pass the same `-Dgroups` / `-DexcludedGroups` flags via `discoveryFlags` — the Surefire `<configuration>` above is Maven-only.
