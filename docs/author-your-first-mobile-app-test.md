---
id: author-your-first-mobile-app-test
title: Author Your First Mobile App Test
hide_title: false
sidebar_label: Mobile App Test
description: In this detailed guide, you will learn how you can manually author your first mobile app test with KaneAI.
keywords:
 - ai testing tool
  - ai qa agent
  - genai qa agent
  - testmu ai automation
  - testmu ai kaneai
url: https://www.testmuai.com/support/docs/author-your-first-mobile-app-test/
site_name: TestMu AI
slug: author-your-first-mobile-app-test/
canonical: https://www.testmuai.com/support/docs/author-your-first-mobile-app-test/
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
      "@id": "https://www.testmuai.com/support/docs/author-your-first-mobile-app-test/"
    },
    "headline": "Author Your First Mobile App Test",
    "description": "In this detailed guide, you will learn how you can manually author your first mobile app test with KaneAI.",
    "url": "https://www.testmuai.com/support/docs/author-your-first-mobile-app-test/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "KaneAI",
    "keywords": [
      "ai testing tool",
      "ai qa agent",
      "genai qa agent"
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
    "dateModified": "2026-12-18T23:00:00+05:30"
  }) }}
/>
# Author Your First Mobile App Test

Use **New experience** to record a tap and save a mobile app test. Follow the example with **Sample App.apk** on Android, or use your own Android or iOS build. **Classic** supports **Real Device**. **New experience** also offers **Virtual Mobile**.

## Steps to Author Your Mobile App Test

**Step 1:** In the AI Test Factory sidebar, select **KaneAI Agent**.

Check the project at the top of the page. Select **Quick author** below the prompt.

<img loading="lazy" src={require('../assets/images/test-manager/test-factory/quick-author.webp').default} alt="Quick author below the KaneAI Agent prompt, next to Generate tests" className="doc_img"/>

**Step 2:** If you see the experience selector, choose **New experience**. Check the project and folder under **Save test to**. Under **App test**, select **Real Device**. Choose **Android** or **iOS**.

<img loading="lazy" src={require('../assets/images/test-manager/ai-test-factory/app.jpg').default} alt="App test options with Real Device selected above Virtual Mobile" className="doc_img"/>

For this example, select **Android** and choose **Sample App.apk**. For your own app, select **Upload** or choose an existing build under **Uploaded Apps**. To use a build from Firebase App Distribution, see [Install an app from Firebase](#install-an-app-from-firebase).

**Step 3:** Choose your preferred device and the OS version.


**Step 4:** To customize the session, open **Advanced Settings** (optional).

<img loading="lazy" src={require('../assets/images/kane-ai/features/author-app-test/kaneai-author-app-test-advanced-settings.webp').default} alt="Advanced Settings for Android showing Network Configuration, Environment, Auto-login through Google, GPS Location and Session Settings" className="doc_img"/>

**Step 5:** Select **Author Test**.

**Step 6:** Wait for **Authoring Steps**. In the Android sample app, enter the following instruction below the step list and press **Enter**.

```text
Tap the TEXT button
```

<img loading="lazy" src={require('../assets/images/kane-ai/new-experience/app-input.jpg').default} alt="Mobile authoring input with Tap the TEXT button and the submit arrow" className="doc_img"/>

The welcome message changes to **Proverbial**. Wait for the first step to pass.

**Step 7:** When you see **Recording steps**, tap **TEXT** directly on the device. The welcome message returns. KaneAI adds a second step marked **Manual Interaction**.

<img loading="lazy" src={require('../assets/images/kane-ai/new-experience/android.webp').default} alt="Android sample app with TEXT highlighted and the typed and manually recorded steps on the left" className="doc_img"/>

You can [pause recording](/support/docs/kaneai-manual-interaction/#pause-recording) to interact without adding a step.

**Step 8:** Select **Save** in the upper right. KaneAI saves the test in the project and folder you chose before launching the device.

<img loading="lazy" src={require('../assets/images/kane-ai/new-experience/app-save.png').default} alt="Save button beside Exit in the mobile app authoring toolbar" className="doc_img"/>

**Step 9:** Open **Test Summary** to check the generated name, folder and [save state](/support/docs/kaneai-authoring-session/#save-states). The example below includes an optional [accessibility scan](/support/docs/kaneai-mobile-app-accessibility/) after the two taps.

<img loading="lazy" src={require('../assets/images/kane-ai/new-experience/app-summary.jpg').default} alt="Test Summary showing the saved Android test with an accessibility scan and Ready status" className="doc_img"/>

To run the saved test, see [Quick Run](/support/docs/kaneai-quick-run/).

## Install an app from Firebase

You can author a test on a release from Firebase App Distribution without uploading the build yourself. Connect your Firebase project once, then select a release each time you author.

Before you start, create an OAuth client for your Firebase project in Google Cloud. See [Test Apps Installed via Firebase App Distribution](/support/docs/install-apps-from-firebase/) for the steps.

**Step 1:** In the **Author app test** panel, expand **Install from Firebase** and click **Add project**.

**Step 2:** The **Integrate with Firebase** dialog shows a site address. Add it under **Authorised JavaScript origins** of your OAuth client. Then click **Upload a Config file** to upload the OAuth client file, or click **Connect with credentials**.

<img loading="lazy" src={require('../assets/images/kane-ai/features/firebase/kaneai-integrate-with-firebase.webp').default} alt="Integrate with Firebase dialog showing the site to add under Authorised JavaScript origins and the Upload a Config file and Connect with credentials buttons" className="doc_img" style={{width: '50%'}}/>

**Step 3:** If you chose **Connect with credentials**, enter the **Project ID**, **Client ID** and **Secret Key**, then click **Sign in with Google** and select your Google account.

<img loading="lazy" src={require('../assets/images/kane-ai/features/firebase/kaneai-firebase-connect-with-credentials.webp').default} alt="Integrate with Firebase dialog with Project ID, Client ID and Secret Key fields and the Sign in with Google button" className="doc_img" style={{width: '50%'}}/>

**Step 4:** After the project connects, click **Share now** to connect your entire team to the project, or click **Don't share** to keep it to yourself.

<img loading="lazy" src={require('../assets/images/kane-ai/features/firebase/kaneai-firebase-share-project.webp').default} alt="Share your Firebase project with everyone dialog with the Don't share and Share now buttons" className="doc_img" style={{width: '50%'}}/>

**Step 5:** Select the project under **Install from Firebase**, expand an app, and select the release you want to test. Use the search box to find a release by version, build number or notes. To fetch the latest release, click the sync icon on the release row.

<img loading="lazy" src={require('../assets/images/kane-ai/features/firebase/kaneai-firebase-select-release.webp').default} alt="Install from Firebase section with a project selected, an app expanded and its releases listed by version and upload time" className="doc_img"/>

**Step 6:** Choose your device and OS version, then click **Start Testing**.







