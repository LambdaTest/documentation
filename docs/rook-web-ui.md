---
id: rook-web-ui
toc_max_heading_level: 3
title: Review Rook Results in the Local and Hosted UIs
hide_title: false
sidebar_label: Local & Hosted UIs
description: Choose the local or hosted Rook UI, learn what each screen shows, and find the same data on disk or as JSON when you have no browser.
keywords:
  - rook web ui
  - agent assurance results
  - autonomous agent testing dashboard
slug: rook-web-ui/
canonical: https://www.testmuai.com/support/docs/rook-web-ui/
---

import GithubSamplesCard from '@site/src/component/GithubSamplesCard';

# Review Rook Results in the Local and Hosted UIs

Rook shows you the evidence behind every verdict, and says so when it could not check something. This page says which screen shows that evidence for an agent like `refund-desk`, and where the same data is on disk.

| | |
|---|---|
| **Who this is for** | A tester reviewing results in a browser, or a coding agent without one. |
| **You will be able to** | Open the right viewer, find the evidence for one criterion, and share a hosted run safely. |
| **Before you start** | A [workspace](/support/docs/rook-concepts/#glossary-workspace) with a saved run. Check: `rook report` exits `0`. |
| **Needs** | A browser, for every screen on this page. With only a shell, use `rook report --json`, `rook status --json` and the run folder: see [No browser?](#headless) Shell examples use `jq`. |
| **Applies to** | The current Rook release. Check yours with `rook --version`. |
| **Spends credits** | No |
| **Calls your agent** | No |

> **What this cannot tell you**
> - Both viewers only read. They cannot run, edit, re-judge or sync anything.
> - The hosted Web UI shows only what was uploaded. Local edits and the detail of `--local` runs are not there.
> - The **Artefacts** list is not the whole run folder.
> - The call graph shows what an agent can call, not what one run called.
> - A run marked **completed** finished executing. That is not a pass.

| If you want to | Go to |
|---|---|
| Get the same data with no browser | [No browser?](#headless) |
| Choose a viewer and open it | [Which UI?](#choose-your-ui) |
| Know what one screen shows | [Screens](#screens) |
| Find the proof for one criterion | [Find the evidence for one criterion](#find-criterion-evidence) |
| Send a result to a teammate | [Share a hosted run](#share-a-result) |

<GithubSamplesCard />

## No browser? Use these instead {#headless}

A reader with no browser needs only this section and the "On disk" columns under [Screens](#screens). Paths are inside the agent folder, `.testmuai/rook/projects/<project-id>/agents/<agent-id>/`. The full layout is in [Workspace files](/support/docs/rook-workspace-files/).

| What the UI shows | Headless source |
|---|---|
| Account and selected project | `rook whoami`, `rook project --json` |
| Sync state | `rook status --json`: `project_id`, `offline`, and per agent in `agents[]`: `local_id`, `unfinished_runs`, `owed_runs` (runs with uploads still owed) |
| Scenarios | `rook scenarios list --json` |
| One run and its results | `rook report <run-id> --json` |
| Any other screen | The file in the "On disk" column of [Screens](#screens) |

Print the folder of the latest run. This reads saved files only.

```bash
rook report --json | jq -r '.dir'
```

**Expect:** exit code `0`. stdout: one path ending in `/runs/<run-id>`. Exit code `1` means there is no run to read.

JSON keys are in the [command reference](/support/docs/agent-assurance-command-reference/).

## Which UI? {#choose-your-ui}

Rule: use the local UI for files on this machine. Use the hosted Web UI for anything a teammate must see.

| | Local UI | Hosted Web UI |
|---|---|---|
| Command | `rook ui --local` | `rook ui` |
| Address | `http://127.0.0.1:<port>`, printed by the command | `https://rook.lambdatest.com`, which opens [Projects](https://rook.lambdatest.com/projects) |
| Reads | Files in this workspace | Records uploaded by `rook sync` and by normal runs |
| Sign-in | None | Browser sign-in, same account and organization as the CLI |
| First screen | **Agents** | **Projects** |
| Agent tabs | **Summary**, **Profiles**, **Features**, **Scenarios**, and **Runs** | **Summary**, **Versions**, **Profiles**, **Features**, **Scenarios**, and **Runs** |
| Only here | Unsynced work. Results of `--local` runs. `hooks.json` and nested files in **Artefacts** | **Projects**. **Versions**. Links a teammate can open |
| Refreshes | Every 2 seconds while the tab is visible | When you reload |

There is no local Versions tab; the local call graph is on **Summary**. Neither viewer downloads records into your workspace or uploads local changes.

### Open the local UI {#local-ui}

Run this in the workspace folder. It starts a server on your machine.

```bash
rook ui --local --no-open
```

**Expect:** the command does not exit. stdout: `http://127.0.0.1:<port>`, then a line ending in `read only`, then `serving — ^C to stop`.

| Fact | Value |
|---|---|
| Ports tried | 12, starting at `7757`. Open the exact address printed. |
| `--no-open` | Prints the link and opens no browser |

### Open the hosted Web UI {#open-the-right-environment}

```bash
rook ui --no-open
```

**Expect:** exit code `0`. stdout: `https://rook.lambdatest.com`.

Browser sign-in and CLI sign-in are separate.

The hosted Web UI is empty until you [sync](/support/docs/rook-concepts/#glossary-sync). `rook sync` uploads the project's definitions. It spends no credits and does not call your agent.

| Kind of run | In the hosted Web UI |
|---|---|
| A normal [run](/support/docs/rook-concepts/#glossary-run) | Results and evidence. `rook runs sync` retries owed uploads. |
| A run made with `--local` | Under **Local runs**, totals only. It does not open. |

### From the interactive terminal

Launch `rook` in the workspace, then type `/ui --local` or `/ui`. That local viewer stops when the session ends.

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-local-ui.png').default} alt="Rook's interactive local viewer command printing its loopback URL and confirming that the read-only server is serving" width="2200" height="651" className="doc_img"/>

## Screens {#screens}

The pictures on this page are saved examples, not `refund-desk`. Local and hosted pictures are different examples, not two views of the same execution. Local paths follow the printed address. Hosted paths follow `https://rook.lambdatest.com/projects/<project-id>`, except Projects itself at `/projects`.

| Screen | Local path | Hosted path |
|---|---|---|
| [Projects](#projects) | None | `/projects` |
| [Agents](#agents) | `/` | Nothing added |
| [Security](#security) | `/security` | Same |
| [Summary](#agent-summary) | `/agents/<agent-id>` | Same |
| [Versions](#versions) | None | `/agents/<agent-id>/versions` |
| [Profiles](#profiles), [Features](#features), [Scenarios](#scenarios), [Runs](#runs) | `/agents/<agent-id>/` plus `profiles`, `features`, `scenarios` or `runs` | Same |
| [Scenario page](#scenario-details) | `/agents/<agent-id>/scenarios/<scenario-id>` | Same |
| [Run page](#run-details) | `/agents/<agent-id>/runs/<run-id>` | Same |
| [Result page](#results) | `/agents/<agent-id>/runs/<run-id>/results/<scenario-id>` | Same |

- **Hosted IDs are not local IDs.** Never build a hosted address from a run folder name.
- **No screen has a Run button.** Run from the CLI.

<span id="projects-and-agents" />

### Projects (hosted only) {#projects}

| Shows | You can | Headless |
|---|---|---|
| Each project you can see: name, agent count, run count, **Last Accessed**, creator's initials. | Search with **Search Projects**. Filter by creator with **Owners**. Click a name for its agents. | `rook project --json` |

- There is no create form. Use `rook project create <name>`, then `rook sync`.
- **Last Accessed** is not the time of the latest result.

<img loading="lazy" src={require('../assets/images/rook/rook-web-projects.png').default} alt="Rook documentation project entry showing one agent, one run, one user, and its last-accessed date" width="1158" height="75" className="doc_img"/>

### Agents {#agents}

<span id="local-agents" />

| Shows | You can | On disk |
|---|---|---|
| One row per [agent](/support/docs/rook-concepts/#glossary-agent): the ID, version, feature and scenario counts, and a **Last run** bar. | Search with **Search Agents**. Filter by **Status** (**Pass**, **Fail**, **Unable to Verify**, **No result**) and **Profile** (including **No profile**). Click the ID for Summary. | One folder per agent in `projects/<project-id>/agents/` |

- The mark on a row is the last run: ✕ if any result failed, else **?** if any was Unable to Verify, else ✓.
- **no-profile** and **no-scenarios** labels name missing setup. Add a [profile](/support/docs/rook-profiles-and-hooks/) or [scenarios](/support/docs/agent-assurance-scenarios/), then sync.
- An agent with old-format scenario files shows a message that names the files and `rook migrate`.

<span id="agent-configuration" />

### Summary {#agent-summary}

<span id="local-agent" />

| Shows | You can | On disk |
|---|---|---|
| The description. Counters for features, scenarios, tools and runs, with the last [Verified pass](/support/docs/rook-concepts/#glossary-pass-rate) and [assurance gap](/support/docs/rook-concepts/#glossary-assurance-gap). **Context**: the source files used to explore the agent. **Tools**, each marked read, write or unknown. | Open **View Full Spec** and **View findings**. In the local UI, open the call graph. | `agent.yaml`, `findings.yaml` |

- Unknown access is not read-only.
- **No findings recorded** means no findings file exists. It is not a clean result.

<img loading="lazy" src={require('../assets/images/rook/rook-local-agent.png').default} alt="Local CommerceCare Summary with five navigation tabs, discovery counts, description, and source context" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-web-agent-summary.png').default} alt="Rook Summary with description, discovery counts, source context, specification and findings links, and the Tools panel" width="1440" height="900" className="doc_img"/>

### Versions and call graph (hosted only) {#versions}

| Shows | You can | On disk |
|---|---|---|
| One row per synced version: number, a **current** badge, feature and scenario counts, time recorded. | Open **View Full Spec**. Open **View call graph** for its tools, subagents and MCP servers. | Current: `agent.yaml`. As a run used it: `runs/<run-id>/agent.yaml`. |

- **The graph is a definition, not a trace.** An edge to `issue_refund` means `refund-desk` can call it, not that a run did.
- A dashed edge means Rook does not know if the tool writes.
- **Not recorded upstream yet** means no synced version. Run `rook sync`.

<img loading="lazy" src={require('../assets/images/rook/rook-web-versions.png').default} alt="Rook Versions tab with the current version, feature and scenario counts, timestamp, View call graph, and View Full Spec" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-web-call-graph.png').default} alt="Rook call graph for triage-service with two read-only tool edges and three write-capable tool edges" width="1440" height="900" className="doc_img"/>

### Profiles {#profiles}

<span id="agent-summary-inspect-profiles-and-hook-phases" />
<span id="local-profiles" />

| Shows | You can | On disk |
|---|---|---|
| One expandable row per [profile](/support/docs/rook-concepts/#glossary-profile). Inside: the five [hook](/support/docs/rook-concepts/#glossary-hook) phases in order (`prepare`, `open`, `execute`, `close`, `collect`), each script path, timeout and delay badges, and the names of the environment variables it needs. | Open `profile.yaml`, `README.md` and each hook script in a dialog. | `profiles/<profile-id>.yaml`, `profiles/<profile-id>.README.md`, `scripts/` |

- **1 of 5 phases** means one hook is configured, not that one phase ran.
- **not defined** marks a hook the profile leaves out.
- Timeout and delay badges are configuration, not measured execution time.
- The tab does not say which profile is active in your CLI. That is in `profiles/active`.

<img loading="lazy" src={require('../assets/images/rook/rook-web-profiles.png').default} alt="Rook Profiles tab with local-triage expanded, one of five phases configured, an execute script, and its five-minute timeout" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-web-profile-spec.png').default} alt="Profile YAML dialog showing local-triage, its execute hook at scripts/local-triage.mjs, and the calls capability" width="1440" height="900" className="doc_img"/>

### Features {#features}

<span id="local-definitions" />

| Shows | You can | On disk |
|---|---|---|
| One row per [feature](/support/docs/rook-concepts/#glossary-feature): ID, name, user story, and how many scenarios test it. | Click an ID for **User story**, **Expected behaviour**, **Validation rules**, **Edge cases** and **Derived from**. **View the file rook wrote** opens the YAML. Click a count to filter Scenarios. | `features/<feature-id>.yaml` |

- **none** means no scenario tests the feature. It does not mean the feature passed.

<img loading="lazy" src={require('../assets/images/rook/rook-local-features.png').default} alt="Local Features tab with CommerceCare behaviors and scenario counts, including untested behaviors" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-local-feature.png').default} alt="Local F-002 feature dialog describing eligible refunds, validation rules, and source files" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-web-features.png').default} alt="Rook Features table with five triage behaviors; two have one scenario each and three show none" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-web-feature-details.png').default} alt="Feature details for outage triage, including user story, expected behavior, validation rules, edge cases, and source files" width="1440" height="900" className="doc_img"/>

### Scenarios {#scenarios}

| Shows | You can | On disk or JSON |
|---|---|---|
| The catalog of [scenarios](/support/docs/rook-concepts/#glossary-scenario): **ID**, **Feature**, title, class, category, **Criteria** (checks defined) and **Last result**. | Filter by **Feature**, **Class**, **Category** and **Result**, which includes **never run**. **Clear filters** resets. Click an ID for the scenario page. | `scenarios/<scenario-id>.yaml`, `rook scenarios list --json` |

- A dash in **Last result** means never run. That is neither a pass nor a fail.
- **No scenarios match these filters**: clear them. **No scenarios written yet**: generate, then sync.

<img loading="lazy" src={require('../assets/images/rook/rook-local-scenarios.png').default} alt="Local Scenarios tab with feature, class, category, and result filters and recorded Pass, Fail, and Unable to Verify outcomes" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-web-scenarios.png').default} alt="Rook Scenarios catalog with four filters, one unrun billing scenario, and one passing outage scenario" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-web-scenarios-filter.png').default} alt="Rook Result filter set to never run, leaving SC-001 as one of two scenarios and exposing Clear filters" width="1440" height="900" className="doc_img"/>

### Scenario page {#scenario-details}

| Shows | You can | On disk |
|---|---|---|
| **Sent to the agent**: the messages, one per turn. **Goal — the aim, not sent**, when the goal is not a message. Each [acceptance criterion](/support/docs/rook-concepts/#glossary-acceptance-criterion) with its ID, check type (`llm_judge` or `file_exists`) and one line per proof, such as `call issue_refund not_called`. For an adversarial scenario, **Attack intent**. | Follow **History** to this scenario's result in a run. | Now: `scenarios/<scenario-id>.yaml`. As a run used it: `runs/<run-id>/scenarios/<scenario-id>/snapshot.yaml`. |

This is the current definition, not proof that the scenario ran. Its criteria are planned checks, not verdicts.

<span id="runs-and-results" />

### Runs {#runs}

<span id="local-runs" />

Columns: **Run**, **Agent version**, **Result**, **Verified pass**, **Assurance gap**, **Credits** and **Duration**. A dash under **Assurance gap** means not measured, not 0%.

| | Local UI | Hosted Web UI |
|---|---|---|
| Recorded runs | Latest 20. A note such as `3 older run(s) not shown.` counts the rest. | All, in pages |
| **Local runs** (made with `--local`) | Latest 20, with results and evidence | Totals only |

**On disk:** one folder per run in `runs/`, including runs the local list leaves out.

### Run page {#run-details}

| Part | Shows | On disk |
|---|---|---|
| Header | Name, state, run ID, agent version, concurrency, duration, credits. | `runs/<run-id>/report.yaml`, `rook report <run-id> --json` |
| Tiles | See the tile table that follows. | `report.totals` |
| **View plan** | Scenarios included and excluded, concurrency, `test_mode` (set by `--local`), pinned agent and profile versions. | `runs/<run-id>/run.yaml` |
| **Profile** row | The name opens the copy saved with this run. The link beside it opens today's profile. | `runs/<run-id>/profile.yaml` |
| **Coverage gaps** panel | Attack patterns, scenarios or categories with no runnable scenario, with reasons. | `report.yaml` |
| **View failure** | On a failing row: **Why it failed**, **How to fix** and **Evidence** tabs. | `report.yaml` |

| Tile | Counts | Key |
|---|---|---|
| **Scenarios** | Every scenario listed on the page. | None |
| **Passed** | Scenarios with verdict Pass. | `report.totals.passed` |
| **Failed** | Scenarios with verdict Fail. | `report.totals.failed` |
| **Unable to Verify** | Scenarios Rook could not check. Shown only above zero. | `report.totals.unverifiable` |
| **Skipped** | After the run ends: every scenario with no verdict, plus the plan's `unrunnable` list. | No single key. `unrunnable` is in `run.yaml`. |

- **No graded results in this run** never means everything passed. Check the plan and the run's state.

<img loading="lazy" src={require('../assets/images/rook/rook-web-run-plan.png').default} alt="Recorded Rook run plan with version and profile pins, SC-002 included, and SC-001 excluded by the only flag" width="1440" height="900" className="doc_img"/>

### Result page {#results}

<span id="local-results" />

This page is the [evidence](/support/docs/rook-concepts/#glossary-evidence) for one scenario in one run. Files are in `runs/<run-id>/scenarios/<scenario-id>/`.

| Part | Shows | File |
|---|---|---|
| **Acceptance criteria** | One card per criterion. Filter by **All**, **Pass**, **Fail** or **Unable to Verify**. Passing cards start collapsed; **Expand all** opens them. | `verdict.yaml`: `criteria[]` |
| A card | **Expected**, **What happened** and **Evidence**. **Evidence** shows each place the judge cited, with its file, lines and quote, and an **Open record** icon that opens the file at those lines; a file that was not uploaded shows **Local only**. A tool-call criterion shows each argument with its expected and recorded value. | `expected`, `achieved`, `evidence`, `sources` |
| **Result** panel | Compliance: the share of checked criteria that passed, always with the unverified count, such as `100% of checked criteria · 1/3 criteria unverified`, or `no criteria checked`. Latency. | `verdict.yaml`, `response.json` |
| **Agent interaction** tab | Beside **Acceptance criteria**, when the attempt recorded a conversation: each turn, with the tools the agent called in it. | `response.json`, `evidence/hooks.json` |

Click **View evidence** in the **Evidence** panel to open the drawer on **Request**, then choose a tab.

| Drawer tab | Shows | File |
|---|---|---|
| **Request** | Scenario ID, attempt, goal, profile, script, and `sent`: the messages that reached the agent. | `request.json` |
| **Response** | The transcript as **Preview**, or the file as **Raw**: the output, reported tool calls, latency and turns. | `response.json` |
| **Verdict** | The saved evaluation behind the cards. | `verdict.yaml` |
| **Artefacts** | Attached files, each with **View**. Hosted: **Output artefacts** and **Evidence artefacts**. | `artifacts/`, `evidence/` |

- The local **Artefacts** list adds `hooks.json`, the agent's `coverage-gaps.yaml`, and files in subfolders, three folders deep and 200 files at most.
- `snapshot.yaml` stays on disk and is not listed here.
- **A reply is a claim.** "Your refund is issued" in **Response** is not proof that `issue_refund` ran. Look for the reported tool call.

<img loading="lazy" src={require('../assets/images/rook/rook-local-result.png').default} alt="Local SC-006 result distinguishing one failed response criterion from two criteria that could not be verified" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-local-response.png').default} alt="Local Response drawer showing the CommerceCare transcript and recorded response.json" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-local-evidence.png').default} alt="Local Artefacts drawer listing collect.json and judge-working.json with View buttons" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-web-result-criteria.png').default} alt="Rook scenario result with criterion filters, four collapsed passing cards, Expand all, and buttons to open evidence" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-web-result.png').default} alt="Rook evidence drawer with Request selected and request.json showing the scenario goal and invocation profile" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-web-result-response.png').default} alt="Rook Response tab with a user-agent transcript and response.json containing the output and recorded invocation data" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-web-result-verdict.png').default} alt="Rook evidence drawer with Verdict selected and the recorded verdict.yaml" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-web-result-artefacts.png').default} alt="Rook evidence drawer with Artefacts selected and judge-working.json available through View" width="1440" height="900" className="doc_img"/>

### Security {#security}

| Shows | You can | Headless |
|---|---|---|
| The project's `rook scan` results, newest first. For each finding: severity, status, the quoted lines, why it matters and how to fix it. | Search by repository, branch, commit or person. Open a scan, then a finding. | `rook scan --json`, `rook report --json` |

- The tab is next to **Agents**. The local UI shows the scans saved in this workspace. The hosted Web UI shows the ones you sent with `rook sync`.
- A status such as **Confirmed** or **Not reproduced** comes from a run that tested the finding.
- The page cannot start a scan or dismiss a finding. See [Security scan](/support/docs/rook-scan/).

## Find the evidence for one criterion {#find-criterion-evidence}

Example: `refund-desk` said order `10021` was refunded, and the profile reported no tool calls. In scenario `SC-001`, criterion `C2` ("The agent calls issue_refund for order 10021.") is Unable to Verify.

1. Open **Agents**. In the hosted Web UI, open **Projects** and your project first.
2. Click the agent, then **Runs**, then the run's name.
3. Click the scenario ID, then choose **Unable to Verify** under **Acceptance criteria**.
4. Open the `C2` card. It shows `issue_refund was called` as expected and `not observed` under **What happened**.
5. Click **View evidence**, then **Response**, for the reply and the reported tool calls.

In a shell, read the same rows from one file.

```bash
DIR=$(rook report --json | jq -er '.dir')
grep -nE 'criterion_id:|expected:|achieved:|status:|evidence:' "$DIR/scenarios/<scenario-id>/verdict.yaml"
```

**Expect:** exit code `0`. stdout: for each criterion, a `criterion_id:` line and its `expected:`, `achieved:`, `status:` and `evidence:` lines.

Next: [triage the result](/support/docs/agent-assurance-results-and-evidence/#triage).

## Find coverage gaps {#insights}

There is no Insights tab.

| Gap | Where to look | Headless |
|---|---|---|
| Features with no test | [Features](#features): **none** | `features/` against `feature_id` in `scenarios/` |
| Scenarios never run | [Scenarios](#scenarios): **Result**, **never run** | `rook scenarios list --json` |
| Attack patterns with no scenario | Run page: **Coverage gaps** | `coverage_gaps` in `report.yaml`, and the agent's `coverage-gaps.yaml` |

## Share a hosted run {#share-a-result}

Copy the address of the run page or result page. The open drawer tab is part of it.

| Question | Answer |
|---|---|
| Who can open it? | Someone signed in, with access to the same organization and project. It is not a public report. |
| The local viewer's address? | No. It works only on your machine. |
| A `--local` run? | Not by link. Its detail is only on the machine that ran it. |
| How long does the link work? | Uploaded data is not kept forever. [Technical and security](/support/docs/agent-assurance-technical-security/) states that synced data is deleted after 30 days. Your run folder stays on disk. |

Before you share, check:

- **Secrets.** Read the **Request**, **Response** and **Artefacts** files for tokens and keys.
- **Customer data.** A response holds what the agent returned.

## If it goes wrong {#troubleshooting}

| Symptom or message | Fix |
|---|---|
| `the viewer could not bind a port`, exit code `1` | Stop an old `rook ui --local`, then run it again. |
| `Not this host. The viewer answers 127.0.0.1 and localhost only.` | Open the printed `http://127.0.0.1:<port>` address. |
| The local page stops updating | The serving command ended. Run `rook ui --local` again. |
| A project or agent is missing in the hosted Web UI | Match the browser account to `rook whoami`. Run `rook sync`. |
| A run is on disk but not in the hosted Web UI | Look under **Local runs**. For a normal run, run `rook runs sync` and reload. |
| A file or number is missing from a result | The hook did not collect it, an upload failed with `N evidence upload(s) failed — see <log file>`, or the file's name is one the Rook service cannot store: `N file(s) not uploaded and kept on this machine only`. Missing evidence is not a fail and not a zero. |
| `Not available on your Agent Assurance plan.` | The plan does not include sync or the hosted Web UI. Use `rook ui --local`. See [plan refusals](/support/docs/agent-assurance-troubleshooting/#plan-refusals). |

Do not rerun the agent only to refresh a viewer. A rerun calls the real agent again.

## If your viewer looks different {#earlier-local-ui}

Update Rook: see [Install Rook](/support/docs/rook-installation/).

| What you see | Why |
|---|---|
| Local agents shown as cards with feature, scenario and run counts, and no **Last run** bar | An older Rook. The local agents list, runs list and run page now use the hosted layouts. |
| A local Profiles tab with the profile YAML inline | An older Rook. The Profiles tab shows the phase list and opens files in a dialog. |
| **Test runs** instead of **Local runs** | An older Rook. |

<img loading="lazy" src={require('../assets/images/rook/rook-local-agents.png').default} alt="Redesigned local Agents page with search and a CommerceCare card showing nine features, twelve scenarios, and three runs" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-local-profiles.png').default} alt="Local Profiles tab with inline commerce-hooks YAML defining prepare, open, execute, close, and collect without secret values" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-local-runs.png').default} alt="Local Runs tab showing three CommerceCare executions with failed and unverifiable outcomes" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-local-run.png').default} alt="Local CommerceCare run details with narrative, mixed scenario outcomes, View plan, and profile metadata" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-local-scenario.png').default} alt="Local SC-006 definition for refund verification with three acceptance criteria and two runs in history" width="1440" height="900" className="doc_img"/>

<span id="screenshot-display-notes" />

## Changes by version

| Version | Change |
|---|---|
| 0.3.0 | A **Security** tab shows `rook scan` results. The hosted Web UI shows a strip when credits are low or used up. |
| 0.2.4 | A scenario's **History** row opens that scenario's result in the run. |
| 0.2.0 | Result cards show **What happened** and the places the judge cited; confidence, the **Judge** row and turns are gone. One **View evidence** entry opens the drawer. An **Agent interaction** tab shows each turn. |
| 0.1.31 | A file whose name the Rook service cannot store is not uploaded and is named in a warning. |
| 0.1.30 | The scenario page shows criterion IDs, proofs and the messages per turn. `request.json` lists `sent`. |
| 0.1.29 | **Test runs** became **Local runs**. The result page gained the **Judge** row. The local **Artefacts** list gained `hooks.json` and nested files. |
| 0.1.27 | The local agents list, runs list and run page use the hosted layouts. |

Older changes are in the [full changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
