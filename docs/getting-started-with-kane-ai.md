---
id: getting-started-with-kane-ai
title: "What Is KaneAI? GenAI-Native Testing Agent"
hide_title: false
sidebar_label: Introduction to KaneAI
description: "KaneAI is TestMu AI's GenAI-native testing agent. Author, run and maintain end-to-end tests for web and mobile apps using natural language."
keywords:
  - ai testing tool
  - ai qa agent
  - genai qa agent
  - testmu ai automation
  - testmu ai kaneai
url: https://www.testmuai.com/support/docs/getting-started-with-kane-ai/
site_name: TestMu AI
slug: getting-started-with-kane-ai/
canonical: https://www.testmuai.com/support/docs/getting-started-with-kane-ai/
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
      "@id": "https://www.testmuai.com/support/docs/getting-started-with-kane-ai/"
    },
    "headline": "What Is KaneAI? GenAI-Native Testing Agent",
    "description": "KaneAI is TestMu AI's GenAI-native testing agent. Author, run and maintain end-to-end tests for web and mobile apps using natural language.",
    "url": "https://www.testmuai.com/support/docs/getting-started-with-kane-ai/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Documentation",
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
    "dateModified": "2026-09-09T19:16:50+05:30"
  }) }}
/>
[KaneAI](https://www.testmuai.com/kane-ai/) is the <BrandName /> testing agent. You describe a test in plain language, and it runs the steps in a real browser or on a device, saves the test case, and can write the automation code for you. It covers websites, mobile sites, and Android and iOS apps.

With KaneAI you can:

- **Create test cases from what you already have.** Start from a Jira ticket, a PRD or plain text.
- **Write tests without code.** Type each step, or [use the app by hand](/support/docs/kaneai-manual-interaction/) and let KaneAI record it.
- **Run them on the <BrandName /> cloud**, across browsers, devices and environments.
- **Keep them working when the UI changes.** [Auto-heal](/support/docs/kaneai-auto-heal/) finds the element again when a locator breaks.

You can try it on the [free trial](/support/docs/kane-ai-free-trial-is-here/), which lists the credits and session limits.

## Getting Started
Pick the guide for what you want to test first:

<nav class="pagination-nav" aria-label="Docs pages">
  <a class="pagination-nav__link" href="/support/docs/author-your-first-desktop-browser-test/">
    <div class="pagination-nav__item">
      <div style={{size: '200px', color: '#2f81f7'}}>
        Desktop Browser Testing
      </div>
      <div class="pagination-nav__sublabel">
        Author your first Browser test on Desktop device. 
      </div>
    </div>
  </a>
    <a class="pagination-nav__link" href="/support/docs/author-your-first-mobile-browser-test/">
    <div class="pagination-nav__item">
      <div class="pagination-nav__label" style={{color: '#2f81f7'}}>
        Mobile Browser Testing
      </div>
      <div class="pagination-nav__sublabel">
        Author your first Browser test on Mobile device. 
      </div>
    </div>
  </a>
  <a class="pagination-nav__link" href="/support/docs/author-your-first-mobile-app-test/">
    <div class="pagination-nav__item">
      <div class="pagination-nav__label" style={{color: '#2f81f7'}}>
        App Testing
      </div>
      <div class="pagination-nav__sublabel" >
        Author your first Mobile App test. 
      </div>
    </div>
  </a>
</nav>

## How to Instruct KaneAI
Learn what is the best way to tell KaneAI what it needs to do:

<nav class="pagination-nav" aria-label="Docs pages">
  <a class="pagination-nav__link" href="/support/docs/kane-ai-command-guide/">
    <div class="pagination-nav__item">
      <div class="pagination-nav__label" style={{color: '#2f81f7'}}>
        Commands Guide
      </div>
      <div class="pagination-nav__sublabel">
        KaneAI works best with specific types of commands. Learn which commands are supported and how to use them effectively.
      </div>
    </div>
  </a>
  <a class="pagination-nav__link" href="/support/docs/kane-ai-command-guide/#assertions">
    <div class="pagination-nav__item">
      <div class="pagination-nav__label" style={{ color: '#2f81f7'}}>
        Assertions
      </div>
      <div class="pagination-nav__sublabel" >
        Assertion make your test validations more seamless and effective, learn how to use assertions with KaneAI.
      </div>
    </div>
  </a>
</nav>

## Related KaneAI guides

Ready to go further with KaneAI? These guides cover common authoring and workflow tasks:

- [Create Pull Requests from KaneAI Test Cases](/support/docs/kaneai-create-pr/) — turn KaneAI test cases into pull requests in your repository.
- [Scroll Until Element for Mobile Authoring](/support/docs/kaneai-scroll-until-mobile/) — scroll until a target element is visible when authoring mobile tests.
- [Error handling in KaneAI](/support/docs/error-handling-kaneai/) — handle failures and recover gracefully within a KaneAI test.
- [Kane CLI modes](https://www.testmuai.com/docs/kane-cli-modes) — the execution modes available in the Kane CLI.
- [Finding and interacting with elements](/support/docs/kaneai-kb-finding-and-interacting-with-elements/) — describe elements so KaneAI can locate them reliably.
- [Mobile app testing patterns](/support/docs/kaneai-kb-mobile-app-testing-patterns/) — common patterns for authoring mobile app tests with KaneAI.
