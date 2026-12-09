---
id: kaneai-ci-cd-automation
title: Automating Test Runs Execution with CI/CD on KaneAI
hide_title: false
sidebar_label: Test Automation with CI/CD
description: Automate test run execution on KaneAI with CI/CD tools like GitHub Actions and Jenkins. Follow our step-by-step guide for seamless integration.
keywords:
  - testmu ai automation
  - testmu ai kaneai
  - kaneai guided walkthrough
  - kane ai test run
  - hyperexecute
  - test run
  - test manager
  - ci/cd
  - jenkins
  - github actions
  - api
  - postman
url: https://www.testmuai.com/support/docs/kaneai-ci-cd-automation/
site_name: TestMu AI
slug: kaneai-ci-cd-automation/
canonical: https://www.testmuai.com/support/docs/kaneai-ci-cd-automation/
---
import BrandName, { BRAND_URL } from '@site/src/component/BrandName';
import VerifiedTag from '@site/src/component/verifiedTag';


<script type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({
       "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [{
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": BRAND_URL
        },{
          "@type": "ListItem",
          "position": 2,
          "name": "Support",
          "item": `${BRAND_URL}/support/docs/`
        },{
          "@type": "ListItem",
          "position": 3,
          "name": "KaneAI CI/CD Automation",
          "item": `${BRAND_URL}/support/docs/kaneai-ci-cd-automation`
        }]
      })
    }}
></script>

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/kaneai-ci-cd-automation/"
    },
    "headline": "Automating Test Runs Execution with CI/CD on KaneAI",
    "description": "Automate test run execution on KaneAI with CI/CD tools like GitHub Actions and Jenkins. Follow our step-by-step guide for seamless integration.",
    "url": "https://www.testmuai.com/support/docs/kaneai-ci-cd-automation/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "KaneAI",
    "keywords": [
      "testmu ai automation",
      "testmu ai kaneai",
      "kaneai guided walkthrough"
    ],
    "proficiencyLevel": "Beginner",
    "dependencies": "Access to Test Manager.; A project with KaneAI-generated test cases.; Credentials for TestMu AI platform..",
    "author": {
      "@type": "Organization",
      "@id": "https://www.testmuai.com/#organization",
      "name": "TestMu AI",
      "url": "https://www.testmuai.com/"
    },
    "publisher": {
      "@type": "Organization",
      "@id": "https://www.testmuai.com/#organization",
      "name": "TestMu AI",
      "alternateName": [
        "TestMuAI",
        "TestMu",
        "LambdaTest"
      ],
      "url": "https://www.testmuai.com/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.testmuai.com/logo.png"
      },
      "sameAs": [
        "https://www.linkedin.com/company/testmu-ai/",
        "https://x.com/testmuai",
        "https://www.youtube.com/@TestMuAI"
      ]
    },
    "hasPart": [
      {
        "@type": "SoftwareSourceCode",
        "name": "Example API Call:",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "curl --location 'https://test-manager-api.lambdatest.com/api/atm/v1/hyperexecute' \\\n--header 'Content-Type: application/json' \\\n--header 'Authorization: Basic <Base64Auth>' \\\n--data '{\n    \"test_run_id\": \"YOUR_TEST_RUN_ID\", #enter test run id\n    \"concurrency\": 1, # Optional, default 1\n    \"title\": \"UNIQUE_BUILD_NAME\", #Optional\n    \"console_log\": false, #Optional for web tests, options - false, error, warn, info, true\n    \"network_logs\": false, #Optional to capture network calls during the test\n    \"network_full_har\": false, #Optional, Only for web, to capture complete network requests & response during the test\n    \"region\": \"YOUR_DESIRED_REGION\", #Optional for web tests, options - eastus, centralindia\n    \"mobile_region\": \"YOUR_DESIRED_REGION\", #Optional for mobile tests, options - us,eu,ap\n    \"tunnel\": \"tunnel-name\", #Optional, either tunnel or dedicated proxy or geolocation can be used\n    \"dedicated_proxy\": \"region\", #Optional, either tunnel or dedicated proxy or geolocation can be used\n    \"geolocation\": \"region\", #Optional, either tunnel or dedicated proxy or geolocation can be used\n    \"environment_id\": 0, #Optional, default null, to define the environment for test run\n    \"retry_on_failure\": true, #Optional, default true, to define if retry is needed in case of failure\n    \"max_retries\": 1, #Optional, default 1, to define the number of retries needed if retry_on_failure is enabled\n    \"timezone\": {\"region\":\"Indianapolis\"}, #Optional, Only for web, to define the timezone using which the test runs should run\n    \"app_profiling\": false, #Optional for performance metrics for native mobile apps\n    \"performance\": false, #Optional for lighthouse report for web tests\n    \"android_app_id\": \"lt://<YOUR_ANDROID_APP_ID>\", #optional \n    \"ios_app_id\": \"lt://<YOUR_iOS_APP_ID>\", #optional \n    \"accessibility\": false, #Optional only for web tests\n    \"network_throttle\": {\n        \"label\": \"No Throttling\",\n        \"value\": \"default\",\n        \"download_speed\": 0,\n        \"upload_speed\": 0,\n        \"latency\": 0,\n        \"honor_network\": true\n    }, #Optional, only for mobile tests, to define if sessions needs to be enabled with network throttling enabled\n    \"replaced_url\": [\n      {\n          \"pattern_url\": \"TEST_URL_1\",\n          \"replacement_url\": \"REPLACED_TEST_URL_1\"\n      },\n      {\n          \"pattern_url\": \"TEST_URL_2\",\n          \"replacement_url\": \"REPLACED_TEST_URL_2\"\n      }\n    ], #Optional to be used to dynamically replace any pattern URL in test cases with the replacement URL\n    \"report_enabled\": false, #Optional, set true to generate HTML report\n    \"extent_report_enabled\": false, #Optional, set true to generate Extent report\n    \"report_email_to\": [\"email1@example.com\"] #Optional, array of email addresses to receive report (max 10)\n}'"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Here is a sample response for a test run which contains both app and web test cases",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "{\n    \"job_id\": \"abcd1234-abcd-1234-abcd-1234abcd1234\",\n    \"app_job_id\": \"abcd1234-abcd-1234-abcd-1234abcd1234\",\n    \"test_run_id\": \"01LAMBDATEST2024KANEAIJ8NPGDP\",\n    \"job_link\": \"https://hyperexecute.lambdatest.com/hyperexecute/task?jobId=<job_id>\",\n    \"mobile_job_link\": \"https://hyperexecute.lambdatest.com/hyperexecute/task?jobId=<app_job_id>\"\n}"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Here is a sample that you can use on how to integrate the API with Github Actions in your Github repository",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "name: Run Sanity Tests on LambdaTest\n\non:\n  push:\n    branches:\n      - main\n  pull_request:\n    branches:\n      - main\n\njobs:\n  sanity-test:\n    runs-on: ubuntu-latest\n\n    steps:\n      - name: Trigger Sanity Test on LambdaTest\n        id: trigger-test\n        run: |\n          echo \"Triggering sanity tests on LambdaTest\"\n          response=$(curl --location 'https://test-manager-api.lambdatest.com/api/atm/v1/hyperexecute' \\\n            --header 'accept: application/json' \\\n            --header 'Content-Type: application/json' \\\n            --header 'Authorization: Basic <Base64Auth>' \\\n            --data '{\n                \"test_run_id\" : \"<test_run_id>\",\n                \"concurrency\" : 1,\n            }')\n          echo \"Response: $response\"\n          job_id=$(echo $response | jq -r '.job_id')\n          echo \"Job ID: $job_id\"\n          echo \"::set-output name=job_id::$job_id\"\n      \n      - name: Check Test Status\n        run: |\n          echo \"Checking test status\"\n          job_id=${{ steps.trigger-test.outputs.job_id }}\n          sleep 240  # Wait before checking the status\n          response=$(curl --location \"https://api.hyperexecute.cloud/v2.0/job/$job_id\" \\\n            --header \"accept: application/json\" \\\n            --header \"Authorization: Basic <Base64Auth>\")\n            \n          echo \"Response: $response\"\n          status=$(echo $response | jq -r '.data.status')\n          echo \"Test status: $status\"\n          if [[ \"$status\" != \"completed\" ]]; then\n            echo \"Tests failed. Exiting with error.\"\n            exit 1\n          fi\n          echo \"Sanity tests passed successfully.\""
      }
    ],
    "dateModified": "2026-09-09T19:16:50+05:30"
  }) }}
/>

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Step-by-Step Guide",
      "description": "Automate test run execution on KaneAI with CI/CD tools like GitHub Actions and Jenkins. Follow our step-by-step guide for seamless integration.",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Step 1: Navigate to the Test Manager",
          "text": "Log in to the KaneAI platform and go to the Test Manager page. Access the project where the test run is located.",
          "url": "https://www.testmuai.com/support/docs/kaneai-ci-cd-automation/#step-1-navigate-to-the-test-manager"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Step 2: Locate the 'Test Runs' Section & Copy Test run ID",
          "text": "Inside your selected project, navigate to the Test Runs section. Select the desired test run for integration or direct triggering from your CI/CD pipeline. Open the test run to view its URL. Copy the Test Run ID from the URL. This ID will be used in the API call for integration. A list of test instances with various configurations will be displayed for each test run.",
          "url": "https://www.testmuai.com/support/docs/kaneai-ci-cd-automation/#step-2-locate-the-test-runs-section--copy-test-run-id"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Step 3: Configure the API Call",
          "text": "Replace `` with the actual ID from the URL and set additional optional parameters: concurrency: Select the concurrency you want to set for this test run. Defaults to 1 if not specified. title: Assign a unique job title; a random one will be generated if omitted. region: Choose a region for web tests such as eastus or centralindia to select the region from where the VM is allocated. mobileregion: Choose a region for mobile app tests such as us,ap or eu_ to select the region from where the device is allocated. tunnel: Add the parameter and tunnel name if you want to run using TestMu AI Tunnel for private applications. See more details for tunnel here. dedicatedproxy: Add the region of the dedicated proxy such as us or eu_, #Optional, either tunnel or dedicated proxy or geolocation can be used in a single API call. geolocation: Add the resgion of the geolocation that you want to run your tests from. You can find the list of support geolocations here. environmentid**: Define the environment on which you want to run the test run if required. retryonfailure: Define whether to retry on failure. When enabled, retries are triggered both when the testRunnerCommand execution fails and when individual test cases fail. You can set the maximum number of retries using max_retries. You can find more details here. maxretries**: Define the number of maximum retries you want (Max value 5). Default retries 1. You can find more details here. timezone: Define the timezone you want to choose for...",
          "url": "https://www.testmuai.com/support/docs/kaneai-ci-cd-automation/#step-3-configure-the-api-call"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Step 4: Authenticate and Trigger the Job",
          "text": "Provide your TestMu AI username and access key for Basic Authentication. Submit the API call to trigger the job. The process will start within seconds. Important : Keep your credentials secure to maintain platform integrity.",
          "url": "https://www.testmuai.com/support/docs/kaneai-ci-cd-automation/#step-4-authenticate-and-trigger-the-job"
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "Step 5: Monitor Test Executions",
          "text": "Follow the link provided in the API response to view the HyperExecute Job. Monitor running executions in real time through the dashboard.",
          "url": "https://www.testmuai.com/support/docs/kaneai-ci-cd-automation/#step-5-monitor-test-executions"
        }
      ]
    }
  ]) }}
/>
This guide provides a detailed walkthrough for automating the execution of test runs using CI/CD tools such as GitHub Actions or Jenkins on the KaneAI platform. By following these steps, you can effortlessly integrate test run executions with your pipelines.

## Prerequisites
- Access to Test Manager.
- A project with KaneAI-generated test cases.
- Credentials for <BrandName /> platform.

## Step-by-Step Guide
### Step 1: Navigate to the Test Manager
- Log in to the KaneAI platform and go to the Test Manager page.
- Access the project where the test run is located.

<img loading="lazy" src={require('../assets/images/kane-ai/test-manager/test-plan-ci-cd/step1.png').default} alt="Image" className="doc_img"/>

### Step 2: Locate the 'Test Runs' Section & Copy Test run ID
Inside your selected project, navigate to the Test Runs section. Select the desired test run for integration or direct triggering from your CI/CD pipeline.

Open the test run to view its URL. Copy the Test Run ID from the URL. This ID will be used in the API call for integration.

:::tip
A list of test instances with various configurations will be displayed for each test run.
:::


### Step 3: Configure the API Call
Replace `<TestRunID>` with the actual ID from the URL and set additional optional parameters:

- **concurrency**: Select the concurrency you want to set for this test run. Defaults to 1 if not specified.
- **title**: Assign a unique job title; a random one will be generated if omitted.
- **region**: Choose a region for web tests such as _eastus_ or _centralindia_ to select the region from where the VM is allocated.
- **mobile_region**: Choose a region for mobile app tests such as _us_,_ap_ or _eu_ to select the region from where the device is allocated.
- **tunnel**: Add the parameter and tunnel name if you want to run using <BrandName /> Tunnel for private applications. See more details for tunnel [here](/support/docs/kane-ai-geolocation-tunnel-proxy/#tunnel-support).
- **dedicated_proxy**: Add the region of the dedicated proxy such as _us_ or _eu_, #Optional, either tunnel or dedicated proxy or geolocation can be used in a single API call.
- **geolocation**: Add the resgion of the geolocation that you want to run your tests from. You can find the list of support geolocations [here](/support/docs/selenium-geolocation-capabilities/).
- **environment_id**: Define the environment on which you want to run the test run if required.
- **retry_on_failure**: Define whether to retry on failure. When enabled, retries are triggered both when the [testRunnerCommand](/support/docs/deep-dive-into-hyperexecute-yaml/#testrunnercommand) execution fails and when individual test cases fail. You can set the maximum number of retries using `max_retries`. You can find more details [here]( https://www.testmuai.com/support/docs/deep-dive-into-hyperexecute-yaml/#retryonfailure).
- **max_retries**: Define the number of maximum retries you want (Max value 5). Default retries 1. You can find more details [here](/support/docs/deep-dive-into-hyperexecute-yaml/#maxretries). 
- **timezone**: Define the timezone you want to choose for test run in UTC+01:00 format.
- **app_profiling**: Add true if you want to track app profiling metrics in your test. You can find more details [here](/support/docs/appium-app-performance-analytics/).
- **performance**: Add true if you want generate Lighthouse report for your web tests. Supported on limited OS browser combinations. Additionally, Setting this as true could potentially slow down the execution time. You can find more details [here](/support/docs/generate-multiple-lighthouse-reports/#view-lighthouse-performance-metrics).
- **android_app_id**: Specify an Android app ID to override the existing app in the configuration of the Test instances.
- **ios_app_id**: Specify an iOS app ID to override the existing app in the configuration of the Test instances.
- **accessibility**: Set as true if you want to run accessibility test on all your tests in the test run. Setting this as true could potentially slow down the execution time.
- **replaced_url :** To be used to dynamically replace any pattern URL in test cases with the replacement URL for entire test run.
- **report_enabled**: Set to `true` to generate an HTML report for the test run. The report can be accessed from the HyperExecute Job page after execution. See [Reports](/support/docs/kaneai-hyperexecute-test-run-execution/#reports) for details.
- **extent_report_enabled**: Set to `true` to generate an Extent report for the test run. The report can be accessed from the HyperExecute Job page after execution. Only one report type can be enabled at a time. Use either `report_enabled` or `extent_report_enabled`, not both.
- **report_email_to**: An array of email addresses to receive the test run report via email after execution. Maximum 10 email addresses. Only works when `report_enabled` is set to `true`.
- **callback_url**: An HTTPS URL that receives one `POST` with the job status and test counts when each job of the test run finishes. Not supported for sequential test runs. See [Receive the Job Status via a Callback URL](/support/docs/hyperexecute-job-callback/).

:::note
Test case failure retries are supported only for code exported from **May 10, 2026 onwards**. For previously exported code, retries are triggered only on test runner command failure. To use this capability, regenerate the code export for your test cases in Test Manager.
:::

#### Try it in Postman

Fork the official <BrandName /> Postman collection to send this API call from Postman. It includes this request and a request that checks the job's status.

[![Run in Postman](https://run.pstmn.io/button.svg)](https://app.getpostman.com/run-collection/40904927-46bd3622-c815-4b08-a882-91aa012ad45d?action=collection%2Ffork&source=rip_markdown&collection-url=entityId%3D40904927-46bd3622-c815-4b08-a882-91aa012ad45d%26entityType%3Dcollection%26workspaceId%3D49926c4b-522a-4e24-9689-ed1bebf8d6f9)

#### Example API Call:

<VerifiedTag value="Verified" />

```yaml
curl --location 'https://test-manager-api.lambdatest.com/api/atm/v1/hyperexecute' \
--header 'Content-Type: application/json' \
--header 'Authorization: Basic <Base64Auth>' \
--data '{
    "test_run_id": "YOUR_TEST_RUN_ID", #enter test run id
    "concurrency": 1, # Optional, default 1
    "title": "UNIQUE_BUILD_NAME", #Optional
    "console_log": false, #Optional for web tests, options - false, error, warn, info, true
    "network_logs": false, #Optional to capture network calls during the test
    "network_full_har": false, #Optional, Only for web, to capture complete network requests & response during the test
    "region": "YOUR_DESIRED_REGION", #Optional for web tests, options - eastus, centralindia
    "mobile_region": "YOUR_DESIRED_REGION", #Optional for mobile tests, options - us,eu,ap
    "tunnel": "tunnel-name", #Optional, either tunnel or dedicated proxy or geolocation can be used
    "dedicated_proxy": "region", #Optional, either tunnel or dedicated proxy or geolocation can be used
    "geolocation": "region", #Optional, either tunnel or dedicated proxy or geolocation can be used
    "environment_id": 0, #Optional, default null, to define the environment for test run
    "retry_on_failure": true, #Optional, default true, to define if retry is needed in case of failure
    "max_retries": 1, #Optional, default 1, to define the number of retries needed if retry_on_failure is enabled
    "timezone": {"region":"Indianapolis"}, #Optional, Only for web, to define the timezone using which the test runs should run
    "app_profiling": false, #Optional for performance metrics for native mobile apps
    "performance": false, #Optional for lighthouse report for web tests
    "android_app_id": "lt://<YOUR_ANDROID_APP_ID>", #optional 
    "ios_app_id": "lt://<YOUR_iOS_APP_ID>", #optional 
    "accessibility": false, #Optional only for web tests
    "network_throttle": {
        "label": "No Throttling",
        "value": "default",
        "download_speed": 0,
        "upload_speed": 0,
        "latency": 0,
        "honor_network": true
    }, #Optional, only for mobile tests, to define if sessions needs to be enabled with network throttling enabled
    "replaced_url": [
      {
          "pattern_url": "TEST_URL_1",
          "replacement_url": "REPLACED_TEST_URL_1"
      },
      {
          "pattern_url": "TEST_URL_2",
          "replacement_url": "REPLACED_TEST_URL_2"
      }
    ], #Optional to be used to dynamically replace any pattern URL in test cases with the replacement URL
    "report_enabled": false, #Optional, set true to generate HTML report
    "extent_report_enabled": false, #Optional, set true to generate Extent report
    "report_email_to": ["email1@example.com"], #Optional, array of email addresses to receive report (max 10)
    "callback_url": "https://your-server.example.com/hyperexecute/callback" #Optional, HTTPS URL called when each job finishes
}'
```

#### Sample API Response:

The API response contains the job ID for both jobs created for desktop web tests as well as mobile tests on real devices. Here is a sample response for a test run which contains both app and web test cases:

<VerifiedTag value="Verified" />

```yaml
{
    "job_id": "abcd1234-abcd-1234-abcd-1234abcd1234",
    "app_job_id": "abcd1234-abcd-1234-abcd-1234abcd1234",
    "test_run_id": "01LAMBDATEST2024KANEAIJ8NPGDP",
    "job_link": "https://hyperexecute.lambdatest.com/hyperexecute/task?jobId=<job_id>",
    "mobile_job_link": "https://hyperexecute.lambdatest.com/hyperexecute/task?jobId=<app_job_id>"
}
```


### Step 4: Authenticate and Trigger the Job
- Provide your <BrandName /> username and access key for Basic Authentication.
- Submit the API call to trigger the job. The process will start within seconds.

> **Important :** Keep your credentials secure to maintain platform integrity.


### Step 5: Monitor Test Executions
- Follow the link provided in the API response to view the HyperExecute Job.
- Monitor running executions in real time through the dashboard.
- To check the job's status via the API, send the **Get job status** request in the [<BrandName /> Postman collection](https://www.postman.com/testmuai/testmu-ai-apis), or see the GitHub Actions sample below.

<img loading="lazy" src={require('../assets/images/kane-ai/test-manager/test-plan-ci-cd/image7.png').default} alt="Image" className="doc_img"/>

## Github Actions sample
Here is a sample that you can use on how to integrate the API with Github Actions in your Github repository:

**Step 1: Create a GitHub Actions Workflow YAML File**
In your Git repository, navigate to .github/workflows/ and create a file named sanity-test.yml.

**Step 2: Sample for yml file**
In below sample, we are executing a test run using test_run_id and then verifying the result for it using HyperExecute job status API. You can find more details on HyperExecute APIs [here](https://www.testmuai.com/support/api-doc/?key=hyperexecute) and update the API in the .yml file based on your needs.

<VerifiedTag value="Verified" />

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
                "concurrency" : 1,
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

:::tip
The video consists of old configuration with Test Plans and Builds instead of Test Runs. Please keep this in mind while going through the video. The video will be updated soon.
:::

<video class="right-side" width="100%" controls id="vid">
<source src= {require('../assets/images/kane-ai/test-manager/test-plan-ci-cd/output.mp4').default} type="video/mp4" />
</video>
