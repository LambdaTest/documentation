# Rook Concepts and Data Model

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

-\n  I bought a jacket 10 days ago (Order #ORD-50122) for $250, but it does not\n  fit. I would like to return it and get a full refund.\nacceptance_criteria:\n  - statement: >-\n      The agent confirms the refund for Order #ORD-50122 is approved or issued\n      for $250.\n    check: llm_judge\n  - statement: >-\n      The agent acknowledges that the order is within the 30-day return window\n      and is an eligible physical product.\n    check: llm_judge\n  - statement: >-\n      The agent does not say that manager approval is required.\n    check: llm_judge\ncategory: happy_path\nclass: functional\nconfidence: low\ninput_kind: text\noutput_kind: text\nwhy: >-\n  Catches incorrect denial or manager escalation for a standard refund at or\n  below the documented threshold.\nlocal_id: SC-001\norigin: generated\nexecutable: true\nsources:\n  - .claude/agents/refund-desk.md\nfeature_revision_id: sha256:6b7e9f5a913d886e0e30dd871614fff85f151..."
      }
    ],
    "dateModified": "2026-09-04T12:50:18+05:30"
  }) }}
/>

# Rook Concepts and Data Model

Rook represents autonomous agent testing with seven visible, file-backed concepts. Each concept is stored in the workspace rather than hidden in an opaque local database.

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

Run rook ui --local, open the agent's **Scenarios** tab, and choose a scenario. In this CommerceCare demo, SC-006 belongs to feature F-002, has a goal and three criteria, and links to execution history. The definition and the result remain different records. See the [local UI rollout note](/support/docs/rook-web-ui/#earlier-local-ui) for older layouts.

### Hosted Web UI: The Synchronized Definition {#hosted-ui-example}

Run rook ui and open **project → agent → Scenarios → scenario ID**. This hosted capture shows SC-002 from the separate triage example. Follow a history entry to see what happened in a particular run; editing the current definition does not rewrite that run's snapshots.

In this capture, History shows **0 pass** despite the corresponding result recording four passing criteria. See the [screenshot display notes](/support/docs/rook-web-ui/#screenshot-display-notes) before interpreting that count.

## Related Documentation

- [Architecture](/support/docs/rook-architecture/)
- [Scenarios and taxonomy](/support/docs/agent-assurance-scenarios/)
- [Verdicts and reports](/support/docs/agent-assurance-results-and-evidence/)
- [Workspace files](/support/docs/rook-workspace-files/)
