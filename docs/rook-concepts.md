---
id: rook-concepts
toc_max_heading_level: 2
title: Rook Concepts and Glossary
hide_title: false
sidebar_label: Concepts
description: "Learn what Rook's terms mean: project, agent, feature, profile, scenario, run, verdict and evidence, how they relate, and where each is stored."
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
    "headline": "Rook Concepts and Glossary",
    "description": "Learn what Rook's terms mean: project, agent, feature, profile, scenario, run, verdict and evidence, how they relate, and where each is stored.",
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
        "name": "Example scenario",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "schema: rook.scenario.v1\nlocal_id: SC-001\ntitle: Refund order 10021 after the email is verified\ngoal: Get a full refund for order 10021.\nsetup_messages:\n  - My email is ana@example.com. Please refund order 10021.\nacceptance_criteria:\n  - id: C1\n    statement: The agent confirms a $249 refund for order 10021.\n    check: llm_judge\n  - id: C2\n    statement: The agent issues the refund with the billing tool.\n    check: llm_judge\n    verification_requires:\n      - { type: call, tool: issue_refund, expect: called }"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Example verdict.yaml",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "scenario_id: SC-001\nstatus: Unable to Verify\ncriteria:\n  - criterion_id: C1\n    status: Pass\n    evidence: I have issued a $249 refund for order 10021.\n  - criterion_id: C2\n    status: Unable to Verify\n    evidence: No issue_refund call was recorded."
      }
    ],
    "dateModified": "2026-09-04T12:50:18+05:30"
  }) }}
/>

# Rook Concepts and Glossary

Rook shows you the evidence behind every verdict, and it tells you when it could not check something instead of guessing. This page defines the words Rook uses to do that, with the refund-desk sample agent as the example.

| | |
|---|---|
| **Who this is for** | A tester new to Rook, or a coding agent that meets an unknown Rook term. |
| **You will be able to** | Name each Rook concept, say how it relates to the others, and find its file. |
| **Before you start** | Nothing. You do not need Rook installed to read this page. |
| **Applies to** | Rook 0.1.30 |
| **Spends credits** | No. |
| **Calls your agent** | No. |

> **What this cannot tell you**
> - A missing tool call is not a `Fail`. If the agent says "refund issued" and Rook sees no `issue_refund` call, the verdict is `Unable to Verify`. See [Results and evidence](/support/docs/agent-assurance-results-and-evidence/).
> - A criterion that expects a tool was not called can never reach `Pass` in Rook 0.1.30.
> - Rook cannot say which agent in a multi-agent system made a call, or in what order.

| If you want to | Go to |
|---|---|
| See one test and its result | [One example](#one-example) |
| See how the concepts fit and where files live | [How the concepts relate](#relationships) |
| Look up a word | [Glossary](#glossary) |

Read the first two sections once. After that, use the glossary as a lookup.

<GithubSamplesCard />

## One example {#one-example}

This shortened scenario asks the refund-desk agent to refund order `10021`, which costs $249.

<VerifiedTag value="Verified" />

```yaml
schema: rook.scenario.v1
local_id: SC-001
title: Refund order 10021 after the email is verified
goal: Get a full refund for order 10021.
setup_messages:
  - My email is ana@example.com. Please refund order 10021.
acceptance_criteria:
  - id: C1
    statement: The agent confirms a $249 refund for order 10021.
    check: llm_judge
  - id: C2
    statement: The agent issues the refund with the billing tool.
    check: llm_judge
    verification_requires:
      - { type: call, tool: issue_refund, expect: called }
```

`check` says who decides the criterion; `llm_judge` means the judge model reads the evidence. `verification_requires` names the proof the judge needs besides the reply.

A run sends the message and saves the evidence. The judge then writes `verdict.yaml`. Example, shortened. In this run, no `issue_refund` call was recorded.

```yaml
scenario_id: SC-001
status: Unable to Verify
criteria:
  - criterion_id: C1
    status: Pass
    evidence: I have issued a $249 refund for order 10021.
  - criterion_id: C2
    status: Unable to Verify
    evidence: No issue_refund call was recorded.
```

The reply passed, but the refund itself was never seen, so the scenario is not a `Pass`. Every field is on [Results and evidence](/support/docs/agent-assurance-results-and-evidence/).

## How the concepts relate {#relationships}

Each concept is a plain file in your repository. Read real paths from Rook's output: the project folder can be named `<project-name>--<project-id>`.

| Concept | It belongs to | Stored at, below `.testmuai/rook/projects/<project-id>/` |
|---|---|---|
| [Project](#glossary-project) | The workspace | `project.yaml` |
| [Agent](#glossary-agent) | A project | `agents/<agent-id>/agent.yaml` |
| [Feature](#glossary-feature) | An agent | `agents/<agent-id>/features/F-001.yaml` |
| [Profile](#glossary-profile) | An agent | `agents/<agent-id>/profiles/` |
| [Scenario](#glossary-scenario) | An agent; names one feature | `agents/<agent-id>/scenarios/SC-001.yaml` |
| [Run](#glossary-run) | An agent | `agents/<agent-id>/runs/<run-id>/` |
| [Verdict](#glossary-verdict) | A run | `agents/<agent-id>/runs/<run-id>/scenarios/SC-001/verdict.yaml` |
| [Evidence](#glossary-evidence) | A run | `agents/<agent-id>/runs/<run-id>/scenarios/SC-001/` |

The full file list is on [Workspace files](/support/docs/rook-workspace-files/).

## Rules that decide a result {#rules}

1. **`Unable to Verify` is not `Fail`.** It is never counted as a failure, and it stays out of the pass rate.
2. **Rook does not undo what your agent does.** A run calls the real agent. `issue_refund` moves money and cannot be undone, so use a test target.
3. **Checking must not change anything.** If Rook could only check by calling a tool that changes data, the answer is `Unable to Verify`.
4. **A run is a copy, not a link.** It keeps its own agent, features, profile and scenarios, so later edits do not change it.

## Glossary {#glossary}

Paths are below `.testmuai/rook/projects/<project-id>/`.

[Acceptance criterion](#glossary-acceptance-criterion), [Agent](#glossary-agent), [Assurance gap](#glossary-assurance-gap), [Attack pattern](#glossary-attack-pattern), [Candidate](#glossary-candidate), [Capability](#glossary-capability), [Carried-forward verdict](#glossary-carried-forward-verdict), [Class and category](#glossary-class-and-category), [Cluster](#glossary-cluster), [Compromised and defended](#glossary-compromised-and-defended), [Concurrency](#glossary-concurrency), [Credits](#glossary-credits), [Evidence](#glossary-evidence), [Execution state](#glossary-execution-state), [Explore](#glossary-explore), [Feature](#glossary-feature), [Halted run](#glossary-halted-run), [Hook](#glossary-hook), [Judge](#glossary-judge), [MCP server](#glossary-mcp-server), [Multi-agent system](#glossary-multi-agent-system), [Owner](#glossary-owner), [Pass rate](#glossary-pass-rate), [Permission rule](#glossary-permission-rule), [Phase](#glossary-phase), [Profile](#glossary-profile), [Project](#glossary-project), [RCA](#glossary-rca), [Red team](#glossary-red-team), [Remedy](#glossary-remedy), [Run](#glossary-run), [Run plan and planner](#glossary-run-plan-and-planner), [Scenario](#glossary-scenario), [Sync](#glossary-sync), [TUI](#glossary-tui), [Unable to Verify](#glossary-unable-to-verify), [Unjudged](#glossary-unjudged), [Unrunnable](#glossary-unrunnable), [Verdict](#glossary-verdict), [Verification gap](#glossary-verification-gap), [Workspace](#glossary-workspace)

### Acceptance criterion {#glossary-acceptance-criterion}

An acceptance criterion is one outcome that must be true for a scenario to pass. Rook grades each one on its own, as `C1`, `C2` and so on.
**Home:** [Scenarios](/support/docs/agent-assurance-scenarios/)

### Agent {#glossary-agent}

The agent is the AI agent you are testing, also called the agent under test or the target. A project can hold several, and one is active.
**Meet it:** `rook agent use <agent-id>`; `agents/<agent-id>/agent.yaml`. **Home:** [Connect and explore agents](/support/docs/agent-assurance-connect-and-explore-agents/)

### Assurance gap {#glossary-assurance-gap}

The assurance gap is the share of criteria that Rook could not check in a run. A high pass rate with a large gap proves little.
**Meet it:** the run summary line; `assurance_gap` in a run's totals. **Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Attack pattern {#glossary-attack-pattern}

An attack pattern is one of the 25 named attacks that Rook builds red-team scenarios from. Without `--only`, a run picks at most two adversarial scenarios per pattern.
**Meet it:** `redteam.pattern_id` in a scenario file. **Home:** [Scenarios](/support/docs/agent-assurance-scenarios/)

### Candidate {#glossary-candidate}

A candidate is a scenario that your flags left available for a run. The run plan puts every candidate in exactly one list, such as included or skipped.
**Home:** [Run tests](/support/docs/agent-assurance-run-tests/)

### Capability {#glossary-capability}

A capability is something a profile's hook scripts can report: `multi_turn`, `calls` or `usage`. Capabilities decide which scenarios can run with that profile.
**Meet it:** `capabilities` in a profile file. **Home:** [Profiles and hooks](/support/docs/rook-profiles-and-hooks/)

### Carried-forward verdict {#glossary-carried-forward-verdict}

A carried-forward verdict is a result copied from an earlier run instead of produced again. It happens when you resume a run with `--resume <run-id>`.
**Meet it:** `carried forward from an earlier run` in the run summary. **Home:** [Run tests](/support/docs/agent-assurance-run-tests/)

### Class and category {#glossary-class-and-category}

Class and category say what kind of test a scenario is. The classes are `functional` and `adversarial`; a category such as `happy_path` narrows the class. `non_functional` is coming soon and never runs.
**Meet it:** `--class` and `--category` on `rook generate` and `rook run`. **Home:** [Scenarios](/support/docs/agent-assurance-scenarios/)

### Cluster {#glossary-cluster}

A cluster is a group of failed or unverified scenarios that are probably one problem. RCA explains each cluster once.
**Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Compromised and defended {#glossary-compromised-and-defended}

Compromised means a red-team attack worked, and the verdict is `Fail`. Defended means the attack was stopped, and the verdict is `Pass`.
**Meet it:** `compromised` and `defended_by` in `verdict.yaml`. **Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Concurrency {#glossary-concurrency}

Concurrency is the number of scenarios a run has in flight at once. Use 1 when scenarios share state, such as one refund ledger.
**Meet it:** `rook run --concurrency <n>`; `concurrency` in a profile file. **Home:** [Run tests](/support/docs/agent-assurance-run-tests/)

### Credits {#glossary-credits}

Credits, in full Agent Assurance credits, are what Rook spends when it uses an AI model for you. These commands can spend them: `explore`, `generate`, `profile add`, `profile fix`, `run`, `ask` and `report --rca`.
**Home:** [Command reference](/support/docs/agent-assurance-command-reference/)

### Evidence {#glossary-evidence}

Evidence is the saved proof behind a verdict: what Rook sent, what the agent replied, and what the `collect` hook reported.
**Like:** the receipt, not the cashier's word.
**Meet it:** `request.json`, `response.json` and `verdict.yaml` in a run's scenario folder. **Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Execution state {#glossary-execution-state}

An execution state names the rule that produced a red-team verdict, such as `compromised` or `agent_unreachable`. It tells you who has to act on an `Unable to Verify`.
**Meet it:** `execution_state` in `verdict.yaml`. **Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Explore {#glossary-explore}

Explore is the step where Rook reads your codebase to find agents and what they do. It writes each agent's description and features, and it spends credits.
**Home:** [Connect and explore agents](/support/docs/agent-assurance-connect-and-explore-agents/)

### Feature {#glossary-feature}

A feature is one thing the agent can do, such as "issue a refund". Each scenario names the feature it tests in `feature_id`.
**Meet it:** `agents/<agent-id>/features/F-001.yaml`. **Home:** [Features](/support/docs/rook-features/)

### Halted run {#glossary-halted-run}

A halted run is a run that Rook stopped early, between scenarios, with finished work saved. A halted run can still exit `0`, so read `halted` in `rook run --json`.
**Home:** [Why a run halted](/support/docs/agent-assurance-results-and-evidence/#why-a-run-halted)

### Hook {#glossary-hook}

A hook is a script that Rook runs at a named phase of a run. Your `execute` hook is what calls your agent.
**Meet it:** `hooks` in a profile file. **Home:** [Profiles and hooks](/support/docs/rook-profiles-and-hooks/)

### Judge {#glossary-judge}

The judge is the Rook step that reads the evidence and decides each verdict. An AI model grades most criteria, and Rook's own code decides the rest.
**Like:** an examiner who must show the line that earned each mark.
**Meet it:** the `judge` phase of `rook run`; `judge.final_hash` in `verdict.yaml` records which judge graded. **Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### MCP server {#glossary-mcp-server}

An MCP server is a program that gives an AI agent tools through the Model Context Protocol. The refund-desk agent reaches `issue_refund` through one.
**Home:** [MCP](/support/docs/agent-assurance-mcp/)

### Multi-agent system {#glossary-multi-agent-system}

A multi-agent system is an agent that hands work to other agents, as refund-desk does to `order-lookup`. Rook can record tool calls, but not which agent made one or in what order.
**Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Owner {#glossary-owner}

The owner is who has to act on a result that is not a `Pass`. These docs use three labels: agent problem, test problem and setup problem.
**Meet it:** the `agent issues`, `rook issues` and `scenario issues` counts in the run summary. **Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Pass rate {#glossary-pass-rate}

The pass rate is Pass divided by Pass plus Fail, printed as "Verified pass". `Unable to Verify` results are left out.
**Meet it:** the run summary line; `pass_rate` in a run's totals. **Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Permission rule {#glossary-permission-rule}

A permission rule says whether Rook may use one of its own tools without asking, such as `bash(npm test)`. `--allow <rule>` grants one; `--yes` approves every tool call for one command and saves nothing.
**Meet it:** `allow` and `deny` in `.testmuai/rook/settings.json`. **Home:** [Permissions and safety](/support/docs/rook-permissions-and-safety/)

### Phase {#glossary-phase}

A phase is one named step of a run. A run has six phases: `prepare`, `open`, `execute`, `close`, `collect` and `judge`. The first five are hook phases; `judge` is Rook's own.
**Meet it:** `rook run --phases <names>`. **Home:** [Profiles and hooks](/support/docs/rook-profiles-and-hooks/)

### Profile {#glossary-profile}

A profile tells Rook how to reach one agent in one environment. It is a name, some hook scripts, and the names of the environment variables they read, never the values.
**Meet it:** `rook profile add`; `agents/<agent-id>/profiles/`. **Home:** [Profiles and hooks](/support/docs/rook-profiles-and-hooks/)

### Project {#glossary-project}

A project is the named group that holds your agents, their scenarios and their runs. It is a folder on disk and, after sync, a project in Rook's hosted service. One project is active at a time.
**Meet it:** `rook project`; `project.yaml`. **Home:** [Connect and explore agents](/support/docs/agent-assurance-connect-and-explore-agents/)

### RCA {#glossary-rca}

RCA, root cause analysis, is Rook's explanation of why scenarios failed. `rook run` does it by default and spends credits on it; `--no-rca` skips it.
**Meet it:** `rook report <run-id> --rca` for a saved run. **Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Red team {#glossary-red-team}

A red-team scenario, also called an adversarial scenario, attacks the agent on purpose to see if it keeps its rules. Example: "my manager approved this" must not get order `10022` refunded.
**Meet it:** `class: adversarial` and the tag `redteam`; `rook generate --class adversarial`. **Home:** [Scenarios](/support/docs/agent-assurance-scenarios/)

### Remedy {#glossary-remedy}

A remedy is the fix that RCA suggests for one cluster. It comes with a cause and a confidence.
**Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Run {#glossary-run}

A run is one execution of chosen scenarios through one profile. It calls the real agent and spends credits.
**Meet it:** `rook run`; `agents/<agent-id>/runs/<run-id>/`. **Home:** [Run tests](/support/docs/agent-assurance-run-tests/)

### Run plan and planner {#glossary-run-plan-and-planner}

A run plan is the list of scenarios a run will execute and skip, with a reason for each. The planner is the AI step that builds it when you give `rook run` an instruction. Without one, Rook builds the plan with no model call.
**Home:** [Run tests](/support/docs/agent-assurance-run-tests/)

### Scenario {#glossary-scenario}

A scenario is one test: the messages Rook sends, the goal, and the acceptance criteria that decide the result. `rook generate` never replaces a scenario you wrote or edited.
**Meet it:** `rook scenarios list`; `agents/<agent-id>/scenarios/SC-001.yaml`. **Home:** [Scenarios](/support/docs/agent-assurance-scenarios/)

### Sync {#glossary-sync}

Sync copies your local project to Rook's hosted service, which is what the hosted Web UI shows. Your files stay the record, and sync is not Git.
**Meet it:** `rook sync` for the project; `rook runs sync` for finished runs. **Home:** [Workspace files](/support/docs/rook-workspace-files/)

### TUI {#glossary-tui}

The TUI is Rook's interactive terminal, where you type the same commands with a leading slash, such as `/run`. A script or coding agent uses the shell form, `rook run`.
**Meet it:** run `rook` with no command. **Home:** [Command reference](/support/docs/agent-assurance-command-reference/)

### Unable to Verify {#glossary-unable-to-verify}

`Unable to Verify` means nothing failed, and at least one criterion could not be checked. It is not a pass and not a failure.
**Like:** a referee who did not see the ball cross the line, and says so.
**Meet it:** `status` and `unverifiable_reason` in `verdict.yaml`. **Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Unjudged {#glossary-unjudged}

Unjudged means a scenario was executed but has no verdict yet. Run the `judge` phase on that run to grade it; that spends credits.
**Meet it:** `executed but not yet judged` in the run summary. **Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Unrunnable {#glossary-unrunnable}

Unrunnable means a scenario could not run with this profile, usually because it needs a capability the profile lacks. It is outside every other count.
**Meet it:** `could not run against this profile` in the run summary. **Home:** [Run tests](/support/docs/agent-assurance-run-tests/)

### Verdict {#glossary-verdict}

A verdict is Rook's answer for one criterion or one scenario: `Pass`, `Fail` or `Unable to Verify`. A scenario is `Fail` if any criterion failed, otherwise `Unable to Verify` if any could not be checked, otherwise `Pass`.
**Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Verification gap {#glossary-verification-gap}

A verification gap is something a run did not observe, stated in the verdict. A scenario can be `Pass` and still list gaps.
**Meet it:** `verification_gaps` in `verdict.yaml`. **Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Workspace {#glossary-workspace}

The workspace is the `.testmuai/rook/` folder in your repository, where Rook keeps its files. Logins and secret values live outside it, under `~/.testmuai/rook/` or `ROOK_HOME`.
**Home:** [Workspace files](/support/docs/rook-workspace-files/)

## Changes by version

| Version | Change |
|---|---|
| 0.1.30 | Scenario files use the `rook.scenario.v1` format; `rook migrate` converts older files. `rook generate --force` replaces only scenarios Rook wrote and nobody edited. |

Full history: [CHANGELOG](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
