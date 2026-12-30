# Automating Test Runs Execution with CI/CD on KaneAI

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

This guide provides a detailed walkthrough for automating the execution of test runs using CI/CD tools such as GitHub Actions or Jenkins on the KaneAI platform. By following these steps, you can effortlessly integrate test run executions with your pipelines.

## Prerequisites
- Access to Test Manager.
- A project with KaneAI-generated test cases.
- Credentials for TestMu AI platform.

## Step-by-Step Guide
### Step 1: Navigate to the Test Manager
In AI Test Factory, select **Projects** and open the project that contains the saved test run.

### Step 2: Locate the 'Test Runs' Section & Copy Test run ID
Under **Test Manager**, select **Test runs**. Open the saved test run and copy its ID from the URL for the API request.

A list of test instances with various configurations will be displayed for each test run.

### Step 3: Configure the API Call
Send a `POST` request to `https://test-manager-api.lambdatest.com/api/atm/v1/hyperexecute`. Set `test_run_id` to the ID you copied in Step 2.

#### Choose a reporting mode

Omit `mode` to use the reporting mode saved with the test run. Existing CI requests continue to work without changes. To override the mode for this trigger, use one of these case-sensitive values.

| `mode` | Requirements |
|---|---|
| `"classic"` | Omit `evidence_config` and any project policy IDs. |
| `"evidence"` | Every test case must use the **New Experience**. Every configuration must use desktop Chrome or a native app on a real device. Omit `run_output`, `extent_report_enabled` and `smart_retry`. |

Evidence Reporting excludes Firefox, Safari, Edge, mobile browsers and virtual devices. If any test case or configuration is ineligible, update the test run in KaneAI or use Classic.

Use `policy_uids` to control which project policies apply to the triggered copy. The saved test run stays unchanged.

- Omit `policy_uids` to keep the saved policies.
- Send `"policy_uids": []` to clear all policies for this trigger.
- Send an array of policy IDs to replace the saved selection. For a nonempty array, include `"mode": "evidence"` even if the saved run already uses Evidence.

#### Configure Evidence self-maintenance

Omit `evidence_config` to use the first available healing settings from the saved run, the project or the organization, in that order. If none are set, KaneAI uses **Adaptive Heal**.

Your organization needs the Evidence healing feature to send `evidence_config`, even when all three values are `false`. Include all three booleans in the object. Set `retry_on_failure` and `max_retries` at the top level of the request.

| Behavior | `adaptive_heal` | `dynamic_test` | `auto_approve` | `retry_on_failure` |
|---|---|---|---|---|
| Adaptive Heal | `true` | `false` | `true` or `false` | `false` or omitted |
| Dynamic Test | `false` | `true` | `true` or `false` | `false` or omitted |
| Retry on Failure | `false` | `false` | `false` | `true` |
| Replay only | `false` | `false` | `false` | `false` or omitted |

Choose at most one of **Adaptive Heal**, **Dynamic Test** and **Retry on Failure**. You can enable **Auto-approve** only with Adaptive Heal or Dynamic Test. For Evidence retries, you must send the all-false object shown in the table. Also set `max_retries` to an integer from `1` to `5`.

#### Optional request fields

- **concurrency**: Select the concurrency you want to set for this test run. Defaults to 1 if not specified.
- **title**: Assign a unique job title; a random one will be generated if omitted.
- **region**: Choose a region for web tests such as _eastus_ or _centralindia_ to select the region from where the VM is allocated.
- **mobile_region**: Choose a region for mobile app tests such as _us_,_ap_ or _eu_ to select the region from where the device is allocated.
- **tunnel**: Add the parameter and tunnel name if you want to run using TestMu AI Tunnel for private applications. See more details for tunnel [here](/support/docs/kane-ai-geolocation-tunnel-proxy/#tunnel-support).
- **dedicated_proxy**: Add the region of the dedicated proxy such as _us_ or _eu_, #Optional, either tunnel or dedicated proxy or geolocation can be used in a single API call.
- **geolocation**: Choose the region where you want to run your tests from the [supported geolocations](/support/docs/selenium-geolocation-capabilities/).
- **environment_id**: Define the environment on which you want to run the test run if required.
- **retry_on_failure**: When you omit both retry fields, Classic retries once by default. Setting `"mode": "evidence"` disables retries by default. In Classic, [retries](/support/docs/deep-dive-into-hyperexecute-yaml/#retryonfailure) apply when the [testRunnerCommand](/support/docs/deep-dive-into-hyperexecute-yaml/#testrunnercommand) fails or an individual test case fails.
- **max_retries**: When `retry_on_failure` is `true`, you must set the [number of retries](/support/docs/deep-dive-into-hyperexecute-yaml/#maxretries) to an integer from `1` to `5`. Omit `max_retries` when `retry_on_failure` is `false` or omitted.
- **timezone**: Define the timezone you want to choose for test run in UTC+01:00 format.
- **app_profiling**: Add true if you want to track app profiling metrics in your test. You can find more details [here](/support/docs/appium-app-performance-analytics/).
- **performance**: Add true if you want generate Lighthouse report for your web tests. Supported on limited OS browser combinations. Additionally, Setting this as true could potentially slow down the execution time. You can find more details [here](/support/docs/generate-multiple-lighthouse-reports/#view-lighthouse-performance-metrics).
- **android_app_id**: Specify an Android app ID to override the existing app in the configuration of the Test instances.
- **ios_app_id**: Specify an iOS app ID to override the existing app in the configuration of the Test instances.
- **accessibility**: Set as true if you want to run accessibility test on all your tests in the test run. Setting this as true could potentially slow down the execution time.
- **replaced_url :** To be used to dynamically replace any pattern URL in test cases with the replacement URL for entire test run.
- **report_enabled**: Set to `true` to generate an HTML report for the test run. The report can be accessed from the HyperExecute Job page after execution. See [Reports](/support/docs/kaneai-hyperexecute-test-run-execution/#reports) for details.
- **extent_report_enabled** (Classic only): Set to `true` to generate an Extent report for the test run. The report can be accessed from the HyperExecute Job page after execution. Only one report type can be enabled at a time. Use either `report_enabled` or `extent_report_enabled`, not both.
- **report_email_to**: An array of email addresses to receive the test run report via email after execution. Maximum 10 email addresses. Only works when `report_enabled` is set to `true`.
- **callback_url**: An HTTPS URL that receives one `POST` with the job status and test counts when the job of the test run finishes. Not supported for sequential test runs. See [Receive the Job Status via a Callback URL](/support/docs/hyperexecute-job-callback/).

In Classic, test case failure retries are supported only for code exported from **May 10, 2026 onwards**. For previously exported code, retries are triggered only on test runner command failure. To use this capability, regenerate the code export for your test cases in Test Manager.

#### Try it in Postman

Fork the official TestMu AI Postman collection to send this API call from Postman. It includes this request and a request that checks the job's status.

#### Example API Call:

This example explicitly selects Classic and allows one retry. Replace `` with your encoded credentials and `YOUR_TEST_RUN_ID` with the saved run ID.

```bash
curl --location 'https://test-manager-api.lambdatest.com/api/atm/v1/hyperexecute' \
--header 'Content-Type: application/json' \
--header 'Authorization: Basic <Base64Auth>' \
--data '{
"test_run_id": "YOUR_TEST_RUN_ID",
"title": "Nightly CI",
"mode": "classic",
"concurrency": 1,
"retry_on_failure": true,
"max_retries": 1
}'
```

For Evidence Reporting, keep the same endpoint and headers. Replace the entire JSON body after `--data` with one of the following examples and supply your own IDs.

**Evidence with the saved healing settings**

```json
{
"test_run_id": "<test_run_id>",
"title": "Nightly CI",
"mode": "evidence"
}
```

**Evidence with Adaptive Heal and auto-approve**

```json
{
"test_run_id": "<test_run_id>",
"title": "Nightly CI",
"mode": "evidence",
"evidence_config": { "adaptive_heal": true, "dynamic_test": false, "auto_approve": true }
}
```

**Evidence with Dynamic Test**

```json
{
"test_run_id": "<test_run_id>",
"title": "Nightly CI",
"mode": "evidence",
"evidence_config": { "adaptive_heal": false, "dynamic_test": true, "auto_approve": false }
}
```

**Evidence with Retry on Failure**

```json
{
"test_run_id": "<test_run_id>",
"title": "Nightly CI",
"mode": "evidence",
"evidence_config": { "adaptive_heal": false, "dynamic_test": false, "auto_approve": false },
"retry_on_failure": true,
"max_retries": 1
}
```

**Evidence with accessibility, performance and policies**

```json
{
"test_run_id": "<test_run_id>",
"title": "Nightly CI",
"mode": "evidence",
"accessibility": true,
"performance": true,
"policy_uids": ["<policy_uid>"]
}
```

Additional optional fields for Classic requests

Add the fields you need to the Classic request body. For web tests, `console_logs` accepts the strings `"false"`, `"error"`, `"warn"`, `"info"` or `"true"`. Use `network_logs` to capture network calls and `network_full_har` to capture full web requests and responses.

```json
{
"console_logs": "false",
"network_logs": true,
"network_full_har": false,
"timezone": { "region": "Indianapolis" },
"replaced_url": [
{ "pattern_url": "TEST_URL_1", "replacement_url": "REPLACED_TEST_URL_1" },
{ "pattern_url": "TEST_URL_2", "replacement_url": "REPLACED_TEST_URL_2" }
]
}
```

For mobile tests, use `network_throttle` to set the network profile. To override an app, provide its ID in the format `lt://` or `lt://` in the corresponding app field.

```json
{
"network_throttle": {
"label": "No Throttling",
"value": "default",
"download_speed": 0,
"upload_speed": 0,
"latency": 0,
"honor_network": true
}
}
```

#### Sample API Response:

The API response contains the ID and the link of the HyperExecute job created for the test run. The fields that carry them depend on the test cases in the test run:

| Test run contains | Job ID is in | Job link is in |
|---|---|---|
| Web test cases only | `job_id` | `job_link` |
| Web and app test cases | `job_id` | `job_link` |
| App test cases only | `app_job_id` | `mobile_job_link` |

Here is a sample response for a test run which contains both app and web test cases:

```yaml
{
"job_id": "abcd1234-abcd-1234-abcd-1234abcd1234",
"app_job_id": "",
"test_run_id": "01LAMBDATEST2024KANEAIJ8NPGDP",
"job_link": "https://hyperexecute.lambdatest.com/hyperexecute/task?jobId=<job_id>",
"mobile_job_link": null
}
```

#### Troubleshoot reporting mode errors

The API returns the first validation error. A rejected request does not copy the test run or start a job. For example, `"mode": "Evidence"` returns HTTP 400.

```json
{
"type": "error",
"title": "Bad Request Error",
"message": "mode must be classic or evidence"
}
```

The response title is `Bad Request Error` for HTTP 400, `Unauthorized Error` for HTTP 403 and `Request Not Processed` for HTTP 422.

| HTTP | `message` | How to resolve it |
|---|---|---|
| 400 | `mode must be classic or evidence` | Use lowercase `"classic"` or `"evidence"`, or omit `mode`. |
| 400 | `Max retries should be set when retry on failure is true` | Include `max_retries` as an integer from `1` to `5`. |
| 422 | `retry_on_failure with mode evidence needs evidence_config with adaptive_heal and dynamic_test set to false` | Send all three healing flags as `false` or disable retries. |
| 422 | `not supported with mode : ` | Remove the listed fields. Evidence rejects `run_output`, `extent_report_enabled: true` and `smart_retry: true`. Classic rejects `evidence_config`. |
| 422 | `policy_uids are only allowed on runs that execute via kane-cli` | Set `"mode": "evidence"` explicitly or remove the policy IDs. |
| 403 | `You are not authorized to perform this action` | Check that your organization has Evidence healing before sending `evidence_config`. |
| 400 | `adaptive_heal, dynamic_test and auto_approve are required` | Include all three booleans in `evidence_config`. |
| 400 | `adaptive_heal and dynamic_test cannot both be enabled` | Set at least one of these flags to `false`. |
| 400 | `auto_approve requires adaptive_heal or dynamic_test` | Disable auto-approval if neither healing option is enabled. |
| 422 | `mode evidence needs every test case on the New Experience and every configuration on desktop Chrome or a real-device app` | Check every test case and configuration or switch to Classic. |

### Step 4: Authenticate and Trigger the Job
- Provide your TestMu AI username and access key for Basic Authentication.
- Submit the API call to trigger the job. The process will start within seconds.

> **Important :** Keep your credentials secure to maintain platform integrity.

### Step 5: Monitor Test Executions
- Follow the link provided in the API response to view the HyperExecute Job.
- Monitor running executions in real time through the dashboard.
- To check the job's status via the API, send the **Get job status** request in the [TestMu AI Postman collection](https://www.postman.com/testmuai/testmu-ai-apis), or see the GitHub Actions sample below.

## Github Actions sample
Here is a sample that you can use on how to integrate the API with Github Actions in your Github repository:

**Step 1: Create a GitHub Actions Workflow YAML File**
In your Git repository, navigate to .github/workflows/ and create a file named sanity-test.yml.

**Step 2: Sample for yml file**
This workflow omits `mode` to use the saved reporting mode. To override it, add `"mode": "classic"` or `"mode": "evidence"` alongside `test_run_id` in the request body. The workflow checks the result using the HyperExecute job status API. You can find more details on HyperExecute APIs [here](https://www.testmuai.com/support/api-doc/?key=hyperexecute) and update the API in the .yml file based on your needs.

```yml
name: Run Sanity Tests on LambdaTest

on:
push:
branches:
- main
pull_request:
branches:
- main

jobs:
sanity-test:
runs-on: ubuntu-latest

steps:
- name: Trigger Sanity Test on LambdaTest
id: trigger-test
run: |
echo "Triggering sanity tests on LambdaTest"
response=$(curl --location 'https://test-manager-api.lambdatest.com/api/atm/v1/hyperexecute' \
--header 'accept: application/json' \
--header 'Content-Type: application/json' \
--header 'Authorization: Basic <Base64Auth>' \
--data '{
"test_run_id" : "<test_run_id>",
"concurrency" : 1
}')
echo "Response: $response"
job_id=$(echo $response | jq -r '.job_id')
echo "Job ID: $job_id"
echo "::set-output name=job_id::$job_id"

- name: Check Test Status
run: |
echo "Checking test status"
job_id=${{ steps.trigger-test.outputs.job_id }}
sleep 240  # Wait before checking the status
response=$(curl --location "https://api.hyperexecute.cloud/v2.0/job/$job_id" \
--header "accept: application/json" \
--header "Authorization: Basic <Base64Auth>")

echo "Response: $response"
status=$(echo $response | jq -r '.data.status')
echo "Test status: $status"
if [[ "$status" != "completed" ]]; then
echo "Tests failed. Exiting with error."
exit 1
fi
echo "Sanity tests passed successfully."
```

**Step 3: Define Workflow Triggers**
Set the workflow to trigger on push and pull_request events (you can modify the trigger based on your needs) under "on" section of the yaml above.

## Video Explanation

The video consists of old configuration with Test Plans and Builds instead of Test Runs. Please keep this in mind while going through the video. The video will be updated soon.
