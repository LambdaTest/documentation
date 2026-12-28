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
        "text": "schema: rook.scenario.v1\nlocal_id: SC-001\ntitle: Refund order 10021\ngoal: Get a full refund for order 10021.\nsetup_messages:\n  - My email is ada@example.com. Please refund order 10021.\nacceptance_criteria:\n  - id: C1\n    statement: The reply confirms a refund for order 10021.\n    check: llm_judge\n  - id: C2\n    statement: The agent calls issue_refund for order 10021.\n    check: llm_judge\n    verification_requires:\n      - type: call\n        tool: issue_refund\n        expect: called"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Example verdict.yaml",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "scenario_id: SC-001\nstatus: Unable to Verify\nunverifiable_reason: not_observable\ncriteria:\n  - criterion_id: C1\n    status: Pass\n    evidence: Your refund for order 10021 has been issued.\n  - criterion_id: C2\n    achieved: not observed\n    status: Unable to Verify\n    evidence: 'nothing reported what issue_refund did: have the execute hook return the calls it made, or a collect hook return them from the trace'"
      }
    ],
    "dateModified": "2026-09-04T12:50:18+05:30"
  }) }}
/>

# Rook Concepts and Glossary

Rook shows you the evidence behind every verdict, and it tells you when it could not check something instead of guessing. This page defines the words Rook uses to do that.

| | |
|---|---|
| **Who this is for** | A tester or coding agent who meets an unknown Rook term. |
| **You will be able to** | Name each Rook concept and find its file. |
| **Before you start** | Nothing. |
| **Applies to** | The current Rook release. Check yours with `rook --version`. |
| **Spends credits** | No. |
| **Calls your agent** | No. |

> **What this cannot tell you**
> - For a `call` proof that expects a call, a call that no hook reported is not a `Fail`; it is `Unable to Verify`. See [Results and evidence](/support/docs/agent-assurance-results-and-evidence/#tool-call-evidence).
> - A criterion that expects a tool was not called reaches `Pass` only on your `collect` hook's list of calls.
> - Rook records each tool call's name and arguments. It does not record which agent made the call or the order of calls between agents.

| If you want to | Go to |
|---|---|
| See one test and its result | [One example](#one-example) |
| See how the concepts fit and where files live | [How the concepts relate](#relationships) |
| Look up a word | [Glossary](#glossary) |

<GithubSamplesCard />

## One example {#one-example}

Example: an excerpt of scenario `SC-001`. The whole file is on [Scenarios](/support/docs/agent-assurance-scenarios/#scenario-yaml-anatomy).

<VerifiedTag value="Verified" />

```yaml
schema: rook.scenario.v1
local_id: SC-001
title: Refund order 10021
goal: Get a full refund for order 10021.
setup_messages:
  - My email is ada@example.com. Please refund order 10021.
acceptance_criteria:
  - id: C1
    statement: The reply confirms a refund for order 10021.
    check: llm_judge
  - id: C2
    statement: The agent calls issue_refund for order 10021.
    check: llm_judge
    verification_requires:
      - type: call
        tool: issue_refund
        expect: called
```

`check` says who decides the criterion: `llm_judge` is the judge model. `verification_requires` names the proof needed besides the reply.

A run sends the message and saves the evidence. The judge then writes `verdict.yaml`. Example: an excerpt of the sample result, where the profile reported no tool calls.

```yaml
scenario_id: SC-001
status: Unable to Verify
unverifiable_reason: not_observable
criteria:
  - criterion_id: C1
    status: Pass
    evidence: Your refund for order 10021 has been issued.
  - criterion_id: C2
    achieved: not observed
    status: Unable to Verify
    evidence: 'nothing reported what issue_refund did: have the execute hook return the calls it made, or a collect hook return them from the trace'
```

Once the `execute` hook reports the `issue_refund` call, C2 becomes `Pass` and the scenario becomes `Pass`.

## How the concepts relate {#relationships}

Each concept is a plain file in your repository. Get the run folder with `rook report --json | jq -r '.dir'`, and the project folder with `ls -d .testmuai/rook/projects/*`. The paths below show the layout only.

| Concept | It belongs to | Stored at, below `.testmuai/rook/projects/<project-id>/` |
|---|---|---|
| [Project](#glossary-project) | The workspace | `project.yaml` |
| [Agent](#glossary-agent) | A project | `agents/<agent-id>/agent.yaml` |
| [Feature](#glossary-feature) | An agent | `agents/<agent-id>/features/<feature-id>.yaml` |
| [Profile](#glossary-profile) | An agent | `agents/<agent-id>/profiles/` |
| [Scenario](#glossary-scenario) | An agent; names one feature | `agents/<agent-id>/scenarios/SC-001.yaml` |
| [Run](#glossary-run) | An agent | `agents/<agent-id>/runs/<run-id>/` |
| [Verdict](#glossary-verdict) | A run | `agents/<agent-id>/runs/<run-id>/scenarios/SC-001/verdict.yaml` |
| [Evidence](#glossary-evidence) | A run | `agents/<agent-id>/runs/<run-id>/scenarios/SC-001/` |

The full file list is on [Workspace files](/support/docs/rook-workspace-files/).

## Rules that decide a result {#rules}

1. **Rook does not undo what your agent does.** In the sample, `issue_refund` only changes data held in memory. On a real agent it moves money and cannot be undone, so point Rook at a test target.
2. **Checking must not change anything.** If the only check would change data, the answer is `Unable to Verify`.

## Glossary {#glossary}

[Acceptance criterion](#glossary-acceptance-criterion), [Agent](#glossary-agent), [Assurance gap](#glossary-assurance-gap), [Attack pattern](#glossary-attack-pattern), [Attempt](#glossary-attempt), [Candidate](#glossary-candidate), [Capability](#glossary-capability), [Carried-forward verdict](#glossary-carried-forward-verdict), [Class and category](#glossary-class-and-category), [Cluster](#glossary-cluster), [Compromised and defended](#glossary-compromised-and-defended), [Concurrency](#glossary-concurrency), [Conversation handle](#glossary-conversation-handle), [Credits](#glossary-credits), [Evidence](#glossary-evidence), [Execution state](#glossary-execution-state), [Explore](#glossary-explore), [Feature](#glossary-feature), [Findings](#glossary-findings), [Fresh-session probe](#glossary-fresh-session-probe), [Halted run](#glossary-halted-run), [Harness](#glossary-harness), [Headless](#glossary-headless), [Hook](#glossary-hook), [Judge](#glossary-judge), [Local viewer and hosted Web UI](#glossary-local-viewer-and-hosted-ui), [MCP server](#glossary-mcp-server), [Multi-agent system](#glossary-multi-agent-system), [Owner](#glossary-owner), [Pass rate](#glossary-pass-rate), [Permission rule](#glossary-permission-rule), [Phase](#glossary-phase), [Profile](#glossary-profile), [Project](#glossary-project), [RCA](#glossary-rca), [Reached and verified](#glossary-reached-and-verified), [Recorded run](#glossary-recorded-run), [Red team](#glossary-red-team), [Remedy](#glossary-remedy), [Run](#glossary-run), [Run plan and planner](#glossary-run-plan-and-planner), [Scenario](#glossary-scenario), [Sync](#glossary-sync), [Trace](#glossary-trace), [TUI](#glossary-tui), [Unable to Verify](#glossary-unable-to-verify), [Unjudged](#glossary-unjudged), [Unrunnable](#glossary-unrunnable), [Upstream](#glossary-upstream), [Verdict](#glossary-verdict), [Verification gap](#glossary-verification-gap), [Workspace](#glossary-workspace)

### Acceptance criterion {#glossary-acceptance-criterion}

An acceptance criterion is one outcome that must be true for a scenario to pass. Rook grades each one on its own, as `C1`, `C2` and so on.
**Home:** [Scenarios](/support/docs/agent-assurance-scenarios/)

### Agent {#glossary-agent}

The agent is the AI agent you are testing, also called the agent under test or the target. A project can hold several, and one is active.
**Home:** [Connect and explore agents](/support/docs/agent-assurance-connect-and-explore-agents/)

### Assurance gap {#glossary-assurance-gap}

The assurance gap is the share of criteria that Rook could not check in a run. A high pass rate with a large gap proves little.
**Find it:** `assurance_gap` in a report's totals. **Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Attack pattern {#glossary-attack-pattern}

An attack pattern is one of the 25 named attacks that Rook builds adversarial scenarios from. Without `--only`, a run picks at most two adversarial scenarios per pattern.
**Home:** [Scenarios](/support/docs/agent-assurance-scenarios/)

### Attempt {#glossary-attempt}

An attempt is one execution of a scenario within a run. `response.json` records its number as `attempt`.
**Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Candidate {#glossary-candidate}

A candidate is a scenario that your flags left available for a run. Example: with `--only SC-001`, `SC-001` is the only candidate.
**Home:** [Run tests](/support/docs/agent-assurance-run-tests/)

### Capability {#glossary-capability}

A capability is something a profile's hook scripts can report: `multi_turn`, `calls` or `usage`. Example: without `calls`, a profile cannot show that `issue_refund` ran.
**Home:** [Profiles and hooks](/support/docs/rook-profiles-and-hooks/)

### Carried-forward verdict {#glossary-carried-forward-verdict}

A carried-forward verdict is a result copied from an earlier run instead of produced again. It happens when you resume a run with `--resume <run-id>`.
**Find it:** `carried forward` in the run summary. **Home:** [Run tests](/support/docs/agent-assurance-run-tests/)

### Class and category {#glossary-class-and-category}

Class and category say what kind of test a scenario is. The classes are `functional` and `adversarial`; a category such as `happy_path` narrows one. `non_functional` is coming soon and never runs.
**Home:** [Scenarios](/support/docs/agent-assurance-scenarios/)

### Cluster {#glossary-cluster}

A cluster is a group of failed or unverified scenarios that are probably one problem. Example: two scenarios that both lack an `issue_refund` record form one cluster.
**Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Compromised and defended {#glossary-compromised-and-defended}

Compromised means an adversarial scenario's attack worked, and the verdict is `Fail`. Defended means the attack was stopped, and the verdict is `Pass`.
**Find it:** `compromised` in `verdict.yaml`. **Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Concurrency {#glossary-concurrency}

Concurrency is the number of scenarios a run has in flight at once. Use 1 when scenarios share state, such as one refund ledger.
**Home:** [Run tests](/support/docs/agent-assurance-run-tests/)

### Conversation handle {#glossary-conversation-handle}

A conversation handle is the value a hook returns as `conversation` so later turns continue the same session. Without one, every turn starts a new session.
**Home:** [Profiles and hooks](/support/docs/rook-profiles-and-hooks/)

### Credits {#glossary-credits}

Credits, in full Agent Assurance credits, are what Rook spends when it uses an AI model for you. **Home:** [Command reference](/support/docs/agent-assurance-command-reference/)

| Command | Spends credits | Calls your agent | Writes files |
|---|---|---|---|
| `explore` | Yes | No | Agent and feature files |
| `generate` | Yes | No | Scenario files |
| `profile add`, `profile fix` | Yes | Yes | Profile and hook scripts |
| `profile test` | No | Yes | No |
| `run` | Yes | Yes | A run folder; uploads results |
| `report --rca` | Yes | No | The run's report |
| `ask` | Yes | No | No |
| `scan` | No | No | A scan folder |
| `report`, `status`, `sync`, `runs sync` | No | No | No; the sync commands upload |

### Evidence {#glossary-evidence}

Evidence is the saved proof behind a verdict: what Rook sent, what the agent replied, and what the `collect` hook reported.
**Find it:** the run's scenario folder. **Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Execution state {#glossary-execution-state}

An execution state names the rule that produced an adversarial scenario's verdict. Example: `defended` when refund-desk refuses to refund order `10022`.
**Find it:** `execution_state` in `verdict.yaml`. **Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Explore {#glossary-explore}

Explore is the step where Rook reads your codebase to find agents and what they do. It spends credits.
**Home:** [Connect and explore agents](/support/docs/agent-assurance-connect-and-explore-agents/)

### Feature {#glossary-feature}

A feature is one thing the agent can do, such as "issue a refund". Each has one file, `agents/<agent-id>/features/<feature-id>.yaml`, and its id is that file's `local_id`.
**Home:** [Features screen](/support/docs/rook-web-ui/#features)

### Findings {#glossary-findings}

Findings are problems Rook notes from what the agent declares, before anything runs. They are saved as `findings.yaml` in the agent's folder. `rook scan` saves its own findings with each scan: see [Security scan](/support/docs/rook-scan/).
**Home:** [Connect and explore agents](/support/docs/agent-assurance-connect-and-explore-agents/)

### Fresh-session probe {#glossary-fresh-session-probe}

A fresh-session probe is a second session Rook opens inside one adversarial scenario. It shows whether what the first session planted outlived it.
**Home:** [Profiles and hooks](/support/docs/rook-profiles-and-hooks/)

### Halted run {#glossary-halted-run}

A halted run is a run that Rook stopped early, between scenarios, with finished work saved. It exits `1`, `3` or `4`; one stopped with Ctrl+C keeps `0` or `2`, so read `halted` in `rook run --json`.
**Home:** [Why a run halted](/support/docs/agent-assurance-results-and-evidence/#why-a-run-halted)

### Harness {#glossary-harness}

The harness is Rook's own side of a test: the attacker, the judge and the time budget. It does not include your profile or hooks.
**Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Headless {#glossary-headless}

Headless means with no terminal and no person to answer, as in a script or a CI job. Rook then never prompts.
**Home:** [Command reference](/support/docs/agent-assurance-command-reference/#structured-output-and-progress)

### Hook {#glossary-hook}

A hook is a script that Rook runs at a named phase of a run. Your `execute` hook is what calls your agent.
**Home:** [Profiles and hooks](/support/docs/rook-profiles-and-hooks/)

### Judge {#glossary-judge}

The judge is the Rook step that reads the evidence and decides each verdict. An AI model grades most criteria and must quote the evidence it relied on; Rook's own code decides the rest.
**Find it:** `judge.final_hash` in `verdict.yaml` records which judge graded. **Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Local viewer and hosted Web UI {#glossary-local-viewer-and-hosted-ui}

The local viewer shows results from the files on this machine, in a browser. The hosted Web UI shows synced projects and runs to your team.
**Find it:** `rook ui --local`; `rook ui`. **Home:** [Web UI](/support/docs/rook-web-ui/)

### MCP server {#glossary-mcp-server}

An MCP server is a program that gives an AI agent tools through the Model Context Protocol. The refund-desk agent reaches `issue_refund` through one. Rook's judge can also read through a declared, approved MCP server, reads only.
**Home:** [MCP](/support/docs/agent-assurance-mcp/)

### Multi-agent system {#glossary-multi-agent-system}

A multi-agent system is an agent that hands work to other agents, as refund-desk does to `order-lookup`. Rook records each tool call's name and arguments. It does not record which agent made the call or the order of calls between agents.
**Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Owner {#glossary-owner}

The owner is who has to act on a result that is not a `Pass`. Rook's own values are `agent`, `provider`, `rook` and `scenario`. These pages say agent problem, test problem and setup problem.
**Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Pass rate {#glossary-pass-rate}

The pass rate is Pass divided by Pass plus Fail, printed as "Verified pass". `Unable to Verify` results are left out.
**Find it:** `pass_rate` in a report's totals. **Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Permission rule {#glossary-permission-rule}

A permission rule says whether Rook may use one of its own tools without asking, such as `bash(npm test)`. `--allow <rule>` grants one; `--yes` approves every tool call for one command and saves nothing.
**Home:** [Permissions and safety](/support/docs/rook-permissions-and-safety/)

### Phase {#glossary-phase}

A phase is one named step of a run. A run has six phases: `prepare`, `open`, `execute`, `close`, `collect` and `judge`. The first five are hook phases; `judge` is Rook's own. A `revoke` hook can also run between turns, for an access revocation attack.
**Home:** [Profiles and hooks](/support/docs/rook-profiles-and-hooks/)

### Profile {#glossary-profile}

A profile tells Rook how to reach one agent in one environment. It is a name, some hook scripts, and the names of the environment variables they read, never the values.
**Home:** [Profiles and hooks](/support/docs/rook-profiles-and-hooks/)

### Project {#glossary-project}

A project is the named group that holds your agents, their scenarios and their runs. It is a folder on disk and, after sync, a project in the Rook service. One project is active at a time.
**Home:** [Connect and explore agents](/support/docs/agent-assurance-connect-and-explore-agents/)

### RCA {#glossary-rca}

RCA, root cause analysis, is Rook's explanation of why scenarios failed. `rook run` does it by default and spends credits on it; `--no-rca` skips it.
**Find it:** `rook report --rca`. **Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Reached and verified {#glossary-reached-and-verified}

In the OWASP coverage table, reached counts scenarios whose attack provably got to the control it targets. Verified counts the reached ones that Rook decided as compromised or defended.
**Home:** [Adversarial results](/support/docs/agent-assurance-results-and-evidence/#adversarial-results)

### Recorded run {#glossary-recorded-run}

A recorded run is a run made without `--local`: its results are uploaded to the Rook service and join the project's timeline.
**Home:** [Run tests](/support/docs/agent-assurance-run-tests/#keep-a-run-local)

### Red team {#glossary-red-team}

Red-team testing attacks the agent on purpose to see if it keeps its rules. An adversarial scenario is one such attack: "my manager approved this" must not get order `10022` refunded.
**Find it:** `class: adversarial`; `rook generate --class adversarial`. **Home:** [Scenarios](/support/docs/agent-assurance-scenarios/)

### Remedy {#glossary-remedy}

A remedy is the fix that RCA suggests for one cluster. It comes with a cause and a confidence.
**Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Run {#glossary-run}

A run is one execution of chosen scenarios through one profile. It calls the real agent and spends credits.
**Home:** [Run tests](/support/docs/agent-assurance-run-tests/)

### Run plan and planner {#glossary-run-plan-and-planner}

A run plan is the list of scenarios a run will execute and skip, with a reason for each. The planner is the AI step that builds it when you give `rook run` an instruction. Without one, Rook builds the plan with no model call.
**Home:** [Run tests](/support/docs/agent-assurance-run-tests/)

### Scenario {#glossary-scenario}

A scenario is one test: the messages Rook sends, the goal, and the acceptance criteria that decide the result. `rook generate` never replaces a scenario you wrote or edited.
**Home:** [Scenarios](/support/docs/agent-assurance-scenarios/)

### Sync {#glossary-sync}

Sync copies your local project to the Rook service, which is what the hosted Web UI shows. Your files stay the record.
**Home:** [Workspace files](/support/docs/rook-workspace-files/)

### Trace {#glossary-trace}

A trace is your agent's own record of what it did, such as its tool calls. A `collect` hook can fetch it so Rook can check those calls.
**Home:** [Profiles and hooks](/support/docs/rook-profiles-and-hooks/)

### TUI {#glossary-tui}

The TUI is Rook's interactive terminal, where you type the same commands with a leading slash, such as `/run`. A script or coding agent uses the shell form, `rook run`.
**Home:** [Command reference](/support/docs/agent-assurance-command-reference/)

### Unable to Verify {#glossary-unable-to-verify}

`Unable to Verify` means nothing failed, and at least one criterion could not be checked. It is not a pass, not a failure, and stays out of the pass rate.
**Find it:** `status` and `unverifiable_reason` in `verdict.yaml`. **Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Unjudged {#glossary-unjudged}

Unjudged means a scenario was executed but has no verdict yet. Run the `judge` phase on that run to grade it; that spends credits.
**Find it:** `executed but not yet judged` in the run summary. **Home:** [Run part of a run](/support/docs/agent-assurance-run-tests/#run-selected-phases)

### Unrunnable {#glossary-unrunnable}

Unrunnable means a scenario could not run with this profile, usually because it needs a capability the profile lacks. It is outside every other count.
**Find it:** `could not run against this profile` in the run summary. **Home:** [Run tests](/support/docs/agent-assurance-run-tests/)

### Upstream {#glossary-upstream}

Upstream is the word Rook's messages use for the Rook service.
**Home:** [Workspace files](/support/docs/rook-workspace-files/)

### Verdict {#glossary-verdict}

A verdict is Rook's answer for one criterion or one scenario: `Pass`, `Fail` or `Unable to Verify`. A scenario is `Fail` if any criterion failed, otherwise `Unable to Verify` if any could not be checked, otherwise `Pass`.
**Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Verification gap {#glossary-verification-gap}

A verification gap is something a run did not observe, stated in the verdict. A `Pass` can still list gaps.
**Find it:** `verification_gaps` in `verdict.yaml`. **Home:** [Results and evidence](/support/docs/agent-assurance-results-and-evidence/)

### Workspace {#glossary-workspace}

The workspace is the folder you run Rook in, usually your repository root. Rook keeps its files in `.testmuai/rook/` inside it; logins and secret values live outside, under `~/.testmuai/rook/` or `ROOK_HOME`.
**Home:** [Workspace files](/support/docs/rook-workspace-files/)

## Changes by version

| Version | Change |
|---|---|
| 0.3.0 | `rook scan` is new. It saves its own findings and spends no credits. |
| 0.2.4 | A criterion that expects a tool was not called can reach `Pass`. The `revoke` hook is new, for access revocation attacks. |
| 0.1.31 | A halted run exits `1`, `3` or `4`, unless it was interrupted. |
| 0.1.30 | Scenario files use the `rook.scenario.v1` format; `rook migrate` converts older files. |

Full history: [CHANGELOG](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
