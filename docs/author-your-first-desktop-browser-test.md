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
    "dateModified": "2026-12-17T17:09:46+05:30"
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
- **Custom Headers:** Keep crucial information about the request or response, such as the method, URL, and body content.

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

## Instructions That Work Well in KaneAI

Put one action or one check in each instruction, and name the exact element.

| Goal | Write it like this |
|---|---|
| Go somewhere | `Go to https://your-app.example.com/login` |
| Act | `Type "tester@example.com" in the email field` and `Click the Sign in button` |
| Check a result | `Assert "Welcome Back!" is visible` |
| State the expected value yourself | `Assert the order total shows "$45.00"` |

End each flow with a check on what the user should see. By default, a failed assertion fails the test during execution. For more commands and examples, see the [KaneAI command guide](/support/docs/kane-ai-command-guide/) and the [instruction writing guidelines](/support/docs/kane-ai-web-test-writing-guidelines/).

## When to Use Kane CLI Instead of KaneAI

KaneAI is <BrandName />'s web platform for writing end-to-end tests in natural language. To author and run a test from a terminal or a coding agent, use [Kane CLI](https://www.testmuai.com/kane-cli/).

| You want to | Use |
|---|---|
| Write tests in a web app, with no code and no terminal | KaneAI |
| Let Claude Code, Codex, Cursor or Gemini CLI check a change from the terminal | [Kane CLI with AI coding agents](https://www.testmuai.com/docs/kane-cli-with-ai-coding-agents) |
| Gate a pull request on an exit code in CI | [Kane CLI in CI/CD](https://www.testmuai.com/docs/kane-cli-cicd) |
| Run saved KaneAI tests from a pipeline | [KaneAI test runs through the API](/support/docs/kaneai-ci-cd-automation/) |
