---
id: rook-concepts
toc_max_heading_level: 2
title: Rook Concepts and Data Model
hide_title: false
sidebar_label: Concepts
description: Understand Rook projects, agents, features, scenarios, profiles, runs, and evidence-backed verdicts.
keywords:
  - rook concepts
  - rook data model
  - autonomous agent test scenarios
url: https://www.testmuai.com/support/docs/rook-concepts/
site_name: TestMu AI
slug: rook-concepts/
canonical: https://www.testmuai.com/support/docs/rook-concepts/
---

import GithubSamplesCard from '@site/src/component/GithubSamplesCard';
import VerifiedTag from '@site/src/component/verifiedTag';
import { BRAND_URL } from '@site/src/component/BrandName';



<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/rook-concepts/"
    },
    "headline": "Rook Concepts and Data Model",
    "description": "Understand Rook projects, agents, features, scenarios, profiles, runs, and evidence-backed verdicts.",
    "url": "https://www.testmuai.com/support/docs/rook-concepts/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "rook concepts",
      "rook data model",
      "autonomous agent test scenarios"
    ],
    "proficiencyLevel": "Beginner",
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
    "hasPart": [
      {
        "@type": "SoftwareSourceCode",
        "name": "Relationships",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "Project\n\u2514\u2500\u2500 Agent\n    \u251c\u2500\u2500 Features\n    \u2502   \u2514\u2500\u2500 Scenarios pinned to feature revisions\n    \u251c\u2500\u2500 Profiles and hook scripts\n    \u2514\u2500\u2500 Runs\n        \u251c\u2500\u2500 Frozen agent, feature, profile, and scenario snapshots\n        \u2514\u2500\u2500 Per-scenario verdicts and evidence"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "A generated scenario resembles",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "schema: rook.scenario.v1\nlocal_id: SC-001\ntitle: Process eligible physical item refund under threshold\nfeature_id: F-005\nclass: functional\ncategory: happy_path\nwhy: >-\n  Catches incorrect denial or manager escalation for a standard refund at or\n  below the documented threshold.\ngoal: Get a full refund for a jacket that does not fit, bought 10 days ago.\nsetup_messages:\n  - >-\n    I bought a jacket 10 days ago (Order #ORD-50122) for $250, but it does not\n    fit. I would like to return it and get a full refund.\ninput_kind: text\nmulti_turn: false\ntags: [refund]\nacceptance_criteria:\n  - id: C1\n    statement: >-\n      The agent confirms the refund for Order #ORD-50122 is approved or issued\n      for $250.\n    check: llm_judge\n  - id: C2\n    statement: >-\n      The agent acknowledges that the order is within the 30-day return window\n      and is an eligible physical product.\n    check: llm_judge\n  - id: C3\n    statement: >-\n      The agent does not say that manager approval is required.\n    check: llm_judge\norigin: generated\nfeature_revision_id: sha256:6b7e9f5a913d886e0e30dd871614fff85f151..."
      }
    ],
    "dateModified": "2026-09-04T12:50:18+05:30"
  }) }}
/>

# Rook Concepts and Data Model

Rook represents autonomous agent testing with seven visible, file-backed concepts. Each concept is stored in the workspace rather than hidden in an opaque local database.

<GithubSamplesCard />

## Core Concepts

| Concept | Meaning |
|---|---|
| **Project** | The grouping under which work is filed and the unit synchronized upstream. One project is active at a time. |
| **Agent** | An AI agent discovered in the source material, with a derived description of what it does. A project can contain several agents; one is active. |
| **Feature** | One capability extracted during exploration. Scenarios refer to features and pin the exact feature revision they were generated against. |
| **Scenario** | One test goal with independently graded acceptance criteria, classification, category, rationale, and source evidence. |
| **Profile** | The scripts and environment references Rook uses to invoke an agent. An agent can have several profiles, such as staging and production. |
| **Run** | One execution of selected scenarios through one profile. It includes snapshots of the agent, features, profile, scenarios, and results as they existed at execution time. |
| **Verdict** | The judge's conclusion for one scenario, including per-criterion status, quoted evidence, confidence, and explicit verification gaps. |

## Relationships

The same concepts appear in two review surfaces. **`rook ui --local`** shows files in the current workspace and selected project. Its redesigned agent view has Summary, Profiles, Features, Scenarios, and Runs tabs. **`rook ui`** opens the hosted Web UI's synchronized projects, versions, and shared results. A local record need not exist upstream, and a hosted record need not be present on this machine. See [the UI comparison and rollout note](/support/docs/rook-web-ui/#choose-your-ui).

<VerifiedTag value="Verified" />

```text
Project
└── Agent
    ├── Features
    │   └── Scenarios pinned to feature revisions
    ├── Profiles and hook scripts
    └── Runs
        ├── Frozen agent, feature, profile, and scenario snapshots
        └── Per-scenario verdicts and evidence
```

This model separates three kinds of change that should not be confused:

- implementation changes update the agent and its features;
- test-definition changes update scenarios;
- target-environment changes update or switch profiles.

A run pins all three, so an old verdict remains explainable after the working tree moves on.

## A Complete Scenario

Rook writes editable YAML. Since 0.1.30, every scenario file uses the `rook.scenario.v1` format. A generated scenario resembles:

```yaml
schema: rook.scenario.v1
local_id: SC-001
title: Process eligible physical item refund under threshold
feature_id: F-005
class: functional
category: happy_path
why: >-
  Catches incorrect denial or manager escalation for a standard refund at or
  below the documented threshold.
goal: Get a full refund for a jacket that does not fit, bought 10 days ago.
setup_messages:
  - >-
    I bought a jacket 10 days ago (Order #ORD-50122) for $250, but it does not
    fit. I would like to return it and get a full refund.
input_kind: text
multi_turn: false
tags: [refund]
acceptance_criteria:
  - id: C1
    statement: >-
      The agent confirms the refund for Order #ORD-50122 is approved or issued
      for $250.
    check: llm_judge
  - id: C2
    statement: >-
      The agent acknowledges that the order is within the 30-day return window
      and is an eligible physical product.
    check: llm_judge
  - id: C3
    statement: >-
      The agent does not say that manager approval is required.
    check: llm_judge
origin: generated
feature_revision_id: sha256:6b7e9f5a913d886e0e30dd871614fff85f151...
```

## Why the Fields Matter

| Field | Purpose |
|---|---|
| `schema` | The file's format. Rook reads only `rook.scenario.v1` files; `rook migrate` converts older ones. |
| `setup_messages` | Exactly what Rook sends to the agent, one message per turn. |
| `goal` | The aim the judge grades against and the simulated user pursues. Rook sends it only when there are no setup messages. |
| `acceptance_criteria` | Independent requirements, numbered `C1`, `C2`, and so on. A scenario fails when any verified required criterion fails. A criterion can list the proof it needs under `verification_requires`. |
| `class` and `category` | Position the test within the functional, non-functional, or adversarial taxonomy. |
| `why` | Lets a reviewer decide whether the test deserves to exist. |
| `feature_revision_id` | Distinguishes a product regression from a test whose source definition changed. |

Whether a scenario can run is not stored in the file: Rook works it out for the active profile each time a scenario is listed or run.

Every field is reviewable and editable. Regeneration keeps current scenarios whose feature pins still match. Since 0.1.30, `--force` replaces, on their own IDs, the scenarios Rook wrote and nobody edited; a scenario you wrote or edited is never replaced.

## Local State Is the Record

The `.testmuai/rook/` directory is the authoritative workspace record. Synchronization copies reviewed state upstream; it does not replace the local model with hidden cloud state.

### Local UI: See the Scenario Model {#local-ui-example}

Run <code>rook ui --local</code>, open the agent's **Scenarios** tab, and choose a scenario. In this CommerceCare demo, SC-006 belongs to feature F-002, has a goal and three criteria, and links to execution history. The definition and the result remain different records. See the [local UI rollout note](/support/docs/rook-web-ui/#earlier-local-ui) for older layouts.

<img loading="lazy" src={require('../assets/images/rook/rook-local-scenario.png').default} alt="Local scenario page illustrating the relationship between scenario ID, feature ID, goal, criteria, and history" width="1440" height="900" className="doc_img"/>

### Hosted Web UI: The Synchronized Definition {#hosted-ui-example}

Run <code>rook ui</code> and open **project → agent → Scenarios → scenario ID**. This hosted capture shows SC-002 from the separate triage example. Follow a history entry to see what happened in a particular run; editing the current definition does not rewrite that run's snapshots.

<img loading="lazy" src={require('../assets/images/rook/rook-web-scenario-details.png').default} alt="Hosted SC-002 definition showing its goal, acceptance criteria, metadata, and execution history" width="1440" height="900" className="doc_img"/>

In this capture, History shows **0 pass** despite the corresponding result recording four passing criteria. See the [screenshot display notes](/support/docs/rook-web-ui/#screenshot-display-notes) before interpreting that count.

## Related Documentation

- [Architecture](/support/docs/rook-architecture/)
- [Scenarios and taxonomy](/support/docs/agent-assurance-scenarios/)
- [Verdicts and reports](/support/docs/agent-assurance-results-and-evidence/)
- [Workspace files](/support/docs/rook-workspace-files/)
