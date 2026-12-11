# Accessibility Automation (Overview)

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Accessibility Automation lets teams run accessibility checks as part of automated web test execution. For supported frameworks, CI/CD setup, and code samples in one place, see [automated accessibility testing with TestMu AI](https://www.testmuai.com/accessibility-automation/).

This overview introduces the Accessibility Automation workflow and supported execution model for running checks alongside automated web tests. You will see how framework-based runs relate to DevTools, Web Scanner, and Test Scheduling, and what to expect from grid execution, settings, and reporting.

## When to use this

Use this workflow when your team already runs automated web tests and wants repeatable Accessibility checks in the same execution path.

## What this includes

- grid-based automation execution
- supported framework integrations
- automation settings such as WCAG version, best practices, and needs review
- reporting through the Accessibility dashboard
- optional CI/CD and HyperExecute orchestration (see **[HyperExecute integration: Selenium accessibility](https://www.testmuai.com/support/docs/selenium-hyperexecute-accessibility-tests/)** when running on HyperExecute with Selenium)

## Product boundary

Accessibility Automation is not the same as DevTools, Web Scanner, or Test Scheduling. It is specifically for framework-driven execution.

## Known limitation

For Playwright Accessibility Automation, use Chrome. `pw-chromium` is currently not supported for accessibility report generation because the required extension does not load reliably in bundled Chromium sessions.

## Related docs

- [Selenium](https://www.testmuai.com/support/docs/accessibility-automation-test/)
- [HyperExecute integration: Selenium accessibility](https://www.testmuai.com/support/docs/selenium-hyperexecute-accessibility-tests/)
- [Configure Accessibility Automation](https://www.testmuai.com/support/docs/accessibility-automation-settings/)
- [CI/CD Integration Guide](https://www.testmuai.com/support/docs/accessibility-cicd-integration-guide/)
