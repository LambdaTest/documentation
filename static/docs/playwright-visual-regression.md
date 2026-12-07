# Getting started with SmartUI using Playwright

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

{}, `lambdatest_action: ${JSON.stringify({action: 'smartui.fetchScreenshotStatus', arguments: { screenshotName: \"\" }})}`)\n\nconsole.log(response)"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Fetching Screenshot Status and Results using WebHook",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JSON",
        "text": "screenshotStatus response:  {\n  screenshotsData: [\n    {\n      screenshotName: '',\n      screenshotURL: '',\n      screenshotStatus: 'Approved', // current status of the screenshot\n      approvedBy: 'system', // Approver details\n      misMatchPercentage: 31.8, // percentage mismatch of the screenshot\n      threshold: 5000, // Threshold set for the screenshot\n      browserName: 'chrome', // Browser used for capturing the screenshot\n      resolution: '1920x1080' // Resolution of the screenshot\n    },\n    \n  buildId: '',\n  projectName: ''\n}"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "To add this integration, you can add the following capability",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "const capabilities: {\n  ...\n   \"smartUIProjectName\": \"\"\n   \"github\": {\n    \"url\": \"https://api.github.com/repos/OWNER/REPO/statuses/commitId\"\n   }\n  ...\n}"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Capability Configuration",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "const capabilities = {\n  browserName: 'Chrome',\n  browserVersion: 'latest',\n  platformName: 'Windows 10',\n  'LT:Options': {\n    username: process.env.LT_USERNAME,\n    accessKey: process.env.LT_ACCESS_KEY,\n    visual: true,\n    name: 'Homepage Visual Test',\n    build: 'Release 1.0',\n    'smartUI.project': 'MyProject',\n    'smartUI.build': 'Build-1.0'\n  }\n};"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Screenshot Timing",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "await page.goto('https://example.com');\nawait page.waitForSelector('.main-content', { state: 'visible' });\nawait page.waitForLoadState('networkidle');"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Verify visual: true is set in capabilities",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "   'LT:Options': {\n     visual: true, // Must be set\n     // ... other options\n   }"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Check project name matches exactly (case-sensitive)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "   'smartUI.project': 'ExactProjectName'"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Verify credentials are set",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   echo $LT_USERNAME\n   echo $LT_ACCESS_KEY"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Add explicit waits before screenshot",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "   await page.waitForSelector('#content', { state: 'visible' });\n   await page.waitForLoadState('networkidle');"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Wait for specific elements to be visible",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "   await page.waitForSelector('.main-content', { state: 'visible' });"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Set build name in capabilities",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "   'smartUI.build': 'ConsistentBuildName'"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Use ignoreDOM for dynamic content",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "   'smartUI.options': {\n     'ignoreDOM': {\n       'id': ['timestamp', 'user-id']\n     }\n   }"
      }
    ],
    "dateModified": "2026-09-09T19:10:37+05:30"
  }) }}
/>

",
          "url": "https://www.testmuai.com/support/docs/playwright-visual-regression/#step-1-create-a-smartui-project"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Step 2: Configure your test with Playwright Desired Capabilities",
          "text": "Once you have created a SmartUI Project, you can generate screenshots by running automation scripts. Follow the below steps to successfully generate screenshots - Please clone the following sample Github repo Install the node modules using the command Set up the TestMu AI credentials by using the commands below in the terminal.The account details are available on your TestMu AI Profile page. For macOS: For Linux: For Windows: Edit the required capabilities in your test file playwright-smartui.js. Execute the test using the following command You can check the executed builds over at TestMu AI SmartUI.",
          "url": "https://www.testmuai.com/support/docs/playwright-visual-regression/#step-2-configure-your-test-with-playwright-desired-capabilities"
        }
      ]
    }
  ]) }}
/>

This documentation will act as your step-by-step guide in to perform Playwright test with SmartUI.
- Basic understanding of Playwright is required.
- Go to [SmartUI](https://www.testmuai.com/login/?redirectTo=https://smartui.lambdatest.com/) and login along with your credentials.
- Copy `LT_USERNAME` and `LT_ACCESS_KEY` credentials from `Access Key` button on the top right of the dashboard.

```bash
export LT_USERNAME="YOUR_USERNAME"
export LT_ACCESS_KEY="YOUR ACCESS KEY"
```

```bash
set LT_USERNAME="YOUR_USERNAME"
set LT_ACCESS_KEY="YOUR ACCESS KEY"
```

```powershell
$env:LT_USERNAME="YOUR_USERNAME"
$env:LT_ACCESS_KEY="YOUR ACCESS KEY"
```

The following steps will guide you in running your first Visual Regression test on TestMu AI platform -

## Step 1: Create a SmartUI Project

The first step is to create a project with the application in which we will combine all your **builds** run on the project.
To create a SmartUI Project, follow these steps:

1. Go to [Projects page](https://www.testmuai.com/login/?redirectTo=https://smartui.lambdatest.com/)
2. Click on the `new project` button
3. Select the platform as Web for executing your `PlayWright` tests.
4. Add name of the project, approvers for the changes found, tags for any filter or easy navigation.
5. Click on the **Submit**.

## Step 2: Configure your test with Playwright Desired Capabilities

Once you have created a SmartUI Project, you can generate screenshots by running automation scripts. Follow the below steps to successfully generate screenshots -

1. Please clone the following sample Github repo

```bash
git clone https://github.com/LambdaTest/playwright-sample
```

2. Install the node modules using the command

```bash
npm i
```

3. Set up the TestMu AI credentials by using the commands below in the terminal.The account details are available on your [TestMu AI Profile](https://www.testmuai.com/login/?redirectTo=https://accounts.lambdatest.com/details/profile) page.

For macOS:

```bash
export LT_USERNAME=LT_USERNAME
export LT_ACCESS_KEY=LT_ACCESS_KEY
```
For Linux:

```bash
export LT_USERNAME=LT_USERNAME
export LT_ACCESS_KEY=LT_ACCESS_KEY
```
For Windows:

```bash
set LT_USERNAME=LT_USERNAME
set LT_ACCESS_KEY=LT_ACCESS_KEY
```

1. Edit the required capabilities in your test file `playwright-smartui.js`.

```javascript title="Add the following code snippet to run SmartUI with Playwright in playwright-smartui.js file"
const { chromium } = require('playwright')
const { expect } = require('@playwright/test');

(async () => {
  const capabilities = {
    'browserName': 'Chrome', // Browsers allowed: `Chrome`, `MicrosoftEdge`, `pw-chromium`, `pw-firefox` and `pw-webkit`
    'browserVersion': 'latest',
    'LT:Options': {
      'platform': 'Windows 10',
      'build': 'Playwright Sample Build',
      'name': 'Playwright Sample Test',
      'user': process.env.LT_USERNAME,
      'accessKey': process.env.LT_ACCESS_KEY,
      'network': true,
      'video': true,
      'console': true,
      "smartUIProjectName": "<projectName>" //Add the required SmartUI Project name
    }
  }

  const browser = await chromium.connect({
    wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capabilities))}`
  })

  const page = await browser.newPage()

  await page.goto('https://www.bing.com')
  // Add the following command in order to take screenshot in SmartUI
 await page.evaluate((_) => {},
`lambdatest_action: ${JSON.stringify({ action: "smartui.takeScreenshot", arguments: { fullPage: true, screenshotName: "<Your Screenshot Name>" } })}`); // Add a relevant screenshot name here

  const element = await page.$('[aria-label="Enter your search term"]')
  await element.click()
  await element.type('LambdaTest')
  await element.press('Enter')
  const title = await page.title()

  try {
    expect(title).toEqual('LambdaTest - Search')
    // Mark the test as completed or failed
    await page.evaluate(_ => {}, `lambdatest_action: ${JSON.stringify({ action: 'setTestStatus', arguments: { status: 'passed', remark: 'Title matched' } })}`)
  } catch {
    await page.evaluate(_ => {}, `lambdatest_action: ${JSON.stringify({ action: 'setTestStatus', arguments: { status: 'failed', remark: 'Title not matched' } })}`)
  }

  await browser.close()
})()
```

- Execute the test using the following command

```bash
node playwright-smartui.js
```

- You can check the executed builds over at [TestMu AI SmartUI](https://www.testmuai.com/login/?redirectTo=https://smartui.lambdatest.com/).

## Fetching Screenshot Status and Results using WebHook

To retrieve the status and results of a captured screenshot, you can utilize the provided webhook. Follow the steps below to fetch this information:

```javascript
 // Add this code snippet within your script to fetch the screenshot status during runtime

response = await page.evaluate(_ => {}, `lambdatest_action: ${JSON.stringify({action: 'smartui.fetchScreenshotStatus', arguments: { screenshotName: "" }})}`)

console.log(response)
```
A sample response for the same can be seen below

```json
screenshotStatus response:  {
  screenshotsData: [
    {
      screenshotName: '<Your Screenshot Name>',
      screenshotURL: '<Link to the screenshot captured>',
      screenshotStatus: 'Approved', // current status of the screenshot
      approvedBy: 'system', // Approver details
      misMatchPercentage: 31.8, // percentage mismatch of the screenshot
      threshold: 5000, // Threshold set for the screenshot
      browserName: 'chrome', // Browser used for capturing the screenshot
      resolution: '1920x1080' // Resolution of the screenshot
    },

  buildId: '<Your Build ID>',
  projectName: '<Your Project Name>'
}
```
The following are the description of the parameters:

| Parameter            | Description                                                   |
| -------------------- | ------------------------------------------------------------- |
| `screenshotName`     | Name of the screenshot for which the result is to be fetched. |
| `screenshotURL`      | URL of the screenshot captured.                               |
| `screenshotStatus`   | Status of the screenshot captured.                            |
| `approvedBy`          | Approver of the screenshot      |
| `misMatchPercentage` | Percentage of mismatch in the screenshot captured.            |
| `threshold`          | Threshold set for the screenshot captured.                    |
| `browserName`        | Browser used for capturing the screenshot.                    |
| `resolution`         | Resolution of the screenshot captured.                        |
| `buildId`            | ID of the build in which the screenshot was captured.         |
| `projectName`        | Name of the project in which the screenshot was captured.     |

By including the above code, you will be able to obtain the status of the captured screenshot. If you specify a particular `Screenshot Name`, the response will contain the result for that specific screenshot.

Please note that the screenshot name should be provided within the screenshotName argument.

## GitHub App Integration With Playwright

Experience effortless collaboration and streamlined testing workflows with SmartUI's GitHub app integration for Playwright users. Now, you can seamlessly link your GitHub repositories to your SmartUI accounts. This integration empowers teams to effortlessly share test scripts, review and track changes, and provide feedback within the familiar GitHub environment.

To add this integration, you can add the following capability:

```bash
const capabilities: {
  ...
   "smartUIProjectName": "<projectName>"
   "github": {
    "url": "https://api.github.com/repos/OWNER/REPO/statuses/commitId"
   }
  ...
}
```
**For step by step guide for  `Github Integration` click [here](/support/docs/smartui-github-app-integration/)**

For additional information about Playwright framework please explore the documentation [here](/support/docs/playwright-testing/)

## Advanced Options for Screenshot Comparison

  **Build Configuration** - If you have multiple screenshots running the same test suite and want to run the comparison for the same test suite, want to add a build as a baseline from your test suite or need to access more SmartUI Build Config Options, click [here](/support/docs/smart-ui-build-options/).

  **Handling Dynamic Data** - In case if you have any dynamic elements that are not in the same position across test runs, you can ignore or select a specific area to be removed from the comparison. For accessing such HTML DOM Config and Options, see [Handling Dynamic Data with DOM Configuration](/support/docs/html-dom-smartui-options).

## Best Practices

### Capability Configuration

- Always set `visual: true` in your capabilities to enable SmartUI
- Use consistent project and build names across test runs
- Set meaningful test names for better organization

**Example:**
```javascript
const capabilities = {
  browserName: 'Chrome',
  browserVersion: 'latest',
  platformName: 'Windows 10',
  'LT:Options': {
    username: process.env.LT_USERNAME,
    accessKey: process.env.LT_ACCESS_KEY,
    visual: true,
    name: 'Homepage Visual Test',
    build: 'Release 1.0',
    'smartUI.project': 'MyProject',
    'smartUI.build': 'Build-1.0'
  }
};
```

### Screenshot Timing

- Wait for page elements to load before capturing screenshots
- Use Playwright's wait methods for dynamic content
- Consider page load time when setting up tests

**Example:**
```javascript
await page.goto('https://example.com');
await page.waitForSelector('.main-content', { state: 'visible' });
await page.waitForLoadState('networkidle');
```

### Screenshot Naming

- Use descriptive, consistent names
- Include context (page, component, state) in names
- Avoid special characters

### Baseline Management

- Establish baselines from stable builds
- Review and approve baselines before using
- Update baselines when intentional changes are made

### Viewport Selection

- Test on viewports that match your user base
- Include mobile, tablet, and desktop viewports
- Consider both portrait and landscape orientations

### Viewport Selection

- Test on viewports that match your user base
- Include mobile, tablet, and desktop viewports
- Consider both portrait and landscape orientations

## Troubleshooting

### Issue: Screenshots Not Captured

**Symptoms**: Tests run but no screenshots appear in SmartUI dashboard

**Possible Causes**:
- `visual: true` not set in capabilities
- Incorrect project name
- Network connectivity issues
- Credentials not set correctly

**Solutions**:
1. Verify `visual: true` is set in capabilities:
```javascript
'LT:Options': {
  visual: true, // Must be set
  // ... other options
}
```

2. Check project name matches exactly (case-sensitive):
```javascript
'smartUI.project': 'ExactProjectName'
```

3. Verify credentials are set:
```bash
echo $LT_USERNAME
echo $LT_ACCESS_KEY
```

4. Check network connectivity to TestMu AI

### Issue: "Project Not Found" Error

**Symptoms**: Error indicating SmartUI project cannot be found

**Possible Causes**:
- Project name typo or mismatch
- Project deleted
- Wrong account credentials

**Solutions**:
1. Verify project exists in SmartUI dashboard
2. Copy project name directly from dashboard
3. Check credentials match the account with the project
4. Ensure project name is in capabilities, not just in dashboard

### Issue: Screenshots Show Blank Pages

**Symptoms**: Screenshots captured but show blank or incomplete content

**Possible Causes**:
- Page not fully loaded
- JavaScript not executed
- Timing issues
- Viewport issues

**Solutions**:
1. Add explicit waits before screenshot:
```javascript
await page.waitForSelector('#content', { state: 'visible' });
await page.waitForLoadState('networkidle');
```

2. Wait for specific elements to be visible:
```javascript
await page.waitForSelector('.main-content', { state: 'visible' });
```

3. Increase wait time for slow-loading pages

4. Check viewport size matches expected dimensions

### Issue: Build Name Conflicts

**Symptoms**: Screenshots appear in wrong build or build name issues

**Possible Causes**:
- Build name not set consistently
- Special characters in build name
- Build name conflicts

**Solutions**:
1. Set build name in capabilities:
```javascript
'smartUI.build': 'ConsistentBuildName'
```

2. Avoid special characters in build names

3. Use consistent naming convention across team

### Issue: Mismatch Percentage Unexpected

**Symptoms**: Mismatch percentage higher or lower than expected

**Possible Causes**:
- Threshold settings
- Dynamic content not ignored
- Rendering differences
- Baseline issues

**Solutions**:
1. Review threshold settings in project settings

2. Use `ignoreDOM` for dynamic content:
```javascript
'smartUI.options': {
  'ignoreDOM': {
    'id': ['timestamp', 'user-id']
  }
}
```

3. Check baseline is correct and up-to-date

4. Review comparison settings in project

### Getting Help

If you encounter issues not covered here:

- Review [SmartUI Build Options](/support/docs/smart-ui-build-options) documentation
- Check [Advanced Test Settings](/support/docs/test-settings-options/) for comparison options
- Visit [TestMu AI Support](https://www.testmuai.com/support/docs/) for additional resources
- Contact support at support@testmuai.com or use [24/7 Chat Support](https://www.testmuai.com/support/docs/)

## Additional Resources

- [SmartUI Build Options](/support/docs/smart-ui-build-options)
- [Advanced Test Settings](/support/docs/test-settings-options/)
- [Handling Dynamic Data](/support/docs/smartui-handle-dynamic-data)
- [Project Settings](/support/docs/smartui-project-settings)
