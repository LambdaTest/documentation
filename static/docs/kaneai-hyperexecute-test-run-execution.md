# Create and Execute your Test Run for KaneAI Generated Tests on HyperExecute

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

This documentation outlines the steps to create a test run for KaneAI generated tests using Test Manager. The steps include selecting test cases, setting configurations, and running tests with HyperExecute for efficient execution. Follow the instructions carefully to ensure seamless execution of the process.

## Prerequisites
- Access to Test Manager.
- A project with KaneAI-generated test cases.
- Credentials for TestMu AI platform.

## Step-by-Step Guide
### Step 1: Navigate to the Projects Page
- Log in to Test Manager. Navigate to the Projects page and select the desired project.
- Proceed to the Test Cases section.

### Step 2: Create a Test Run
- Go to the Test Run section within the project.
- Click on Create Test Run.
- Provide the following details:
    - **Name :** e.g., Demo Test Run 123.
    - **Description :** A brief overview of the run.
    - **Tags :** Any label to differentiate your test run.
    - **Type :** Choose KaneAI Generated Test Cases.

To skip Step 3, select KaneAI test cases in the **Test Cases** tab and click **Create Test Run** there. The test run opens with them already added. See [Create a Test Run From the Test Case List](/support/docs/test-run-creation-and-management/#create-a-test-run-from-the-test-case-list).

### Step 3: Select and Add Test Cases
- Click Next to view available test cases.
- Select the required test cases for the run.
- Click Add Test Case to include them.

Every test case carries a label showing the experience it was authored with, either **New Experience** or **Classic**. The banner above the list explains what that label means for your run. Evidence and Coverage reporting needs every selected test case to be authored with New Experience. Classic test cases run on the default execution mode, so a run that includes even one Classic test case produces the standard report.

All KaneAI test cases with generated code are available for selection here, regardless of whether Sample Run Execution has been triggered or its outcome. Test cases where code generation has not started or is still in progress will not be available.

### Step 4: Assign and Configure Test Cases
- On the test run page, review the added test cases.
- Assign team members in bulk.
- Update configurations as required.

A test case that is still missing an assignee or a configuration is flagged on its row, so you can see what is left to complete before the run can be saved.

#### Set Configurations
- Choose from available desktop browser and mobile app configurations. If a new configuration is needed, click on Create Configuration button and choose from thousands of configuration options.

#### Create New Configuration
- Enter **configuration name** and the following details to create a new Desktop configuration:
    - **OS :** e.g., macOS.
    - **OS Version :** e.g., Monterey.
    - **Browser :** e.g., Chrome.
    - **Browser Version :** e.g., 131.
    - **Resolution :** e.g., 1440x900.
- Enter **configuration name** and the following details to create a new Real Device configuration:
    - **OS :** e.g., android.
    - **Manufacturer :** e.g., Samsung.
    - **Device :** e.g., Galaxy S24.
    - **OS Version :** e.g., 14.
    - **App :** e.g., Proverbial.
- Click on Create Configuration

You can also pick from your saved configurations in the **Add a Configuration** panel and apply them to the selected test cases. Applying a configuration to all test cases appends it to their existing configurations rather than replacing them.

### Step 5: Run with HyperExecute

Once every test case has an assignee and at least one configuration, the run is ready to save and execute.

- Review the test instances generated from your test cases and configurations.

- Click **Show execution preview** to confirm what will run. The preview shows the execution type, the total number of instances, and the unique configurations involved.
- Click **Save test run**.

- On the saved run, click **Run on HyperExecute** and choose **Run Instances Now**. To run it later instead, choose **Schedule Test Run**.

- Set the desired concurrency level, e.g., 5, then start the run.

The **Run with HyperExecute** panel summarises the run before you start it, including the number of unique tests, the unique configurations, and the concurrency. The execute button names the report you are about to generate. For a run that contains a Classic test case, or an instance that is not on Chrome desktop or a mobile app, the button reads **Run with Classic Report** and the panel notes that Evidence reporting is not part of this run.

For a Classic Report run, open **Advanced Configurations** > **Test Configuration** to enable **Generate a run output file**. Choose CSV or XLSX, optionally include each instance's final status, and optionally save the output as a reusable File. See [Test Run Output](/support/docs/kaneai-test-run-output/) for the complete workflow.

## Evidence Reporting

A test run can produce an **Evidence Report** in place of the standard report. The Evidence Report covers the run in more detail, including coverage details and the business use cases behind the tests.

Evidence Reporting is available only when both of the following are true for the run:

- Every test case in the run is authored with **New Experience**.
- Every test instance runs on either **Chrome desktop** or a **mobile app** on a real device.

If either condition is not met, the run executes with the Classic report instead. Mobile browser instances, and desktop instances on browsers other than Chrome, run with the Classic report.

Evidence Reporting applies both to runs started with **Run Instances Now** and to [scheduled test runs](/support/docs/kaneai-scheduled-test-runs/).

### Select only New Experience test cases

On the **Add Test Cases** step, each test case shows the experience it was authored with.

Select the test cases labelled **New Experience** and click **Add Test Cases**. Leave out anything labelled **Classic**, because a single Classic test case makes the whole run ineligible.

### Configure Chrome desktop or a mobile app

Give every test instance one of these configurations, either by picking a saved one in the **Add a Configuration** panel or by creating one:

- A **Desktop** configuration that uses **Chrome**.
- A **Real Device** configuration of type **Mobile App**, with your Android or iOS app.

A run can mix both, for example a desktop test on Chrome and an Android app test on a real device. Any instance on another desktop browser, or on a mobile browser, makes the run ineligible.

### Run with Evidence Report

When both conditions are met, the saved run shows a note confirming that an Evidence Report is available, and the **Run with HyperExecute** panel defaults to Evidence Reporting.

- Under **Build Parameters**, the **Mode** setting chooses how the run executes. **Evidence Reporting** is selected by default and produces the Evidence Report.
- The **Adaptive Heal** switch is on by default for Chrome desktop tests. When a page change breaks a step, it uses extra credits to repair the step and keep the run going. Turn it off to run without it. See [Adaptive Heal](/support/docs/kaneai-healing-and-dynamic-test/#adaptive-heal).
- To run the same test run with the standard report instead, select **Classic Reporting**.
- Click **Execute** to start the run.

### Runs with desktop and mobile tests

A run that includes both desktop and mobile app instances produces **one Evidence Report** for the whole run. Its **Test Instances** tab lists every instance in the run, desktop and mobile. See [Evidence Reporting](/support/docs/kaneai-test-run-instance-view/#evidence-reporting) for what the report contains.

On HyperExecute, the desktop and mobile tests appear as tasks of the same job.

If the run contains a Classic test case, or any instance is not on Chrome desktop or a mobile app, the saved run flags which instances are blocking Evidence Reporting and the run produces the Classic report. Adjust the test cases or the configurations, then reopen the panel.

[Learn More](https://www.testmuai.com/docs/kane-cli-agent-mode#the-evidence-proof-pack)

## Advanced Configurations

Before clicking **Execute**, you can optionally click **Advanced Configurations** to customize your test execution. The panel groups the settings into Test Configuration, Network Settings, Replace URL, Performance, Visual Regression, Accessibility Testing, and Reports.

The panel below is what a run shows when it uses the **Classic report**. A run using **Evidence Reporting** shows a different, shorter panel, described in [Test Configurations for Evidence Reporting runs](#test-configurations-for-evidence-reporting-runs).

### Settings by test type

A test run can mix three types of test: **desktop browser**, **mobile browser** (Chrome or Safari on a real device) and **mobile app**. Some settings work for every type, and some work only for one or two. The panel works this out from the tests in your run:

- **Icons show who a setting reaches.** A small icon next to a setting or tab marks the test types it applies to. A setting with no icon applies to every test in the run. The footer explains the icons and shows how many tests of each type the run has, for example **Desktop browser (1)**, **Mobile browser (1)**, **Mobile app (1)**, **No icon = applies to all tests**. In the panel above, Replace URL carries the desktop and mobile browser icons, Language carries the mobile browser and mobile app icons, and Console Logs carries only the desktop icon.
- **Settings that cannot apply are hidden.** If no test in the run can use a setting, the panel does not show it. A run with only desktop browser tests, for example, does not show Mobile App Override or Language.
- **Settings are sent only to tests that can use them.** In a mixed run, a desktop-only setting such as Console Logs is applied to the desktop browser tests and skipped for the others.

### Filter the panel by All, Browser or App

When a run includes both browser and app tests, the top of the panel shows **This run includes both browser and app tests** and a filter with three options:

- **All**: shows every setting that applies to at least one test in the run. This is the default.
- **Browser**: shows only the settings that reach browser tests.
- **App**: shows only the settings that reach mobile app tests.

Hover the info icon to see how many tests of each type the run has.

The filter only changes what you see. Every setting you choose is still applied when the run executes, to the tests it supports.

### Available settings

The **Applies to** column shows which test types each setting reaches.

| Setting | Applies to | Description |
|---|---|---|
| **Region** | Desktop browser | Choose a region such as _eastus_ or _centralindia_ for the machine that runs desktop browser tests. |
| **Mobile Region** | Mobile browser, mobile app | Choose a region such as _us_, _ap_, or _eu_ for the real device that runs mobile browser and app tests. |
| **Tunnel** | All tests | Add the tunnel name if you want to run using TestMu AI Tunnel for private applications. Either tunnel, dedicated proxy, or geolocation can be used in a single execution. See [Tunnel Support](/support/docs/kane-ai-geolocation-tunnel-proxy/#tunnel-support) for details. |
| **Dedicated Proxy** | All tests | Add the region of the dedicated proxy such as _us_ or _eu_. Either tunnel, dedicated proxy, or geolocation can be used in a single execution. |
| **Geolocation** | All tests | Set the geolocation from which you want to run your tests. See the list of supported geolocations [here](/support/docs/selenium-geolocation-capabilities/). Either tunnel, dedicated proxy, or geolocation can be used in a single execution. |
| **Mobile App Override** | Mobile app | Pick an app to override the default app in the test instance configuration. One picker appears for each OS of the app tests in the run (Android, iOS). Select an uploaded app, click **Upload** to add one, or click **Firebase** to pick a release from Firebase App Distribution. |
| **Console Logs** | Desktop browser | Record browser console output, including errors and warnings. Options: `false`, `error`, `warn`, `info`, `true`. |
| **Network Logs** | All tests | Capture the network requests made during the test. |
| **Network Full HAR** | Desktop browser | Capture complete request and response bodies in HAR format. |
| **Network Throttle** | Mobile browser, mobile app | Throttle the network by defining download speed, upload speed, and latency. |
| **Timezone** | All tests | Select the timezone the test runs in (e.g., UTC+01:00 format). |
| **Language** | Mobile browser, mobile app | Set the language for the test session. |
| **Retry on Failure** | All tests | Enable to retry on failure. When enabled, retries are triggered both on [testRunnerCommand](/support/docs/deep-dive-into-hyperexecute-yaml/#testrunnercommand) failure and individual test case failure. Defaults to true. See [Retry on Failure](/support/docs/deep-dive-into-hyperexecute-yaml/#retryonfailure) for details. |
| **Max Retries** | All tests | Define the maximum number of retries when retry on failure is enabled. Max value 5, default 1. See [Max Retries](/support/docs/deep-dive-into-hyperexecute-yaml/#maxretries) for details. |
| **Replace URL** | Desktop browser, mobile browser | Dynamically replace any pattern URL in test cases with a replacement URL for the entire test run. See [Dynamic URL Replacement](/support/docs/kaneai-dynamic-url-replacement/) for details. |
| **Performance (Lighthouse)** | Desktop browser | Generate Lighthouse performance reports. Supported on limited OS browser combinations. May slow down execution time. See [Lighthouse Performance Metrics](/support/docs/generate-multiple-lighthouse-reports/#view-lighthouse-performance-metrics) for details. |
| **App Performance Profiling** | Mobile browser, mobile app | Track app performance metrics during the test. See [App Performance Analytics](/support/docs/appium-app-performance-analytics/) for details. |
| **Visual Regression** | All tests | Add visual testing configuration: select browsers, viewports, devices, and orientation. See [Visual Testing with SmartUI](/support/docs/kaneai-smartui-visual-testing/) for details. |
| **Accessibility Testing** | Desktop browser | Run accessibility checks (WCAG 2.1 AA). Turn on Accessibility Testing first to choose the WCAG version, Best Practices and Needs Review. Chrome and Edge only. May slow down execution time. |
| **Reports** | All tests | Generate an HTML or Extent report for the run. Only one can be active at a time. Reports are accessible from the HyperExecute Job page after execution. See [below](#reports). |
| **Email Addresses** | All tests | Send the report to up to 10 email addresses after execution. Available once a report is turned on. |

To override the app with a Firebase release, open the **Select App** picker under **Mobile App Override** and click **Firebase**.

In **Install from Firebase**, select the project, expand the app, and select a release. To fetch the latest release, click the sync icon on the release row.

Test case failure retries are supported only for code exported from **May 10, 2026 onwards**. For previously exported code, retries are triggered only on test runner command failure. To use this capability, regenerate the code export for your test cases in Test Manager.

### Test Configurations for Evidence Reporting runs

A run using **Evidence Reporting** shows its own Advanced Configurations panel with seven sections: **Test Configurations**, **Policy**, **Network Settings**, **Performance**, **Visual Regression**, **Accessibility Testing** and **Reports**. Console and network logs are not listed, because every Evidence Report captures them for each step.

**Test Configurations**

These settings decide what the run does when a step fails, and whether the resulting changes need approval.

| Setting | Description |
|---|---|
| **Self-maintenance** | Pick one strategy to keep the run going: **Adaptive Heal**, **Dynamic Test**, or **Retry on Failure**. On by default with **Adaptive Heal** selected for Chrome desktop tests. With it off, nothing is re-authored or retried, Auto-Heal still runs, and only a step Auto-Heal cannot recover ends the run. |
| **Adaptive Heal** | Re-author the objective that fails to replay, and every objective after it, so the run continues instead of stopping at the failure. The re-authored content is saved as a new version of the test case. Applies to desktop browser tests only. |
| **Dynamic Test** | Author the test from its objective instead of replaying the recorded steps. Every run consumes authoring credits. |
| **Retry on Failure** | Run the whole test again from the start after it fails. Nothing about the test is changed. |
| **Maximum Retries** | Appears under Retry on Failure. Sets how many further attempts to make, up to 5. |
| **Auto-approve changes** | Makes a repaired or re-authored version current immediately instead of holding it in Version History for approval. |
| **Timezone** | Select the timezone the test runs in. |

Only one of Adaptive Heal, Dynamic Test and Retry on Failure can be active at a time. Selecting one clears the others.

**Which panel a run shows**
A run made of **Classic** test cases shows the full panel described above. A run whose test cases are all **New Experience**, on Chrome desktop or a mobile app, can choose between the Classic report and Evidence Reporting, and choosing Evidence Reporting shows the Evidence panel described here.

See [Adaptive Heal and Dynamic Test](/support/docs/kaneai-healing-and-dynamic-test/) for what each strategy does, how it is set at the organization and project level, and how re-authored versions are reviewed.

**Network Settings**

| Setting | Description |
|---|---|
| **Tunnel** | Run through a TestMu AI Tunnel to test local or restricted environments. See [Tunnel Support](/support/docs/kane-ai-geolocation-tunnel-proxy/#tunnel-support) for details. |
| **Geolocation** | Route test traffic from a specific region. See the list of supported geolocations [here](/support/docs/selenium-geolocation-capabilities/). |
| **Regions** | Pick the region of the machines that run the tests. The **Desktop browsers** row shows how many tests it covers. A desktop region can't be chosen when the run includes macOS or Windows tests. |

**Performance**

| Setting | Description |
|---|---|
| **Lighthouse report** | Generate a Lighthouse performance report for each desktop Chrome test. Mobile app tests are not covered. May slow down execution time. |

The results appear in the **Performance** tab of the test instance in the Evidence Report. See [Test Execution Logs](/support/docs/kaneai-test-run-instance-view/#test-execution-logs).

**Visual Regression**

Add visual testing to the run: select browsers, viewports, devices, and orientation. See [Visual Testing with SmartUI](/support/docs/kaneai-smartui-visual-testing/) for details.

**Accessibility Testing**

Run accessibility checks on desktop web and mobile app tests. Turn on **Accessibility Testing** first to change the options below. Accessibility reports for desktop tests need Chrome version 90 or above. May slow down execution time.

| Setting | Description |
|---|---|
| **WCAG Version** | Select the WCAG version to check against. The default is WCAG 2.1 AA. |
| **Best Practices** | Include best-practice checks in addition to the WCAG rules. |
| **Needs Review** | Include checks that flag issues needing manual review. |

The results appear in the **Accessibility** tab of the test instance in the Evidence Report. See [Test Execution Logs](/support/docs/kaneai-test-run-instance-view/#test-execution-logs).

Accessibility and Performance results are shown in the Evidence Report on TestMu AI. They are not included in the downloaded `.evidence` file.

**Reports**

| Setting | Description |
|---|---|
| **Email Evidence Report link** | Email a link to the Evidence Report after the run finishes. Off by default. |
| **Email Addresses** | Add up to 10 recipients, separated by a space or Enter. Available once **Email Evidence Report link** is on. |

The email shows the run's status and results, with an **Open Evidence Report** button that opens the report in TestMu AI. It has no attachment. Recipients log in to view the report, so forwarding the email does not give anyone else access. To let someone outside your organization view it, [share the Evidence Report](/support/docs/kaneai-test-run-instance-view/#share-an-evidence-report) instead.

HTML and Extent reports are available with **Classic Reporting** only.

### Reports

Enable the **Reports** option in Advanced Configurations to generate reports for your test run. You can enable either an HTML report or an Extent report. Only one can be active at a time. Reports are supported for both web and mobile test executions.

- **Generate HTML Report**: Toggle to **Yes** to generate an HTML report for the test run, available in the HyperExecute dashboard after execution.
- **Generate Extent Report**: Toggle to **Yes** to generate an Extent report for the test run, available in the HyperExecute dashboard after execution.
- **Email Addresses**: Add one or more email addresses (separated by space or enter) to receive the report via email after execution. You can add up to **10 email addresses**. The field is available once a report is turned on. Until then it reads **Turn on a report above to send it by email.**

**Accessing the Report**

Once your test run execution is complete, you can access the generated HTML report from the HyperExecute Job page. Navigate to the job and click on the **Reports** section to view or download the report.

**HTML Report Overview**

The generated HTML report includes:

- **Summary**: Job metadata (job number, labels, username, build time, date), test summary with pass/fail counts and donut charts, scenario summary, task analytics, and browser-level breakdown.
- **Test Cases**: A detailed list of all test cases with their status (pass/fail), OS, OS version, browser, duration, and links to view the test or watch the video recording.

**Extent Report Overview**

The generated Extent report provides a rich interactive view of test execution results, accessible from the HyperExecute Job page. It includes:

- **Dashboard**: A visual summary of the test run with pass/fail statistics and trend data.
- **Test Details**: Step-by-step breakdown of each test case with status and screenshots.

**Email Report**

If you added email addresses to a Classic Reporting run, recipients receive an email with a summary of the test run results along with the HTML report as an attachment. Evidence Reporting runs email a link to the Evidence Report instead. See [Test Configurations for Evidence Reporting runs](#test-configurations-for-evidence-reporting-runs).

Reports are also available when configuring [Scheduled Test Runs](/support/docs/kaneai-scheduled-test-runs/).

- Click **Execute** to run the tests.

### Monitor Execution on HyperExecute
- Navigate to the HyperExecute page.
- Observe the discovery and rapid execution of test cases.

## Video Explanation
