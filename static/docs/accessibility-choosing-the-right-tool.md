# Choosing the Right Accessibility Tool

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

TestMu AI **Accessibility Testing** spans browser DevTools, web automation, scheduled and Web Scanner scans, native mobile (manual and Appium), reports, checklists, and optional AI/MCP workflows. Use this page as a **router**: match your situation to a starting doc, then follow the linked guides for setup and onboarding.

If you are new to the product, read **[Getting Started with Accessibility Testing](https://www.testmuai.com/support/docs/accessibility-testing/)** first. It lists every major path in one place.

## Quick decision table

| I need to… | Start here |
|------------|----------------|
| Manually scan a website in the browser | [Accessibility DevTools (Overview)](https://www.testmuai.com/support/docs/accessibility-devtools/) |
| Run accessibility inside Selenium/Cypress/Playwright/etc. | [Accessibility Automation (Overview)](https://www.testmuai.com/support/docs/accessibility-automation/) → your [framework doc](#use-automation-when) |
| Schedule recurring scans inside Accessibility (sitemap/CSV/crawler) | [Test Scheduling - Sitemap (Overview)](https://www.testmuai.com/support/docs/accessibility-test-scheduling/) |
| Run scans from the **Web Scanner** product | [Getting Started with Web Scanner](https://www.testmuai.com/support/docs/web-scanner-getting-started/) → [Starting an Accessibility Scan with Web Scanner](https://www.testmuai.com/support/docs/web-scanner-accessibility-scan/) |
| Manually test a **native app** on a real device | [Accessibility App Scanner (Overview)](https://www.testmuai.com/support/docs/accessibility-app-scanner/) |
| Get accessibility from **Appium** code | [Native App Automation Appium (Overview)](https://www.testmuai.com/support/docs/accessibility-native-app-automation-test/) |
| Author mobile flows in **KaneAI** with scans | [KaneAI Mobile App Testing](https://www.testmuai.com/support/docs/kaneai-mobile-app-accessibility/) |
| Read dashboards, exports, and triage | [Navigating the Dashboard](https://www.testmuai.com/support/docs/accessibility-testing-navigating-dashboard/) |
| See what automation covers vs manual gaps | [Web](https://www.testmuai.com/support/docs/accessibility-web-what-we-cover/) · [iOS](https://www.testmuai.com/support/docs/accessibility-ios-what-we-cover/) · [Android](https://www.testmuai.com/support/docs/accessibility-android-what-we-cover/) checklists |
| Use **AI** or MCP for analysis | [Accessibility MCP Server](https://www.testmuai.com/support/docs/accessibility-mcp-server/) (accessibility-only) vs [TestMu AI MCP Server](https://www.testmuai.com/support/docs/testmu-mcp-server/) (platform-wide) |

**Scheduling vs Web Scanner:** [Test Scheduling](https://www.testmuai.com/support/docs/accessibility-test-scheduling/) is the **Accessibility-native** recurring flow. [Web Scanner](https://www.testmuai.com/support/docs/web-scanner-getting-started/) is a **separate product** for URL-based scans. If you are unsure, compare [Accessibility DevTools (Overview)](https://www.testmuai.com/support/docs/accessibility-devtools/) (product boundary) and [Test Scheduling product boundary](https://www.testmuai.com/support/docs/accessibility-test-scheduling/#product-boundary).

## Use DevTools when

- you want **manual** or browser-assisted scanning on a live page
- you need quick investigation without writing test code
- you want scan types such as [quick scan](https://www.testmuai.com/support/docs/accessibility-testing-run-quick-scan/), [full page](https://www.testmuai.com/support/docs/accessibility-testing-full-page-scanner/), [partial page](https://www.testmuai.com/support/docs/accessibility-testing-partial-page-scanner/), [multi-page](https://www.testmuai.com/support/docs/accessibility-testing-multi-page-scanner/), [workflow](https://www.testmuai.com/support/docs/accessibility-testing-workflow-scanner/), or [keyboard](https://www.testmuai.com/support/docs/accessibility-keyboard-scan/) scan
- you need to tune DevTools behavior, see [DevTools Settings](https://www.testmuai.com/support/docs/accessibility-devtools-settings/) and [Update DevTools](https://www.testmuai.com/support/docs/accessibility-update-devtools-extension/)

**Start:** [Accessibility DevTools (Overview)](https://www.testmuai.com/support/docs/accessibility-devtools/) → [Install Toolkit](https://www.testmuai.com/support/docs/accessibility-testing-install-devtools/) if you have not installed the extension yet.

## Use Automation when

- you want accessibility checks inside **automated** test runs (CI/CD, nightly builds)
- you need **regression** coverage tied to the same suite as functional tests
- you use a supported **web** stack on the grid

**Hub doc:** [Automating Accessibility Testing with Selenium](https://www.testmuai.com/support/docs/accessibility-automation-test/) (Chrome/Edge, capabilities, `lambda-accessibility-scan` hook vs `accessibility.autoscan`).

**Framework-specific entry points:**

- [Selenium](https://www.testmuai.com/support/docs/accessibility-automation-test/) (Java-oriented hub; same capability model for other JVM languages where applicable)
- [Cypress v10](https://www.testmuai.com/support/docs/cypress-v10-accessibility-test/) · [Cypress v9 (Legacy)](https://www.testmuai.com/support/docs/cypress-v9-accessibility-test/)
- [Playwright](https://www.testmuai.com/support/docs/playwright-accessibility-test/)
- [TestNG](https://www.testmuai.com/support/docs/accessibility-testng-test/) · [JUnit 5](https://www.testmuai.com/support/docs/accessibility-junit5-test/)
- [NUnit (C#)](https://www.testmuai.com/support/docs/accessibility-nunit-csharp-test/)
- [Robot Framework](https://www.testmuai.com/support/docs/accessibility-robot-framework-test/)
- [Cucumber (Java)](https://www.testmuai.com/support/docs/accessibility-cucumber-java-test/)
- [HyperExecute integration: Selenium accessibility](https://www.testmuai.com/support/docs/selenium-hyperexecute-accessibility-tests/)

**Configuration and pipeline:**

- [Configure Accessibility Automation](https://www.testmuai.com/support/docs/accessibility-automation-settings/) (WCAG version, best practice, needs review; listed as “Automation Settings” in the sidebar in some releases)
- [CI/CD Integration Guide](https://www.testmuai.com/support/docs/accessibility-cicd-integration-guide/)

## Use Test Scheduling when

- you want **recurring** site scans without opening DevTools each time
- you need **sitemap**, **CSV**, or **crawler**-driven URL discovery
- you want the **Accessibility-native** scheduling surface, not the Web Scanner app

**Start:** [Test Scheduling - Sitemap (Overview)](https://www.testmuai.com/support/docs/accessibility-test-scheduling/).

**Common next steps:**

- [Sitemap Extraction & URL Import](https://www.testmuai.com/support/docs/accessibility-sitemap-extraction-url-import/)
- [Create Scheduled Scan](https://www.testmuai.com/support/docs/accessibility-test-scheduling-scan/) · [Edit Scheduled Scan](https://www.testmuai.com/support/docs/accessibility-test-scheduling-edit/)
- [Crawler](https://www.testmuai.com/support/docs/accessibility-test-crawler/)

**Advanced URL grouping:** If hash-based routes should split issues, enable [Fragment Identifier](https://www.testmuai.com/support/docs/accessibility-fragment-identifier/) in DevTools settings (web URL grouping context).

## Use App Scanner (Manual) when

- you are validating **native Android or iOS** screens interactively
- you want to inspect issues **screen by screen** on real devices without Appium

**Start:** [Accessibility App Scanner (Overview)](https://www.testmuai.com/support/docs/accessibility-app-scanner/).

**Contrast with automation:** [Native App Automation Appium (Overview)](https://www.testmuai.com/support/docs/accessibility-native-app-automation-test/) · [Appium TestNG](https://www.testmuai.com/support/docs/accessibility-appium-testng/) · [Appium WebdriverIO](https://www.testmuai.com/support/docs/accessibility-appium-webdriverio/).

## Use Native App Automation when

- you already run **Appium** for mobile functional tests
- you want **`lambda-accessibility-scan`** checkpoints and dashboard reports from those runs

**Start:** [Native App Automation Appium (Overview)](https://www.testmuai.com/support/docs/accessibility-native-app-automation-test/).

**Tags:** [Tag Support for Accessibility Scans](https://www.testmuai.com/support/docs/accessibility-tag-support/) when you need scan metadata across runs.

## Use Web Scanner when

- you are already inside the **Web Scanner** product
- you want **URL-based** accessibility scanning from that workflow (wizard, scheduling tab, etc.)
- you do **not** need DevTools or framework automation to start

**Start:** [Getting Started with Web Scanner](https://www.testmuai.com/support/docs/web-scanner-getting-started/) → [Starting an Accessibility Scan with Web Scanner](https://www.testmuai.com/support/docs/web-scanner-accessibility-scan/).

**Also useful:** [Adding URLs](https://www.testmuai.com/support/docs/web-scanner-adding-urls/) · [Scheduling Options](https://www.testmuai.com/support/docs/web-scanner-scheduling-options/) · [Advanced Features](https://www.testmuai.com/support/docs/web-scanner-advanced-features/).

## Use KaneAI when

- you are **authoring** a mobile test in KaneAI (not maintaining raw Appium projects)
- you want to insert accessibility scan steps inside the **authored** flow

**Start:** [KaneAI Mobile App Testing](https://www.testmuai.com/support/docs/kaneai-mobile-app-accessibility/).

## Use Reports when

- you need the **dashboard**, issue breakdowns, exports, or ticketing handoff after any scan type

**Core flow:** [Navigating the Dashboard](https://www.testmuai.com/support/docs/accessibility-testing-navigating-dashboard/) → [Issue Summary](https://www.testmuai.com/support/docs/accessibility-testing-dashboard-issue-summary/) → [All Issues](https://www.testmuai.com/support/docs/accessibility-testing-dashboard-all-issues/) (reports may also surface **[Accessibility Score](https://www.testmuai.com/support/docs/accessibility-web-score/)** when enabled).

**Sharing and tracking:**

- [Exporting & Sharing Reports](https://www.testmuai.com/support/docs/accessibility-exporting-sharing-reports/)
- [Integrations (Jira / Slack)](https://www.testmuai.com/support/docs/accessibility-report-integrations/)
- [Bug Report](https://www.testmuai.com/support/docs/accessibility-report-bug/)
- [Passed Test Cases](https://www.testmuai.com/support/docs/accessibility-passed-test-cases/) (fuller pass/fail story when enabled)

## Use Features (product options) when

- you need **hide/restore**, **AI issue detection**, **PDF** scans, **screenshots**, **tags**, **fragment identifiers**, **analytics widgets**, or deep **remediation** guidance alongside reports

In the sidebar, **Features** is grouped as **Web**, **Mobile**, and **Common** (same order as below).

### Web

- [Hide and Restore Issues](https://www.testmuai.com/support/docs/accessibility-hide-restore-issues/)
- [AI Issue Detection Agent](https://www.testmuai.com/support/docs/accessibility-ai-issue-detection-agent/)
- [Capture Screenshot](https://www.testmuai.com/support/docs/accessibility-capture-screenshot/)
- [Accessibility Score](https://www.testmuai.com/support/docs/accessibility-web-score/)
- [Fragment Identifier](https://www.testmuai.com/support/docs/accessibility-fragment-identifier/)
- [PDF Accessibility Scanning](https://www.testmuai.com/support/docs/accessibility-pdf-accessibility-scanning/)

### Mobile

- [Tag Support](https://www.testmuai.com/support/docs/accessibility-tag-support/)

### Common

- [Issue Remediation Guide](https://www.testmuai.com/support/docs/accessibility-issue-remediation-guide/)
- [Analytics Widgets](https://www.testmuai.com/support/docs/analytics-modules-accessibility-widgets/)

## Use Screen Reader testing when

- you must validate behavior with **assistive technology** (not only automated rules)

**Hub:** [Screen Reader Overview](https://www.testmuai.com/support/docs/screen-reader-on-accessibility/).

**By platform:**

- [NVDA on Windows](https://www.testmuai.com/support/docs/accessibility-nvda-windows/)
- [JAWS on Windows](https://www.testmuai.com/support/docs/accessibility-jaws-windows/)
- [VoiceOver on macOS](https://www.testmuai.com/support/docs/accessibility-voiceover-macos/)
- [TalkBack on Android](https://www.testmuai.com/support/docs/accessibility-talkback-android/)

Pair screen reader sessions with [Keyboard Scan](https://www.testmuai.com/support/docs/accessibility-keyboard-scan/) for keyboard-only coverage on web.

## Use Checklists and Rule References when

- you need to know **which WCAG-aligned rules** automation covers **per platform**
- you want the **manual test checklist** (beyond automated rules) in one glance
- you need **rule-level** remediation text

**Checklists:** [Web](https://www.testmuai.com/support/docs/accessibility-web-what-we-cover/) · [iOS](https://www.testmuai.com/support/docs/accessibility-ios-what-we-cover/) · [Android](https://www.testmuai.com/support/docs/accessibility-android-what-we-cover/).

**Rule repositories:** [Web](https://www.testmuai.com/support/docs/accessibility-web-rule-repository/) · [Android](https://www.testmuai.com/support/docs/accessibility-android-rule-repository/) · [iOS](https://www.testmuai.com/support/docs/accessibility-ios-rule-repository/).

**Compliance framing (not legal advice):** [Accessibility Compliance Guide](https://www.testmuai.com/support/docs/accessibility-compliance-guide/) · [VPAT and ACR evidence (customer-owned templates)](https://www.testmuai.com/support/docs/accessibility-vpat-report-generation/) (TestMu AI does **not** provide VPAT or ACR reports).

## Use Accessibility MCP Server when

- you want **AI-assisted** accessibility analysis through an **MCP-compatible** client, scoped to **Accessibility** workflows

**Doc:** [Accessibility MCP Server](https://www.testmuai.com/support/docs/accessibility-mcp-server/).

**Not the same as** installing the full multi-tool MCP stack: use [Introducing TestMu AI MCP Server](https://www.testmuai.com/support/docs/testmu-mcp-server/) for platform-wide MCP setup, then return here for accessibility-specific usage.

## Related docs

- [Getting Started with Accessibility Testing](https://www.testmuai.com/support/docs/accessibility-testing/)
- [Accessibility FAQs](https://www.testmuai.com/support/docs/accessibility-faq/)
- [Supported WCAG Versions & Browsers](https://www.testmuai.com/support/docs/accessibility-supported-wcag-browsers/)
- [Starting an Accessibility Scan with Web Scanner](https://www.testmuai.com/support/docs/web-scanner-accessibility-scan/)
- [Mobile App Accessibility Testing (KaneAI)](https://www.testmuai.com/support/docs/kaneai-mobile-app-accessibility/)
- [Screen Reader Overview](https://www.testmuai.com/support/docs/screen-reader-on-accessibility/)
- [Web checklist](https://www.testmuai.com/support/docs/accessibility-web-what-we-cover/) · [iOS checklist](https://www.testmuai.com/support/docs/accessibility-ios-what-we-cover/) · [Android checklist](https://www.testmuai.com/support/docs/accessibility-android-what-we-cover/)
- [Accessibility MCP Server](https://www.testmuai.com/support/docs/accessibility-mcp-server/) · [TestMu AI MCP Server](https://www.testmuai.com/support/docs/testmu-mcp-server/)
