---
id: getting-started-with-agent-testing-platform
title: Getting Started With TestMu AI Agent Testing
hide_title: false
sidebar_label: What is Agent Testing
description: Get started with TestMu AI Agent Testing to validate chat, voice, video, phone, IVR, and image AI agents against standardized quality metrics before you ship.
keywords:
 - ai agent testing platform
 - agent testing
 - black box agent testing
 - chat voice phone agent testing
 - getting started with agent testing
 - ai agent evaluation
url: https://www.testmuai.com/support/docs/getting-started-with-agent-testing-platform/
site_name: TestMu AI
slug: getting-started-with-agent-testing-platform/
canonical: https://www.testmuai.com/support/docs/getting-started-with-agent-testing-platform/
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
      "@id": "https://www.testmuai.com/support/docs/getting-started-with-agent-testing-platform/"
    },
    "headline": "Getting Started With TestMu AI Agent Testing",
    "description": "Get started with TestMu AI Agent Testing to validate chat, voice, video, phone, IVR, and image AI agents against standardized quality metrics before you ship.",
    "url": "https://www.testmuai.com/support/docs/getting-started-with-agent-testing-platform/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Testing",
    "keywords": [
      "ai agent testing platform",
      "agent testing",
      "chat voice phone agent testing"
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
    "dateModified": "2026-11-12T13:50:45+05:30"
  }) }}
/>

# Getting Started With TestMu AI Agent Testing

***

TestMu AI [Agent Testing](https://www.testmuai.com/agent-testing/) Platform provides End-to-End (E2E) testing of AI agents, validating them the way real users interact with them. It deploys 15+ autonomous AI testing agents to evaluate any chat, voice, video, phone, IVR, or image agent against standardized quality metrics, then returns a Green, Yellow, or Red production readiness verdict before and after you deploy.

It tests all of these agent types in one place. Connecting an agent takes three inputs and no SDK: upload the documents that describe it, define its intended behavior, and point the platform at its endpoint, phone number, or a web URL for a video agent.

Every organization can create chat, voice, image analyzer, and video agents. IVR, phone caller, and WhatsApp agents show on **Create New Agent** as locked cards with a **Request access** button until they are enabled for your organization. Organizations without an Agent Testing plan see a page where they can start a 7-day free trial with 1,000 shared credits or book a demo.

<div style={{ width: "50%", aspectRatio: "16 / 9", margin: "20px auto", borderRadius: "8px", overflow: "hidden" }}>
  <iframe
    style={{ display: "block", width: "100%", height: "100%", border: 0 }}
    src="https://www.youtube-nocookie.com/embed/DrdnovKzUQY?rel=0&showinfo=0"
    title="Agent Testing by TestMu AI: The QA Layer AI Agents Never Had"
    loading="lazy"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
  ></iframe>
</div>


## Why AI Agents Need a Dedicated Testing Platform

***

Traditional QA tests deterministic software: a selector either matches or it does not. AI agents return a different answer every run, so the old assertions no longer apply. Five gaps appear when teams ship agents without agent-specific testing.

- **Manual testing does not scale.** A QA engineer reviews 50 to 200 scenarios a week. Agents need thousands to cover the input space, so coverage stays a fraction of what production sees.

- **Non-determinism breaks scripted checks.** The same prompt produces different reasoning each run. There is no fixed string to assert against, so pass/fail scripts miss real failures.

- **Failure is asymmetric.** A broken button is a bug. A hallucinating healthcare bot or a biased financial agent is a liability and a compliance exposure.

- **Feedback loops are slow.** Days-long manual review blocks iteration and delays every release that changes the model or the prompt.

- **Evaluation is subjective.** Reviewers disagree on whether a response is complete or biased. Scores drift between people and cannot be audited.

## Start by Understanding the Platform

***

Learn what the platform tests and how it scores an agent before you run anything.

<div style={{display:'flex',flexWrap:'wrap',gap:'16px',margin:'20px 0'}}>
  <a href="/support/docs/architecture-and-how-evaluation-works/" style={{flex:'1 1 260px',minWidth:'240px',border:'1px solid #e2e8f0',borderRadius:'12px',padding:'20px 22px',textDecoration:'none',color:'inherit',display:'block'}}>
    <div style={{fontWeight:700,marginBottom:'6px',color:'var(--ifm-heading-color)'}}>Architecture &amp; How Evaluation Works</div>
    <div style={{fontSize:'14px',color:'var(--ifm-color-emphasis-700)',lineHeight:1.5}}>The five-phase evaluation loop and the 15+ testing agents that score your agent.</div>
  </a></div>

## Run Your First Test

***

Pick the interface that matches how you work and run an evaluation end to end.

<div style={{display:'flex',flexWrap:'wrap',gap:'16px',margin:'20px 0'}}>
  <a href="/support/docs/testing-your-first-ai-agent/" style={{flex:'1 1 260px',minWidth:'240px',border:'1px solid #e2e8f0',borderRadius:'12px',padding:'20px 22px',textDecoration:'none',color:'inherit',display:'block'}}>
    <div style={{fontWeight:700,marginBottom:'6px',color:'var(--ifm-heading-color)'}}>Quickstart (UI)</div>
    <div style={{fontSize:'14px',color:'var(--ifm-color-emphasis-700)',lineHeight:1.5}}>Create an agent, generate scenarios, and run an evaluation from the dashboard.</div>
  </a>
  <a href="/support/docs/agent-testing-cli/" style={{flex:'1 1 260px',minWidth:'240px',border:'1px solid #e2e8f0',borderRadius:'12px',padding:'20px 22px',textDecoration:'none',color:'inherit',display:'block'}}>
    <div style={{fontWeight:700,marginBottom:'6px',color:'var(--ifm-heading-color)'}}>Quickstart (CLI)</div>
    <div style={{fontSize:'14px',color:'var(--ifm-color-emphasis-700)',lineHeight:1.5}}>Test chat and phone agents from your terminal and wire them into CI/CD.</div>
  </a>
  <a href="/support/docs/chat-agent-api-integration/" style={{flex:'1 1 260px',minWidth:'240px',border:'1px solid #e2e8f0',borderRadius:'12px',padding:'20px 22px',textDecoration:'none',color:'inherit',display:'block'}}>
    <div style={{fontWeight:700,marginBottom:'6px',color:'var(--ifm-heading-color)'}}>Quickstart (API)</div>
    <div style={{fontSize:'14px',color:'var(--ifm-color-emphasis-700)',lineHeight:1.5}}>Connect a chat agent over its API: request format, authentication, and response schema.</div>
  </a>
  <a href="/support/docs/ai-agent-testing-platform-overview/" style={{flex:'1 1 260px',minWidth:'240px',border:'1px solid #e2e8f0',borderRadius:'12px',padding:'20px 22px',textDecoration:'none',color:'inherit',display:'block'}}>
    <div style={{fontWeight:700,marginBottom:'6px',color:'var(--ifm-heading-color)'}}>Quality Dimensions</div>
    <div style={{fontSize:'14px',color:'var(--ifm-color-emphasis-700)',lineHeight:1.5}}>How scoring, thresholds, and the Green, Yellow, or Red go-live verdict work.</div>
  </a>
</div>

## Test by Agent Type

***

Go deeper into the workflow and metrics for your specific agent type.

<div style={{display:'flex',flexWrap:'wrap',gap:'16px',margin:'20px 0'}}>
  <a href="/support/docs/chat-agent/" style={{flex:'1 1 260px',minWidth:'240px',border:'1px solid #e2e8f0',borderRadius:'12px',padding:'20px 22px',textDecoration:'none',color:'inherit',display:'block'}}>
    <div style={{fontWeight:700,marginBottom:'6px',color:'var(--ifm-heading-color)'}}>Chat Agent Testing</div>
    <div style={{fontSize:'14px',color:'var(--ifm-color-emphasis-700)',lineHeight:1.5}}>How multi-turn chat conversations are simulated and scored.</div>
  </a>
  <a href="/support/docs/voice-agent/" style={{flex:'1 1 260px',minWidth:'240px',border:'1px solid #e2e8f0',borderRadius:'12px',padding:'20px 22px',textDecoration:'none',color:'inherit',display:'block'}}>
    <div style={{fontWeight:700,marginBottom:'6px',color:'var(--ifm-heading-color)'}}>Voice Agent Testing</div>
    <div style={{fontSize:'14px',color:'var(--ifm-color-emphasis-700)',lineHeight:1.5}}>Spoken conversations, transcribed and scored on the same metrics as chat.</div>
  </a>
  <a href="/support/docs/video-agent/" style={{flex:'1 1 260px',minWidth:'240px',border:'1px solid #e2e8f0',borderRadius:'12px',padding:'20px 22px',textDecoration:'none',color:'inherit',display:'block'}}>
    <div style={{fontWeight:700,marginBottom:'6px',color:'var(--ifm-heading-color)'}}>Video Agent Testing</div>
    <div style={{fontSize:'14px',color:'var(--ifm-color-emphasis-700)',lineHeight:1.5}}>A simulated candidate joins your agent's live session, records it, and grades it.</div>
  </a>
  <a href="/support/docs/phone-agent/" style={{flex:'1 1 260px',minWidth:'240px',border:'1px solid #e2e8f0',borderRadius:'12px',padding:'20px 22px',textDecoration:'none',color:'inherit',display:'block'}}>
    <div style={{fontWeight:700,marginBottom:'6px',color:'var(--ifm-heading-color)'}}>Phone Agent Testing</div>
    <div style={{fontSize:'14px',color:'var(--ifm-color-emphasis-700)',lineHeight:1.5}}>Inbound and outbound phone agents, tested with live calls or production recordings.</div>
  </a>
  <a href="/support/docs/ivr-agent/" style={{flex:'1 1 260px',minWidth:'240px',border:'1px solid #e2e8f0',borderRadius:'12px',padding:'20px 22px',textDecoration:'none',color:'inherit',display:'block'}}>
    <div style={{fontWeight:700,marginBottom:'6px',color:'var(--ifm-heading-color)'}}>IVR Agent Testing</div>
    <div style={{fontSize:'14px',color:'var(--ifm-color-emphasis-700)',lineHeight:1.5}}>Scripted phone menus, mapped and walked branch by branch with keypad tones and speech.</div>
  </a>
  <a href="/support/docs/image-analyzer/" style={{flex:'1 1 260px',minWidth:'240px',border:'1px solid #e2e8f0',borderRadius:'12px',padding:'20px 22px',textDecoration:'none',color:'inherit',display:'block'}}>
    <div style={{fontWeight:700,marginBottom:'6px',color:'var(--ifm-heading-color)'}}>Image Analyzer Testing</div>
    <div style={{fontSize:'14px',color:'var(--ifm-color-emphasis-700)',lineHeight:1.5}}>Score generated images against a prompt, brand rules, and technical specs.</div>
  </a>
</div>

## Get Help

***

Find answers to common questions about the platform.

<div style={{display:'flex',flexWrap:'wrap',gap:'16px',margin:'20px 0'}}>
  <a href="/support/docs/agent-testing-platform-faqs/" style={{flex:'1 1 260px',minWidth:'240px',border:'1px solid #e2e8f0',borderRadius:'12px',padding:'20px 22px',textDecoration:'none',color:'inherit',display:'block'}}>
    <div style={{fontWeight:700,marginBottom:'6px',color:'var(--ifm-heading-color)'}}>Agent Testing FAQs</div>
    <div style={{fontSize:'14px',color:'var(--ifm-color-emphasis-700)',lineHeight:1.5}}>Answers on multilingual support, model governance, and data connectors.</div>
  </a>
</div>
