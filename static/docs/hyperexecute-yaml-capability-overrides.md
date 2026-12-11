# YAML-Based Capability Overrides for Selenium Tests on HyperExecute

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

In Selenium-based testing, [capabilities](https://www.testmuai.com/support/docs/selenium-automation-capabilities/) are key-value pairs that define how and where your tests should run, such as browser type, version, OS, console logs, video recording, and more.

Previously, these capabilities were typically defined within the test script. With this new feature, you can now override or inject these directly from your **HyperExecute YAML** file. This gives you greater flexibility and eliminates the need to modify test scripts every time you change execution parameters.

## 🚀 Why Use YAML-Based Overrides?
| Benefit                      | Description                                                                |
| ---------------------------- | -------------------------------------------------------------------------- |
| No Code Changes Required     | Easily change capabilities without modifying your test script.             |
| Reusable & Configurable      | Use a single script across different environments with varying YAML files. |
| Cleaner Test Scripts         | Keeps your scripts capability-agnostic and environment-independent.        |

## ⚙️ How It Works
- Define a new `ltOptions` section inside your HyperExecute YAML file.
- Specify any desired capabilities as key-value pairs under `ltOptions`.
- During test execution, HyperExecute automatically merges these with the final capabilities passed to the Selenium session.
> All the capabilities defined under the `ltOptions` section are fully aligned with TestMu AI's standard capability structure. You can use any capability listed in our [TestMu AI Capabilities Generator](https://www.testmuai.com/capabilities-generator/).

## 🔑 Key Behavior Rules

| Case                                                | Behavior                                                   |
| --------------------------------------------------- | ---------------------------------------------------------- |
| Capability present in **both test script and YAML** | The **YAML value takes precedence**.                       |
| Capability present in **YAML but not in script**    | It is **automatically added** to the session capabilities. |
| Capability only in script                           | Used as-is unless overridden in YAML.                      |

> **📝 Note:** This feature is only supported for **Selenium**-based tests at the moment.

## Sample YAML with Capability Overrides

```yaml reference title="hyperexecute.yaml"
https://github.com/LambdaTest/testng-selenium-hyperexecute-sample/blob/main/yaml/linux/v1/testng_hyperexecute_linux_ltoptions.yaml
```

## 💡 Common Use Cases

| Use Case                      | Example Capability           |
| ----------------------------- | ---------------------------- |
| Changing browser type/version | `browserName`, `version`     |
| Controlling visual artifacts  | `video`, `console`, `visual` |
| Defining test metadata        | `build`, `name`              |
| Network capture and debugging | `network`, `tunnel`          |
| Switching Selenium versions   | `selenium_version`           |
