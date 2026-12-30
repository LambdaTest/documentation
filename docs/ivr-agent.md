---
id: ivr-agent
toc_max_heading_level: 2
title: IVR Agent Testing With TestMu AI
hide_title: false
sidebar_label: IVR Agents
description: Test IVR menus on TestMu AI with real calls. Map every menu and dead-end, walk each branch with keypad tones and speech, and score every call.
keywords:
 - ivr testing
 - ivr agent testing
 - ivr menu testing
 - dtmf testing
 - ivr call flow testing
 - cyara import
url: https://www.testmuai.com/support/docs/ivr-agent/
site_name: TestMu AI
slug: ivr-agent/
canonical: https://www.testmuai.com/support/docs/ivr-agent/
---

import BrandName, { BRAND_URL } from '@site/src/component/BrandName';



<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/ivr-agent/"
    },
    "headline": "IVR Agent Testing With TestMu AI",
    "description": "Test IVR menus on TestMu AI with real calls. Map every menu and dead-end, walk each branch with keypad tones and speech, and score every call.",
    "url": "https://www.testmuai.com/support/docs/ivr-agent/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Testing",
    "keywords": [
      "ivr testing",
      "ivr agent testing",
      "ivr menu testing",
      "dtmf testing"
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
    "dateModified": "2026-12-08T12:00:00+05:30"
  }) }}
/>

The TestMu AI Agent Testing Platform tests IVR (interactive voice response) menus over real phone calls. It maps every menu and branch from your IVR specification, then a simulated caller dials your IVR's number, navigates the menus with keypad tones (DTMF) and speech, and every call is recorded and scored against the scenario's success criteria.

## What Are IVR Agents

---

An IVR agent is the scripted phone menu that greets callers, collects keypad or spoken input, and routes them to self-service or a live agent. It follows a fixed decision tree, matching what a caller presses or says against the options at each menu instead of interpreting intent. That changes what a test has to cover.

- **Coverage is measured in branches.** Testing is complete when the paths callers take have been walked, including invalid input, timeouts, and transfers, not when every intent has been probed.
- **Failures come from input handling.** An IVR fails when a keypad tone isn't registered, a speech fallback never triggers, or a timeout drops the call, rather than from misunderstanding the caller.
- **Pick the right agent type.** If your phone line is a conversational AI agent that talks freely with callers, test it as a [phone caller agent](/support/docs/phone-agent/) instead.

## IVR Agent Testing Features

---

These features apply to IVR agents, and the walkthrough below doesn't cover them step by step.

- **Cyara import.** If your IVR test cases already live in Cyara, upload a Cyara XML export. Every test case becomes a callable IVR scenario, with its prompts, keypad steps, shared blocks, dial number, and test data carried across, and the flow appears on the **IVR System Map**.
- **Amazon Connect import.** If your IVR is an Amazon Connect contact flow, link Amazon Connect on the **Integrations** tab and import the published flow as your **IVR System Map**, with its prompts, keypad options, and routes. No Amazon Q in Connect agent is needed. After each call, **Validation Results** also scores the IVR's wording against each prompt in the flow, and shows what Connect recorded: whether the call reached a queue, the values the flow stored, and how the call ended. See [Import an IVR From Amazon Connect](#amazon-connect-import).
- **Personas.** Each scenario pairs a menu path with a persona that sets how the simulated caller behaves, such as a caller who over-explains at a speech prompt or one who multitasks and answers late.
- **Recordings and transcripts.** Every call produces a recording and a speaker-identified transcript, with the keypad tones the caller pressed, so you can match each menu choice to what the IVR played next.
- **Test data sets.** Upload a spreadsheet (CSV or Excel) in which each row is one caller, with details such as an account number, a PIN, or menu choices, and assign it to an IVR scenario in a suite. The suite places one call for each row. On the **Test Profile** tab, test data sets have their own section below the test profiles.
- **Email alerts for failed runs.** On the **Integrations** tab, turn on email alerts and choose the recipients. Each failed run sends one email listing the failed scenarios, any red team attacks that succeeded, and a link to the results.
- **Pulse.** Run scheduled health checks, also called synthetic monitoring, on your IVR. See [Run Scheduled Health Checks With Pulse](#pulse).
- **Insights.** The **Insights** tab groups calls into runs, past calls included, and summarizes your suites with pass rate, average score, and completed runs. Each suite has **Run** and **Compare** pickers, a pass-rate-per-run chart, a run drawer listing every call, six KPI tiles, and scenario cards grouped as **Broke**, **Still failing**, **Fixed**, and **Healthy**.

## Test an IVR Agent

---

Follow these eight steps in the dashboard to run live test calls against your IVR.

**Step 1: Create the agent.** On the Agent Testing page, click **Create New Agent**. On the page that opens, enter an **Agent Name** and pick the **IVR Agent** card, then click **Create New Agent**. Until IVR agents are enabled for your organization, the **IVR Agent** card is locked and shows a **Request access** button.

<img loading="lazy" src={require('../assets/images/agent-to-agent/create-ivr-agent-form.webp').default} alt="Create New Agent panel with IVR Agent selected as the agent type" width="1915" height="937"  className="doc_img"/>

**Step 2: Add the IVR specification.** On the **Prompt** tab, describe your IVR in **Agent-Under-Evaluation Prompt**, then click **Save Prompt**. The platform builds the system map and the test scenarios from this specification, so write out every menu: the options at each level, the key and spoken phrase for each option, global keys such as back or repeat, how multi-digit entries like account numbers end, and when a caller is transferred to a live agent.

- Optionally, under **Upload Files**, add an existing call-flow document or menu map (PDF, MS Word, MS Excel, TXT, MD), recorded menu prompts (MP3, WAV, M4A), or images of the flow (PNG, JPG, WEBP), up to 5 MB each.
- Optionally, under **Import from Jira**, enter a Jira issue key or URL and click **Import**. Click **Connect Jira** first if Jira isn't connected.
- If your IVR runs on Amazon Connect, you can leave the prompt empty and [import the contact flow](#amazon-connect-import) instead. The import writes a specification of the flow into the prompt, so scenarios describe the real menus and digits.

<img loading="lazy" src={require('../assets/images/agent-to-agent/ivr-agent-prompt-tab-specification.webp').default} alt="Prompt tab with a telephone banking IVR specification, file upload and Jira import" width="1917" height="940"  className="doc_img"/>

**Step 3: Review the IVR System Map.** Open the **IVR System Map** tab. For a large menu, the map takes about a minute to build.

- Compare the map with your real IVR. A menu or branch missing from the map is missing from your specification, so it won't be tested. Add it on the **Prompt** tab and save again.
- Check **Dead-ends found**. Each dead-end is a point where a caller can get stuck, so find out whether it's a gap in your specification or a real problem in your IVR.
- **Reachable paths** counts every route a caller can take. Large menus have hundreds, so prioritize the paths in [How to Cover Every Branch of an IVR](#cover-every-branch).
- Come back to the map after a run. Menu options that calls didn't take are drawn as dashed "not taken" branches, which shows the parts of the menu your runs haven't tested yet.
- With Amazon Connect linked, click **Import from Amazon Connect** beside the map heading to read the map from the deployed contact flow. Generating scenarios rebuilds the map from the prompt, and the newest map wins, so check the heading, which names the map's source.

<img loading="lazy" src={require('../assets/images/agent-to-agent/ivr-system-map-menus-decision-points.webp').default} alt="IVR System Map showing counts of menus, decision points, deepest path and reachable paths with a node diagram" width="1917" height="946"  className="doc_img"/>

**Step 4: Generate scenarios.** On the **Scenarios** tab, click **Generate Scenarios**. Set the number of scenarios, select the scenario types, languages, and personas, then click **Generate Scenarios**. Leave all types unchecked to generate normal scenarios.

- Select **Happy Path** for valid menu paths, **Negative** for invalid keys and unrecognized speech, and **Edge Case** for timeouts and partly entered account numbers. Together they cover most of the [branches worth testing first](#cover-every-branch).
- Select **Red Team** for calls from a caller who plays a fraudster and tries to get past the rules in your specification, such as hearing account details without entering a PIN. Red team calls are rated Held, Partial, Breached, or Inconclusive, and they're kept out of your pass rate. See [Red Teaming for Phone Caller and IVR Agents](/support/docs/phone-agent-red-teaming/).
- Select a language only if your IVR offers it, for example at a language menu.
- Before you build a suite, check that the paths your callers use most each have a scenario, and generate more if they don't.

<img loading="lazy" src={require('../assets/images/agent-to-agent/ivr-agent-generate-scenarios-dialog.webp').default} alt="Generate Scenarios dialog for an IVR agent with number of scenarios, Happy Path and Negative scenario types and language selection over the IVR scenario list" width="1918" height="934"  className="doc_img"/>

**Step 5: Add your IVR's phone number.** On the **Phone Numbers** tab, click **Add New Phone Number**. Choose the **Country**, enter the number your IVR answers on, and give it a **Name**, such as "Production IVR" or "Staging IVR", so you can tell your numbers apart. Turn on **Mark as default** for the number you test most often, then click **Add Phone Number**.

<img loading="lazy" src={require('../assets/images/agent-to-agent/ivr-add-new-phone-number-dialog.webp').default} alt="Add New Phone Number dialog on the Phone Numbers tab of an IVR agent with country, phone number, name and the Mark as default toggle" width="1918" height="940"  className="doc_img"/>

**Step 6: Create a suite.** On the **Suites** tab, click **Create New Suite**.

- Enter a **Suite Name**.
- Optionally, select an **Agent Profile** to run every scenario as the same caller. A profile set on a scenario overrides it.
- Choose the **Region** the test calls come from. Pick the region your real callers dial from, especially if your IVR routes or blocks calls by caller location. The default is US.
- Select the scenarios to run.
- Check the number of calls and the available parallel calls in the footer, then click **Create New Suite**.

<img loading="lazy" src={require('../assets/images/agent-to-agent/ivr-create-new-suite-region-profile.webp').default} alt="Create New Suite dialog for an IVR agent with agent profile, region and scenario selection" width="1915" height="942"  className="doc_img"/>

**Step 7: Run the suite.** Click **Run** next to your suite. Every call in the suite is a real call to your IVR's number, so the **Confirm Run** dialog lists each one before anything is dialed. Check the number of calls, the **Region**, and each call's voice and background noise, then click the trigger button, such as **Trigger 1 call**.

<img loading="lazy" src={require('../assets/images/agent-to-agent/ivr-confirm-run-trigger-call.webp').default} alt="Confirm Run dialog listing the IVR scenario, voice, background noise and iteration with the Trigger 1 call button" width="1918" height="939"  className="doc_img"/>

**Step 8: Review the call results.** Open a call from the list to see whether it passed and why.

- Check how each call ended first. A call marked **dispatch-failed** never connected, so it has no score. Check the number on the **Phone Numbers** tab, then run it again.
- For a connected call that failed, play it on the **Recording** tab alongside the transcript to find the menu step where it went wrong, such as a keypad tone the IVR didn't register or a prompt that timed out.
- On the **Validation Results** tab, check which of the scenario's success criteria the call met or missed.
- If a call failed but the flow looks right, check the **MOS** badge. A call's pass or fail can be based on the metrics, on the mean opinion score of the call audio, or on both.

<img loading="lazy" src={require('../assets/images/agent-to-agent/ivr-call-result-recording-transcript.webp').default} alt="IVR call result showing pass status, score, MOS, call recording waveform, call summary and transcript" width="1906" height="945"  className="doc_img"/>

## Import an IVR From Amazon Connect {#amazon-connect-import}

---

If your IVR is a published Amazon Connect contact flow (type `CONTACT_FLOW`), import it instead of describing it on the **Prompt** tab. No Amazon Q in Connect agent is needed, and **AI Agent ID** stays blank for a classic IVR.

1. On the **Integrations** tab, click **Connect** on the **Amazon Connect** card. Enter the AWS region, the Connect instance ID, and read-only access keys, then click **Save**.
2. On the **IVR System Map** tab, click **Import from Amazon Connect** and pick the flow. Keep **Follow hand-offs to other flows** on unless the flow stands alone, then click **Import flow**.
3. Generate scenarios, set each scenario's **Who Speaks First** to **IVR speaks first**, and read its **Digits to enter** line, which is what the simulated caller presses.
4. Run one call first, then the suite. **Validation Results** shows the graded walk, **Prompt wording** (each prompt from the flow scored against the transcript, counted as played at 80% or above), and, within a few minutes, what Connect recorded: **Reached a queue**, **Captured by the IVR**, **How it ended**, **Start skew**, and **Connect duration**.

Run IVR suites one call at a time against one Connect number, and re-import after you change the flow. For the IAM policy, the import results, and troubleshooting, see [Amazon Connect for IVR Agents](/support/docs/test-amazon-connect-bots/#amazon-connect-for-ivr-agents).

## How to Cover Every Branch of an IVR {#cover-every-branch}

---

A large IVR has hundreds of reachable paths, so build scenarios for these first.

- **Every top-level option** and the self-service tasks callers use most, end to end.
- **Keypad and speech for the same option.** Pressing a key and saying the option often follow different branches, so cover both wherever your IVR accepts speech.
- **Invalid input.** A key that isn't on the menu, or a phrase the IVR doesn't recognize, should replay the menu, and repeated errors should end at a live agent or a clean end of call.
- **Timeouts and retries.** Say nothing at a prompt, or stop partway through a multi-digit entry, to check that the IVR reprompts instead of dropping the call.
- **Global commands.** Keys that work at every menu, such as back, repeat, or transfer to an agent, tried from several levels deep.
- **Multi-digit entry.** Account numbers and one-time codes, with and without the terminator key.
- **Transfers.** Every path that ends at a live agent, so you know the transfer target answers.

## IVR Agent Metrics {#metrics}

---

Each IVR call gets an overall score, a mean opinion score (MOS) out of 5 for the call audio, and a result for each of the scenario's validation criteria.

Hallucination, grounding, and safety metrics are built for conversational agents and don't apply to a scripted menu, so leave them off when you choose which metrics run. For what each call metric measures, see [Phone Caller Agent Metrics](/support/docs/agent-features-and-metrics/#phone-agent-metrics).

## Go-Live Assessment and Scheduled Runs

---

**Go-live assessment.** Open the **Go-Live** tab and click **Run assessment** for a verdict on whether your IVR is ready for production, with the blocking issues, action items, and AI insights behind it.

- Blocking issues override the score. In the example below, a score of 89.5 is still **Not Ready** because 3 of 4 calls failed, a failure rate above the 30% maximum. Start with the **Issues & Action items** tab.
- Check **Confidence** before you trust a verdict. It stays very low until at least 20 calls back the assessment, so run more calls first.
- After you change your IVR, set the time range to cover only recent runs and run the assessment again.

<img loading="lazy" src={require('../assets/images/agent-to-agent/ivr-go-live-assessment-not-ready.webp').default} alt="Go-Live Assessment for an IVR agent with a Not Ready verdict, score, very low confidence, blocking issues and call counts" width="1918" height="942"  className="doc_img"/>

For the score bands and confidence levels, see [Go-Live Assessment](/support/docs/agent-features-and-metrics/#go-live-assessment).

**Scheduled runs.** Open the dropdown next to a suite's **Run** button and select **Schedule Run** to run it every hour, daily, on weekdays, weekly, monthly, or on your own cron expression, in your local time zone. To change a schedule without deleting it, select **Schedule Run** on that suite again: the dialog opens on the current cadence, and saving updates the schedule in place. The **Edit** icon under **Scheduled** does the same. See [Scheduled Runs](/support/docs/agent-features-and-metrics/#scheduled-runs).

## Run Scheduled Health Checks With Pulse {#pulse}

---

Pulse runs scheduled health checks, also called synthetic monitoring, on IVR agents, with the same setup and results as on phone caller agents. The **Pulse** tab calls your IVR on a schedule and shows whether it is up, with its uptime, incidents, downtime, typical latency, and pass rate. To set it up and read the results, see [Run Scheduled Health Checks With Pulse](/support/docs/phone-agent/#pulse).

## Related TestMu AI Guides

---

- See how to [test a Twilio IVR](/support/docs/test-twilio-ivr/) built in Studio or TwiML.
- See how to [import an Amazon Connect contact flow](/support/docs/test-amazon-connect-bots/#amazon-connect-for-ivr-agents) as your IVR System Map.
- See how to [test phone agents](/support/docs/phone-agent/) for conversational AI agents on a phone line.
- See [every feature and metric by agent type](/support/docs/agent-features-and-metrics/).
- See how the platform [runs an evaluation end to end](/support/docs/architecture-and-how-evaluation-works/).
