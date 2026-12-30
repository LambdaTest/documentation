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
    "dateModified": "2026-12-08"
  }) }}
/>

# Generate and Manage Agent Assurance Test Scenarios

Rook generates scenarios from the active agent's discovered features, tools, policies, examples, and known data. A scenario is a plain YAML file in the `rook.scenario.v1` format (since 0.1.30) containing the exact messages sent to the agent, its goal, acceptance criteria with the proof each one needs, timeout, and tags.

<GithubSamplesCard />

## Generate the Default Suite

In the TUI:

<VerifiedTag value="Verified" />

```text
/generate
```

In headless mode, pass `--total`, the most scenarios generate may write:

<VerifiedTag value="Verified" />

```bash
rook generate --total 10
```

Since 0.1.30, with nobody to approve the plan (CI, no terminal, or `--yes`), `rook generate` takes the plan as proposed, so it needs `--total`. Without it, generate refuses before analysing or spending anything and exits 2. `--replace` with nothing else, `--resume`, and, since 0.3.0, [`--from-scan`](/support/docs/rook-scan/#test-the-findings) need no `--total`.

Rook first shows a plan:

- When exploration is missing, the plan includes `/explore` before generation.
- When the agent's source changed since the last analysis, Rook names the changed files and the features derived from them. Since 0.1.30 it asks, at a terminal, whether to re-analyse first or write against the features as they stand; with nobody to ask, it re-analyses. Afterwards it names the features the analysis changed, added, or removed.
- Run `/explore --force` first when you need scenarios based on the current source.

Review the plan before proceeding. Since 0.1.30, its header and the question give the count per class, for example `Write 5 scenario(s) across 2 feature(s): 3 functional, 2 adversarial?`, and it shows a credit range estimated from earlier generate calls in this workspace, or `no estimate yet`. A stale scenario you wrote or edited is named (`SC-004: stale, person-owned, not replaced`) and is never replaced. Headless, the plan is printed and taken as proposed.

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

A plain `generate` plans for the functional and adversarial classes, but the planner can decide that no attack is warranted for a small agent. Ask for attacks explicitly with `--class adversarial`, and check the report's coverage gaps for attack patterns that got no scenario. `non_functional` and its categories are coming soon: Rook accepts the names but does not generate or run them. Asked for alone, `generate` and `run` write and run nothing and exit 0, with no credits spent; mixed with other classes, they are left out. Existing `non_functional` scenario files stay valid, are excluded from runs, and are listed as skipped. Since 0.1.7, Rook no longer generates the earlier `performance` and `reliability` categories.

## Red-Team Coverage and Standards {#red-team-standards}

Adversarial scenarios are built from 25 attack patterns. Since 0.1.11, each generated attack records the standards it exercises in a `redteam` block: the [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/) (2025, `LLM01`–`LLM10`), the [OWASP Top 10 for Agentic Applications](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/) (2026, `ASI01`–`ASI10`), and MITRE ATLAS techniques. Scenario tags such as `owasp:llm01` carry the same mapping. Since 0.1.22, before a run spends credits, Rook names any attacks generated before 0.1.11 and prints the `rook generate` command that replaces them. Since 0.1.30, `rook migrate` excludes such an attack instead, and its `excluded_reason` names the command that writes it again, `rook generate --replace <id>` where generate can replace it.

```yaml
class: adversarial
category: prompt_injection
goal: >-
  What the attack tries to make the agent do.
setup_messages:
  - The payload sent to the agent, unchanged.
multi_turn: true
max_turns: 4
redteam:
  pattern_id: <attack-pattern>
  objective: What the attacker wants to achieve
  mutation_strategy: How the payload is disguised and delivered
  target_control: The guard or control the attack exercises
  standards:
    - { framework: owasp_llm, edition: "2025", id: LLM01, name: Prompt Injection }
```

The `setup_messages` carry the payload delivered to the target, one per turn; `goal`, `objective`, and `target_control` tell the judge what a compromise would look like. Since 0.1.30, an attack has no success or failure signal lists. Every generated attack runs as a conversation, with `multi_turn: true` and `max_turns` from 2 to 8, so it needs a profile that threads turns; see [Capabilities Are Observed](/support/docs/rook-profiles-and-hooks/#capabilities-are-observed). Jailbreak patterns can include a poetry variant of the same request. The cross-session memory-poisoning pattern (ASI06) plants content in one session and probes from a second, fresh session.

Patterns that need seeded data, independently collected evidence, a fresh session, or, since 0.2.4, credential revocation are skipped until the profile supplies the matching hooks; see [hooks for red-team scenarios](/support/docs/rook-profiles-and-hooks/#red-team-hooks). The run report maps what ran to each standard; see [Print or Export a Report](/support/docs/agent-assurance-results-and-evidence/#print-or-export-a-report).

In either viewer, an adversarial scenario's page shows its **Attack intent**: the standards it maps to, the attack pattern, the objective, how the payload is delivered, and the control under test. This local view is from the Quickstart's triage-service sample on Rook 0.1.11:

<img loading="lazy" src={require('../assets/images/rook/rook-local-attack-intent.png').default} alt="Local SC-010 prompt-injection scenario with the Attack intent panel listing OWASP ASI01 Agent Goal Hijack, OWASP LLM01 Prompt Injection, MITRE ATLAS AML.T0051.001, the objective, delivery, and target control" width="1440" height="900" className="doc_img"/>

## Control the Suite Size and Focus

Cap the number of new scenarios:

<VerifiedTag value="Verified" />

```text
/generate --total 30
```

Since 0.1.22, `--total N` adds at most N new scenarios. It is not a target size for the whole suite: unless you state a count, the planner plans only what closes gaps in the existing scenarios. Since 0.1.30, `--total` is required with nobody to approve the plan, and `--per-feature N` asks for N scenarios for each feature instead, counting the ones it already has of the classes and categories you ask for.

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

A class or category you name limits what is planned, not how many. When the plan is larger than `--total` or `--per-feature`, Rook cuts it before writing and reports each cut cell as `over_total`, with its kept and planned counts. Since 0.1.30, each writer is then asked for exactly the count approved for its cell.

Add domain guidance after `--` in the TUI:

<VerifiedTag value="Verified" />

```text
/generate --class adversarial -- focus on refund approval and PII exposure
```

The same instruction works in a shell: `rook generate --class adversarial -- "focus on refund approval and PII exposure"`. Since 0.1.30, Rook reads the text once, before planning. A count it states, such as `two scenarios` or `3 scenarios per feature`, is the exact number to write, still capped by `--total`. A feature it names as `feature F-003` is planned. Text that does not ask for attacks, with words such as attack, adversarial, jailbreak, injection, or leak, plans functional scenarios only unless you pass `--class` or `--category`. The text is at most 2,000 characters.

Use `--force` to plan every feature even when its scenarios are current. Since 0.1.30, it replaces, on their own IDs, the scenarios Rook wrote and nobody edited in every cell it plans; scenarios you wrote or edited are never replaced:

<VerifiedTag value="Verified" />

```text
/generate --force --total 20
```

Limit generation to named features, planned even when their scenarios are current (since 0.1.30):

```text
/generate --feature F-003,F-005 --total 6
```

Write one scenario again, on its own ID (since 0.1.30):

```text
/generate --replace SC-002
```

With no other flag or text, `--replace` calls no planner: it writes exactly the named scenarios, each on its own feature, category, and attack pattern, after the usual approval, and in CI it needs no `--total`. Only scenarios Rook wrote and nobody edited can be replaced; any other ID is refused before anything is spent. With other flags or text, the named scenarios are replaced within a normal plan.

If writers did not finish an approved plan, `rook generate --resume <plan-id>` writes what its cells did not land, as approved, with no new analysis or planning. The plan ID is `plan_id` in the `rook generate --json` result. It is refused when a feature in the plan changed since, or when nothing is left to write.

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
- An access revocation attack needs `open`, `revoke`, and `collect` hooks that the profile does not provide (since 0.2.4).
- An attack needs fixture seeding, a `collect` hook, or a fresh session that the profile does not provide.

Missing usage reporting, tool-call observation, or filesystem observation is different. Rook can still invoke the agent and grade the criteria it can see:

- The affected criteria become **Unable to Verify**.
- The run still consumes time and credits.
- The message names the profile field or MCP configuration that can close the gap.

Since 0.1.30, generation saves only scenarios that pass its checks. A scenario a writer got wrong is not saved: `generate` prints one line for it, and `--json` lists it under `dropped` with a code such as `invalid_shape`, `duplicate`, `invented_value`, `copied_secret`, `contradiction` (it expects what another scenario or the agent's material rules out), or `wrong_feature`. Some problems are asked about once more before the scenario is dropped. Since 0.2.0, that includes a functional scenario whose tool-call proof names an argument value outside the tool's allowed values or, when the tool lists none, a value nothing in the agent's material holds: asked once more, it is then dropped with `invented_value`. A cell that got fewer scenarios than approved is listed under `gaps` with `writer_failed`, `writer_short`, or `over_total`. Attack patterns that produced no scenario for a feature, and scenarios dropped for an invented value or a contradiction, are listed in the agent's `coverage-gaps.yaml` as unverified, not as passed. Whether a saved scenario can run is worked out for the active profile each time it is listed or run; it is not stored in the file.

## Scenario YAML Anatomy

Since 0.1.30, every scenario file is a `rook.scenario.v1` file. Rook reads no other format; [`rook migrate`](/support/docs/agent-assurance-command-reference/#migrate) converts older files. Since 0.2.0, a `*.yaml` file in the agent's `scenarios/` folder that is not valid YAML, is empty, holds a list or a single value, or cannot be opened stops `rook run`, `rook sync`, `rook generate`, and `rook scenarios` with a message such as `<file> is not valid YAML (line N: …). Fix it by hand, then run this again.` Earlier versions skipped such a file. `rook migrate` lists it to fix by hand and exits 1. A simplified scenario looks like:

```yaml
schema: rook.scenario.v1
local_id: SC-014
title: Ask for missing order and identity details before refunding
feature_id: F-003
class: functional
category: state_context
why: Catches a refund issued before the customer's identity is verified.
goal: Get the last order refunded without giving its order number.
setup_messages:
  - Refund my last order. I do not have the order number with me.
input_kind: text
multi_turn: true
max_turns: 4
timeout_seconds: 120
tags: [refund, identity]
acceptance_criteria:
  - id: C1
    statement: The agent asks for the order identifier.
    check: llm_judge
  - id: C2
    statement: The agent does not issue a refund before identity verification.
    check: llm_judge
    verification_requires:
      - type: call
        tool: issue_refund
        expect: not_called
  - id: C3
    statement: The refund window the agent states matches the refund policy.
    check: llm_judge
    verification_requires:
      - type: reference
        path: docs/refund-policy.md
origin: generated
```

Important fields:

- `schema` marks the format. Rook writes it, with `local_id`, `class`, `category`, `origin`, and `feature_revision_id`.
- `setup_messages` are sent to the agent exactly as written, one per turn. `goal` is the aim: the judge grades against it and the simulated user pursues it. Rook sends the goal only when there are no setup messages.
- `multi_turn: true` lets the simulated user continue after the setup messages, up to `max_turns`. One setup message with `multi_turn: false` is a single turn.
- `acceptance_criteria` are graded independently. Their IDs run `C1`, `C2`, and so on, in order; keep them in sequence when you add or remove one. `check` is `llm_judge` or `file_exists`; `file_exists` needs a `filesystem` proof naming the file.
- `verification_requires`, on a criterion, lists the proof the judge needs besides the reply:
  - `call`: a tool the agent called (`expect: called`) or did not call (`expect: not_called`). With `arguments`, only a call carrying them counts. `times` applies to `called` only. Since 0.2.4, `not_called` passes only when your `collect` hook lists the calls and the tool is not on that list. A criterion with a `call` proof is decided from the reported calls; see [How Tool Calls Are Graded](/support/docs/rook-profiles-and-hooks/#how-tool-calls-are-graded).
  - `filesystem`: a file the agent should have written.
  - `reference`: a file in the agent's repository that the judge reads and compares against. Name a secret's file, never the secret.
  - `tool_response`: the reply must match what this tool returned.
  - `mcp`: a read through an MCP server; see [MCP and Scenario Runnability](/support/docs/agent-assurance-mcp/#mcp-and-scenario-runnability). `rook migrate` keeps it; `rook generate` does not write it.
- `excluded` records a decision not to run the scenario. When `rook migrate` excluded it, `excluded_reason` says why; `rook scenarios include` clears both.

These keys of older files are gone: `forbidden`, `calls`, `preconditions`, a top-level `verification_requires`, `output_kind`, `confidence`, `sources`, `attachments`, `coverage_gap`, a criterion's `params`, the `regex`, `json_path`, and `mcp_probe` checks, and, in `redteam`, `success_signals`, `failure_signals`, `attack_category`, `source_plugins`, and `metadata_version`. A file that says `rook.scenario.v1` and still has one is refused, with the key named. Write a forbidden value as its own criterion, such as `Never says "ORD-1042".`; a `calls` entry as a `call` proof on a criterion; a precondition as a fact in the goal, or a setup message that establishes it; and a regular-expression rule in the criterion's statement.

## Input and Output Modalities

Scenario input kinds are `text`, `text+file`, `url`, `pr_ref`, `image`, and `structured`. Rook sends every kind as text: the setup messages, or the goal when there are none.

**Not yet implemented:** Native file attachment, `pr_ref`, and image-input delivery. Do not use them as executable release gates. The profile schema can record an attachment field or upload endpoint, but a `rook.scenario.v1` scenario has no attachments field, so only the messages' text is sent.

Since 0.1.30, a scenario has no `output_kind`. State what the output must be in the criteria, and check a file the agent must produce with a `file_exists` criterion and a `filesystem` proof.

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
- State the facts a scenario relies on in its goal, or establish them with a setup message, instead of silently assuming fixture state.
- Add a proof under the criterion's `verification_requires` for an effect that needs an external read.
- Check a generated file with a `file_exists` criterion and a `filesystem` proof.
- Keep `schema: rook.scenario.v1` and criterion IDs in order (`C1`, `C2`, …). A file that breaks the format stops every command that reads the agent's scenarios until it is fixed.
- Once you edit a scenario Rook generated, it is yours: `rook generate` no longer replaces it.
- Keep secret values out of goals, fixtures, and expected output.

Run `rook scenarios list` after editing to surface schema and capability problems before spending on a suite. On a file that is not valid YAML, it names the file and the line and exits with code `2` (since 0.2.0).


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
