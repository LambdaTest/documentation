# Getting Started with TestMu AI Accessibility

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

TestMu AI Accessibility Testing helps teams find, understand, and fix accessibility issues across websites, web apps, and mobile apps, and plugs into your End-to-End (E2E) testing to catch them during automated runs.

## What Accessibility Testing covers

- **Manual Testing (DevTools)** -- browser-based scanning and assisted testing for websites and web apps.
- **Automation** -- [automated accessibility testing](https://www.testmuai.com/accessibility-automation/) in supported test frameworks (Selenium, Cypress, Playwright, and more).
- **Test Scheduling** -- recurring site scans driven by sitemaps, crawlers, or manual URL lists inside the Accessibility product (not the same doc set as the standalone Web Scanner product).
- **Web Scanner** -- the separate **Web Scanner** product in the docs sidebar, where you add URLs and run accessibility scans on that surface. Use Accessibility **Test Scheduling** when your workflow is native to Accessibility scheduling, not Web Scanner.
- **Mobile App Testing** -- manual and automated accessibility testing for native Android and iOS apps, including KaneAI-authored flows.
- **Reports** -- dashboard, issue views, [exporting and sharing](https://www.testmuai.com/support/docs/accessibility-exporting-sharing-reports/), passed tests, and bug reporting (issue-tracker connections live under **External integrations** in the sidebar, not inside Reports).
- **Integrations** (sidebar) -- **Integrations with TestMu AI products** (Web Scanner, KaneAI, HyperExecute with Selenium, and related surfaces) and **External integrations** (CI/CD, Jira/Slack) for how Accessibility connects to the rest of your toolchain.
- **Features** (sidebar: **Web**, then **Mobile**, then **Common**) -- **Web**: hide/restore, AI issue detection, capture screenshot, web score, fragment identifier, and PDF scanning; **Mobile**: scan tags; **Common**: remediation guidance and analytics widgets.
- **Checklists** -- coverage summaries, WCAG rule repositories, and manual verification guidance.
- **Accessibility MCP Server** -- AI-assisted accessibility analysis only. For installing and configuring the **platform-wide** TestMu AI MCP Server (all tools), use [TestMu AI MCP Server](https://www.testmuai.com/support/docs/testmu-mcp-server/) in the main docs sidebar.

## Choose your path

| If you want to... | Start here |
|-----|-----|
| Test a website manually | [Manual Testing (DevTools)](https://www.testmuai.com/support/docs/accessibility-devtools/) |
| Run your first browser scan quickly | [Run a Quick Scan](https://www.testmuai.com/support/docs/accessibility-testing-run-quick-scan/) |
| Run automated web tests | [Automation](https://www.testmuai.com/support/docs/accessibility-automation/) |
| Schedule recurring scans | [Test Scheduling](https://www.testmuai.com/support/docs/accessibility-test-scheduling/) |
| Use Web Scanner for scans | [Web Scanner](https://www.testmuai.com/support/docs/web-scanner-getting-started/) |
| Test a mobile app manually | [Manual App Scanner](https://www.testmuai.com/support/docs/accessibility-app-scanner/) |
| Run mobile automation | [Appium Automation](https://www.testmuai.com/support/docs/accessibility-native-app-automation-test/) |
| Author mobile flows in KaneAI | [KaneAI Mobile App Testing](https://www.testmuai.com/support/docs/kaneai-mobile-app-accessibility/) |
| View reports and issues | [Reports](https://www.testmuai.com/support/docs/accessibility-testing-navigating-dashboard/) |
| Connect CI/CD or Jira/Slack | [CI/CD Integration Guide](https://www.testmuai.com/support/docs/accessibility-cicd-integration-guide/) · [Integrations (Jira / Slack)](https://www.testmuai.com/support/docs/accessibility-report-integrations/) |
| Look up supported rules and gaps | [Web](https://www.testmuai.com/support/docs/accessibility-web-what-we-cover/) · [iOS](https://www.testmuai.com/support/docs/accessibility-ios-what-we-cover/) · [Android](https://www.testmuai.com/support/docs/accessibility-android-what-we-cover/) |
| Use AI-assisted analysis | [Accessibility MCP Server](https://www.testmuai.com/support/docs/accessibility-mcp-server/) |

Not sure which tool fits? See [Choose Your Tool](https://www.testmuai.com/support/docs/accessibility-choosing-the-right-tool/) for a detailed comparison.

## Quick setup

Use this section when you want the fastest path from "I need to test accessibility" to "I have my first report."

### Prerequisites

- Access to the Accessibility feature for your account
- A website, web app, or mobile app you are authorized to test
- The correct browser, device, framework, or scan surface for your use case

### First-run checklist

1. Pick the right product surface from the table above.
2. Confirm whether your flow is manual, automated, scheduled, or integrated through Web Scanner or KaneAI.
3. Run the scan.
4. Open the report in the [dashboard](https://www.testmuai.com/support/docs/accessibility-testing-navigating-dashboard/).
5. Review issue counts, severity, and next actions.

### Common mistakes to avoid

- Using DevTools when you actually need scheduled or automated execution.
- Using Web Scanner docs for the Accessibility-native scheduling surface.
- Using KaneAI guidance when your team is running direct Appium automation.

## How scan consumption works

Accessibility scan consumption is based on **how scans are triggered**, not on the number of unique URLs visited or the number of DOM changes on a page.

### Manual scan (`lambda-accessibility-scan`)

- Each scan hook invocation consumes **1 accessibility scan**.
- Calling the hook 3 times consumes 3 scans, regardless of how many automation commands run in between.
- Calling the hook twice on the same page consumes 2 scans.

### AutoScan (`accessibility.autoscan: true`)

- A scan is triggered by **interactive automation commands** such as navigation, clicks, and `executeScript()`.
- Each such command consumes **1 accessibility scan**.
- **Read only operations do not consume scans.** Examples are `findElement()`, explicit waits, and attribute reads.

In short, consumption is determined by the automation actions that trigger a scan, not by unique URLs or DOM changes. On an interaction heavy flow this matters, because every interaction on the same page counts as its own scan, so autoScan can consume more scans than the number of pages the test visits. Use the `lambda-accessibility-scan` hook when you want to control exactly how many scans a run consumes. See [Automating Accessibility Testing with Selenium](https://www.testmuai.com/support/docs/accessibility-automation-test/) for both approaches.

On real devices, app automation scans can be triggered either by the `lambda-accessibility-scan` hook, where each hook call is 1 scan, or by `accessibility.autoScan`, where each screen-changing command is 1 scan. With mobile autoScan, intelligent scan is on by default and skips screens that have not visibly changed, so those screens do not consume a scan. See [AutoScan for Mobile App Accessibility](https://www.testmuai.com/support/docs/accessibility-mobile-autoscan/) and [Native App Automation](https://www.testmuai.com/support/docs/accessibility-native-app-automation-test/).

## Accessibility standards

Accessibility Testing helps you work toward standards such as WCAG, ADA, EAA, and Section 508. Automated testing covers many rules, but it does not replace manual verification for every accessibility requirement. See the [Web](https://www.testmuai.com/support/docs/accessibility-web-what-we-cover/), [iOS](https://www.testmuai.com/support/docs/accessibility-ios-what-we-cover/), and [Android](https://www.testmuai.com/support/docs/accessibility-android-what-we-cover/) checklists for supported rules plus each platform’s **manual test checklist**, with links into each rule repository.

## Related accessibility guides

- [Accessibility Testing with Deque's axe](https://www.testmuai.com/support/docs/deque-integration/) — run automated accessibility checks using Deque's axe across 3000+ browsers.
- [Screen Reader / VoiceOver on Real Devices](https://www.testmuai.com/support/docs/screen-reader-voiceover-real-devices-browser/) — perform manual screen reader and VoiceOver testing on real devices.
- [Screen Reader Automation](https://www.testmuai.com/support/docs/accessibility-screen-reader-automation/) — run TalkBack and VoiceOver inside Appium tests on real devices, auto-generate a Screen Reader Report, and assert on spoken output with executor hooks.
- [Accessibility NUnit C# Test](https://www.testmuai.com/support/docs/accessibility-nunit-csharp-test/) — run automated accessibility checks from an NUnit (C#) test.
