# Getting started with SmartUI using Storybook On TestMu AI

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Using the TestMu AI platform, perform regression testing in just one click and find Visual UI Regression bugs easily with the help of Smart Testing. This documentation will act as your step-by-step guide in performing successful Visual Regression tests.

## Prerequisites for running SmartUI with StoryBook

- Basic understanding of [StoryBook](https://storybook.js.org/docs/react/get-started/introduction) is required.
- Node.js v20.3+ installed (required for SmartUI CLI v4.x.x)
- StoryBook version installed should be higher than `6.4.0.` Click [here](https://github.com/storybookjs/storybook/releases) to know more

If you face any problems executing tests with SmartUI-CLI `versions >= v4.x.x`, upgrade your Node.js version to `v20.3` or above.

- Login to [TestMu AI SmartUI](https://www.testmuai.com/login/?redirectTo=https://smartui.lambdatest.com/) with your credentials.

The following steps will guide you in running your first Visual Regression test on TestMu AI platform -

## Steps to create a SmartUI Project

The first step is to create a project with the application in which we will combine all your builds run on the project. To create a SmartUI Project, follow these steps:

1. Go to [Projects page](https://www.testmuai.com/login/?redirectTo=https://smartui.lambdatest.com/)
2. Click on the `new project` button
3. Select the platform as CLI for executing your `StoryBook` tests.
4. Add name of the project, approvers for the changes found, tags for any filter or easy navigation.
5. Click on the **Submit**.

## Steps to run your first test

**GitHub Sample**

Please try our **StoryBook SmartUI** GitHub sample repository for trying an example.

```bash
git clone https://github.com/LambdaTest/smartui-storybook-sample.git
```

### **Step 1**: Install the Dependencies

Install required NPM modules for `LambdaTest SmartUI StoryBook CLI` in your **Frontend** project.

```bash
npm install @lambdatest/smartui-storybook -g
```

### **Step 2:** Setup with StoryBook

Add the following to your .storybook/main.js. You can read more about this here Storybook [Feature flags](https://storybook.js.org/docs/react/configure/overview#feature-flags)

```js
module.exports = {
  features: {
    // Required for Storybook < v9
    buildStoriesJson: true,
  },
};
```

>**Note**: `buildStoriesJson` is available for Storybook versions below v9.

#### Storybook v9+ Play Function Support

SmartUI supports Storybook's `play` function (available in Storybook v9+) for interactive component testing. The `play` function allows you to interact with components before capturing screenshots.

**Example with Play Function:**

```js title="Button.stories.js"

export default {
  title: 'Components/Button',
  component: Button,
};

export const InteractiveButton = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: /click me/i });

    // Interact with the button before screenshot
    await userEvent.click(button);
    await expect(button).toHaveTextContent('Clicked!');
  },
};
```

**Best Practices for Play Functions:**

- Use `play` functions to set up component states before screenshots
- Wait for async operations to complete using `waitFor` or `findBy` queries
- Avoid animations or transitions that might cause timing issues
- Use `waitForTimeout` in SmartUI config if components need additional render time after play functions

#### Storybook Globals (Themes) Configuration

SmartUI supports Storybook's global decorators and parameters, including theme switching. You can configure themes in your `.smartui.json` file.

**Configuration Example:**

```json title=".smartui.json"
{
  "storybook": {
    "browsers": ["chrome", "firefox", "safari", "edge"],
    "viewports": [[1920, 1080]],
    "backgroundTheme": "light",  // Options: "light", "dark", or "both"
    "useGlobals": true,  // Enable global decorators and parameters
    "waitForTimeout": 0
  }
}
```

**Theme Options:**

- `"light"`: Capture stories in light theme only
- `"dark"`: Capture stories in dark theme only
- `"both"`: Capture stories in both light and dark themes (creates separate screenshots)

**Example Story with Theme Globals:**

```js title="Card.stories.js"
export default {
  title: 'Components/Card',
  component: Card,
  parameters: {
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#ffffff' },
        { name: 'dark', value: '#1a1a1a' },
      ],
    },
  },
  globalTypes: {
    theme: {
      description: 'Global theme for components',
      defaultValue: 'light',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: ['light', 'dark'],
        dynamicTitle: true,
      },
    },
  },
};

export const Default = {
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme || 'light';
      return (
        <div className={`theme-${theme}`}>
          <Story />
        </div>
      );
    },
  ],
};
```

**Using Multiple Themes:**

If you set `"backgroundTheme": "both"` in your SmartUI config, each story will be captured twice - once in light theme and once in dark theme. The screenshot names will be automatically suffixed (e.g., `Card-Default-light.png` and `Card-Default-dark.png`).

**Note**: When using `"backgroundTheme": "both"`, ensure your Storybook stories properly handle theme switching via globals or decorators.

### **Step 3:** Configure your Project Token

Setup your project token shown in the **SmartUI** app after creating your project.

```bash
export PROJECT_TOKEN="123456#1234abcd-****-****-****-************"
```

```bash
set PROJECT_TOKEN="123456#1234abcd-****-****-****-************"
```

```powershell
$env:PROJECT_TOKEN="123456#1234abcd-****-****-****-************"
```

### **Step 3.1:** Configure Proxy (Optional)

If you are behind a proxy, you can configure the `SMARTUI_API_PROXY` environment variable.

```bash
export SMARTUI_API_PROXY=http://172.17.0.1:3128
```

```bash
set SMARTUI_API_PROXY=http://172.17.0.1:3128
```

> **Note**: Replace the IP address and port with the appropriate values for your environment.

### **Step 3.2:** Configure your TestMu AI Credentials (Storybook URL only)

When you pass a Storybook URL to the CLI (a local dev server or a hosted Storybook), the CLI starts a TestMu AI tunnel so that SmartUI can load your stories. The tunnel needs your TestMu AI username and access key. You can skip this step if you only run tests on a `storybook-static` directory.

  {`export LT_USERNAME="${ YOUR_LAMBDATEST_USERNAME()}"
export LT_ACCESS_KEY="${ YOUR_LAMBDATEST_ACCESS_KEY()}"`}

  {`set LT_USERNAME="${ YOUR_LAMBDATEST_USERNAME()}"
set LT_ACCESS_KEY="${ YOUR_LAMBDATEST_ACCESS_KEY()}"`}

  {`$env:LT_USERNAME="${ YOUR_LAMBDATEST_USERNAME()}"
$env:LT_ACCESS_KEY="${ YOUR_LAMBDATEST_ACCESS_KEY()}"`}

You can also pass them on the command line with `--userName` and `--accessKey`. Command-line values take precedence over the environment variables.

Tunnel-based rendering of Storybook URLs is available from `@lambdatest/smartui-storybook` version `1.2.0`. Run `npm install @lambdatest/smartui-storybook@latest -g` to upgrade.

### **Step 4:** Create and Configure SmartUI Config

You can now configure your project settings on using various available options to run your tests with the SmartUI integration. To generate the configuration file, please execute the following command:

```bash
smartui config create .smartui.json
```

Once, the configuration file will be created, you will be seeing the default configuration pre-filled in the configuration file:

```json title="/smartUi-storybook-project/smartui.json"
{
  "storybook": {
    "browsers": [
      "chrome",
      "firefox",
      "safari",
      "edge",
      // Add more browser configuration here
    ],
    "viewports": [
      [1920, 1080]        // Add more view ports to capture here
    ],
    "waitForTimeout": 0, // (Optional) Add wait time for the page to load
    "include": [],       // (Optional) Only compare limited stories
    "exclude": []        // (Optional) Don't compare the stories // Apply exclusions/inclusions at directory, sub-directory, or individual story level
  }
}
```

#### SmartUI StoryBook Config Options

Please read the following table for more information about the configuration file:

| Config Key     | Description                                                                                                                        | Usage     |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------- | --------- |
| browsers       | You can add all the supported browsers brands here to run your tests for SmartUI.  Ex: `"chrome", "firefox", "safari", "edge", etc..` | Mandatory |
| viewports    | You can add all the supported browser viewpoints here to run your tests for SmartUI  Ex: `[1920, 1080],[width, height] etc..`  | Mandatory |
| waitForTimeout | You can add wait time for the page to load DOM of your StoryBook components. This can be added globally to your configuration and to individual stories as well.  Ex: `3000`                                      | Optional  |
| include        | Capture only the stories that match at least one pattern. A pattern can start with `title:`, `id:`, `path:` or `name:`. Without a prefix it matches the story name. See [Filter Stories with Include and Exclude](https://www.testmuai.com/support/docs/smartui-storybook-include-exclude/).  Ex: `"title:/^Components/", "Primary"` | Optional  |
| exclude        | Skip the stories that match at least one pattern. Uses the same patterns as `include`, and is applied after it.  Ex: `"title:/Deprecated/"`                            | Optional  |
| failOn         | Policy that makes the CLI exit with code `4` when the build has visual changes: `none`, `unreviewed`, `changes` or `rejected`. The `--fail-on` flag and the `SMARTUI_FAIL_ON` variable override it. Needs CLI version `1.3.0` or later. See [CI Gating and Exit Codes](https://www.testmuai.com/support/docs/smartui-storybook-ci-gating/).  Ex: `"changes"` | Optional (default: `"none"`) |
| onlyChanged    | Capture only the stories that your changes since the baseline build can affect, and copy the other screenshots from the baseline build. Same as the `--only-changed` flag. Needs a static build made with `--stats-json` and CLI version `1.4.0` or later. See [Capture Only Changed Stories](https://www.testmuai.com/support/docs/smartui-storybook-only-changed/).  Ex: `true` | Optional (default: `false`) |
| backgroundTheme | Theme for capturing stories. Options: `"light"`, `"dark"`, or `"both"` (captures both themes)  Ex: `"light"` | Optional (default: `"light"`) |
| useGlobals     | Enable Storybook global decorators and parameters (required for theme switching)  Ex: `true` | Optional (default: `false`) |
| chunkSize      | Number of stories SmartUI renders together in one batch. For a Storybook URL, values below `25` are raised to `25` and values above `100` are lowered to `100`. Lower it if you configure many browsers and viewports, because each batch renders every browser and viewport combination. If the stories left over at the end are no more than half of `chunkSize`, they join the last batch, so that batch can be up to 1.5 times `chunkSize`.  Ex: `50` | Optional (default: `50` for a Storybook URL, `100` for a static build) |

SmartUI Storybook testing now supports `Edge` browser.

**Please Note**
The `waitForTimeout` is an optional configuration. This is available for the versions above `1.1.7` of the NPM CLI.

If you are using any `async` components in your StoryBook, then you can add the wait time for the page to load the DOM of your StoryBook components.

This will help you to avoid any false-positive results for your tests. You can add the wait time in milliseconds. This might increase the execution time of your tests.

For capturing the stories in **full page** without limiting the height to the viewport then in the `viewports` array, you can change the following configuration:

```json
"viewports": [
  [1920],  // Only mention the width of the viewport
  [1440]
]
```

#### Filter stories with include and exclude

Use `include` and `exclude` in the `storybook` block to choose which stories SmartUI captures. From CLI version `1.3.0`, a pattern can start with `title:`, `id:`, `path:` or `name:` to match the story title, ID, sidebar path or name. A pattern without a prefix matches the story name.

```json title=".smartui.json"
{
  "storybook": {
    "browsers": ["chrome"],
    "viewports": [[1280, 720]],
    "include": ["title:/^Components/Button$/", "id:/^forms-/"],
    "exclude": ["title:/Deprecated/"]
  }
}
```

For how patterns are matched, more examples and how filtered builds affect your baseline, see [Filter Stories with Include and Exclude](https://www.testmuai.com/support/docs/smartui-storybook-include-exclude/).

#### Custom Viewport Configuration

To facilitate the visualization of your UI components on various device screens, you can now setup custom viewport configurations. This feature is an extension of Storybook's existing Viewport toolbar item, enabling you to capture and view stories in different dimensions, such as `mobile` or `tablet`, with specific orientations like portrait or landscape.

To configure custom viewports for your stories, you can update the `.smartui.json` file within your project repository.

```json
{
...
...
"customViewports": [
      {
        "stories": [
          "<name of the stories/components>"
        ],
      {
        "styles": {
            "width": 322,
            "height": 321
          },
        "exclude": [ // Example: Excluding stories for a specific viewport
          "/directory1",
          "/directory2/subdirectory1",
          "/directory2/subdirectory2",
          "/directory3/subdirectory3/item1",
        ]
      },
      },
      {
        "stories": [
          "<name of the stories/components>"
        ],
        "styles": {
          "width": 834, //Tablet view
          "height": 1112
        },
        "waitForTimeout": 4000 //Story-level waitForTimeout (Applied to all the combinations of the mentioned stories)
      }
      {
        "stories": [
          "<name of the stories/components>"
        ],
        "waitForTimeout": 3000 //Story-level waitForTimeout (Applied to all the combinations of the mentioned stories)
        }
      }
      // Additional custom viewport configurations can be added here
]
...
...
}
```

The `waitForTimeout` setting at the story level takes precedence over the global `waitForTimeout` configuration and only applies to the specific stories to which it is assigned.

For instance, if `Story-1` has a story-level `waitForTimeout` value (T1) set within custom viewport settings, and there exists a global `waitForTimeout` value (T2) defined in the configuration, all browser and viewport combinations of `Story-1` will render with T1. Conversely, all other stories will be rendered with T2 across all combinations.

**Storybook URL builds**
When you pass a Storybook URL (CLI version `1.2.0` and later), a custom viewport's `waitForTimeout` works differently:

- It applies only to entries that also set `styles`, and it applies to every story captured at that viewport size.
- An entry with only `stories` and `waitForTimeout` (no `styles`) is ignored. Use the global `waitForTimeout` instead.
- If two entries use the same width and height, the longer wait is used.

### **Step 5:** Execute the Tests on SmartUI Cloud using CLI

You can now execute your `StoryBook` components for `Visual Regression Testing` using the following options:.

```bash
npm run storybook                                                 // Starts your local StoryBook server
smartui storybook http://localhost:6006 --config .smartui.json    // Captures all the stories running on local server
```

```bash
npm run build-storybook                                           // Creates a Static Build Folder of StoryBook Stories
smartui storybook ./storybook-static --config .smartui.json       // Captures all the stories added in the static build folder
```

```bash
smartui storybook https://<your_public_hosted_url> --config .smartui.json    // Captures all the stories running on the hosted URL
```

**How a Storybook URL is rendered**
From CLI version `1.2.0`, when you pass a Storybook URL the CLI reads the story list from the URL, then starts a TestMu AI tunnel and SmartUI renders the stories through it. This means:

- The URL can be on `localhost` or on your internal network. It can be a dev server started with `npm run storybook` (webpack or Vite builder) or a hosted Storybook.
- The CLI needs your `LT_USERNAME` and `LT_ACCESS_KEY`, as described in Step 3.2 above. The `tunnel` block in `.smartui.json` is ignored for a Storybook URL, because the CLI starts its own tunnel.
- Keep the CLI running until it reports the build result. The tunnel stays open until the build finishes or fails. If the build is still running after two hours, the CLI closes the tunnel and exits with a non-zero code.
- If your dev server is still compiling, open the Storybook once in a browser before you run the command, so that the first render does not time out.

**For Continuous Integration (CI)**

If you are using the Continuous Integration (CI) pipeline for your application and want to integrate `SmartUI StoryBook` execution then the following are the steps needs to be added to your `.yaml` file. To fail the job when SmartUI finds visual changes, and to handle each exit code, see [CI Gating and Exit Codes](https://www.testmuai.com/support/docs/smartui-storybook-ci-gating/).

```yaml
steps:
  - name: Running SmartUI StoryBook Tests
    run: |
      npm i
      npm install @lambdatest/smartui-storybook -g
      npm run build-storybook
      smartui storybook ./storybook-static --config .smartui.json
```

```yaml
steps:
  - name: Running SmartUI StoryBook Tests
    run: |
      npm i
      npm install @lambdatest/smartui-storybook -g
      smartui storybook https://<replace_with_your_url> --config .smartui.json
    env:
      PROJECT_TOKEN: ${{ secrets.PROJECT_TOKEN }}
      LT_USERNAME: ${{ secrets.LT_USERNAME }}
      LT_ACCESS_KEY: ${{ secrets.LT_ACCESS_KEY }}
```

#### CLI Options and Keys

The following are supported `CLI (Command Line Interface)` options for Visual Regression Testing with SmartUI. Put the Storybook URL or directory straight after `storybook` and the options after it, because `--fail-on` and `--fetch-results` read the next word as their value.

| CLI Flag Key | Description                                                                         | Usage    |
| ------------ | ----------------------------------------------------------------------------------- | -------- |
| --config     | This is the reference configuration file containing the SmartUI Cloud Configuration | Optional |
| --help       | This will print all help information for the SmartUI CLI options                    | Optional |
| --buildName  | Name of the SmartUI build, for example your pipeline or branch name                 | Optional |
| --force-rebuild | Create a new build even if a build already exists for the same commit and branch. Without it, the CLI exits with code `3` in that case | Optional |
| --fail-on    | Exit with code `4` when the build breaks a policy: `none`, `unreviewed`, `changes` or `rejected`. With no value it means `unreviewed`. CLI version `1.3.0` or later. See [CI Gating and Exit Codes](https://www.testmuai.com/support/docs/smartui-storybook-ci-gating/) | Optional |
| --fetch-results | Write the build results to a JSON file when the CLI stops waiting for the build. The default file is `results.json`. CLI version `1.3.0` or later | Optional |
| --only-changed | Capture only the stories that your changes since the baseline build can affect, and copy the other screenshots from the baseline build. Static builds only, and not with `--buildName`. CLI version `1.4.0` or later. See [Capture Only Changed Stories](https://www.testmuai.com/support/docs/smartui-storybook-only-changed/) | Optional |
| --userName   | Your TestMu AI username, used to start the tunnel for a Storybook URL. Defaults to `LT_USERNAME` | Required for a Storybook URL, unless `LT_USERNAME` is set |
| --accessKey  | Your TestMu AI access key, used to start the tunnel for a Storybook URL. Defaults to `LT_ACCESS_KEY` | Required for a Storybook URL, unless `LT_ACCESS_KEY` is set |

### **Step 6:** View SmartUI Results

You can now see the SmartUI dashboard to view the results. Can also identify the mis-matches from the existing `Baseline` build.

## Troubleshooting

Verify Storybook Server

- Ensure Storybook is running on the specified URL/port
   - Check that `buildStoriesJson: true` is set in `.storybook/main.js`

>**Note**: `buildStoriesJson` is available for Storybook versions below v9.

Storybook URL Builds

These apply to CLI version `1.2.0` and later, when you pass a Storybook URL.

| Message | What to do |
| ------- | ---------- |
| `MISSING_LT_CREDENTIALS` | Set `LT_USERNAME` and `LT_ACCESS_KEY`, or pass `--userName` and `--accessKey`. |
| `tunnel not found; the storybook URL cannot be reached without a running tunnel` | SmartUI could not find the tunnel the CLI started. The CLI tries 3 times before it fails. Check that nothing on your network stops the tunnel, then run again. |
| `LambdaTest tunnel did not start` | Check that the username and access key are correct, and that the machine running the CLI can reach `*.lambdatest.com`. |
| `Storybook did not serve index.json or stories.json` | Make sure the Storybook is running at that URL. For Storybook 6.x, enable `buildStoriesJson` in `.storybook/main.js`. |
| `gave up waiting for the build after ... minutes` | The build ran for more than two hours. Lower `chunkSize` or reduce the number of browsers and viewports, then run again. |
| Stories time out on the first render | SmartUI waits up to 60 seconds for each story page through the tunnel and retries once. Your dev server may still be compiling: open the Storybook once in a browser, then run the command again. |

Check Story Inclusion/Exclusion

- Verify `include` and `exclude` patterns in the `storybook` block of `.smartui.json`.
- A pattern without a prefix matches the story **name** only, not its title or folder. To filter by folder, use `title:`. See [Filter Stories with Include and Exclude](https://www.testmuai.com/support/docs/smartui-storybook-include-exclude/).
- Plain text matches anywhere in the value, so `title:Button` also matches `ButtonGroup`. Use `/^...$/` to match exactly.
- The CLI prints `Stories found:` with the number of stories left after filtering. If it prints `No stories found`, your patterns removed every story.

Validate Configuration

```bash
   cat .smartui.json | python -m json.tool
   ```
   Ensure JSON is valid and configuration is correct
**Symptoms**:
- Play functions not executing
- Components not in expected state
**Solutions**:

Increase Wait Timeout

```json
   {
     "storybook": {
       "waitForTimeout": 3000  // Increase if play functions need more time
     }
   }
   ```

Check Play Function Syntax

- Ensure play functions are properly exported
   - Verify async/await usage is correct
   - Check for errors in browser console
**Symptoms**:
- Themes not switching
- Globals not applied
**Solutions**:

Verify useGlobals Setting

```json
   {
     "storybook": {
       "useGlobals": true  // Must be true to use globals
     }
   }
   ```

Check Storybook Version

- Ensure Storybook v6.4+ for globals support
   - Verify decorators are properly configured

Validate Theme Configuration

- Check `backgroundTheme` value is correct (`light`, `dark`, or `both`)
   - Ensure theme decorators are properly set up in stories
If you encounter issues not covered here:
- Review the [Comprehensive Troubleshooting Guide](https://www.testmuai.com/support/docs/smartui-troubleshooting-guide) for detailed solutions
- Check [Storybook Documentation](https://storybook.js.org/docs) for Storybook-specific issues
- Visit [TestMu AI Support](https://www.testmuai.com/support/docs/) for additional resources
- Contact support at support@testmuai.com or use [24/7 Chat Support](https://www.testmuai.com/support/docs/)

## Additional Resources

- [Comprehensive Troubleshooting Guide](https://www.testmuai.com/support/docs/smartui-troubleshooting-guide)
- [CLI Complete Reference](https://www.testmuai.com/support/docs/smartui-cli-complete-reference)
- [Baseline Management](https://www.testmuai.com/support/docs/smartui-baseline-management)
- [Running Your First Project](https://www.testmuai.com/support/docs/smartui-running-your-first-project)
- [Storybook Documentation](https://storybook.js.org/docs)
- [SmartUI API Documentation](https://www.testmuai.com/support/api-doc/)
