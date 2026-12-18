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

In this guide, we'll walk you through how you can author your desktop browser tests using KaneAI

## Steps to Author Your Desktop Browser Test

**Step 1:** From the KaneAI dashboard, click on **Author Browser Test**.

<img loading="lazy" src={require('../assets/images/kane-ai/kaneai-author-browser-tests/author-desktop-one.png').default} alt="Image" width="1347" height="616"  className="doc_img"/>

**Step 2:** A modal would appear from the side. Select **Desktop** from the sidebar. 

<img loading="lazy" src={require('../assets/images/kane-ai/kaneai-author-browser-tests/author-desktop-two.png').default} alt="Image" width="1347" height="616"  className="doc_img"/>



**Step 3:** You can also do additional customization with some advanced features such as:

- **Chrome Options:** Command-line switches that alter the default behavior of the Chrome browser. 
- **Custom Headers:** Keep crucial information about the request or response, such as the method, URL, and body content.

Once done, click **Author Test.**

<img loading="lazy" src={require('../assets/images/kane-ai/kaneai-author-browser-tests/author-desktop-select.png').default} alt="Image" width="1347" height="616"  className="doc_img"/>

**Step 4:** Now tell KaneAI what you want to author using natural language without the need for coding or scripting knowledge required. KaneAI translates your instructions into executable test steps automatically. 

Copy this starter and change the site and the expected text to your own:

```text
Go to https://www.testmuai.com/selenium-playground/
Assert "Selenium Playground" is visible
```

<img loading="lazy" src={require('../assets/images/kane-ai/kaneai-author-browser-tests/kaneai-desktop-authoring-min.png').default} alt="Image" width="1347" height="616"  className="doc_img"/> 

**Step 5:** You can also perform a step directly in the instance window instead of describing it. While your session is in the **Authoring Steps** state, KaneAI captures the action and creates an automation step for it — there is nothing to switch on. See [Manual Interaction](/support/docs/kaneai-manual-interaction/).

<img loading="lazy" src={require('../assets/images/kane-ai/kaneai-author-browser-tests/desktop-manual-interaction.webp').default} alt="Image" width="1347" height="616"  className="doc_img"/>

As you add each instruction, KaneAI queues them in real-time without waiting for completion. This allows you to build comprehensive test flows quickly and efficiently. Once you've outlined all your test steps, click **Save** in the top-right header to finalize your automated test case.

Your test is saved as **Ready** when every step has run and passed, which is also when automation code is generated. If some steps were never run, or a step errored, it saves as Unverified or Faulty instead and you can finish it later. See [Save states](/support/docs/kaneai-authoring-session/#save-states).

**Step 6:** Now, select your **Project** and the folder where you want to save your test cases. The **Test Name** and **Description** will be generated automatically, but you can also edit them. Select your test's **Type** and **Status**, as well as the necessary tags that will allow you to search for it later.

<img loading="lazy" src={require('../assets/images/kane-ai/kaneai-author-browser-tests/kaneai-desktop-save.png').default} alt="Image" width="1347" height="616"  className="doc_img"/>

**Step 7:** To execute your test, click on the **Execute test case** button and you will be redirected to the HyperExecute dashboard where your tests will be executed.

<img loading="lazy" src={require('../assets/images/kane-ai/kaneai-author-browser-tests/test-summary-desktop.png').default}  alt="Image" width="1347" height="616"  className="doc_img"/>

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
