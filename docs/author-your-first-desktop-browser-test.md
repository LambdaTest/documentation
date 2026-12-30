---
id: author-your-first-desktop-browser-test
title: Author Your First Desktop Browser Test
hide_title: false
sidebar_label: Desktop Browser Test
description: In this detailed guide, you will learn how you can manually author your first desktop browser test with KaneAI.
keywords:
 - ai testing tool
  - ai qa agent
  - genai qa agent
  - testmu ai automation
  - testmu ai kaneai
url: https://www.testmuai.com/support/docs/author-your-first-desktop-browser-test/
site_name: TestMu AI
slug: author-your-first-desktop-browser-test/
canonical: https://www.testmuai.com/support/docs/author-your-first-desktop-browser-test/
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
      "@id": "https://www.testmuai.com/support/docs/author-your-first-desktop-browser-test/"
    },
    "headline": "Author Your First Desktop Browser Test",
    "description": "In this detailed guide, you will learn how you can manually author your first desktop browser test with KaneAI.",
    "url": "https://www.testmuai.com/support/docs/author-your-first-desktop-browser-test/",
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
# Author Your First Desktop Browser Test

Use **New experience** to open Selenium Playground, check its heading and record a click. You’ll need a project to save your test.

## Steps to Author Your Desktop Browser Test

**Step 1:** In the AI Test Factory sidebar, select **KaneAI Agent**.

Check the project at the top of the page. Select **Quick author** below the prompt.

<img loading="lazy" src={require('../assets/images/test-manager/test-factory/quick-author.webp').default} alt="Quick author below the KaneAI Agent prompt, next to Generate tests" className="doc_img"/>

**Step 2:** Select **New experience**. Under **Browser test**, select **Desktop**. Check the project and folder under **Save test to**.

<img loading="lazy" src={require('../assets/images/test-manager/ai-test-factory/desktop.webp').default} alt="Quick author with Desktop selected under Browser test" className="doc_img"/>



**Step 3:** You can also do additional customization with some advanced features such as:

- **Chrome Options:** Command-line switches that alter the default behavior of the Chrome browser. 
- **Custom Headers:**  Kееp crucial information about thе rеquеst or rеsponsе, such as thе mеthod, URL, and body contеnt.

Select **Author Test** to start the session.


**Step 4:** Wait for **Authoring Steps**. Enter these instructions one at a time in the field below the step list. Press **Enter** after each line.

```text
Go to https://www.testmuai.com/selenium-playground/
Assert "Selenium Playground" is visible
```

<img loading="lazy" src={require('../assets/images/kane-ai/new-experience/instruction.jpg').default} alt="Desktop instruction field with the Selenium Playground assertion and submit arrow" className="doc_img"/>

Wait for both steps to pass. The assertion expands to show what KaneAI checked and the result.

**Step 5:** When you see **Recording steps**, click **Checkbox Demo** in the browser on the right.

<img loading="lazy" src={require('../assets/images/kane-ai/new-experience/desktop.webp').default} alt="Two verified steps beside Selenium Playground with the Checkbox Demo link highlighted" className="doc_img"/>

KaneAI adds the click to the list with a **Manual Interaction** label. See [Manual Interaction](/support/docs/kaneai-manual-interaction/) to pause recording.

<img loading="lazy" src={require('../assets/images/kane-ai/new-experience/recorded.webp').default} alt="Recorded click on Checkbox Demo with the Manual Interaction label" className="doc_img"/>

**Step 6:** Select **Save** in the upper right. KaneAI saves the test in the project and folder you selected under **Save test to**.

<img loading="lazy" src={require('../assets/images/kane-ai/new-experience/save.png').default} alt="Save button beside Exit in the desktop authoring toolbar" className="doc_img"/>

**Step 7:** In **Test Summary**, check the generated name, folder and step count. This example shows **Ready** with three passed steps. You can edit the test details here. See [Save states](/support/docs/kaneai-authoring-session/#save-states) for other outcomes.

<img loading="lazy" src={require('../assets/images/kane-ai/new-experience/summary.jpg').default} alt="Test Summary showing Ready, the Untitled folder and three passed steps for the Checkbox Demo test" className="doc_img"/>

To run the saved test on a configuration, see [Quick Run](/support/docs/kaneai-quick-run/).







