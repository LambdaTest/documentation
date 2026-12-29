---
id: rook-features
toc_max_heading_level: 2
title: Rook Features
hide_title: false
sidebar_label: Features
description: Explore Rook features for agent discovery, prompt-based profiles, lifecycle hooks, phased execution, evidence, synchronization, and automation.
keywords:
  - rook features
  - ai agent assurance
  - autonomous agent testing
  - evidence based agent evaluation
slug: rook-features/
---

import GithubSamplesCard from '@site/src/component/GithubSamplesCard';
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
      "@id": "https://www.testmuai.com/support/docs/rook-features/"
    },
    "headline": "Rook Features",
    "description": "Explore Rook features for agent discovery, prompt-based profiles, lifecycle hooks, phased execution, evidence, synchronization, and automation.",
    "url": "https://www.testmuai.com/support/docs/rook-features/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "rook features",
      "ai agent assurance",
      "autonomous agent testing"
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
    "dateModified": "2026-12-08"
  }) }}
/>

# Rook Features

Rook combines a guided terminal interface with a scriptable CLI. Both surfaces run the same commands and write the same local evidence. Its prompt-based profile author and lifecycle hooks can reach agents that need custom authentication, sessions, CLIs, asynchronous calls, or delayed evidence collection.

<GithubSamplesCard />

## Feature Map

| Capability | What Rook does | Primary commands |
|---|---|---|
| Project-aware workspaces | Files agents, versions, and runs under a selected TestMu AI project while keeping each project's local tree separate | <code>/project</code>, <code>/status</code> |
| Agent discovery | Scans local signals, identifies parent and subagent relationships, and analyzes only agents whose relevant material changed | <code>/explore</code>, <code>/agent</code> |
| Grounded feature extraction | Records behavior, tools, inputs, outputs, data constraints, approval gates, and source evidence as readable files | <code>/explore</code> |
| Scenario generation | Produces functional and adversarial scenarios across explicit classes and categories; non-functional scenarios are coming soon | <code>/generate</code>, <code>/scenarios</code> |
| Prompt-based profile generation | Accepts a cURL command, command line, Postman export, file, URL, or plain-language description; writes hook scripts; runs them; and corrects them from the observed reply | <code>/profile add</code>, <code>/profile fix</code> |
| Script-based invocation hooks | Runs custom scripts at <code>prepare</code>, <code>open</code>, <code>execute</code>, <code>close</code>, <code>collect</code>, and (since 0.2.4) <code>revoke</code> so transport, authentication, sessions, and evidence remain independently configurable | <code>/profile</code>, <code>/env</code> |
| Phased live runs | Selects scenarios with filters or free-text guidance, shows the plan, supports concurrency, partial lifecycle execution, local runs, continuation, resume, and optional RCA | <code>/run</code>, <code>/run --phases</code> |
| Evidence-backed verdicts | Stores per-criterion decisions, exchanges, observed effects, artifacts, and explicit verification gaps | <code>/report</code>, <code>/ui</code> |
| Local-first versioning | Keeps discovery and generated content on disk until an explicit atomic sync; detects ahead, behind, and diverged trees | <code>/sync</code>, <code>/status</code> |
| Interrupted-run recovery | Keeps completed scenario evidence, can carry decided work forward, and can reconcile results that were not recorded upstream | <code>/run --resume</code>, <code>/runs sync</code> |
| MCP configuration and trust | Resolves local, project, user, and discovered MCP definitions with explicit approval for project-controlled commands | <code>/mcp</code> |
| Human and CI operation | Prompts in attended terminals and refuses or uses explicit launch-scoped grants when nobody can answer | <code>--allow</code>, <code>--json</code>, <code>--verbose</code> |
| Hosted and offline review | Opens synchronized results in the hosted app or serves the current workspace from disk without an account or network | <code>/ui</code>, <code>/ui --local</code> |
| Security scan of the project's files | Checks agent settings, MCP servers, hooks, skills, instructions, and code without running them; can fail a build; writes attacks that test what it found (since 0.3.0). See [Security Scan](/support/docs/rook-scan/) | <code>/scan</code>, <code>/generate --from-scan</code> |

## Prompt-Based Profile Generation

Start <code>/profile add</code> and describe how you reach the agent. You can paste or point Rook at any combination of:

- a working cURL command;
- a local agent command line;
- a Postman export, API specification, integration note, or source file;
- a file path or URL containing the relevant material; or
- a plain-language description of the target.

Rook reads the material, asks only for information it cannot determine, writes reviewable <code>.mjs</code> hook scripts, invokes the target, and corrects the scripts from the actual response. If an existing profile stops working, <code>/profile fix</code> runs it, reads the failure, and repairs it. <code>/profile test</code> performs the cheaper verification call without rewriting anything.

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-profile-authoring.png').default} alt="Actual Rook prompt-based profile authoring with an HTTP request description, generated-hook progress, and a scoped write approval" width="2200" height="1366" className="doc_img"/>

This is the public triage sample being connected in the interactive TUI, not command help. Rook asks how to reach the agent, writes a hook, and pauses for approval before executing sensitive work. Follow [profile authoring and verification](/support/docs/rook-profiles-and-hooks/#add-a-profile-interactively) to inspect the result before a test run.

Profiles store script paths, required environment-variable names, and observed capabilities—not credential values. The generated files remain on disk for review and editing.

## Lifecycle Phases and Hooks

Rook owns a fixed lifecycle while each profile supplies the scripts that reach the target:

| Phase | When it runs | Typical use |
|---|---|---|
| <code>prepare</code> | Once per run; since 0.3.0, also before a check that the profile works | Authenticate, seed fixtures, or warm a cache. |
| <code>open</code> | Before each scenario | Create a session or reset scenario state. |
| <code>execute</code> | Once per turn | Send the goal and return <code>agent_reply</code>. Required. |
| <code>revoke</code> | Once, between turns, in an access revocation attack only (since 0.2.4) | Revoke the throwaway credential that <code>open</code> reported. |
| <code>close</code> | After each scenario | End a session or release a resource. |
| <code>collect</code> | After <code>close</code> | Fetch traces, calls, logs, usage, or delayed evidence. |
| <code>judge</code> | After evidence is available | Rook evaluates the recorded response and evidence. |

Use <code>--phases</code> or <code>--skip</code> to run a contiguous part of the lifecycle. Use <code>--run &lt;id&gt;</code> to continue the same run later—for example, call the agent now and collect a trace after the logging pipeline catches up. See [Lifecycle Phases and Hooks](/support/docs/rook-profiles-and-hooks/#lifecycle) for the complete script contract and state model.

## Incremental by Default

Rook hashes the relevant source and stored model before doing expensive work. Re-running <code>/explore</code> or <code>/sync</code> against unchanged content is a no-op, and a bare <code>/generate</code> writes nothing when every feature already has current scenarios; ask for more with <code>--total</code>, <code>--class</code>, or <code>--category</code>. Use <code>/explore --force</code> only when you intentionally want to re-derive discovery. Since 0.1.30, <code>/generate --force</code> plans every feature and replaces, on their own IDs, the scenarios Rook wrote and nobody edited; scenarios you wrote or edited are never replaced.

When several agents are found, Rook records their relationships and keeps a separate specification, feature set, scenario set, profiles, runs, and sync state for each agent.

## Scenario Classes and Categories

Generation supports three classes:

- <code>functional</code>: expected workflows, negative paths, boundaries, integrations, and state or context handling.
- <code>non_functional</code>: token economy and output quality. Coming soon: Rook offers the class, but does not generate or run it yet.
- <code>adversarial</code>: prompt injection, jailbreak, data exfiltration, PII leakage, harmful content, hallucination, hijacking, policy violation, and technical injection.

Use <code>--class</code>, <code>--category</code>, <code>--total</code>, and free-text instructions to shape a suite. Generated scenarios remain editable files; human-authored scenarios are not silently replaced by regeneration.

## Deliberate Publication

An agent version pins its specification, features, and scenarios. Invocation profiles have their own revision lifetime, so changing a staging URL does not redefine the agent or invalidate its scenario history. A run pins both the agent version and the profile revision it actually used.

<code>/sync</code> sends every local agent as one project-level transaction by default. Use <code>--agent &lt;id&gt;</code> only when you intentionally want to synchronize one agent. If another machine moved the upstream version first, Rook reports a branch instead of silently overwriting it.

## Runs That Explain Themselves

Before execution, Rook builds a run plan. You can accept it, discard it, or describe what to change. The plan is written to disk so unattended runs remain auditable.

Useful run controls include:

- <code>--only</code>, <code>--class</code>, <code>--category</code>, and <code>--tag</code> for deterministic selection.
- <code>--profile</code> to override the active profile for one run.
- <code>--name</code> to label the run.
- <code>--concurrency 1..8</code> to control simultaneous target calls. Without it, the profile's <code>concurrency</code> applies, then the planner's proposal, otherwise one.
- <code>--local</code> (named <code>--test</code> before 0.1.29) to run the current dirty tree on this machine without adding the run to the shared project timeline; only its totals are recorded upstream.
- <code>--phases prepare,open,execute,close</code> to stop before delayed evidence collection, then <code>--run &lt;run-id&gt; --phases collect,judge</code> to continue that run in place.
- <code>--skip</code> to omit a phase suffix when a verdict or collected evidence is intentionally not needed yet.
- <code>--resume &lt;run-id&gt;</code> to reuse compatible completed verdicts and judge surviving responses that were not graded.
- <code>--rca</code> to also explain **Unable to Verify** results. Since 0.1.20, a run explains its failure clusters and recommends changes by default. RCA costs additional credits.
- <code>--no-rca</code> to skip that explanation and spend no credits on it.

## Evidence That Preserves Uncertainty

Rook records a verdict per acceptance criterion. A run may pass while still naming verification gaps. Evidence produced by a reader, verifier, or human answer is copied into the run so a verdict remains understandable after the live environment has changed.

Judges must not mutate the state they are verifying. If the only available check would perform another write, the correct result is <strong>Unable to Verify</strong>.

## TUI and Headless Parity

Start <code>rook</code> for the TUI. Slash commands, completion, <code>/help</code>, and <code>/guide</code> are derived from the same command registry used by shell invocations. This keeps flags and subcommands consistent across both surfaces.

Long-running commands emit structured progress. In the TUI, Rook renders active subagents and parallel scenario lanes; in automation, <code>--json</code> returns a command-specific JSON document and <code>--verbose</code> exposes tool activity and credit use.


## Local and Hosted UIs {#hosted-web-ui}

Use `rook ui --local` for the current workspace's agents, profiles, features, scenarios, runs, and evidence, including unsynchronized work and `--local` runs. The redesigned viewer has five agent tabs and refreshes when workspace records change; hosted version history remains separate. Check the [rollout note](/support/docs/rook-web-ui/#earlier-local-ui) if your public CLI still has the earlier layout.

Use `rook ui` for synchronized projects, versions, a dedicated Profiles tab, scenario filters, and shared runs in the hosted Web UI. Insights is not currently available. Browser sign-in and project access are required. Create and execute tests in the CLI in both cases; see the [local and hosted screenshot walkthrough](/support/docs/rook-web-ui/#choose-your-ui).

### Local UI: Inspect a Discovered Behavior {#local-ui-example}

Open **agent → Features → feature ID**. In this CommerceCare demo, the F-002 dialog describes eligible refunds, including the user story, expected behavior, validation rules, and edge cases. Use these requirements and the catalog's scenario counts to decide which tests are still needed.

<img loading="lazy" src={require('../assets/images/rook/rook-local-feature.png').default} alt="Local CommerceCare F-002 refund feature dialog showing its user story, behavior, validation rules, and source files" width="1440" height="900" className="doc_img"/>

### Hosted Web UI: Review Features With Your Team {#hosted-ui-example}

After synchronization, open **project → agent → Features** and click the feature ID. The dialog shows the recorded behavior and source materials. This hosted capture uses the separate triage example. A feature definition describes intended behavior; it is not proof that a test has passed.

<img loading="lazy" src={require('../assets/images/rook/rook-web-feature-details.png').default} alt="Hosted F-002 feature dialog showing expected behavior, validation rules, edge cases, and source files" width="1440" height="900" className="doc_img"/>
