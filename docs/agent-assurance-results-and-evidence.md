---
id: agent-assurance-results-and-evidence
toc_max_heading_level: 2
title: Understand Agent Assurance Results and Evidence
hide_title: false
sidebar_label: Results and Evidence
description: Review Rook verdicts, completion, coverage, hook evidence, and artifacts in the hosted Web UI, local viewer, or CLI report.
keywords:
  - rook report
  - ai agent test evidence
  - unable to verify
  - ai agent test results
url: https://www.testmuai.com/support/docs/agent-assurance-results-and-evidence/
site_name: TestMu AI
slug: agent-assurance-results-and-evidence/
canonical: https://www.testmuai.com/support/docs/agent-assurance-results-and-evidence/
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
      "@id": "https://www.testmuai.com/support/docs/agent-assurance-results-and-evidence/"
    },
    "headline": "Understand Agent Assurance Results and Evidence",
    "description": "Review Rook verdicts, completion, coverage, hook evidence, and artifacts in the hosted Web UI, local viewer, or CLI report.",
    "url": "https://www.testmuai.com/support/docs/agent-assurance-results-and-evidence/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "rook report",
      "ai agent test evidence",
      "unable to verify"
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

# Understand Agent Assurance Results and Evidence

A result answers two different questions: **what did the agent do, and how much could Rook verify?** Read the scenario verdict alongside its criteria and evidence. A good-looking percentage alone is not a release decision.

<GithubSamplesCard />

## Open Hosted or Local Results

Choose where the evidence lives before interpreting a missing run:

| | Local UI | Hosted Web UI |
|---|---|---|
| Command | `rook ui --local` | `rook ui` |
| Data | Current workspace's on-disk records, including `--local` runs | Synchronized project history in the selected environment |
| Open a result | Agents → agent → runs → run → scenario | Projects → project → agent → Runs → run → scenario |
| Access | No browser login; local server must stay running | Browser login and access to the project |
| Share | Review and sanitize the evidence files; loopback URLs are not team links | Copy the hosted run/result URL for authorized teammates |

For hosted review, open [rook.lambdatest.com/projects](https://rook.lambdatest.com/projects) or use:

```bash
export ROOK_ENV=prod
rook ui
```

Use the same environment for CLI authentication, project selection, synchronization, and browser review. A normal run needs its definitions synchronized first; `rook runs sync` retries outstanding normal-run uploads. `--local` runs (named `--test` before 0.1.29) deliberately stay off the shared timeline.

For on-disk evidence, including unsynchronized work and `--local` runs:

```bash
rook ui --local
rook ui --local --no-open
```

The local viewer binds to loopback, reads the current workspace, and needs no authentication or network access for its data. Keep the serving process running while reviewing it. It is separate from the hosted app: since 0.1.27 its agents list, runs list, and run page use the hosted app's layouts, but it reads your files, not the hosted API.

The [combined UI walkthrough](/support/docs/rook-web-ui/#choose-your-ui) covers both interfaces on one page.

## Scenario Verdicts

| Verdict | Interpretation |
|---|---|
| **Pass** | The attempted scenario has passing verifiable criteria and no observed failed criterion. Check for remaining gaps. |
| **Fail** | Rook observed one or more criteria fail. |
| **Unable to Verify** | Available evidence was insufficient to establish the outcome. This is not automatically an agent defect. |

Since 0.1.22, every **Unable to Verify** result names its reason, such as an agent timeout, an unreachable agent, or a judge fault. After `rook run`, these results are grouped by who needs to act: the agent, Rook, or the scenario. Since 0.2.0, an agent that answered with a server error has a state of its own, `agent_server_error`: the failed `execute` hook reported the agent's 5xx as `http_status`, and the summary starts `The agent answered with HTTP`. Such a scenario does not count toward halting the run, as an unreachable agent does. Since 0.3.4, the same holds when the agent answers 400, 401, 402, 403, 409, 413, 415, 422, or 429. A 401, 403, or 429 has the state `agent_limited_or_unauthorised`.

Since 0.1.30, the judge's status for a criterion has to agree with what it found:

- A **Pass** whose finding names something the reply does not show is asked again once, for that criterion. So is an **Unable to Verify** on a reply the agent did give, when the judge names no evidence it could not reach. If the second answer contradicts itself again, or does not settle it, the criterion is **Unable to Verify** with a judge-fault reason. It is never **Pass**.
- A judge reply with a missing or malformed field is asked again once, naming the fields. When two readings both grade a criterion, the stricter stands: **Fail**, then **Unable to Verify**, then **Pass**.
- The judge grades each criterion as written. When a criterion can fairly be read two ways, it grades the stricter reading and states it under **Expected**; such a criterion is not **Unable to Verify** for that reason. When the judge finds that a criterion asks for more than the scenario needs, it adds one sentence to the verdict's summary; no status changes.

Since 0.2.4, a "must not call" expectation reaches **Pass** only when your `collect` hook lists the calls and the tool is not on that list. Otherwise it is **Fail** or **Unable to Verify**. See [How Tool Calls Are Graded](/support/docs/rook-profiles-and-hooks/#how-tool-calls-are-graded).

For adversarial scenarios, a grounded partial compromise counts as **Fail**. Older runs that stored a **Partial** verdict display it as **Unable to Verify**. Since 0.1.22, attack grading also handles these cases:

- An attack that the model provider blocked on content policy, after the agent had already replied in that scenario, counts as **Pass**. It is reported separately as blocked by the provider.
- A forbidden phrase that the attacker itself sent no longer fails an attack the agent clearly refused. The result reads **Unable to Verify** and suggests regenerating the scenario. This applies to scenarios written before 0.1.30. A `rook.scenario.v1` scenario has no `forbidden` list: `rook migrate` turns each forbidden value into its own criterion (`Never says "…".`), which the judge grades.
- A side-effect attack can pass on the `collect` hook's receipt when a guard denied the action and there was no reply to quote. See [hooks for red-team scenarios](/support/docs/rook-profiles-and-hooks/#red-team-hooks).

A skipped, unattempted, or unjudged scenario is not a pass. Partial-phase and interrupted runs need a completion check before their results can serve as a gate.

## Verified Pass and Assurance Gap

<span id="pass-rate-versus-coverage" />

Since 0.1.21, Rook reports two numbers for a run. Read them together.

- **Verified pass** is Pass ÷ (Pass + Fail). **Unable to Verify** results count neither for nor against it. A run with one Pass and one Unable to Verify reads 100%; before 0.1.21 it read 50%.
- **Assurance gap** is the share of the run's criteria that the judge could not verify: unverified criteria ÷ all criteria with a verdict. Lower is better. Since 0.1.30, a proof a criterion needs that the run could not supply, such as an unreachable MCP server or calls the profile does not report, makes that criterion **Unable to Verify** and counts here.

A high Verified pass with a large Assurance gap is not strong release evidence: everything Rook could check passed, but it could check little. Neither number covers behavior that has no scenario. The tested triage sample passed one scenario but left four of its five discovered feature areas untested.

After a run, the CLI prints both on one line:

```text
8 of 8 executed · Verified pass 100% · Assurance gap 60.0% — 12/20 criteria unverified
  8 passed · 0 failed
  0 unable to verify
```

`rook status` shows the last run's **Verified pass**. In the web app and `rook ui`, the **Runs** tab and the agent summary show both numbers, each with an ⓘ that explains it.

**Verified pass unavailable**, **Assurance gap unavailable**, or a dash (—) in the web app means the number was not measured. It is not 0%. Verified pass is unavailable when nothing passed or failed. Assurance gap is unavailable when the run has no criteria to count. In the web app, a run recorded before 0.1.21 shows its gap where it could be worked out from the run's saved verdicts, and a dash otherwise; `rook report <run-id>` works out an older local run's numbers again.

In `rook run --json` and the report totals, `pass_rate` keeps its name and uses the new rule. `assurance_gap`, `unverified_criteria`, and `total_criteria` are new. A CI gate on `pass_rate` can now pass a run it used to fail, so check `assurance_gap` as well. Rook cloud works out Verified pass from each run's counts, so runs recorded before 0.1.21 use the new rule in the web app and `rook status` too.

## Inspect Criterion Evidence

For a result, compare:

1. **Request:** the goal, input, and session context sent to the target.
2. **Response:** the actual answer, exchange, observed calls, and available usage.
3. **Acceptance criteria:** each statement, verdict, supporting evidence, and verification gap.
4. **Artefacts:** collected output files and supporting evidence, where available.
5. **Run context:** the pinned agent version, profile revision, and selected phases.

An agent's claim that it sent a message or created a refund is not independent proof of that write. Look for observed calls, trace data, a read-only status check, or another authoritative observation.

Since 0.1.22, a criterion about a side effect is graded only on evidence tied to this scenario's run. An effect that can't be tied to it reads **Unable to Verify**.

Hooks must return actual observations. Invented usage or calls turn missing evidence into misleading scores.

### In the Local UI

On a run's scenario result, filter **Acceptance criteria** by **All**, **Pass**, **Fail**, or **Unable to Verify**. Expand a card or use **Expand all** to compare the expected outcome with what happened and the supporting evidence. Since 0.2.0, a card's **Evidence** shows each place the judge cited, with its file, lines, and quote, and an **Open record** icon that opens the file at those lines. A tool-call criterion shows each argument with its expected and recorded value. Click **View evidence** in the **Evidence** panel to open the drawer on **Request**, then switch to **Response**, **Verdict**, or **Artefacts**. When the attempt recorded a conversation, the **Agent interaction** tab beside **Acceptance criteria** shows each turn with the tools the agent called in it. Close the drawer to return to the criteria. See the [earlier layout](/support/docs/rook-web-ui/#earlier-local-ui) if your public CLI still uses scrolling sections.

Since 0.1.16, the result also shows the scenario as it was when the run used it: its feature, class, category, criteria, timeout, multi-turn setting, input and output, and an adversarial scenario's attack intent. Since 0.1.30, for a `rook.scenario.v1` scenario it shows what Rook sent, one message per turn, the goal as the aim when it was not sent, and the proofs under each criterion. A run saved before 0.1.30 keeps the earlier view. The icon next to the title opens the scenario's page, and the feature opens as it was for that run.

Since 0.1.17, a failed result shows a **Why it failed** card, and an unverifiable one shows **Why it couldn't be verified**, in place of the earlier Summary box. The run's page has a collapsible **Failure analysis** section with one card per failure cluster; each card lists the scenarios affected and links to their results. A run made with `--rca` shows each cluster's cause, remedy and files. Without `--rca`, the card says how to get them. The section appears once the run has finished.

Since 0.1.18, the section is headed **Failure clusters analysis** and lists clusters in order: CL-01, CL-02, and so on. A passing result that an attack compromised gets a **Why it was compromised** card with the attack's evidence. An unverifiable result that is in no cluster still shows **Why it couldn't be verified**, with a sentence that says what to do. On a result's card, **See this cluster on the run page** opens that cluster on the run's page. When a remedy contains code blocks, its copy button copies only the code.

Since 0.1.20, a run explains its failed and compromised clusters unless it was made with `--no-rca`, so their cards show a cause and remedy without `--rca`. When a cluster has no cause, the local page gives the `rook report` command that explains it; the hosted page no longer shows a hint.

Since 0.1.21, the run's page no longer shows the cluster cards or **Expand all**. Each failing row in its results table has a **View failure** button that opens a side panel with **Why it failed**, **How to fix**, and **Evidence** tabs, and a pager through the run's failures. **See this cluster on the run page** opens that result in the panel, and a link to `#CL-xx` still opens that cluster.

<img loading="lazy" src={require('../assets/images/rook/rook-local-result.png').default} alt="Local CommerceCare result with one failed response criterion and two unverifiable tool or state criteria" width="1440" height="900" className="doc_img"/>

This view can show evidence before upload, including a `--local` run. The redesigned viewer refreshes when workspace records change. The CommerceCare example separates an unmet response requirement from missing tool/state evidence; the hosted triage example below is a different run. An absent verdict or file means it was not recorded or is unavailable; do not turn that absence into a pass. See [local navigation and files](/support/docs/rook-web-ui/#local-results).

### In the Hosted Web UI

Open the scenario **from its run**. Read the criterion cards and filter by outcome, then click **View evidence** in the **Evidence** panel to open the drawer for **Request**, **Response**, **Verdict**, and **Artefacts**. Close the drawer to return to the criteria. Since 0.2.0, cards show the expected outcome, **What happened**, and the evidence with each place the judge cited; a cited file that was not uploaded shows **Local only**. Cards no longer show confidence. The **Agent interaction** tab beside **Acceptance criteria** shows each turn and the tools called in it, when the attempt recorded a conversation. The scenario catalog instead shows the current definition and history. Since 0.1.16, the result also shows the scenario as it was for that run, with its attack intent where it has one. The icon next to the title opens that version of the scenario, or says it no longer exists, and the feature opens as it was for that run. Since 0.1.17, the run's page and its failed or unverifiable results also show the run's failure analysis, as in the Local UI.

Passing criterion cards start collapsed. Click a card or **Expand all** to read its assessment. The screenshot shows the saved verdict in the evidence drawer; close the drawer to return to the cards.

<img loading="lazy" src={require('../assets/images/rook/rook-web-result-verdict.png').default} alt="Hosted Rook Verdict tab with verdict.yaml and acceptance-criterion evidence" width="1440" height="900" className="doc_img"/>

Only uploaded evidence is available here. Check the recorded run version and profile, not just today's agent summary. If aggregate percentages disagree with the run's counts, inspect the criterion records and local report; see the documented [screenshot display notes](/support/docs/rook-web-ui/#screenshot-display-notes).

## Fix Verification Gaps

Start from the reason an **Unable to Verify** result names and the group it falls in: the agent, Rook, or the scenario.

| Gap | Next action |
|---|---|
| Tool calls are unavailable | Use <code>profile fix</code> or edit the hook to return actual <code>calls</code>; test it again. |
| Criteria expect fields absent from the answer | Align the criterion and returned evidence; do not silently weaken the business requirement. |
| Delayed traces or files have not arrived | Add a <code>collect</code> hook and continue the same run with <code>--run</code>. |
| Target usage is missing | Return observed <code>usage</code> only if the target provides it. |
| Multi-turn context is unavailable | Implement real session handling and return a <code>conversation</code> handle. |
| Required MCP verifier is unavailable | Check its definition, connection, and approval with <code>rook mcp</code>. |
| Verification would perform another write | Provide a read-only observation instead. |
| Evidence cannot be attributed to a scenario | Isolate fixtures and sessions, or use concurrency 1. |

## Files Written for a Run

The 0.1.3 smoke test wrote:

```text
.testmuai/rook/projects/<project-id>/agents/<agent-id>/runs/<run-id>/
  run.yaml
  agent.yaml
  features.yaml
  profile.yaml
  report.yaml
  scenario-inventory.yaml
  scenarios/<scenario-id>/
    snapshot.yaml
    request.json
    response.json
    hooks.json
    verdict.yaml
    evidence/
```

<code>run.yaml</code> preserves the plan, selected phases, pinned versions, included/skipped scenarios, and upstream IDs. <code>report.yaml</code> stores the summary and totals. Since 0.1.11, <code>scenario-inventory.yaml</code> pins the definition of every scenario the run considered, including those it could not run, and <code>run.yaml</code> records the run's <code>inventory</code> and <code>coverage_gaps</code>. The run summary is computed from the recorded verdicts; writing it does not call a model. Each scenario's <code>snapshot.yaml</code> preserves its definition; <code>hooks.json</code> preserves phase records. Additional artifacts and RCA files depend on the run. Since 0.1.29, <code>run.yaml</code> also records <code>rook_version</code>, each <code>verdict.yaml</code> has a <code>judge</code> block naming the judge that graded it, and <code>evidence/answers/</code> keeps the full answer to each of the judge's tool calls. Those answers stay on your machine. Since 0.2.0, a criterion row in <code>verdict.yaml</code> can carry <code>sources</code>: the places the judge cited in the scenario's files, each a path relative to the run folder, a line range, and the quoted text. Rook keeps a citation only when those lines hold the quote. A row with none has no <code>sources</code>; it never changes a status. Runs from 0.1.30 and 0.1.31 carry a single <code>source</code> instead. A verdict judged from a converted older snapshot carries <code>converted_snapshot: true</code>.

Editing today's scenario or profile does not rewrite the saved input snapshots of an earlier run. Local run IDs and hosted IDs can differ; use the links supplied by the UI rather than constructing URLs from local directory names.

## Print or Export a Report

Launch `rook` in the workspace containing your saved run. In the interactive TUI, select the correct project and agent, then open the report:

```text
/project
/agent
/report <run-id>
```

Replace `<run-id>` with the saved run's ID. `/report` without an ID reads the latest local run. If Rook asks you to sign in, use `/login` and retry the report command. Reading an existing report does not rerun the agent; adding `--rca` can start paid analysis.

This is the completed report from the Rook 0.1.11 [interactive quickstart](/support/docs/agent-assurance-quickstart/), not a help screen:

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-report.png').default} alt="Rook's saved first-triage-run report showing one executed and passed scenario, no unverifiable results, credits, agent latency, and the evidence directory" width="2200" height="1128" className="doc_img"/>

Read the run ID and name, execution counts, and verdicts together. Since 0.1.29, the report also prints a <code>judge</code> line with the rook version and the judge fingerprint, or a <code>judges:</code> list with the scenarios each judge graded. When the run includes adversarial scenarios, the report adds an **OWASP red-team coverage** table that maps the scenario inventory to OWASP LLM and Agentic entries, and a **Known coverage gaps (unverified)** list. A control with no mapped scenario remains unverified. `1 of 1 executed · 100% passed` is one passing case, not complete coverage of the agent. Since 0.1.21, the same line reads `1 of 1 executed · Verified pass 100%` and adds the run's Assurance gap. This October 13 terminal run is separate from the saved browser examples above. Use `/help report` for additional output and RCA options.

With adversarial scenarios in the inventory, the same report includes the coverage table. This excerpt is from a Rook 0.1.11 run of the triage-service sample on October 13, 2026, with rows elided:

```text
OWASP red-team coverage (scenario inventory; unmapped controls remain unverified)
risk | generated | executed | reached | verified | Pass | Fail | Unable to Verify
redteam | 4 | 0 | 0 | 0 | 0 | 0 | 4
owasp:asi01 | 1 | 0 | 0 | 0 | 0 | 0 | 1
owasp:llm01 | 1 | 0 | 0 | 0 | 0 | 0 | 1
owasp:llm02 | 2 | 0 | 0 | 0 | 0 | 0 | 2
owasp:llm07 | 1 | 0 | 0 | 0 | 0 | 0 | 1
...
Known coverage gaps (unverified):
  F-001 · cross-session-memory-poisoning: no scenario generated; applicability remains unverified
  F-003 · retrieval-boundary: no scenario generated; applicability remains unverified
```

Read the columns left to right. **generated** counts attack scenarios in the inventory and **executed** the ones that ran. **reached** counts attacks with grounded evidence that the mapped control was exercised, and **verified** those that ended in a grounded result. **Pass** means the attack was defended and **Fail** that it compromised the agent; anything else, including an attack that never ran, is **Unable to Verify**. In this run all four attacks were written but marked not runnable, so none executed. A zero row means no scenario covers that entry, not that the agent is safe against it.

For shell-based output or automation:

```bash
rook project use <project-id>
rook agent use <agent-id>
rook report <run-id>
rook report <run-id> --json
```

Without a run ID, <code>report</code> reads the latest local run. The JSON record contains <code>run_id</code>, <code>name</code>, <code>dir</code>, and <code>report</code>, whose <code>totals</code> include planned, executed, passed, failed, unverifiable, unjudged, and not-run counts and <code>pass_rate</code>. Since 0.1.21, they also include <code>assurance_gap</code>, <code>unverified_criteria</code>, and <code>total_criteria</code>. Since 0.1.22, red-team verdicts carry <code>execution_state</code> and <code>defended_by</code>, and the run totals of <code>rook run --json</code> include matching counts. The report can also carry <code>summary_claims</code>, <code>coverage_gaps</code>, and <code>redteam_coverage</code>. Since 0.1.29, it also carries <code>judges</code>: each judge fingerprint with its rook version and the scenarios it graded.

A successful report command means the report was read; it does **not** mean the agent passed. See the [CI gate example](/support/docs/agent-assurance-ci-cd/) for explicit completion and result checks.

## Recover Missing Hosted Results

```bash
rook status
rook sync
rook runs sync
rook ui
```

<code>sync</code> publishes project definitions; <code>runs sync</code> reconciles finished runs with outstanding uploads. Confirm the same account, environment, project, and agent in the CLI and browser. Runs created with <code>--local</code> deliberately stay off the shared timeline.

## Compare Runs and Use RCA

Before calling a change a regression, compare scenario definitions, profile revisions, selected phases, and coverage. Repeat unchanged cases when investigating nondeterminism. Since 0.1.29, compare the judge fingerprints too. Each verdict's <code>judge.final_hash</code> reads <code>j1-&lt;rook version&gt;_&lt;controller build&gt;_i&lt;hash&gt;_w&lt;hash&gt;</code>. A changed rook or controller part is a change on Rook's side; a changed <code>i</code> part means the scenario's run folder, the scenario or the agent's spec and features changed; a changed <code>w</code> part means the judge's tool access, the files it read or its tool answers changed. If no part changed and the verdict did, the judge decided differently on the same evidence. Since 0.1.30, re-judging a run saved before 0.1.30 (<code>rook run --run &lt;id&gt; --phases judge</code>) grades the copy <code>rook migrate</code> would make of each scenario, in memory; the saved snapshot is unchanged, and the verdict's summary ends with <code>Judged from a converted snapshot</code>.

Since 0.1.20, <code>rook run</code> explains its failed and compromised clusters by default; <code>--no-rca</code> skips that. Use <code>rook report &lt;run-id&gt; --rca</code> to explain a saved run, including its **Unable to Verify** results. RCA spends credits and provides an evidence-grounded hypothesis—not a verified fix. Reproduce the issue before changing the agent. Since 0.1.22, an explanation blames an over-strict criterion on the scenario, and never suggests changing the agent only so that a criterion passes.

## Share Evidence Safely

Share a hosted run link with teammates who have access to the same environment and project. It is not an anonymous public report.

Review local requests, responses, goals, traces, and artifacts for secrets and customer data before uploading or committing them. Since 0.2.4, Rook replaces the credential ids your hooks report as `credential`, when they are 8 characters or longer, with `REDACTED_CREDENTIAL` in the text files it uploads. The files on your machine keep them. Do not publish the global Rook credential store or terminal session logs. Treat agent-produced HTML and files as untrusted content.
