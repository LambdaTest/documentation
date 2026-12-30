# Kane Exploration: Map Your Web App and Design Tests

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Kane Exploration starts from the URL of your web app and sends browser agents through it on HyperExecute. The agents click, type and follow links through every screen they can reach, and build a map of the app's screens, the flows between them and the issues they find. While the agents explore, Kane Exploration designs use cases, acceptance criteria, scenarios and tests from the map into your Test Manager project.

Kane Exploration is part of both KaneAI and Kane CLI. Explorations started from either one save into the same Test Manager project, so a team can start a run in KaneAI and pull the designed tests into a folder with Kane CLI.

Use Kane Exploration when you have an app but no written requirements, or to find the flows your requirements missed. Use KaneAI test generation from a PRD or a spec when you have one.

## Before you start

- A TestMu AI account on a plan that includes Kane Exploration.
- A Test Manager project for the exploration. You can create one during setup. One project holds one exploration of one URL.
- Permission to create test cases in that project. Without it, the map still builds, but no tests are designed.
- Credits. An exploration and each design job spend credits. See [How credits are consumed](#how-credits-are-consumed).

## Start an exploration

To explore an app in a new project, select **Exploration** in the AI Test Factory sidebar and then **New Exploration**. Enter a **Project name** and an **Application URL**. This flow creates a new project for the exploration and its findings.

To use an existing project, follow the steps below.

1. Open your Test Manager project and select the **Exploration** tab. A project that has never been explored shows **Map this application before you test it**, with a **Set Up Exploration** button and the matching `kane-cli explore run` command for anyone who prefers the terminal.

2. Select **Set Up Exploration**.
3. Under **Objective**, fill in the **Exploration name**, the **Application URL** (a test or staging environment where you can) and the **Objective**, which tells KaneAI what to explore and what to report. The suggestions under the field (**Sign-in and account basics**, **Payments and refunds**, **Everything reachable**) fill in a starting objective.
4. Under **What KaneAI may do**, choose **Allow changes** or **Read-only**. **Allow changes** is the recommended option and is selected by default. It fills in and submits forms, so KaneAI can reach more screens, but it may create, edit and delete records. **Read-only** looks, clicks and validates, and never submits a form that changes data.
5. Add any **Allowed domains** beyond your application's own domain, which is always included. Add **Instructions for KaneAI** if the app needs them.

6. In step 2, **Review and launch**, check the settings and start the first run. The run is queued on HyperExecute and keeps going if you close the tab.

When **Allow changes** is selected, KaneAI shows a warning to use an environment with disposable test data. Choose **Read-only** for any environment where data must not change.

## Watch a run

While a run is going, the **Exploration** tab shows its progress (**Queued**, **Machine picked up**, **Exploring**, **Saving the map**), the screens, flows and findings found so far, and each cloud browser with what it is doing right now. Open a browser to watch it live. The **Activity** panel lists what KaneAI did, newest first. Select **Stop Run** to end the run early.

Decisions on the map lock while a run is live, and open again when the run ends.

## Read the overview

When a run ends, the **Overview** tab summarises it in one line, for example how many flows broke and how many high-severity findings need review. It shows totals for screens (and the business areas they fall into), flows, findings, linked bugs and use cases written.

- **Needs Attention** lists what KaneAI needs from you, such as sign-in details it could not get past, changed screens to confirm, findings to review, and broken or changed flows.
- **Runs** shows what each run added to the map.

## Read the map

Select the **Graph** tab to open the map.

- Screens are grouped into business areas, such as Home and help or Brand products. Zoom out to see the areas, or switch between **Areas**, **Screens** and **Details**.
- Each screen card shows its path, its number of findings, how much of it is left to explore, and its links in and out.
- Screens are tagged **Entry**, **New** or **Changed** compared with the previous run.
- Use **Find a screen** to jump to one screen, and the run picker to view the map as it was after an earlier run.

The **Screens** tab lists every screen in a table. The **Flows** tab lists every flow with its route, its status (**Verified**, **Changed** or **Broken**), its findings and the last run that checked it. Flows that make up a full user journey carry a **Journey** label. Export the list with **Export CSV**.

## Review findings

Detectors check every screen for console errors, failed network requests, broken links, slow requests and accessibility violations, and re-check earlier findings on later runs. The **Findings** tab lists every finding with its severity, kind, screen, how many times it was seen and the last run that saw it. Filter by **Severity**, **Kind**, **Business area** or **Labels**, and group by severity or business area. Findings that first appeared in the latest run are tagged **New**.

Open a finding to see its Evidence Pack. The **Evidence** tab shows where it happened (a screenshot from the run), what happened, what was expected, and any other screens with the same problem. **Occurrences**, **Labels and Notes** and **History** sit beside it. Use the bug button to file the finding as a bug in your tracker. KaneAI re-checks linked bugs on the next run.

## Teach the next run

On the map, add labels and notes, mark a flow or a finding as correct or incorrect, and mark a screen or a control as **do not touch**. The explorer reads these when its next run starts, so they are read-only while a run is going.

## The tests it designs

After a run, Kane Exploration writes use cases and test cases into the project. They appear on the **Use Cases** tab with a **From exploration** label, the run that wrote them and the number of test cases under each one. Each use case comes from flows on the map and stays **Not proven** until a passing run proves it.

Kane Exploration designs and saves tests but never runs them, so a person reviews each one before it runs. To run them locally or in CI, pull them into a folder with Kane CLI and run them:

```bash
kane-cli context pull --project <project-id>
kane-cli testrun run
```

The project's **Insights** tab also carries an **Exploration** card with the latest map's screens, new findings and use cases, and an **Open Exploration** button.

## Trace every use case to its proof

The **Traceability** tab shows how every use case in the project traces from its sources to its acceptance criteria, the scenarios that prove them, and the evidence. Use cases written by Kane Exploration appear here next to use cases from your PRDs, designs and tickets, so one graph covers the whole project.

The graph reads left to right in six columns:

- **Source**: the documents a use case came from, such as a PRD, a Figma file or a ticket, with its version.
- **Business entity**: the business area the use case belongs to, such as Payments or Accounts.
- **Use case**: each use case with its risk level and how much of it is covered.
- **Scenario**: the test cases designed for the use case, with their latest result (**Passed**, **Failed** or **Not automated**) and type (**Positive**, **Negative** or **Edge**).
- **Acceptance criteria**: the checks each scenario must meet, with the expected value and a status (**Proven**, **Failing**, **Not asserted**, **Weak evidence** or **No test yet**).
- **Evidence**: the sealed `.evidence` pack from the run that proved or failed each criterion.

The bar above the graph counts every acceptance criterion in the project by status: proven, failing, not asserted, weak, stale, no test and pending run. Lines between nodes follow the same colours: green for proven, red for broken, amber for not proven yet, a dashed line for a missing link and a dotted line for an invariant.

Switch between four views at the top of the graph:

- **Proof** shows which criteria a passing run has proven.
- **Impact** shows everything a node feeds and depends on, so you can see what a change to one source or test would touch.
- **Gaps** shows only the use cases whose criteria are failing, not asserted, weakly proven or without a test.
- **Changes** shows what changed since an earlier run, with each item marked **Broke**, **Fixed** or **Changed**.

Select any node to open its details. A scenario's panel shows its status, its blast radius (how many criteria and tests it feeds, and how many sources, business entities and use cases it depends on), its criteria, and a trace back to its source, business entity, use case and test.

- Use **Open scenario** to go to the test case, or **Add criterion** to add a check.
- Use **Find a node** to search by name or ID, the run picker to view the graph as of an earlier run, and **Trace** to follow one path end to end.

## Reports

The **Reports** tab on **Traceability** lists the reports built from the project's runs and use cases, with each report's type, creator and date range. Filter by **Report Type** or search by name, and select **Generate New Report** to build a new one for a date range.

An **Assurance coverage** report shows, for a date range, which acceptance criteria a passing test proves and where coverage is lost. Coverage is broken down by business entity, with use cases, failing criteria, high-risk items not covered and criteria proven for each. The **Where coverage is lost** section groups the remaining criteria as failing, not asserted, weak evidence, stale, no test yet and pending run.

## Run it again

Select **Re-explore** on the **Exploration** tab. Everything is prefilled from the last run, so change only what you need, then review what changed and start the next run.

- The application URL cannot change, because the map belongs to that URL. To explore another URL, start a new project.
- Each new run adds to the same map: it tags new and changed screens, re-checks the flows that changed and reruns earlier findings.
- Only one run of an exploration can go at a time.

## How credits are consumed

Kane Exploration has no fixed credit rate per minute, per run or per use case. Credits are calculated from the LLM tokens each run consumes.

Usage depends on:

- The size of your application.
- The number of screens and flows explored.
- How broad your objective and instructions are.

As a guide:

| Run length | Typical usage |
|------------|---------------|
| 15 to 50 minutes | About 150 to 350 credits |
| Reaches the 90-minute limit | About 400 to 700 credits |

Large applications can use more. Exploration is AI-driven and may take a different path each time, so usage can vary between runs even when the application and instructions are the same.

Design jobs, which write use cases and test cases from the map, also spend credits. Running an exploration again adds to the existing map and spends credits for the new run, which may be more or less than the previous run.

If your credits run out during an exploration, the run stops with a credit error. [Add credits](https://billing.lambdatest.com/billing/credits), then run the exploration again.

To keep usage low, start with one area of your application and give a focused objective. Admins can see credit usage under [Billing > Credits](https://billing.lambdatest.com/billing/credits). In Kane CLI, `kane-cli explore sessions ` lists the credits each run used.

## Related

- [Kane CLI: Exploration](https://www.testmuai.com/docs/kane-cli-exploration): start and manage explorations from the terminal
- [Kane CLI: Test Generation and Exploration Use Cases](https://www.testmuai.com/docs/kane-cli-test-generation-exploration)
