# Author Your First Mobile App Test

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

In this guide, we'll walk you through how you can author your mobile app tests using KaneAI

## Steps to Author Your Mobile App Test

**Step 1:** From the KaneAI dashboard, click on **Author App Test**.

**Step 2:** A modal would appear from the side. Upload the app you want to test, or select one under **Uploaded Apps**. To use a build from Firebase App Distribution instead, see [Install an app from Firebase](#install-an-app-from-firebase).

**Step 3:** Choose your preferred device and the OS version.

**Step 4:** You can also select advanced configurations from the Advanced Settings option.

**Step 5:** Once done, click on **Start Testing** to get started.

**Step 6:** Now tell KaneAI what you want to author using natural language without the need for coding or scripting knowledge required. KaneAI translates your instructions into executable test steps automatically.

**Step 7:** You can also perform a step directly on the device instead of describing it. While your session is in the **Authoring Steps** state, KaneAI captures the action and creates an automation step for it — there is nothing to switch on. See [Manual Interaction](/support/docs/kaneai-manual-interaction/).

As you add each instruction, KaneAI queues them in real-time without waiting for completion. This allows you to build comprehensive test flows quickly and efficiently. Once you've outlined all your test steps, click **Save** in the top-right header to finalize your automated test case.

Your test is saved as **Ready** when every step has run and passed, which is also when automation code is generated. If some steps were never run, or a step errored, it saves as Unverified or Faulty instead and you can finish it later. See [Save states](/support/docs/kaneai-authoring-session/#save-states).

**Step 8:** Now, select your **Project** and the folder where you want to save your test cases. The **Test Name** and **Description** will be generated automatically, but you can also edit them. Select your test's **Type** and **Status**, as well as the necessary tags that will allow you to search for it later.

**Step 9:** To execute your test, click on the **Execute test case** button and you will be redirected to the HyperExecute dashboard where your tests will be executed.

## Install an app from Firebase

You can author a test on a release from Firebase App Distribution without uploading the build yourself. Connect your Firebase project once, then select a release each time you author.

Before you start, create an OAuth client for your Firebase project in Google Cloud. See [Test Apps Installed via Firebase App Distribution](/support/docs/install-apps-from-firebase/) for the steps.

**Step 1:** In the **Author app test** panel, expand **Install from Firebase** and click **Add project**.

**Step 2:** The **Integrate with Firebase** dialog shows a site address. Add it under **Authorised JavaScript origins** of your OAuth client. Then click **Upload a Config file** to upload the OAuth client file, or click **Connect with credentials**.

**Step 3:** If you chose **Connect with credentials**, enter the **Project ID**, **Client ID** and **Secret Key**, then click **Sign in with Google** and select your Google account.

**Step 4:** After the project connects, click **Share now** to connect your entire team to the project, or click **Don't share** to keep it to yourself.

**Step 5:** Select the project under **Install from Firebase**, expand an app, and select the release you want to test. Use the search box to find a release by version, build number or notes. To fetch the latest release, click the sync icon on the release row.

**Step 6:** Choose your device and OS version, then click **Start Testing**.
