# Appium TestNG

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Use this guide when **Appium** drives Android or iOS tests and **TestNG** is your runner. Accessibility still depends on **session capabilities** plus **`lambda-accessibility-scan`** at stable UI states.

## Prerequisites

- Appium Java client (or matching stack) + TestNG
- App build reachable by the grid
- Accessibility entitlement

## Onboarding path

### 1. Configure capabilities in `@BeforeClass` / `@BeforeMethod`

Illustrative Java pattern (adapt platform names, device, and app paths to your suite):

```java
UiAutomator2Options options = new UiAutomator2Options();
options.setDeviceName("Pixel.*");
options.setApp("lt://APP_ID"); // or storage URL per your setup
options.setCapability("accessibility", true);
// options.setCapability("accessibility.autoscan", true); // optional
AppiumDriver driver = new AndroidDriver(new URL("https://mobile-hub.lambdatest.com/wd/hub"), options);
```

Use the **official capability set** your account documentation lists for the current Appium version. The critical addition is `"accessibility": true`.

To scan every screen your test reaches without a hook call at each one, set `accessibility.autoScan` to `true` on the session. See [AutoScan for Mobile App Accessibility](https://www.testmuai.com/support/docs/accessibility-mobile-autoscan/). Keep the hook where you need a scan at an exact moment.

### 2. Call the scan hook after navigation

```java
((JavascriptExecutor) driver).executeScript("lambda-accessibility-scan");
```

Place this **after** explicit waits for loading spinners, animations, or lazy content.

### 3. Run TestNG

```bash
mvn test
```

### 4. Review reports

Open **[Navigating the Dashboard](https://www.testmuai.com/support/docs/accessibility-testing-navigating-dashboard/)** and locate the session’s accessibility results.

## Troubleshooting

| Symptom | What to check |
|--------|----------------|
| Hook throws | Driver must be a session where accessibility capability was set; verify spelling `lambda-accessibility-scan`. |
| Empty report | Hook never called, or the screen never reached a stable state. To cover every screen without per-screen hooks, enable [AutoScan](https://www.testmuai.com/support/docs/accessibility-mobile-autoscan/). |

## Related docs

- [Native App Automation Appium (Overview)](https://www.testmuai.com/support/docs/accessibility-native-app-automation-test/)
- [Appium WebdriverIO](https://www.testmuai.com/support/docs/accessibility-appium-webdriverio/)
- [Tag Support for Accessibility Scans](https://www.testmuai.com/support/docs/accessibility-tag-support/)
