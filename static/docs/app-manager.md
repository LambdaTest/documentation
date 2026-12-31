# App Manager on Real Devices

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

The TestMu AI App Manager is a tool within the Real Device App Testing section. It lets you easily upload, manage, and test different versions of your mobile apps. This guide explains how to access the App Manager, upload apps, search and filter them, and run any version on Real Devices.

**Currently in BETA**

To enable it for your organization, please contact us via **24×7 chat support** or you can also drop a mail to **support@testmuai.com**.

## Accessing App Manager
To access the App Manager in TestMu AI:

**Step 1:** Navigate to **Real Device** under **App Testing** in the TestMu AI dashboard.

**Step 2:** Click on the **App Manager** CTA.

**Step 3:** This will open the **App Manager** in a new tab.

## Uploading Apps on App Manager

In the **App Manager** window, users can **upload mobile app** files Either by click **“Click to upload”**  or **drag and drop your file** into the upload box.

**Supported formats :**
| Platform | Supported Format |
|----------|---------------------------|
| Android  | .apk, .aab        |
| iOS      | .ipa |

**Maximum App upload limit (Per batch):** 10

**Maximum size per app:** 1 GB

## Searching and Filtering Apps
Once your apps are uploaded, you can easily search and filter them using the tools provided:

- **Search Bar**: Search by:

  - **App Name** – the name of the app you uploaded.

  - **Package Name** – the identifier for all versions of an Android app.

  - **Bundle ID** – the identifier for all versions of an iOS app.

- **OS Filter**:
  The OS Filter in the App Manager allows you to easily sort and view apps based on their operating system. This is especially useful when managing a mix of Android and iOS builds.
  - You can filter the app list to show:

    - **Android** apps only

    - **iOS** apps only

    - Both **Android** and **iOS** apps together

## Version Control

**TestMu AI App Manager** offers a convenient version control system for managing multiple versions of the same application:
- When you click on an app name in the file bundle section, a **App Card** opens.
- This **App Card** displays all versions of the selected app that have been uploaded.

- The **most recent version** appears at the top, with older versions listed below.
- Users can:
  -  **Search** through the uploaded App versions.
  -  Run any version by clicking the **Green Run** button or recent version by clicking on **Run App**.

### Sorting Builds
On the **Builds** tab of an app, click the **Sort** button next to the search bar to choose the order of the builds.

- **Sort by**:

  - **Last updated** – the date the build was last updated. This is the default.

  - **Upload date** – the date the build was uploaded.

- **Order**:

  - **Newest on top** – this is the default.

  - **Oldest on top**

- The date shown on each build follows the selected sort option.
- Your sort choice is saved in your browser and applies to every app in the App Manager.

### Filtering Builds by OS

The **OS Filter** on the **Builds** tab lets you narrow the builds of an app by their type. The options depend on the platform of the app:

| Platform | Filter Options |
|----------|---------------------------|
| Android  | All, Android, Espresso-android, Flutter-android |
| iOS      | All, iOS, Xcuit-ios, Flutter-ios |

The selected filter is kept when you reload the page.

## Framework Support

Apps and test suites uploaded for **Espresso**, **XCUITest** and **Flutter** tests are listed in the App Manager along with your other builds. They appear under the same app as the builds that share their Package Name or Bundle ID.

| Framework | Platform | Build Type |
|----------|----------|---------------------------|
| Espresso | Android | Espresso-android |
| Flutter  | Android | Flutter-android |
| XCUITest | iOS | Xcuit-ios |
| Flutter  | iOS | Flutter-ios |

- Each framework build shows its **build type** as a tag on the build, so you can tell it apart from a regular Android or iOS build.
- Use the **OS Filter** on the **Builds** tab to view the builds of a single framework.
- An app uploaded for a framework can be run on a Real Device by clicking the **Green Run** button. A test suite is listed for reference and cannot be run from the App Manager.

### Release Notes for Versions

For each app version, you can add multiline release notes to help differentiate between multiple builds.
- To add release notes, open the three dots menu on the desired version in the App Card and click Version Details.

- Inside Version Details, you’ll see an option to enter release notes.

- Once added, a notes icon appears on the version. On hover, the release note is shown directly from the App Card.

- Maximum release notes length is upto 500 characters.
- On hover, only the first 100 characters are displayed, followed by ... if the text is longer.
- Only the owner of the version has permission to add or edit release notes, Other users can only view them.

## Launching an App on a Real Device

Once a specific version is selected:

 **Step 1:** Click the **Run App** button beside the version you want to test.

 **Step 2** This action redirects you to the **Real Device App Testing** screen

 **Step 3** A list of available Real devices is displayed. Click on the device you want to use for testing.

 **Step 4** Click on **Start button**.

 **Step 5** This will **launch your Session**.

## Use Case

- Maintain multiple versions of the same app for **consistent version control**
- Validate app behavior across different OS versions and device models
- Compare versions for **debugging** or **verifying fixes**
- Share builds with team members or stakeholders for **review and collaboration**
- **Launch and test** any uploaded version directly on real devices
- Maintain version history for **compliance** and **QA tracking**
