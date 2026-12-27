---
id: ai-test-factory-guide
title: Using AI Test Factory
hide_title: false
sidebar_label: AI Test Factory
description: Learn where to find KaneAI and Test Manager in AI Test Factory, compare standard and agentic projects, and customize your sidebar.
keywords:
- AI Test Factory
- KaneAI Agent
- Test Manager
- standard and agentic projects
- customize project pages
url: https://www.testmuai.com/support/docs/ai-test-factory-guide/
site_name: TestMu AI
slug: ai-test-factory-guide/
canonical: https://www.testmuai.com/support/docs/ai-test-factory-guide/
---

import { BRAND_URL } from '@site/src/component/BrandName';

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": BRAND_URL },
      { "@type": "ListItem", "position": 2, "name": "Support", "item": `${BRAND_URL}/support/docs/` },
      { "@type": "ListItem", "position": 3, "name": "Using AI Test Factory", "item": `${BRAND_URL}/support/docs/ai-test-factory-guide/` }
    ]
  }) }}
/>

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/ai-test-factory-guide/"
    },
    "headline": "Using AI Test Factory",
    "description": "Learn where to find KaneAI and Test Manager in AI Test Factory, compare standard and agentic projects, and customize your sidebar.",
    "url": "https://www.testmuai.com/support/docs/ai-test-factory-guide/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "KaneAI",
    "keywords": [
      "AI Test Factory",
      "KaneAI Agent",
      "Test Manager",
      "standard and agentic projects",
      "customize project pages"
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
    "dateModified": "2026-12-27"
  }) }}
/>

AI Test Factory brings KaneAI and Test Manager into one workspace. You can switch between writing tests and managing a project's test cases and runs from the same sidebar.

## What changed for KaneAI and Test Manager users?

| If you use | Where to start |
| --- | --- |
| **KaneAI** | Open **KaneAI Agent** to [write a test](#write-a-test) or [generate tests from requirements](#generate-tests-from-requirements). To find earlier work, open **Sessions**. To manage tests in the selected project, select **Open Test Manager** below the prompt. |
| **Test Manager** | Select your project at the top of the page. Under **Test Manager** in the sidebar, open **Test cases** to work on tests or **Test runs** to [review results](#run-tests-and-read-results). If a page isn't listed, open **More** or [customize your project pages](#customize-project-pages). |

The pages you can use depend on your plan, organization settings, and [project type](#standard-and-agentic-projects). If a feature is locked or missing, [check the access limits](#access-limits-and-missing-pages).

For a two-minute tour, open **What is new** at the top of the page and select **Show me around**.

## Find your way around the sidebar

The pages above the divider cover all your projects. Under **Test Manager**, you work in the project named above it. To switch projects, select the project name at the top of the page.

| Sidebar item | What you can do |
| --- | --- |
| **KaneAI Agent** | Start a test, ask a question, or start an exploration. |
| **Sessions** | View all your authoring, assurance, and Ask KaneAI sessions. |
| **Projects** | Find, star, create, archive, or delete a project. |
| **Library** | Reuse modules, functions, variables, secrets, and configurations. |
| **Exploration** | Open an existing exploration or start a new one. |
| **Kane CLI** | Set up the command-line tool and the GitHub App. |
| **Settings** | Manage fields and other organization settings. |
| **Test Manager** | Manage test cases, runs, and other pages available for the selected project. |

## Standard and agentic projects

When you create a project, choose a **Project type** based on how you want to work.

- **Standard** — You write, organize, and run test cases using manual tests, KaneAI authoring, and automation runs.
- **Agentic** — KaneAI explores your app and reads your documents to identify use cases, create test cases, and show what your tests cover.

<img loading="lazy" src={require('../assets/images/kane-ai/ai-test-factory/project-types.webp').default} alt="Project type choices in Create Project with Agentic selected and Standard available" className="doc_img" style={{maxWidth: "min(100%, 530px)"}} />

You may see **Exploration** above the sidebar divider even when you select a standard project. Under **Test Manager**, the **Issues**, **Exploration**, **Traceability**, and **Sources** pages are available only in agentic projects. In a standard project, **Customize project pages** labels these four pages **Agentic projects only**.

## Customize project pages

At the bottom of the **Test Manager** list in the sidebar, open **More** (…) and select **Customize project pages**.

<img loading="lazy" src={require('../assets/images/kane-ai/ai-test-factory/standard-sidebar.webp').default} alt="Standard demo project sidebar with More expanded and Customize project pages below Project settings" className="doc_img" style={{maxWidth: "min(100%, 300px)"}} />

1. Select up to six pages. If six are already selected, clear one before selecting another.
2. Drag the pages into the order you want. The page marked **Opens first** is the one you see when you open a project.
3. Select **Done**.

Your choices apply to every project and affect only your view.

<img loading="lazy" src={require('../assets/images/kane-ai/ai-test-factory/customize-project-pages.webp').default} alt="Six selected pages with Test cases marked Opens first and four pages labeled Agentic projects only under More" className="doc_img" style={{maxWidth: "min(100%, 567px)"}} />

## Write a test

<img loading="lazy" src={require('../assets/images/kane-ai/ai-test-factory/agent-home.webp').default} alt="KaneAI Agent home with the project selector above the prompt and Quick author and Generate tests below it" className="doc_img" />

1. Open **KaneAI Agent**. If no project is selected or you want to switch projects, use the project selector at the top of the page.
   - **Use an existing project** — Select the project where you want to save the test.
   - **Create a project** — Open **Projects** in the sidebar and select **Create Project**. Choose a [project type](#standard-and-agentic-projects), enter a **Project name**, and finish creating the project. Return to **KaneAI Agent** and select the new project if needed.
2. If you want to choose a browser, device, or app first, select **Quick author** below the message box. You can also choose **Classic** or **New experience** for authoring and configure settings such as custom headers.
3. Describe what the test should do. For example, enter “Add a shirt to the cart and check out as a guest.”
4. Select the send button. KaneAI replies in the chat and starts authoring the test.
5. Open the authoring session to watch the steps or guide KaneAI as it works.
6. Review the steps and select **Save** when they look right.

<img loading="lazy" src={require('../assets/images/kane-ai/ai-test-factory/quick-author.webp').default} alt="Quick author showing browser and app targets, Classic and New experience modes, and desktop settings including Custom Headers" className="doc_img" />

## Generate tests from requirements

1. Open **KaneAI Agent** and select **Generate tests**.
2. Paste a requirement, link a Jira, Linear, or Azure DevOps work item, or attach a document.
3. Review the results for your [project type](#standard-and-agentic-projects).
   - **Agentic** — KaneAI follows the Assurance flow. It identifies use cases from your requirements and designs test cases for each use case. Review both the use cases and their test cases. For details on this workflow, see [The Assurance Lifecycle in Kane CLI](https://www.testmuai.com/docs/kane-cli-assurance).
   - **Standard** — KaneAI uses the [AI Test Case Generator](/support/docs/generate-test-cases-with-ai/). Review the generated test cases and keep the ones you want.

<img loading="lazy" src={require('../assets/images/kane-ai/ai-test-factory/generate-tests.webp').default} alt="Generate tests showing file upload, Jira, Linear, and Azure DevOps connections, and the Suggestions for KaneAI field" className="doc_img" />

You can also start from your project's **Test cases** page. Open the **Add test case** menu to generate test cases.

## Ask KaneAI

On any page except **KaneAI Agent**, select **Ask KaneAI** at the top of the page or press **Ctrl+J** (**Cmd+J** on a Mac). KaneAI uses the current page as context for its answer.

You can ask about test cases, runs, coverage, or KaneAI itself. Try these questions:

- Why did checkout fail in the last run?
- Which use cases have no test?
- How do I test a flow that needs a login?

## Explore an app

Exploration and assurance require an **agentic** project. Each project can have one exploration of one app.

1. Open **Exploration** and select **New exploration**.
2. Enter the app's address and describe what you want KaneAI to explore.
3. Open the exploration to review its screens, flows, and findings.

To run the same exploration again, select **Re-explore**.

## Run tests and read results

- **For one test**, open the test case and select [Quick run](/support/docs/kaneai-quick-run/).
- **For several tests**, open **Test runs**, [create a run](/support/docs/kaneai-hyperexecute-test-run-execution/), and choose the test cases and configurations.

When the run finishes, open it to review each result. Select **Ask KaneAI** to get an explanation.

In **Test runs**, open [Scheduled](/support/docs/kaneai-scheduled-test-runs/) to find recurring runs. Open **Policies** to review the rules a run must meet before you ship.

## Access limits and missing pages

| What you see | What to check |
| --- | --- |
| Exploration, authoring, or Kane CLI is locked or hidden. | Check whether your plan includes the feature. |
| AI pages are locked and the product is called **Test Factory**. | An admin has turned off AI for your organization. |
| Exploration and assurance are unavailable in a project. | Check the project type. Both features require an agentic project. |
| A seventh page cannot be added to the sidebar. | You can select up to six pages. Clear one selection to make room for another. |
| Sessions and Ask KaneAI are missing, along with Issues in an agentic project. | In the classic view, turn on **New experience** at the bottom of the sidebar if the switch is available. If you don’t see it, ask your organization admin to confirm which features are available to you. |
