# Version 0.2.249

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

## Update CLI to the Latest Version - 0.2.249
We’re excited to announce several key updates and enhancements in the latest version of our [CLI - 0.2.249](https://www.testmuai.com/support/docs/hyperexecute-cli-run-tests-on-hyperexecute-grid/#download-the-hyperexecute-cli). You can update to the latest version to take advantage of the following improvements:

### New Features and Enhancements
- **Support for ProjectLink Payloads:** Added compatibility for projectLink-type sources.
- **Maestro Framework Support:** Enhanced framework detection with default region handling.
- **Capability Flags:** Introduced support for capability values in the [runson flag](https://www.testmuai.com/support/docs/hyperexecute-cli-run-tests-on-hyperexecute-grid/#--runson).
- **Cypress Integration:** Improved support for Cypress operations, including build configuration fixes.
- **XCUI Enhancements:** Enabled XCUI test reports and increased dispatcher timeouts for XCUI jobs.

### Bug Fixes
- Fixed [`--use-zip`](https://www.testmuai.com/support/docs/hyperexecute-cli-run-tests-on-hyperexecute-grid/#-z---use-zip) flag functionality for seamless execution.
- Resolved GUI execution issues for C# projects.
- Addressed issues with [inherited YAML configurations](https://www.testmuai.com/support/docs/hyperexecute-inherit-config/) and environment variable replacements.
- Fixed nil map errors and streamlined email array replacement using variables.
- Corrected XcTestPlanId configurations for improved iOS testing.

### Performance Improvements
- **Binary Updates:** Auto-update feature for binaries now functions without terminating the CLI process, with added support for Windows systems.
- **Timeout Adjustments:** Increased app upload timeout to 5 minutes for smoother operations.

### Miscellaneous Updates
- Added support for Slack channel customization for alerting.
- Improved discovery results with additional suite types for better test identification.
- Moved essential files like `executeEngine.jar` to the project root for better accessibility.

> We strongly recommend updating to the [latest CLI version](https://www.testmuai.com/support/docs/hyperexecute-cli-run-tests-on-hyperexecute-grid/#download-the-hyperexecute-cli) to leverage these enhancements, ensuring a smoother and more efficient experience.
