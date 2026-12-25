---
id: kane-ai-using-variables
title: Variables in KaneAI
hide_title: false
sidebar_label: Variables
description: Learn how to use variables in KaneAI test cases
keywords:
  - testmu ai automation
  - testmu ai kaneai
  - kaneai scroll elements
  - kaneai sidebar scroll
url: https://www.testmuai.com/support/docs/kane-ai-using-variables/
site_name: TestMu AI
slug: kane-ai-using-variables/
canonical: https://www.testmuai.com/support/docs/kane-ai-using-variables/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import CodeBlock from '@theme/CodeBlock';
import {YOUR_LAMBDATEST_USERNAME, YOUR_LAMBDATEST_ACCESS_KEY} from "@site/src/component/keys";
import BrandName, { BRAND_URL } from '@site/src/component/BrandName';
import VerifiedTag from '@site/src/component/verifiedTag';


<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/kane-ai-using-variables/"
    },
    "headline": "Variables in KaneAI",
    "description": "Learn how to use variables in KaneAI test cases",
    "url": "https://www.testmuai.com/support/docs/kane-ai-using-variables/",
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
      "kaneai scroll elements"
    ],
    "proficiencyLevel": "Beginner",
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
        "name": "For instance, you can write",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "Set username as John"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "String variables example:",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "Enter {{username}} in user input field"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "String variables example:",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "assert {{username}} contains 'John'"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "JSON variables example:",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "assert {{api_variable.response.email}} is 'john.doe@example.com'"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Leveraging API",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "curl --location 'https://test-manager-api.lambdatest.com/api/atm/v1/hyperexecute' \\\n--header 'Content-Type: application/json' \\\n--header 'Authorization: Basic <Base64Auth>' \\\n--data '{\n    \"test_run_id\": \"<YOUR_TEST_RUN_ID>\",\n    \"concurrency\": 1,\n    \"environment_id\": <Environment_ID> #Optional"
      }
    ],
    "dateModified": "2026-11-30T12:00:00+05:30"
  }) }}
/>

Variables are placeholders that store values, which can be reused across different parts of a test case. In automation, using variables helps make the tests more flexible, reusable, and maintainable. Instead of hardcoding values in test steps, you can define variables, assign them values, and reference them throughout your tests. This reduces redundancy and makes the tests easier to modify, especially when dealing with frequently changing parameters like URLs, credentials, or device configurations. Variables can be accessed directly from https://kaneai.lambdatest.com/variables.

Using variables enables you to:
- Avoid repetitive entries in test cases.
- Get values from within the application under test & store it in variable to validate the accuracy of data.
- Increase the reusability and adaptability of test scripts, especially useful for parameters that might change frequently, such as URLs, credentials, or environmental settings.

## Types of variables
- **String Variables**: Store simple text values. They can be used for things like usernames, or any textual data. String variables can be created via KaneAI or manually within the session.

- **JSON Variables**: Store structured data in the form of key-value pairs. JSON variables are especially useful for passing complex objects such as API responses. JSON variables are auto-generated from API calls and DB queries used in KaneAI and cannot be created manually.

- **Email Inbox Variables**: Store values that a test reads from an email, such as a verification code or a link. See [Email Testing in KaneAI](/support/docs/kane-ai-email-inbox/).

## Scope of variables

### Local Variables
Local variables can only be defined using natural language or used as a part of an operation when an instruction is provided by the user. They are only accessible within the specific test case where they are defined. They help ensure that values are isolated and can be used temporarily within a specific context. A local variable can be converted to a global or an environment variable within the authoring session of KaneAI.

### Global Variables
Global variables are accessible across multiple test cases within the entire organisation. They allow values to be reused in multiple places, enhancing consistency and reducing redundancy. Any variable which is converted from local to global has an option to persist value across sessions if the value changes within a session. More details about persist check are added below.

### Environment Variables
Environment variables are variables that are typically set for a specific environment (e.g., staging, production). They are useful for managing values like URLs, or credentials that differ based on the environment in which the tests are being executed. Using environment variables you can execute your test on multiple environments easily, and you can [select the environment for an authoring session](#select-an-environment-for-an-authoring-session) before it starts. More details about environments are added below.

For passwords, tokens, and other sensitive values that differ by environment, use [environment secrets](/support/docs/kane-ai-secrets/#environment-secrets) instead. They switch with the environment in the same way, but their values are encrypted and masked.

## How to create & edit variables
Variables can be created using the following three methods:

### Using Slash "/" Command in authoring session
You can define variables directly by using the `/` command in the step input and select "Add a variable" option. You are allowed to create _global_ and _environment_ variables using this approach and define their values. 
The value of variables can be edited by clicking on the variables listing icon on the top right.

<img loading="lazy" src={require('../assets/images/kane-ai/knowledge-base/variables/environment.png').default} alt="Image" className="doc_img img_center"/>

### Using Natural Language in authoring session
KaneAI allows you to create variables using natural language. For instance, you can write:

<VerifiedTag value="Verified" />

```bash
Set username as John
```
This will automatically create a _local_ variable `{{username}}` with the value "John".
For such _local_ variables, only the scope of the variable can be changed to a global with an option to enable the persist check which ensures that the value when updated in one session or test execution gets persistes across sessions and test executions.


### Via UI from Variables page
By visiting the [variables page](https://www.testmuai.com/login/?redirectTo=https://kaneai.lambdatest.com/variables), you can click on "Create new" option and add relevant details and scope. You can list of all global and environment variables on this page.
You can edit the session value for the variables here which will lead to updation of the value in all new test executions and sessions for that variable.

### From a Manual Interaction step

While reviewing a Manual Interaction step, you can replace any hard-coded value in the step's instruction with a Parameter, Variable, or Secret, without deleting or re-recording the step. This flow is available on both **Desktop** and **Mobile App** sessions, and works while the session is **Paused**, where step editing is available.

#### Steps to convert a value

1. Open the recorded Manual Interaction step (for example, *Type in main search input field 'test.com'*).
2. **Select the portion** of the instruction text you want to replace (for example, highlight `test.com`).
<img loading="lazy" src={require('../assets/images/kane-ai/knowledge-base/variables/HighlightScreenshot.png').default} alt="Image" className="doc_img img_center"/>
3. In the **Convert as** popover that appears, choose one of the three tabs:
   - **`{$}` Parameter**: test-level variable, supports selecting an existing parameter or creating a new one.
   - **`{x}` Variable**: Global or Environment variable, supports selecting an existing variable or creating a new one.
   - **🔒 Secret**: encrypted value that resolves only at execution time. Only new secrets can be created from this tab.
4. Either pick an existing entry from the searchable list, or click **`+` Create Parameter / Variable / Secret** to define a new one inline.
5. The selected text in the step is replaced with the variable reference (for example, `{{search_query}}`). The step updates in place.

#### Support matrix

| Variable Type | Use Existing | Create New | Scope |
|---------------|--------------|------------|-------|
| `{$}` Parameter | Supported | Supported | Test-level |
| `{x}` Variable | Supported | Supported | Global / Environment |
| 🔒 Secret | Not supported | Supported | Vault-level |



:::note
- Existing secrets cannot be reused from the Convert as popover. The Secret tab only exposes the **`+` Create Secret** action. This is enforced for security, so a fresh secret must be created each time one is assigned to a Manual Interaction step.
- This is only supported for `Click` and `Type` Commands
:::

For details on secrets and parameters, see [KaneAI Secrets](/support/docs/kane-ai-secrets/) and [KaneAI Parameters](/support/docs/kane-ai-using-parameters/).

## How to leverage variables during authoring
Variables can be used to enhance your test cases, making them more dynamic.

### Syntax for Assertions
Variable usage can be done using the `{{` prefix to list all existing variables in the KaneAI session input box. When making assertions in your test case, you can use variables for inputing a value or as part of the assertion logic.

<img loading="lazy" src={require('../assets/images/kane-ai/knowledge-base/variables/syntax.png').default} alt="Image" className="doc_img img_center"/>

#### String variables example:

<VerifiedTag value="Verified" />

```bash
Enter {{username}} in user input field

<VerifiedTag value="Verified" />

```
This will input the value of the username variable in the user input field.

<VerifiedTag value="Verified" />

```bash
assert {{username}} contains 'John'
```
This will assert if the username variable contains the value "John".

#### JSON variables example:
JSON variables are generated from the response of an API used via the slash command or from the DB query output. We can use JSON variables to reach a particular object which might be inside the JSON hierarchy via the UI when the `{{` prefix is used in the input box inside the KaneAI session. For instance, we can assert that the email field inside the API variable response matches "john.doe@example.com".

<VerifiedTag value="Verified" />

```bash
assert {{api_variable.response.email}} is 'john.doe@example.com'

<VerifiedTag value="Verified" />

```
Here is a video to further explain the JSON variables usage:
<video class="right-side" width="100%" controls id="vid">
<source src= {require('../assets/images/kane-ai/knowledge-base/variables/json-variable.mp4').default} type="video/mp4" />
</video>

## Persist Value in Variables

Persist value check is a mechanism used to ensure that variables retain their values across multiple test executions. This is important for situations where a variable’s value should be preserved between test cases and test executions to ensure consistency. For example, if you fetch a value from the AUT in a test while authoring, you may want to persist it for the other test cases even during test executions.

:::tip
The persist check option becomes available only when you change a variable's scope from local to global.
:::

<img loading="lazy" src={require('../assets/images/kane-ai/knowledge-base/variables/variable-listing-in-session.png').default} alt="Image" className="doc_img img_center"/>

## Environments

### What are Environments?
Environments in KaneAI refer to the different configurations under which the tests are executed. Environments typically represent different stages of deployment (e.g., development, staging, production). Each environment can have its own set of variables and [secrets](/support/docs/kane-ai-secrets/#environment-secrets) tailored to the respective deployment scenario.

<img loading="lazy" src={require('../assets/images/kane-ai/knowledge-base/variables/persist-value.png').default} alt="Image" className="doc_img img_center"/>

### Select an Environment for an Authoring Session

You can choose the environment (for example, Dev, Stage, or Production) before an authoring session starts. The whole session is then locked to that environment, so every `{{environment.X}}` variable and `{{secrets.env.X}}` secret resolves from the environment you picked. A test you author against Stage uses Stage values throughout, and does not switch to Production values on a rerun.

:::note
**Available on request.** Please reach out to Support to enable it. This feature is partially rolled out and will soon be generally available for all users.
:::

#### How to select an environment

1. Create a new test or open an existing test in the playground.
2. In the session configuration panel, open the **Environment** dropdown and choose the environment you want to author against. Choosing an environment is optional.
3. Start the session.

Once the session starts with an environment, the environment is locked and cannot be changed until the session ends. To author against a different environment, end the session and start a new one with the other environment selected.

#### What changes in a session with a selected environment

| Behavior | With an environment selected | Without an environment |
|---|---|---|
| Variables offered in the `{{` picker | Only the selected environment's variables, plus global variables | Global variables only. No environment variables are offered |
| Choosing an environment mid-session | Not allowed | Allowed once. The environment you choose is then locked for the rest of the session |
| A step uses a variable missing from the environment | The step fails with an error naming the variable and the environment | Choose an environment before using environment variables |

For example, if `web_url` is not defined in the Production environment, a step that uses `{{environment.web_url}}` fails with:

```text
The variable "web_url" is not defined in environment "production".
```

To fix it, add the variable to that environment from the [variables page](https://www.testmuai.com/login/?redirectTo=https://kaneai.lambdatest.com/variables), or end the session and select an environment that defines it.

:::tip
KaneAI does not check your test's variables against the environment when you select it. A missing variable is reported only when the step that uses it runs.
:::

#### Import a module that uses environment variables

If you import a module that uses environment variables into a session without an environment, you're prompted to choose one. This counts as your one environment choice for the session. If the chosen environment is missing any of the module's environment variables, a warning names them and lets you create them in that environment.

#### Choose an environment before automating with KaneAI

You can also choose the environment before KaneAI starts authoring from:

- **Create and Automate** when [generating test cases with AI](/support/docs/generate-test-cases-with-ai/).
- **Bulk Automate**, when automating several manual test cases at once.
- **Automate with KaneAI** on a [manual test case](/support/docs/manual-test-case-creation/).

To use environment variables in manual test cases and modules, see [Variables, Parameters, and Secrets in Manual Test Cases and Modules](/support/docs/test-manager-variables-parameters-secrets/).

#### Your last choice is remembered

When you save or close a session, KaneAI stores the environment you used on the test case, including an environment you chose during the session. The next time you open the test for authoring, that environment is pre-selected.

The environment is also saved with the test case's [advanced settings](/support/docs/kaneai-advanced-settings/). Changes to it are shown in the test case's version history.

:::note
Sessions started from [Kane CLI](https://www.testmuai.com/docs/kane-cli-introduction) do not support environment selection yet. They use the environment of the first step that references an `{{environment.X}}` variable. Environment secrets (`{{secrets.env.X}}`) are not supported in tests authored or replayed locally with Kane CLI.
:::

### How to Use Environments During Test Runs
Once a test case is authored using environment variables, it can then be executed in any environment as long as the variables used in the test case, exist in the requested environment.

#### Leveraging UI
While executing a test run or scheduling one, you can choose which environment they want to execute a test run on. All the test cases inside a test run can be executed on a single environment only at a point of time.

<img loading="lazy" src={require('../assets/images/kane-ai/knowledge-base/variables/test-run-environment.png').default} alt="Image" className="doc_img img_center"/>

#### Leveraging API
You can pass environment name programmatically when initiating test runs via the API. This allows you to automate the execution of tests in different environments without manual intervention. For instance,

:::note
* Before running the command, replace `<Base64Auth>` with your Base64-encoded <BrandName /> credentials and `YOUR_TEST_RUN_ID` with the relevant test run ID.
* To find the optional `environment_id`, click your desired environment. In the resulting URL, use the value of the `envId` parameter as the `environment_id`. 
* For example, if the URL contains `envId=4133`, use **4133** as the environment_id.
:::

<VerifiedTag value="Verified" />

```bash
curl --location 'https://test-manager-api.lambdatest.com/api/atm/v1/hyperexecute' \
--header 'Content-Type: application/json' \
--header 'Authorization: Basic <Base64Auth>' \
--data '{
    "test_run_id": "<YOUR_TEST_RUN_ID>",
    "concurrency": 1,
    "environment_id": <Environment_ID> #Optional
```

This will run the test case in the environment associated with the specified environment Id.

If you have any feedback or suggestions, feel free to reach out at support@testmuai.com with your comments.


