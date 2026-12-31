# Author Your First Mobile App Test

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Use **New experience** to record a tap and save a mobile app test. Follow the example with **Sample App.apk** on Android, or use your own Android or iOS build. **Classic** supports **Real Device**. **New experience** also offers **Virtual Mobile**.

## Steps to Author Your Mobile App Test

**Step 1:** In the AI Test Factory sidebar, select **KaneAI Agent**.

Check the project at the top of the page. Select **Quick author** below the prompt.

**Step 2:** If you see the experience selector, choose **New experience**. Check the project and folder under **Save test to**. Under **App test**, select **Real Device**. Choose **Android** or **iOS**.

For this example, select **Android** and choose **Sample App.apk**. For your own app, select **Upload** or choose an existing build under **Uploaded Apps**. To use a build from Firebase App Distribution, see [Install an app from Firebase](#install-an-app-from-firebase).

**Step 3:** Choose your preferred device and the OS version.

**Step 4:** To customize the session, open **Advanced Settings** (optional).

**Step 5:** Select **Author Test**.

**Step 6:** Wait for **Authoring Steps**. In the Android sample app, enter the following instruction below the step list and press **Enter**.

```text
Tap the TEXT button
```

The welcome message changes to **Proverbial**. Wait for the first step to pass.

**Step 7:** When you see **Recording steps**, tap **TEXT** directly on the device. The welcome message returns. KaneAI adds a second step marked **Manual Interaction**.

You can [pause recording](/support/docs/kaneai-manual-interaction/#pause-recording) to interact without adding a step.

**Step 8:** Select **Save** in the upper right. KaneAI saves the test in the project and folder you chose before launching the device.

**Step 9:** Open **Test Summary** to check the generated name, folder and [save state](/support/docs/kaneai-authoring-session/#save-states). The example below includes an optional [accessibility scan](/support/docs/kaneai-mobile-app-accessibility/) after the two taps.

To run the saved test, see [Quick Run](/support/docs/kaneai-quick-run/).

## Install an app from Firebase

You can author a test on a release from Firebase App Distribution without uploading the build yourself. Connect your Firebase project once, then select a release each time you author.

Before you start, create an OAuth client for your Firebase project in Google Cloud. See [Test Apps Installed via Firebase App Distribution](/support/docs/install-apps-from-firebase/) for the steps.

**Step 1:** In the **Author app test** panel, expand **Install from Firebase** and click **Add project**.

**Step 2:** The **Integrate with Firebase** dialog shows a site address. Add it under **Authorised JavaScript origins** of your OAuth client. Then click **Upload a Config file** to upload the OAuth client file, or click **Connect with credentials**.

**Step 3:** If you chose **Connect with credentials**, enter the **Project ID**, **Client ID** and **Secret Key**, then click **Sign in with Google** and select your Google account.

**Step 4:** After the project connects, click **Share now** to connect your entire team to the project, or click **Don't share** to keep it to yourself.

**Step 5:** Select the project under **Install from Firebase**, expand an app, and select the release you want to test. Use the search box to find a release by version, build number or notes. To fetch the latest release, click the sync icon on the release row.

**Step 6:** Choose your device and OS version, then click **Start Testing**.
