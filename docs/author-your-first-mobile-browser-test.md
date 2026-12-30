---
id: author-your-first-mobile-browser-test
title: Author Your First Mobile Browser Test
hide_title: false
sidebar_label: Mobile Browser Test
description: In this detailed guide, you will learn how you can manually author your first mobile browser test with KaneAI.
keywords:
 - ai testing tool
  - ai qa agent
  - genai qa agent
  - testmu ai automation
  - testmu ai kaneai
url: https://www.testmuai.com/support/docs/author-your-first-mobile-browser-test/
site_name: TestMu AI
slug: author-your-first-mobile-browser-test/
canonical: https://www.testmuai.com/support/docs/author-your-first-mobile-browser-test/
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
      "@id": "https://www.testmuai.com/support/docs/author-your-first-mobile-browser-test/"
    },
    "headline": "Author Your First Mobile Browser Test",
    "description": "In this detailed guide, you will learn how you can manually author your first mobile browser test with KaneAI.",
    "url": "https://www.testmuai.com/support/docs/author-your-first-mobile-browser-test/",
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
    "dateModified": "2026-09-09T20:21:05+05:30"
  }) }}
/>
# Author Your First Mobile Browser Test

Use **Classic** in the authoring drawer to test a website on a mobile browser. **Mobile** is unavailable under **New experience**.

## Steps to Author Your Mobile Browser Test

**Step 1:** In the AI Test Factory sidebar, select **KaneAI Agent**.

Check the project at the top of the page. Select **Quick author** below the prompt.

<img loading="lazy" src={require('../assets/images/test-manager/test-factory/quick-author.webp').default} alt="Quick author below the KaneAI Agent prompt, next to Generate tests" className="doc_img"/>

**Step 2:** Mobile browser tests use **Classic**. If you see the experience selector, choose **Classic**. Under **Browser test**, select **Mobile**.

<img loading="lazy" src={require('../assets/images/test-manager/ai-test-factory/mobile.jpg').default} alt="Classic authoring with Mobile selected under Browser test and Android and iOS tabs below" className="doc_img"/>


**Step 3:** Select **Android** or **iOS**, then choose the browser, device and OS version.


<img loading="lazy" src={require('../assets/images/kane-ai/kaneai-author-browser-tests/mobile-browser-three.png').default} alt="Image" width="1347" height="616"  className="doc_img"/>

**Step 4:** To customize the session, open **Advanced Settings** (optional).

<img loading="lazy" src={require('../assets/images/kane-ai/kaneai-author-browser-tests/mobile-browser-four.png').default} alt="Image" width="1347" height="616"  className="doc_img"/>

**Step 5:** Once done, click on **Author Test**.

<img loading="lazy" src={require('../assets/images/kane-ai/kaneai-author-browser-tests/mobile-browser-five.png').default} alt="Image" width="1347" height="616"  className="doc_img"/>

**Step 6:** Now tell KaneAI what you want to author using natural language without the need for coding or scripting knowledge required. KaneAI translates your instructions into executable test steps automatically. 

<img loading="lazy" src={require('../assets/images/kane-ai/kaneai-author-browser-tests/mobile-browser-test-authoring.png').default} alt="Image" width="1347" height="616"  className="doc_img"/> 

You can also perform actions directly in the mobile browser using [Manual Interaction](/support/docs/kaneai-manual-interaction/). While the session is in **Authoring Steps**, KaneAI automatically captures your actions as test steps. You can mix these with natural language instructions and slash commands. Click **Pause** to interact without recording, and **Resume** to capture steps again. Add assertions as written instructions.

As you add each instruction, KaneAI queues them in real-time without waiting for completion. This allows you to build comprehensive test flows quickly and efficiently. Once you've outlined all your test steps, click **Save** in the top-right header to finalize your automated test case.

Your test is saved as **Ready** when every step has run and passed, which is also when automation code is generated. If some steps were never run, or a step errored, it saves as Unverified or Faulty instead and you can finish it later. See [Save states](/support/docs/kaneai-authoring-session/#save-states).

**Step 7:** Now, select your **Project** and the folder where you want to save your test cases. The **Test Name** and **Description** will be generated automatically, but you can also edit them. Select your test's **Type** and **Status**, as well as the necessary tags that will allow you to search for it later.

<img loading="lazy" src={require('../assets/images/kane-ai/kaneai-author-browser-tests/mobile-browser-save.png').default} alt="Image" width="1347" height="616"  className="doc_img"/>

**Step 8:** To execute your test, click on the **Execute test case** button and you will be redirected to the HyperExecute dashboard where your tests will be executed.

<img loading="lazy" src={require('../assets/images/kane-ai/kaneai-author-browser-tests/test-summary-desktop.png').default}  alt="Image" width="1347" height="616"  className="doc_img"/>

## Feature Support Matrix
| Feature / Action                                                      | Support Status         | Notes                                                                                   |
|-----------------------------------------------------------------------|-----------------------|-----------------------------------------------------------------------------------------|
| Element Scroll                                                        | Supported             |                                                                                         |
| Key Events (e.g. Enter, Space, Tab)                                   | Not Supported         |                                                                                         |
| Clear Input Fields                                                    | Supported             |                                                                                         |
| App Instructions (e.g. background, hide keyboard, show notifications) | Not Supported         |                                                                                         |
| Textual & Visual Queries                                              | Supported             | Includes driver-based queries.                                                          |
| Sites with Permission Popups (notifications, cookies, location)       | Supported (Android only) | Popups are auto-accepted on Android. iOS not supported currently.                    |
| Cookies & Local Storage                                               | Supported             |                                                                                         |
| Network Assertions                                                    | Not Supported         | Not yet available for mobile web; only supported on web.                                |
| Negative Scenarios from App UX (e.g. switch app, go to home, go back) | Not Supported         | These are app-specific and not currently available in browser testing mode.             |        |
| Manual Interaction capture                                            | Supported             | Captures actions in Authoring Steps. Use Pause to interact without recording. See [Manual Interaction](/support/docs/kaneai-manual-interaction/). |
| Cursor placement and run actions                                       | Supported             | See [Authoring Session](/support/docs/kaneai-authoring-session/).                        |

> _Have any feedback or request? Reach out to us via support@testmuai.com and we would be happy to hear from you._






