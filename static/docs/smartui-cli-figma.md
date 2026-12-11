# Getting started with TestMu AI's SmartUI Figma CLI

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

= v4.x.x, upgrade your Node.js version to v20.3 or above.",
          "url": "https://www.testmuai.com/support/docs/smartui-cli-figma/#step-1-install-the-dependencies"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Step 2: Create the design info file",
          "text": "Once, the designs file will be created, you will be seeing the sample pre-filled configuration in the designs.json file:",
          "url": "https://www.testmuai.com/support/docs/smartui-cli-figma/#step-2-create-the-design-info-file"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Step 3: Configure your Project Token and Figma Token",
          "text": "Setup your project token shown in the SmartUI app after creating your project. Setup your personal access token for Figma to authenticate Figma with SmartUI.",
          "url": "https://www.testmuai.com/support/docs/smartui-cli-figma/#step-3-configure-your-project-token-and-figma-token"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Step 4: Configure your TestMu AI Credentials",
          "text": "Please read the following table for more information about the configuration file:",
          "url": "https://www.testmuai.com/support/docs/smartui-cli-figma/#step-4-configure-your-testmu-ai-credentials"
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "Step 5: Uploading the Figma files on SmartUI Cloud using CLI",
          "text": "You can now execute tests for Visual Testing for Figma objects using the following options:.",
          "url": "https://www.testmuai.com/support/docs/smartui-cli-figma/#step-5-uploading-the-figma-files-on-smartui-cloud-using-cli"
        }
      ]
    }
  ]) }}
/>

Welcome to the TestMu AI SmartUI Figma CLI documentation!

With SmartUI Figma CLI, you can seamlessly perform visual regression testing of your Figma designs on SmartUI using your command line, identifying Visual UI Regression bugs effortlessly. This guide will walk you through the process of running successful Figma Visual tests using SmartUI CLI.

## Figma comparison options in SmartUI

SmartUI gives you three ways to compare Figma designs from the CLI. Pick the one that matches what you want to check:

| What you compare | Use | How it works |
|---|---|---|
| A Figma design against an earlier version of the same design | Figma CLI (this page) | Uploads your Figma frames to SmartUI and compares each new upload with the approved baseline, so design changes show up as visual differences. |
| A Figma design against your website or web app | [Figma-Web CLI](https://www.testmuai.com/support/docs/smartui-cli-figma-web) | Uploads your Figma frames as baselines for Chrome, Firefox, Safari and Edge at each frame's viewport, then compares screenshots of your web pages against them. |
| A Figma design against your native mobile app | [Figma-App CLI](https://www.testmuai.com/support/docs/smartui-cli-figma-app) | Uploads your Figma frames as baselines, then compares app screenshots from your Appium tests on real devices against them. Needs an App Automation plan. |

## Prerequisites for running SmartUI Figma CLI

- Basic understanding of Command Line Interface is required.
- Basic understanding of Figma file structuring is required.
- Login to [TestMu AI SmartUI](https://www.testmuai.com/login/?redirectTo=https://smartui.lambdatest.com/) with your credentials.

The following steps will guide you in running your visual tests for Figma files on TestMu AI platform using SmartUI CLI.

## Understanding Figma Tokens

| Token                | Where It’s Used | Description                                                                 |
|----------------------|------------------|-----------------------------------------------------------------------------|
| `FIGMA_TOKEN`        | Env Variable     | Your Figma **Personal Access Token** to authenticate with the Figma API    |
| `figma_file_token`   | `designs.json`   | Figma **file ID**, extracted from the Figma file URL                       |
| `figma_ids`          | `designs.json`   | List of **frame or node IDs** you want to compare visually                 |

> Example Figma URL:
> `https://www.figma.com/file/abc12345/file-name?node-id=2417-58969`
> - `figma_file_token`: `abc12345`
> - `figma_ids`: `2417-58969`

## Create a SmartUI CLI Project

The first step is to create a project with the application in which we will combine all your builds run on the project. To create a SmartUI Project, follow these steps:

1. Go to [Projects page](https://www.testmuai.com/login/?redirectTo=https://smartui.lambdatest.com/)
2. Click on the `new project` button
3. Select the platform as CLI for executing your `CLI` tests.
4. Add name of the project, approvers for the changes found, tags for any filter or easy navigation.
5. Click on the **Submit**.

## Steps to run your first test

### **Step 1**: Install the Dependencies

Install required NPM modules for `TestMu AI SmartUI CLI` globally or in your project:

**Global Installation (Recommended):**

```bash
npm install -g @lambdatest/smartui-cli
```

**Local Installation:**

```bash
npm install @lambdatest/smartui-cli
```

If you face any problems executing tests with SmartUI-CLI `versions >= v4.x.x`, upgrade your Node.js version to `v20.3` or above.

### **Step 2:** Create the design info file

```
smartui config:create-figma designs.json
```
Once, the `designs` file will be created, you will be seeing the sample pre-filled configuration in the `designs.json` file:

```json title="/smartui-cli-figma-project/designs.json"
{
    "depth":2, //Optional. 2 renders top-level frames; leaving it out renders every layer and uses more Figma API quota
    "figma_config": [
      {
        "figma_file_token": "<Required Figma File token>",
        "figma_ids":[
          "Id-1", "Id-2"
        ]
      },
       {
        "figma_file_token": "<Required Figma File token>",
        "figma_ids":[
          "Id-3", "Id-4"
        ]
      }
    ]
  }
```

### **Step 3:** Configure your Project Token and Figma Token

1. Setup your project token shown in the **SmartUI** app after creating your project.

```bash
export PROJECT_TOKEN="123456#1234abcd-****-****-****-************"
```

```bash
set PROJECT_TOKEN="123456#1234abcd-****-****-****-************"
```

```powershell
$env:PROJECT_TOKEN="123456#1234abcd-****-****-****-************"
```

2. Setup your [personal access token for Figma](https://help.figma.com/hc/en-us/articles/8085703771159-Manage-personal-access-tokens) to authenticate Figma with SmartUI.

```bash
export FIGMA_TOKEN="123456#1234abcd-****-****-****-************"
```

```bash
set FIGMA_TOKEN="123456#1234abcd-****-****-****-************"
```

```powershell
$env:FIGMA_TOKEN="123456#1234abcd-****-****-****-************"
```

### **Step 4:** Configure your TestMu AI Credentials

```bash
export LT_USERNAME="YOUR_USERNAME"
```

```bash
set LT_USERNAME="YOUR_USERNAME"
```

```powershell
$env:LT_USERNAME="YOUR_USERNAME"
```

#### SmartUI CLI Design Config Options

Please read the following table for more information about the configuration file:

| Config Key     | Description                                                                                                                        | Usage     |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------- | --------- |
| figma_file_token       | File token for your required Figma file. You can use multiple figma files in the same configuration.| Mandatory |
| figma_ids  | Comma separated list of nodes that you care about in the document. If specified, only a subset of the document will be returned corresponding to the nodes listed, their children, and everything between the root node and the listed nodes. | Optional |
| depth (int)    | How deep into the Figma document tree to read. Every node in the tree that is read becomes a screenshot, so this decides how many images are rendered: `2` renders pages and their top-level frames, and leaving it out renders every layer in the file (or in the listed `figma_ids`). Keep it at `2` unless you need nested layers; see [Figma API usage and rate limits](#figma-api-usage-and-rate-limits). | Optional |

### **Step 5:** Uploading the Figma files on SmartUI Cloud using CLI

You can now execute tests for `Visual Testing for Figma objects` using the following options:.

```bash
npx smartui upload-figma designs.json
```

### Advanced options for baseline management

1. `markBaseline` - You can mark a specific build as a baseline through the runner command

```bash
npx smartui upload-figma designs.json --markBaseline
```
2. `buildName` - You can add your custom build name to a build by running the following command

```bash
npx smartui upload-figma designs.json --buildName "<Build_Name>"
```

 You can use these options in a nested way as well, as shown below

```bash
npx smartui upload-figma designs.json --buildName "<Build_Name>" --markBaseline
```

If `buildName` is not specified, a random build name is generated for every run.

You can add more screenshots in a build by specifying the particular build name in the runner command

## Best Practices

**Build Names**

```bash
   npx smartui upload-figma designs.json --buildName "v1.0.0"
   ```

**Screenshot Names**

- Good: `homepage-hero`, `login-form`, `dashboard-sidebar`
   - Avoid: `test1`, `screenshot`, `design-1`

**Branch Names**

**Screenshot Naming for SDK Comparisons**

**Important**: When comparing Figma designs with live implementations captured via SDKs, add `.png` extension to your SDK screenshot names.

Figma-uploaded screenshots automatically have `.png` appended (e.g., `homepage.png`), so your SDK screenshots must match:

**In your SDK code:**

```javascript
// ❌ Wrong - will not match Figma screenshot
smartuiSnapshot(driver, "homepage");

// ✅ Correct - matches Figma screenshot name
smartuiSnapshot(driver, "homepage.png");
```

**Example for different frameworks:**

```java
// Java
SmartUISnapshot.smartuiSnapshot(driver, "homepage.png");
```

```javascript
// JavaScript
await smartuiSnapshot(page, "homepage.png");
```

```javascript
// JavaScript
cy.smartuiSnapshot("homepage.png");
```

This ensures that Figma screenshots (e.g., `homepage.png`) match SDK screenshots (e.g., `homepage.png`) in the same build.

### Setup with Continuous Integration (CI)

If you are using the Continuous Integration (CI) pipeline for your application and want to integrate `SmartUI Figma CLI` execution then the following are the steps needs to be added to your `.yaml` file:

```yaml
steps:
  - name: Running SmartUI Figma CLI Tests
    run: |
      npm install @lambdatest/smartui-cli
      npx playwright install-deps
      npx smartui upload-figma designs.json
```

### View SmartUI Results

You can see the SmartUI dashboard to view the results. This will help you identify the Mismatches from the existing `Baseline` build and do the required visual testing.

**Branch Names**

**Screenshot Naming for SDK Comparisons**

**Important**: When comparing Figma designs with live implementations captured via SDKs, add `.png` extension to your SDK screenshot names.

Figma-uploaded screenshots automatically have `.png` appended (e.g., `homepage.png`), so your SDK screenshots must match:

**In your SDK code:**

```javascript
// ❌ Wrong - will not match Figma screenshot
smartuiSnapshot(driver, "homepage");

// ✅ Correct - matches Figma screenshot name
smartuiSnapshot(driver, "homepage.png");
```

**Example for different frameworks:**

```java
// Java
SmartUISnapshot.smartuiSnapshot(driver, "homepage.png");
```

```javascript
// JavaScript
await smartuiSnapshot(page, "homepage.png");
```

```javascript
// JavaScript
cy.smartuiSnapshot("homepage.png");
```

This ensures that Figma screenshots (e.g., `homepage.png`) match SDK screenshots (e.g., `homepage.png`) in the same build.

### Setup with Continuous Integration (CI)

If you are using the Continuous Integration (CI) pipeline for your application and want to integrate `SmartUI Figma CLI` execution then the following are the steps needs to be added to your `.yaml` file:

```yaml
steps:
  - name: Running SmartUI Figma CLI Tests
    run: |
      npm install @lambdatest/smartui-cli
      npx playwright install-deps
      npx smartui upload-figma designs.json
```

### View SmartUI Results

You can see the SmartUI dashboard to view the results. This will help you identify the Mismatches from the existing `Baseline` build and do the required visual testing.

## Figma API usage and rate limits

Every upload calls the Figma REST API with your `FIGMA_TOKEN`, and Figma limits how many calls a token can make. When the limit is reached, Figma answers with HTTP 429 and SmartUI cannot fetch your frames.

For each entry in `figma_config`, `upload-figma` makes one `GET /v1/files/<file>` call and one `GET /v1/images/<file>` call that renders every node it read. The number of images Figma has to render depends on `depth`: leaving it out renders every layer, which makes the image call much more expensive on a large file.

SmartUI does not wait and retry a rate-limited call. The command fails with Figma's reason, for example `Figma API rate limit reached for your token. Your file is on the 'starter' plan tier ... and your token's rate-limit bucket is 'low'`.

How to stay under the limit:

- Set `depth` to `2` and list only the frames you need in `figma_ids`.
- Wait before retrying. Figma's limits reset over minutes, not seconds, so an immediate re-run usually fails again.
- Avoid re-running the Figma upload in every pipeline run when the designs have not changed.
- Use a token that belongs to an Editor seat on a paid Figma plan. Figma puts tokens of View or Collab seats, and files on the free Starter plan, in its lowest rate-limit bucket.
- Check Figma's own [rate limit documentation](https://developers.figma.com/docs/rest-api/rate-limits/) for the current limits of your plan.

## Troubleshooting

Verify Figma Token

```bash
   echo $FIGMA_TOKEN
   ```
   Ensure the token is valid and has not expired. Generate a new token from [Figma Settings](https://www.figma.com/settings).

Check File Token

- Verify the `figma_file_token` in your `designs.json` matches the file ID from the Figma URL
   - Ensure you have access to the Figma file

Validate Node IDs

- Confirm `figma_ids` in your configuration are valid
   - Check that the nodes exist in the Figma file
**Symptoms**:
- Figma screenshots don't match SDK screenshots
- Comparison shows mismatches even when designs are identical
**Solutions**:

Figma Rate Limit (429)

- The command fails with `Figma API rate limit reached for your token`
   - Figma refused a request from your token. See [Figma API usage and rate limits](#figma-api-usage-and-rate-limits) for how many requests an upload makes and how to reduce them

Check Screenshot Names

- Ensure SDK screenshots include `.png` extension (e.g., `homepage.png`)
   - Verify screenshot names match exactly between Figma and SDK

Verify Frame Sizes

- Ensure frame dimensions are consistent across uploads
   - Check that viewport sizes match between Figma frames and SDK captures

Check Build Names

- Ensure both Figma and SDK uploads use the same `--buildName`
   - Verify builds are in the same project
**Symptoms**:
- "Invalid project token" error
- Uploads fail with authentication errors
**Solutions**:

Verify Project Token

```bash
   echo $PROJECT_TOKEN
   ```
   Ensure the token is set correctly and matches your SmartUI project.

Check Project Type

- Ensure project is created as **CLI** type
   - Verify project exists in SmartUI dashboard
If you encounter issues not covered here:
- Review the [Comprehensive Troubleshooting Guide](https://www.testmuai.com/support/docs/smartui-troubleshooting-guide) for detailed solutions
- Check [Figma-Web CLI Documentation](https://www.testmuai.com/support/docs/smartui-cli-figma-web) for web comparison workflows
- Visit [TestMu AI Support](https://www.testmuai.com/support/docs/) for additional resources
- Contact support at support@testmuai.com or use [24/7 Chat Support](https://www.testmuai.com/support/docs/)

## Additional Resources

- [Comprehensive Troubleshooting Guide](https://www.testmuai.com/support/docs/smartui-troubleshooting-guide)
- [Figma-Web CLI Documentation](https://www.testmuai.com/support/docs/smartui-cli-figma-web)
- [Figma-App CLI Documentation](https://www.testmuai.com/support/docs/smartui-cli-figma-app)
- [Baseline Management](https://www.testmuai.com/support/docs/smartui-baseline-management)
- [Running Your First Project](https://www.testmuai.com/support/docs/smartui-running-your-first-project)
- [SmartUI API Documentation](https://www.testmuai.com/support/api-doc/)
