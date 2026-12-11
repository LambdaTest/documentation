# Native App Automation Appium (Overview)

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Native App Automation uses **Appium** with the **`lambda-accessibility-scan`** hook to generate accessibility results during **Android** or **iOS** test runs on the TestMu AI grid.

There are two ways to trigger scans on a real device. Call `lambda-accessibility-scan` at each screen you want covered, as described below, or set `accessibility.autoScan` to `true` and have every screen your test reaches scanned automatically. See [AutoScan for Mobile App Accessibility](https://www.testmuai.com/support/docs/accessibility-mobile-autoscan/) and [Scan Configurations via Capabilities](https://www.testmuai.com/support/docs/accessibility-automation-scan-configurations/).

## When to use this

Use this page when your team **already runs Appium** for functional tests and wants accessibility checks in the **same execution path** with deterministic checkpoints.

## Prerequisites

- Appium client and test project targeting TestMu AI **real devices** or emulators per your subscription
- `LT_USERNAME` / `LT_ACCESS_KEY` available to the process
- Accessibility enabled on the mobile session (see framework guides below for capability examples)

## Onboarding: first automated mobile accessibility run

1. **Reuse a green Appium suite** without accessibility first: confirm install, locators, and hub connectivity.
2. **Add accessibility capability** on the session (exact key names align with your Appium server version; mirror the examples in [Appium TestNG](https://www.testmuai.com/support/docs/accessibility-appium-testng/) or [Appium WebdriverIO](https://www.testmuai.com/support/docs/accessibility-appium-webdriverio/)).
3. After each **stable screen** (post-navigation waits), call:

```java
driver.executeScript("lambda-accessibility-scan");
```

4. **Run a single test method** to validate a report appears under Accessibility for that build.
5. Open **[Navigating the Dashboard](https://www.testmuai.com/support/docs/accessibility-testing-navigating-dashboard/)** and locate the session’s accessibility report.
6. Expand coverage to full suites only after reports look stable.

## Typical workflow (summary)

1. Upload the app and configure the Appium session.
2. Enable Accessibility in the session capabilities.
3. Trigger `lambda-accessibility-scan` at important checkpoints, or enable [AutoScan](https://www.testmuai.com/support/docs/accessibility-mobile-autoscan/) to scan every screen the test reaches.
4. Review the report in the dashboard.

## Product boundary

This page is for direct Appium-based automation. If you are authoring the flow in KaneAI, use [Mobile App Accessibility Testing](https://www.testmuai.com/support/docs/kaneai-mobile-app-accessibility/). If you want manual screen-by-screen testing, use [Accessibility App Scanner (Overview)](https://www.testmuai.com/support/docs/accessibility-app-scanner/).

## Related docs

- [AutoScan for Mobile App Accessibility](https://www.testmuai.com/support/docs/accessibility-mobile-autoscan/)
- [Scan Configurations via Capabilities (Automation)](https://www.testmuai.com/support/docs/accessibility-automation-scan-configurations/)
- [Rule and Category Exclusion for Mobile App Accessibility](https://www.testmuai.com/support/docs/accessibility-mobile-rule-exclusion/)
- [Appium TestNG](https://www.testmuai.com/support/docs/accessibility-appium-testng/)
- [Appium WebdriverIO](https://www.testmuai.com/support/docs/accessibility-appium-webdriverio/)
- [Accessibility App Scanner (Overview)](https://www.testmuai.com/support/docs/accessibility-app-scanner/)
- [Tag Support for Accessibility Scans](https://www.testmuai.com/support/docs/accessibility-tag-support/)
- [Screen Reader Automation (Overview)](https://www.testmuai.com/support/docs/accessibility-screen-reader-automation/)
