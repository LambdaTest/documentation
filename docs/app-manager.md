---
id: app-manager
title: "App Manager on Real Devices"
hide_title: false
sidebar_label: App Manager
description: Manage and test multiple app versions on real devices using TestMu AI App Manager. Supports .apk, .aab, and .ipa uploads with version control and live testing.

keywords:
    - lambdaTest
    - testmu ai app manager
    - mobile app version control
    - manage mobile app builds
    - Accessibility Testing Settings
    - TestMu AI app storage
    - test .apk .aab .ipa files
url: https://www.testmuai.com/support/docs/app-manager/
site_name: TestMu AI
slug: app-manager/
canonical: https://www.testmuai.com/support/docs/app-manager/
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import BrandName, { BRAND_URL } from '@site/src/component/BrandName';



<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/app-manager/"
    },
    "headline": "App Manager on Real Devices",
    "description": "Manage and test multiple app versions on real devices using TestMu AI App Manager. Supports .apk, .aab, and .ipa uploads with version control and live testing.",
    "url": "https://www.testmuai.com/support/docs/app-manager/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Real Device",
    "keywords": [
      "lambdaTest",
      "testmu ai app manager",
      "mobile app version control"
    ],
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
    "dateModified": "2026-04-07T12:50:21+05:30"
  }) }}
/>


The <BrandName /> App Manager is a tool within the Real Device App Testing section. It lets you easily upload, manage, and test different versions of your mobile apps. This guide explains how to access the App Manager, upload apps, search and filter them, and run any version on Real Devices.

:::info Currently in BETA

To enable it for your organization, please contact us via <span className="doc__lt" onClick={() => window.openLTChatWidget()}>**24×7 chat support**</span> or you can also drop a mail to **support@testmuai.com**.<br />

:::

---

## Accessing App Manager
To access the App Manager in <BrandName />:

**Step 1:** Navigate to **Real Device** under **App Testing** in the <BrandName /> dashboard.


**Step 2:** Click on the **App Manager** CTA.
<img loading="lazy" src={require('../assets/images/real-device-app-testing/APP_MANAGER_CTA.png').default} alt="App Manager button on the Real Device App Testing dashboard" className="doc_img"/>

**Step 3:** This will open the **App Manager** in a new tab. 
<img loading="lazy" src={require('../assets/images/real-device-app-testing/APP_MANAGER_MAIN_SCREEN.png').default} alt="App Manager main screen opened in a new tab" className="doc_img"/>

## Uploading Apps on App Manager

In the **App Manager** window, users can **upload mobile app** files Either by click **“Click to upload”**  or **drag and drop your file** into the upload box.

<img loading="lazy" src={require('../assets/images/real-device-app-testing/APP_MANAGER_FILE_UPLOAD.png').default} alt="App Manager upload box for uploading a mobile app file by click or drag and drop" className="doc_img"/>

---
:::note

**Supported formats :**
| Platform | Supported Format |
|----------|---------------------------|
| Android  | .apk, .aab        | 
| iOS      | .ipa | 

**Maximum App upload limit (Per batch):** 10

**Maximum size per app:** 1 GB
:::

---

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

<img loading="lazy" src={require('../assets/images/real-device-app-testing/APP_MANAGER_FILTER_SEARCH_BAR.png').default} alt="App Manager search bar and platform filter for Android and iOS apps" className="doc_img"/>


---
## Version Control

**<BrandName /> App Manager** offers a convenient version control system for managing multiple versions of the same application:
- When you click on an app name in the file bundle section, a **App Card** opens.
- This **App Card** displays all versions of the selected app that have been uploaded.

<img loading="lazy" src={require('../assets/images/real-device-app-testing/APP_MANAGER_APP_CARD.png').default} alt="App Card listing all uploaded versions of the selected app" className="doc_img"/>
- The **most recent version** appears at the top, with older versions listed below.
- Users can:
  -  **Search** through the uploaded App versions.
  -  Run any version by clicking the **Green Run** button or recent version by clicking on **Run App**.

<img loading="lazy" src={require('../assets/images/real-device-app-testing/APP_MANAGER_VERSION_CONTROL.png').default} alt="App version list with search, the green Run button and Run App" className="doc_img"/>
---

### Sorting Builds
On the **Builds** tab of an app, click the **Sort** button next to the search bar to choose the order of the builds.

- **Sort by**:

  - **Last updated** – the date the build was last updated. This is the default.

  - **Upload date** – the date the build was uploaded.

- **Order**:

  - **Newest on top** – this is the default.

  - **Oldest on top**

<img loading="lazy" src={require('../assets/images/real-device-app-testing/APP_MANAGER_SORT_BUILDS.png').default} alt="Sort builds menu on the Builds tab with Last updated, Upload date, Newest on top and Oldest on top" className="doc_img"/>

:::info
- The date shown on each build follows the selected sort option.
- Your sort choice is saved in your browser and applies to every app in the App Manager.
:::

### Filtering Builds by OS

The **OS Filter** on the **Builds** tab lets you narrow the builds of an app by their type. The options depend on the platform of the app:

| Platform | Filter Options |
|----------|---------------------------|
| Android  | All, Android, Espresso-android, Flutter-android |
| iOS      | All, iOS, Xcuit-ios, Flutter-ios |

<img loading="lazy" src={require('../assets/images/real-device-app-testing/APP_MANAGER_BUILDS_OS_FILTER.png').default} alt="OS filter on the Builds tab of an Android app with All, Android, Espresso-android and Flutter-android" className="doc_img"/>

The selected filter is kept when you reload the page.

---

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

---

### Release Notes for Versions

For each app version, you can add multiline release notes to help differentiate between multiple builds.
- To add release notes, open the three dots menu on the desired version in the App Card and click Version Details.
<img loading="lazy" src={require('../assets/images/real-device-app-testing/App_Manager_r1.png').default} alt="Version Details option in the three dots menu of an app version in the App Card" className="doc_img"/>
- Inside Version Details, you’ll see an option to enter release notes.
<img loading="lazy" src={require('../assets/images/real-device-app-testing/App_Manager_r2.png').default} alt="Version Details dialog with a field to enter release notes" className="doc_img"/>
- Once added, a notes icon appears on the version. On hover, the release note is shown directly from the App Card. 
<img loading="lazy" src={require('../assets/images/real-device-app-testing/App_Manager_r3.png').default} alt="Release notes shown on hover over the notes icon of an app version" className="doc_img"/>

:::info
- Maximum release notes length is upto 500 characters.
- On hover, only the first 100 characters are displayed, followed by ... if the text is longer.
- Only the owner of the version has permission to add or edit release notes, Other users can only view them.
:::

---

## Launching an App on a Real Device  

Once a specific version is selected:

 **Step 1:** Click the **Run App** button beside the version you want to test.

 **Step 2** This action redirects you to the **Real Device App Testing** screen 
<img loading="lazy" src={require('../assets/images/real-device-app-testing/APP_MANAGER_RUN_TEST.png').default} alt="Real Device App Testing screen opened after clicking Run App in App Manager" className="doc_img"/>

 **Step 3** A list of available Real devices is displayed. Click on the device you want to use for testing.

 **Step 4** Click on **Start button**.

 **Step 5** This will **launch your Session**.

---
## Use Case

- Maintain multiple versions of the same app for **consistent version control**
- Validate app behavior across different OS versions and device models
- Compare versions for **debugging** or **verifying fixes**
- Share builds with team members or stakeholders for **review and collaboration**
- **Launch and test** any uploaded version directly on real devices
- Maintain version history for **compliance** and **QA tracking**
