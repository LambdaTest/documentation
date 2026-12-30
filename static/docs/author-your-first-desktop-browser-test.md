# Author Your First Desktop Browser Test

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Use **New experience** to open Selenium Playground, check its heading and record a click. You’ll need a project to save your test.

## Steps to Author Your Desktop Browser Test

**Step 1:** In the AI Test Factory sidebar, select **KaneAI Agent**.

Check the project at the top of the page. Select **Quick author** below the prompt.

**Step 2:** Select **New experience**. Under **Browser test**, select **Desktop**. Check the project and folder under **Save test to**.

**Step 3:** You can also do additional customization with some advanced features such as:

- **Chrome Options:** Command-line switches that alter the default behavior of the Chrome browser.
- **Custom Headers:**  Kееp crucial information about thе rеquеst or rеsponsе, such as thе mеthod, URL, and body contеnt.

Select **Author Test** to start the session.

**Step 4:** Wait for **Authoring Steps**. Enter these instructions one at a time in the field below the step list. Press **Enter** after each line.

```text
Go to https://www.testmuai.com/selenium-playground/
Assert "Selenium Playground" is visible
```

Wait for both steps to pass. The assertion expands to show what KaneAI checked and the result.

**Step 5:** When you see **Recording steps**, click **Checkbox Demo** in the browser on the right.

KaneAI adds the click to the list with a **Manual Interaction** label. See [Manual Interaction](/support/docs/kaneai-manual-interaction/) to pause recording.

**Step 6:** Select **Save** in the upper right. KaneAI saves the test in the project and folder you selected under **Save test to**.

**Step 7:** In **Test Summary**, check the generated name, folder and step count. This example shows **Ready** with three passed steps. You can edit the test details here. See [Save states](/support/docs/kaneai-authoring-session/#save-states) for other outcomes.

To run the saved test on a configuration, see [Quick Run](/support/docs/kaneai-quick-run/).
