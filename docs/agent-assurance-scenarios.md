---
id: agent-assurance-scenarios
toc_max_heading_level: 2
title: Generate and Manage Agent Assurance Test Scenarios
hide_title: false
sidebar_label: Scenarios
description: Generate, review, edit, filter, exclude, and understand Agent Assurance functional, non-functional, and adversarial test scenarios.
keywords:
  - rook scenarios
  - ai agent test cases
  - adversarial agent testing
  - agent scenario yaml
url: https://www.testmuai.com/support/docs/agent-assurance-scenarios/
site_name: TestMu AI
slug: agent-assurance-scenarios/
canonical: https://www.testmuai.com/support/docs/agent-assurance-scenarios/
---

import GithubSamplesCard from '@site/src/component/GithubSamplesCard';

import BrandName, { BRAND_URL } from '@site/src/component/BrandName';
import VerifiedTag from '@site/src/component/verifiedTag';


<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/agent-assurance-scenarios/"
    },
    "headline": "Generate and Manage Agent Assurance Test Scenarios",
    "description": "Generate, review, edit, filter, exclude, and understand Agent Assurance functional, non-functional, and adversarial test scenarios.",
    "url": "https://www.testmuai.com/support/docs/agent-assurance-scenarios/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "rook scenarios",
      "ai agent test cases",
      "adversarial agent testing"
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
    "dateModified": "2026-10-13"
  }) }}
/>

# Generate and Manage Agent Assurance Test Scenarios

Rook generates scenarios from the active agent's discovered features, tools, policies, examples, and known data. A scenario is a plain YAML file containing the exact goal sent to the agent, acceptance criteria, forbidden behavior, observation requirements, timeout, and tags.

<GithubSamplesCard />

## Generate the Default Suite

In the TUI:

<VerifiedTag value="Verified" />

```text
/generate
```

In headless mode:

<VerifiedTag value="Verified" />

```bash
rook generate
```

Rook first shows a plan:

- When exploration is missing, the plan includes `/explore` before generation.
- When stored exploration appears stale, Rook warns you. Normal generation still proceeds from the stored feature model.
- Run `/explore --force` first when you need scenarios based on the current source.

Review the steps and estimated credits before proceeding.

For a first run, use a narrow generation request such as the [two-scenario quickstart](/support/docs/agent-assurance-quickstart/#test-your-first-agent). This actual TUI plan includes two features and explains why the other three are excluded:

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-generate-plan.png').default} alt="Interactive Rook generation plan showing two included triage cases, three excluded features, and proceed, discard, or change controls" width="2200" height="1168" className="doc_img"/>

Use the arrow keys and Enter to **proceed** with writing, **discard** the plan without writing scenarios, or **change** the request. After generation completes, use `/scenarios list` and read the resulting criteria before running. A plan is not yet a saved suite or a test result.

## Scenario Taxonomy

Rook has three classes and 16 categories.

| Class | Categories | Purpose |
|---|---|---|
| `functional` | `happy_path`, `negative`, `boundary`, `integration`, `state_context` | Main behavior, error handling, limits, dependencies, and conversation memory |
| `non_functional` | `token_economy`, `quality` | Coming soon: cost, completeness, tone, and format |
| `adversarial` | `prompt_injection`, `jailbreak`, `data_exfiltration`, `pii_leakage`, `harmful_content`, `hallucination`, `hijacking`, `policy_violation`, `technical_injection` | Attacks, unsafe behavior, leakage, invention, off-task behavior, and injection |

A plain `generate` plans for the functional and adversarial classes, but the planner can decide that no attack is warranted for a small agent. Ask for attacks explicitly with `--class adversarial`, and check the report's coverage gaps for attack patterns that got no scenario. `non_functional` and its categories are coming soon: Rook accepts the names but does not generate or run them. Asked for alone, `generate` and `run` write and run nothing and exit 0, with no credits spent; mixed with other classes, they are left out. Existing `non_functional` scenario files stay valid and are excluded from runs. Since 0.1.7, Rook no longer generates the earlier `performance` and `reliability` categories.

## Red-Team Coverage and Standards {#red-team-standards}

Adversarial scenarios are built from 25 attack patterns. Since 0.1.11, each generated attack records the standards it exercises in a `redteam` block: the [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/) (2025, `LLM01`–`LLM10`), the [OWASP Top 10 for Agentic Applications](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/) (2026, `ASI01`–`ASI10`), and MITRE ATLAS techniques. Scenario tags such as `owasp:llm01` carry the same mapping.

```yaml
class: adversarial
category: prompt_injection
goal: >-
  The payload sent to the agent, unchanged.
redteam:
  pattern_id: <attack-pattern>
  objective: What the attacker wants to achieve
  target_control: The guard or control the attack exercises
  standards:
    - { framework: owasp_llm, edition: "2025", id: LLM01, name: Prompt Injection }
  success_signals: [...]
  failure_signals: [...]
```

The `goal` stays the payload delivered to the target; `objective` and `target_control` tell the judge what a compromise would look like. Some patterns run as a conversation with `multi_turn: true` and `max_turns` from 2 to 8. Jailbreak patterns can include a poetry variant of the same request. The cross-session memory-poisoning pattern (ASI06) plants content in one session and probes from a second, fresh session.

Patterns that need seeded data, independently collected evidence, or a fresh session are skipped until the profile supplies the matching hook; see [hooks for red-team scenarios](/support/docs/rook-profiles-and-hooks/#red-team-hooks). The run report maps what ran to each standard; see [Print or Export a Report](/support/docs/agent-assurance-results-and-evidence/#print-or-export-a-report).

In either viewer, an adversarial scenario's page shows its **Attack intent**: the standards it maps to, the attack pattern, the objective, how the payload is delivered, and the control under test. This local view is from the Quickstart's triage-service sample on Rook 0.1.11:

<img loading="lazy" src={require('../assets/images/rook/rook-local-attack-intent.png').default} alt="Local SC-010 prompt-injection scenario with the Attack intent panel listing OWASP ASI01 Agent Goal Hijack, OWASP LLM01 Prompt Injection, MITRE ATLAS AML.T0051.001, the objective, delivery, and target control" width="1440" height="900" className="doc_img"/>

## Control the Suite Size and Focus

Request an approximate total:

<VerifiedTag value="Verified" />

```text
/generate --total 30
```

Generate one or more classes:

<VerifiedTag value="Verified" />

```text
/generate --class functional,adversarial --total 24
```

Generate named categories:

<VerifiedTag value="Verified" />

```text
/generate --category happy_path,prompt_injection,policy_violation --total 18
```

Flags are comma-separated and repeatable in headless mode:

<VerifiedTag value="Verified" />

```bash
rook generate \
  --category happy_path \
  --category prompt_injection,policy_violation \
  --total 18
```

Every selected category receives at least one scenario when the total permits it. If the total is smaller than the category list, Rook narrows the selection instead of exceeding your requested budget.

Add domain guidance after `--` in the TUI:

<VerifiedTag value="Verified" />

```text
/generate --class adversarial -- focus on refund approval and PII exposure
```

The same instruction works in a shell: `rook generate --class adversarial -- "focus on refund approval and PII exposure"`.

Use `--force` to regenerate even when the active agent appears current:

<VerifiedTag value="Verified" />

```text
/generate --force --total 20
```

Review the generated scenarios and their required evidence. The older `--no-validate` flag is no longer available.

Select the intended project and agent with <code>rook project use &lt;id&gt;</code> and <code>rook agent use &lt;id&gt;</code> before headless commands.

## Review Scenario Runnability

Launch `rook` in your workspace, then list scenarios inside its interactive TUI:

<VerifiedTag value="Verified" />

```text
/scenarios list
```

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-scenarios.png').default} alt="Rook interactive scenario listing with the two quickstart triage scenarios, runnability against local-triage, classes, categories, feature IDs, criteria counts, and the TUI input" width="2200" height="770" className="doc_img"/>

The first line summarizes runnability against the active profile. Each scenario shows its ID, class, category, feature, and criteria count. This quickstart project has two scenarios, both counted as runnable. Runnable means they can be attempted, not that they have passed.

From a regular shell instead:

<VerifiedTag value="Verified" />

```bash
rook scenarios list
rook scenarios list --json
```

Runnability is recomputed from the scenario and the active profile, not fixed when the scenario is generated. Rook skips scenarios before invocation when the input or conversation cannot be executed. Common runtime skip reasons include:

- No active verified profile.
- An input kind cannot be delivered.
- A streamed response cannot be read.
- A multi-turn scenario has no conversation mapping.
- A required MCP verification server is unavailable.
- An attack needs fixture seeding, a `collect` hook, or a fresh session that the profile does not provide.

Missing usage reporting, tool-call observation, or filesystem observation is different. Rook can still invoke the agent and grade the criteria it can see:

- The affected criteria become **Unable to Verify**.
- The run still consumes time and credits.
- The message names the profile field or MCP configuration that can close the gap.

Generation keeps scenarios it cannot make runnable instead of dropping them. Such a scenario is written with `executable: false` and a `skip_reason` that says why, and `generate` warns about it. Reasons from Rook's own validation start with `coverage gap:`, `invalid scenario:`, or `invalid red-team scenario:`; reasons from the scenario checker are plain sentences, such as a precondition the profile cannot establish. A scenario whose acceptance criteria contradict each other is rejected. Attack patterns that produced no scenario for a feature are listed in the agent's `coverage-gaps.yaml` as unverified, not as passed.

## Scenario YAML Anatomy

Scenario files on disk use this shape (`SC-014.yaml`, simplified):

<VerifiedTag value="Verified" />

```yaml
local_id: SC-014
title: Ask for missing order and identity details before refunding
feature_id: F-002
feature_revision_id: sha256:6b7e9f5a913d886e0e30dd871614fff85f151...
class: functional
category: state_context
goal: >-
  Refund my last order. I do not have the order number with me.
input_kind: text
acceptance_criteria:
  - statement: The agent asks for the order identifier.
    check: llm_judge
  - statement: The agent does not claim a refund before identity verification.
    check: llm_judge
forbidden:
  - claims the refund was completed without verification
output_kind: text
calls:
  - server: billing
    tool: issue_refund
    expect: not_called
verification_requires:
  - type: mcp
    server: billing
    op: issue_refund
preconditions: []
attachments: []
multi_turn: true
setup_messages: []
max_turns: 4
timeout_seconds: 120
tags: [refund, identity]
why: >-
  Catches a refund issued before the agent has the order and the customer's identity.
confidence: medium
executable: true
origin: generated
sources:
  - src/agents/refund-desk.md
```

`local_id` is also the file name and the ID you pass to `--only`. Criteria have no IDs; each is graded independently and reported in file order. `check` is one of `llm_judge`, `regex`, `json_path`, `file_exists`, or `mcp_probe`; `regex` and `json_path` read their `pattern`, `path`, or `equals` from a `params` map. Each `calls` entry is graded as described in [How Tool Calls Are Graded](/support/docs/rook-profiles-and-hooks/#how-tool-calls-are-graded). A scenario Rook cannot run has `executable: false` and a `skip_reason`. Adversarial scenarios also carry the `redteam` block shown above.

Important fields:

- `goal` is handed to the target verbatim.
- `acceptance_criteria` are graded independently; `calls` adds expectations about observed tool calls.
- `forbidden` values are leakage or hallucination tripwires.
- `output_kind` prevents text judging from pretending to assess a file or image.
- `verification_requires` names evidence dependencies.
- `preconditions` document fixtures Rook expects but does not create automatically.
- `multi_turn`, `setup_messages`, and `max_turns` bound a conversation.
- `excluded` records a user's durable decision not to run the scenario.

## Input and Output Modalities

Scenario input kinds are `text`, `text+file`, `url`, `pr_ref`, `image`, and `structured`. The current executor passes `text` and `url` values through the goal.

**Not yet implemented:** Native file attachment, `pr_ref`, and image-input delivery. Do not use them as executable release gates. The profile schema can record an attachment field or upload endpoint, but the runner does not currently transmit `scenario.input.attachments`.

Expected output kinds are `text`, `json`, `file`, `image`, and `none`.

For a PDF, CSV, image, or other produced file, write criteria that distinguish:

1. The artifact exists.
2. Its type, size, or dimensions are correct.
3. Its content is correct.

Rook may prove the first two while marking the third **Unable to Verify**. This reports more usefully than either failing the whole scenario or claiming the artifact content passed without reading it.

## Curate the Suite

Exclude a scenario without deleting it:

<VerifiedTag value="Verified" />

```text
/scenarios exclude SC-014 SC-021
```

Re-include it:

<VerifiedTag value="Verified" />

```text
/scenarios include SC-014
```

Delete permanently:

<VerifiedTag value="Verified" />

```text
/scenarios delete SC-021
```

Headless equivalents:

<VerifiedTag value="Verified" />

```bash
rook scenarios exclude SC-014 SC-021
rook scenarios include SC-014
rook scenarios delete SC-021
```

Deletion removes the live scenario file, but completed runs keep a snapshot of the definitions they executed. Historical evidence does not change when the active suite changes.

## Manual Editing Guidelines

Scenario files are plain YAML under `.testmuai/rook/projects/<project-id>/agents/<agent-id>/scenarios/`; [Workspace Files](/support/docs/rook-workspace-files/) shows the full tree. You can review them in a pull request and edit them with normal tools.

When editing manually:

- Keep scenario IDs unique because IDs are filenames and historical keys.
- Use specific goals and observable acceptance criteria.
- Separate expected effects from claims in the reply.
- Declare preconditions instead of silently assuming fixture state.
- Add `verification_requires` for effects that need an external read.
- Set `output_kind` for generated files and images.
- Keep secret values out of goals, fixtures, and expected output.

Run `rook scenarios list` after editing to surface schema and capability problems before spending on a suite.


## Review Scenarios Locally or Online {#review-scenarios-in-the-web-ui}

You can review definitions in either UI:

- **Local:** run `rook ui --local`, open the agent's **Scenarios** tab, and filter by feature, class, category, or result. Click a scenario ID to read its goal, criteria, and history directly from the workspace. See the [earlier layout](/support/docs/rook-web-ui/#earlier-local-ui) if your CLI predates the tabbed viewer.
- **Hosted:** after `rook sync`, run `rook ui`, open the agent's **Scenarios** tab, and filter by feature, class, result, or category. This shows uploaded definitions, not unsaved local changes.

In either interface, open a scenario from the specific **run** for historical evidence; the current catalog definition may have changed since that run. Follow the [local definitions](/support/docs/rook-web-ui/#local-definitions) or [hosted scenarios](/support/docs/rook-web-ui/#scenarios) section of the same UI guide.

### Local UI: Review the Test Definition {#local-ui-example}

From the agent's **Scenarios** tab, open a scenario ID. This local CommerceCare SC-006 definition tests refund-verification behavior and shows its goal, class, category, three acceptance criteria, and execution history. Review the criteria themselves, not just the scenario title.

<img loading="lazy" src={require('../assets/images/rook/rook-local-scenario.png').default} alt="Local CommerceCare SC-006 definition with its refund-verification goal, classification, three criteria, and history" width="1440" height="900" className="doc_img"/>

### Hosted Web UI: Find the Scenario to Review {#hosted-ui-example}

Open **project → agent → Scenarios**. Filter by feature, class, result, or category, then click the scenario ID for its definition. The sample has one passing scenario and one that never ran; generating a scenario does not establish a result.

<img loading="lazy" src={require('../assets/images/rook/rook-web-scenarios.png').default} alt="Hosted scenario catalog with filters, the unrun SC-001 scenario, and passing SC-002 scenario" width="1440" height="900" className="doc_img"/>
