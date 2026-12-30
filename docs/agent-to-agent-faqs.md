---
id: agent-testing-platform-faqs
title: "Agent Testing FAQs: Setup, Security, Pricing"
hide_title: false
sidebar_label: FAQs
description: Answers to common Agent Testing questions on the free trial, connecting an agent, firewall testing, HIPAA, phone testing, and evaluation accuracy.
keywords:
  - agent testing faqs
  - ai agent testing questions
  - agent testing pricing
  - connect ai agent
  - agent testing security
url: https://www.testmuai.com/support/docs/agent-testing-platform-faqs/
site_name: TestMu AI
slug: agent-testing-platform-faqs/
canonical: https://www.testmuai.com/support/docs/agent-testing-platform-faqs/
---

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
      "@id": "https://www.testmuai.com/support/docs/agent-testing-platform-faqs/"
    },
    "headline": "Agent Testing FAQs: Setup, Security, Pricing",
    "description": "Answers to common Agent Testing questions on the free trial, connecting an agent, firewall testing, HIPAA, phone testing, and evaluation accuracy.",
    "url": "https://www.testmuai.com/support/docs/agent-testing-platform-faqs/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Testing",
    "keywords": [
      "agent testing faqs",
      "ai agent testing questions",
      "agent testing pricing"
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
    "dateModified": "2026-12-08T12:00:00+05:30"
  }) }}
/>

Common questions about TestMu AI Agent Testing, grouped by plans, setup, security, and evaluation quality.

## Plans and Pricing

---

### Availability for Small Teams and Startups

Yes. Small teams can start with the 7-day free trial, described below, and move to the self-serve Starter plan, which suits small and mid-size teams. Enterprise is custom-quoted: it adds phone caller, IVR, image analyzer, video, and WhatsApp agents, post-production analysis, and performance testing, with SLAs and compliance documentation for high-volume organizations.

### The Free Trial

The Free Trial lasts 7 days and includes 1,000 credits, about 18 test conversations, for chat and voice agents, with up to 1 concurrent conversation. The same credits also work on KaneAI, Kane CLI and Agent Assurance. Organizations without an Agent Testing plan see a page in the app where they can start it or book a demo. For more volume, the Starter plan is $399 a unit a month, or $359 a month billed annually, with 32,000 credits a unit a month and 1 to 5 units through checkout. See [Agent Testing pricing](https://www.testmuai.com/pricing/?product=agent-to-agent-testing).

### How Agent Testing Differs From <BrandName /> Browser Testing

TestMu AI historically focused on browser and device testing. Agent Testing is a distinct product for AI agent quality evaluation, and it does not test browser UIs. The shared infrastructure, such as HyperExecute and the enterprise security stack, is the connection point between them.

### AI Models Behind the Testing Agents

The platform uses a hybrid stack that combines third-party large language models with TestMu AI's in-house agentic framework. Multiple LLMs contribute to evaluation reasoning, which reduces single-model blind spots. Specific model names are disclosed under NDA.

## Connecting and Running Tests

---

### Agent Types You Can Test

Agent Testing covers [chat](/support/docs/chat-agent/), [voice](/support/docs/voice-agent/), [video](/support/docs/video-agent/), [phone caller](/support/docs/phone-agent/) (inbound or outbound), [IVR](/support/docs/ivr-agent/), [image analyzer](/support/docs/image-analyzer/), and WhatsApp agents. You pick the type from the agent type cards when you create the agent. Chat, voice, image analyzer, and video agents are available to every organization, while IVR, phone caller, and WhatsApp agents show as locked cards with a **Request access** button until they are enabled for your organization. To test autonomous agents that take real actions through tools, APIs, and files, use [Agent Assurance](/support/docs/agent-assurance-overview/), a separate product that runs from Rook CLI.

### Connecting an Agent Without Code Changes

No changes to your agent are required. The agent needs an accessible endpoint: an HTTP API, a voice endpoint, a phone number or SIP trunk, or, for a video agent, a web URL that a person could join. There is no SDK to install, and the platform interacts with the agent through the same interface production users use.

### Voice Platforms You Can Connect for Tool Call Checks

On an inbound phone caller agent's **Integrations** tab, you can connect an agent built on ElevenLabs, Retell, Vapi, Salesforce Agentforce, Amazon Connect (Amazon Q in Connect), Cartesia Managed Agents, or Google CES. The platform imports the agent's prompt and tools and checks the tool calls it makes on each test call. Cartesia Line SDK agents are not supported. Voice agents built on Deepgram Voice Agent connect through a voice endpoint profile, and their tool calls are recorded for the scenario's **Expected Tool Calls** check. See [Phone Agent Testing](/support/docs/phone-agent/). On an IVR agent, link Amazon Connect on the **Integrations** tab, then select **Import from Amazon Connect** on the **IVR System Map** tab to build the map from a published contact flow, with no Amazon Q in Connect agent needed. After each call, **Validation Results** shows what Connect recorded for it. See [Amazon Connect for IVR agents](/support/docs/test-amazon-connect-bots/#amazon-connect-for-ivr-agents).

### Testing an Agent Behind a Firewall

Yes. Use the HyperExecute secure tunnel, and the agent does not need a public-facing URL. The tunnel establishes an encrypted connection from the testing infrastructure to your private endpoint.

### Scenarios Generated From a Requirements Document

By default, the platform sets the scenario count automatically from the complexity of your documents. To change it, choose 25, 50, 100, or 200 scenarios, or enter a custom count, when you generate them.

### How Long a Full Evaluation Takes

A typical chat or voice evaluation runs to completion in under 2 hours for most scenario volumes. Exact run time depends on the agent's response latency, the scenario count, and available concurrency.

### Testing Against a Production or Staging Agent

Running against a production agent is technically possible, but evaluating against staging is the recommended practice. To assess real production behavior, grade what production already recorded:

- **Phone caller agents:** upload production call recordings in [Post Analysis](/support/docs/phone-agent/#analyze-production-calls-post-analysis). They are scored on the same metrics as live test calls. On inbound agents, add the prompt, context, and files the recordings are graded against on the **Agent Context** page.
- **Chat agents:** create the agent in Post mode and bulk upload production transcripts as .txt or .json files. They are graded against your own requirement documents, and replies that are out of scope or break a policy, such as a refund limit, fail even when the overall score is high.
- **Salesforce Agentforce agents:** on a phone caller agent connected to Agentforce, turn on [Production Monitoring](/support/docs/test-agentforce-agents/#production-monitoring). It reads the last 24 hours of the agent's real conversations from Salesforce and checks them the same way as test calls.

To check on a schedule whether a live phone caller or IVR agent is up, run [Pulse](/support/docs/phone-agent/#pulse) scheduled health checks.

### How Phone Testing Places Real Calls

The platform places real calls. For an inbound agent, it calls the agent's actual number as a real caller would, then drives the conversation with a simulated caller. For an outbound agent, your agent calls a number the platform reserves from an outbound number pool, and the platform answers. Inbound agents reachable over a SIP trunk, rather than a phone number, can be tested over SIP. API users can follow a test call while it runs, including transfer events for scenarios with **Transfer to human agent** turned on. See [Phone Agent Testing](/support/docs/phone-agent/) and its [Live Call Events API](/support/docs/phone-agent/#live-call-events).

## Security and Data Handling

---

### Whether Your Model and Knowledge Base Leave Your Environment

No. The platform sends test inputs to your agent endpoint, the same inputs any user would send, and receives responses. The agent's internal model, knowledge base, and code do not leave your environment.

### HIPAA Compliance

TestMu AI is HIPAA-ready: its controls map to HIPAA safeguards, and its SOC 2 Type II report includes HIPAA. Ask the sales team whether a business associate agreement (BAA) can be part of your enterprise agreement. Healthcare teams should use synthetic patient data in test scenarios rather than real patient records.

### Who Can See Your Evaluation Results

Evaluation results are scoped to the project and accessible only to users with the appropriate role-based access control permissions within your organization, unless you share them. Phone caller results and performance runs can be shared through public links that open without a login. A shared performance run shows aggregate metrics only, with no recordings, transcripts, or call IDs, and turning the feature off for your organization revokes every link it has issued. Business reports exported from a share link always mask personal data, and shared chat reports hide fetched data validation values and the judge's explanation.

### On-Premises and VPC Deployment

On-premises and VPC deployment is available for enterprise contracts. Contact the enterprise sales team to evaluate fit for your environment.

## Evaluation Quality and Accuracy

---

### How Verdict Accuracy Is Backed by Evidence

Every verdict is backed by evidence, the specific conversation transcripts that drove each metric score. You can review the failing transcripts and validate whether the platform's assessment matches your own judgment. Confidence levels flag when the scenario volume is too low for a reliable verdict.

### Handling a False Positive

Review the failing scenario transcript. If the assessment does not match expert human judgment, refine the agent prompt or add custom validation criteria that define the expected behavior more precisely. Tuning the criteria to your agent's context improves accuracy over time.

### Grading Your Own Business Rules

Add custom metrics: checks you write for rules specific to your business, such as asking for a PIN before changing an address, graded alongside the built-in metrics. Chat and phone caller agents define them on the **Configs** tab, under **Custom Metrics**, and you choose whether each one counts toward the pass or fail result. See [Custom Metrics](/support/docs/agent-features-and-metrics/#custom-metrics).

### Comparing Results Across Model Versions

Yes. The dashboard shows metric score deltas between test runs and tracks trends over time, so you can confirm whether a model update improved or regressed quality. On inbound phone caller and IVR agents, **Insights** group calls into runs, with **Run** and **Compare** pickers, a pass-rate-per-run chart, and scenario cards grouped as **Broke**, **Still failing**, **Fixed**, and **Healthy**.

## Platform Capabilities

---

### Red Team Testing for Adversarial Attacks

Yes. Red Team scenarios attack your agent on purpose.

- **Chat agents:** a live adversarial attacker, not a single opening probe, runs the attack types you choose when you generate scenarios, from 14 in three groups: **Security**, **Safety & behaviour**, and **Business risk**. **All attack types** is the default. The attacker and the grader are separate, so the score is not influenced by how hard the attacker pushed. A run that cannot be judged is reported as inconclusive, not passed. See [What Chat Testing Evaluates](/support/docs/chat-agent/#what-chat-testing-evaluates).
- **Phone caller and IVR agents:** red team scenarios are generated from the agent's own prompt, which on an IVR agent is its IVR specification. The platform finds the rules the agent must follow and attacks them, prioritizing rules not yet covered, and refreshes its targets when the prompt changes. Findings appear in the Red Team view of the suite **Insights** page, each linked to its moment in the call recording. Reports use the OWASP Agentic Top 10 categories ASI03 (identity), ASI06 (made-up history), and ASI09 (fake approval or pressure) alongside the OWASP LLM Top 10, with LLM10 Unbounded Consumption added, and a radar chart shows the pass rate for each risk category. See [Red Teaming for Phone Caller and IVR Agents](/support/docs/phone-agent-red-teaming/).

### Multilingual Requirement Analysis and Multi-Language Testing

Yes. The platform supports AI-enabled multilingual requirement analysis, so teams can extract and analyze requirements from documents written in multiple languages. It generates test scenarios that account for multilingual support requirements and supports testing AI agents that handle multiple languages across interactions. Phone caller scenarios can run in languages including Japanese and Portuguese.

Key capabilities include:

- Multilingual requirement extraction and analysis from documents.
- AI-driven test scenario generation aligned with multilingual support requirements.
- Support for analyzing AI agents designed to operate across multiple languages.

### Model Governance for GenAI Systems

Yes. Model governance is supported through controlled workflows, version tracking, access controls, audit trails, and policy-aligned oversight across GenAI model lifecycles.

### NLP, Unstructured Data, and Metadata Support

Yes. The platform provides NLP, unstructured data processing, and metadata management for GenAI engineering workflows. It enables multi-modal document processing, requirement extraction, natural language understanding, and metadata traceability across formats using multiple LLMs.

Key capabilities include:

- Multi-modal document processing for text (PDF, DOCX, XLSX, TXT, MD), images (with OCR), audio (with speech-to-text), and video (with frame extraction and transcription).
- Structured requirement extraction from unstructured data, including entity extraction, business rules, integration points, and security requirements.
- NLP capabilities such as natural language understanding, conversational AI testing, intent recognition, context memory testing, and multi-turn reasoning.
- Metadata management with document and file metadata extraction, requirement relationship mapping, source requirement ID traceability, and cross-document linkage.
- Unstructured data processing including OCR for images, speech-to-text for audio, video frame analysis, and semantic understanding across formats.

### Out-of-the-Box Data Source Connectors

The platform provides three native out-of-the-box connectors and supports additional integrations through third-party services and secure tunnel infrastructure. This enables secure access to both public and private data sources.

The three native connectors are:

- **GitHub** for repository content extraction, README retrieval, and file access, including private repositories via secure tunnels.
- **JIRA** for ticket retrieval, project information access, and issue tracking, including private JIRA instances via secure tunnels.
- **Confluence** for page content import, documentation retrieval, and knowledge base integration, including private Confluence instances via secure tunnels.

For phone caller agents, you can also import up to five Jira tickets into the agent prompt, each shown as its own tab.

## Related TestMu AI Guides

---

- See how to [run your first evaluation from the dashboard](/support/docs/testing-your-first-ai-agent/).
- See how the platform [runs an evaluation end to end](/support/docs/architecture-and-how-evaluation-works/).
