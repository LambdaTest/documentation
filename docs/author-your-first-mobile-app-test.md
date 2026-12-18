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

In this guide, we'll walk you through how you can author your mobile app tests using KaneAI

## Steps to Author Your Mobile App Test

**Step 1:** From the KaneAI dashboard, click on **Author App Test**.

<img loading="lazy" src={require('../assets/images/kane-ai/kaneai-author-app-test/author-app-one.png').default} alt="Image" width="1347" height="616"  className="doc_img"/>

**Step 2:** A modal would appear from the side. Upload the app you want to test, or select one under **Uploaded Apps**. To use a build from Firebase App Distribution instead, see [Install an app from Firebase](#install-an-app-from-firebase).

<img loading="lazy" src={require('../assets/images/kane-ai/features/firebase/kaneai-author-app-install-from-firebase.webp').default} alt="Author app test panel showing the Uploaded Apps list with URL and Upload buttons, the Install from Firebase section with an Add project button, and the device list" className="doc_img"/>

**Step 3:** Choose your preferred device and the OS version.

<img loading="lazy" src={require('../assets/images/kane-ai/features/author-app-test/kaneai-author-app-test-select-device.webp').default} alt="Author app test panel with an app selected, the device list on the right, and the Start Testing button" className="doc_img"/>

**Step 4:** You can also select advanced configurations from the Advanced Settings option. 

<img loading="lazy" src={require('../assets/images/kane-ai/features/author-app-test/kaneai-author-app-test-advanced-settings.webp').default} alt="Advanced Settings for Android showing Network Configuration, Environment, Auto-login through Google, GPS Location and Session Settings" className="doc_img"/>

**Step 5:** Once done, click on **Start Testing** to get started. 

**Step 6:** Now tell KaneAI what you want to author using natural language without the need for coding or scripting knowledge required. KaneAI translates your instructions into executable test steps automatically. 

<img loading="lazy" src={require('../assets/images/kane-ai/kaneai-author-app-test/kaneai-app-test-authoring.png').default} alt="Image" width="1347" height="616"  className="doc_img"/> 

**Step 7:** You can also perform a step directly on the device instead of describing it. While your session is in the **Authoring Steps** state, KaneAI captures the action and creates an automation step for it — there is nothing to switch on. See [Manual Interaction](/support/docs/kaneai-manual-interaction/).

<img loading="lazy" src={require('../assets/images/kane-ai/kaneai-author-app-test/mobile-app-manual-interaction.png').default} alt="Image" width="1347" height="616"  className="doc_img"/>

As you add each instruction, KaneAI queues them in real-time without waiting for completion. This allows you to build comprehensive test flows quickly and efficiently. Once you've outlined all your test steps, click **Save** in the top-right header to finalize your automated test case.

Your test is saved as **Ready** when every step has run and passed, which is also when automation code is generated. If some steps were never run, or a step errored, it saves as Unverified or Faulty instead and you can finish it later. See [Save states](/support/docs/kaneai-authoring-session/#save-states).

**Step 8:** Now, select your **Project** and the folder where you want to save your test cases. The **Test Name** and **Description** will be generated automatically, but you can also edit them. Select your test's **Type** and **Status**, as well as the necessary tags that will allow you to search for it later.

<img loading="lazy" src={require('../assets/images/kane-ai/kaneai-author-browser-tests/mobile-browser-save.png').default} alt="Image" width="1347" height="616"  className="doc_img"/>

**Step 9:** To execute your test, click on the **Execute test case** button and you will be redirected to the HyperExecute dashboard where your tests will be executed.

<img loading="lazy" src={require('../assets/images/kane-ai/kaneai-author-app-test/app-test-summary.png').default}  alt="Image" width="1347" height="616"  className="doc_img"/>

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







