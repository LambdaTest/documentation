---
id: test-amazon-connect-bots
toc_max_heading_level: 2
title: Amazon Connect Integration for TestMu AI Agent Testing
hide_title: false
sidebar_label: Amazon Connect
description: "Connect Amazon Connect to TestMu AI: import an AI agent's prompt and tools to check its tool calls, or a contact flow as an IVR agent's system map."
keywords:
 - amazon connect integration
 - test amazon connect agents
 - amazon q in connect testing
 - amazon connect ai agent testing
 - test amazon connect bots
 - amazon connect ivr testing
 - amazon connect contact flow testing
url: https://www.testmuai.com/support/docs/test-amazon-connect-bots/
site_name: TestMu AI
slug: test-amazon-connect-bots/
canonical: https://www.testmuai.com/support/docs/test-amazon-connect-bots/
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
      "@id": "https://www.testmuai.com/support/docs/test-amazon-connect-bots/"
    },
    "headline": "Amazon Connect Integration for TestMu AI Agent Testing",
    "description": "Connect Amazon Connect to TestMu AI: import an AI agent's prompt and tools to check its tool calls, or a contact flow as an IVR agent's system map.",
    "url": "https://www.testmuai.com/support/docs/test-amazon-connect-bots/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Testing",
    "keywords": [
      "amazon connect integration",
      "test amazon connect agents",
      "amazon q in connect testing"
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
    "dateModified": "2026-11-20T12:00:00+05:30"
  }) }}
/>

The Amazon Connect integration connects an agentic self-service AI agent built on Amazon Connect (Amazon Q in Connect) to a Phone Caller agent in the TestMu AI Agent Testing Platform. When you save the connection, TestMu AI imports the agent's prompt and tools. After each test call ends, it reads the tool calls the agent made and checks them against the scenario.

On an IVR agent, the same Amazon Connect card imports a published contact flow as the agent's **IVR System Map**. No Amazon Q in Connect agent is needed, and after each test call TestMu AI checks the IVR's prompt wording against the flow and reads back what Connect recorded for that contact. See [Amazon Connect for IVR Agents](#amazon-connect-for-ivr-agents).

Without the integration, TestMu AI still tests any Amazon Connect phone number, with transcripts, recordings, grading, and call quality metrics. Connect it on a Phone Caller agent when you also want the prompt imported and the tool calls checked, or on an IVR agent when you want the contact flow imported, the prompt wording checked, and the Connect contact read back.

## Integration at a Glance

---

| Item | Details |
|---|---|
| **Agent type** | Phone Caller, inbound. TestMu AI calls the Amazon Connect number that routes to your AI agent. For IVR agents, see [Amazon Connect for IVR Agents](#amazon-connect-for-ivr-agents). |
| **Supported AI agents** | Agentic self-service AI agents (the **ORCHESTRATION** type) in Amazon Q in Connect. |
| **Where you connect** | The agent's **Integrations** tab, on the **Amazon Connect** card. |
| **What you need** | The AWS region, the Connect instance ID, the AI agent ID (optional on an IVR agent), and read-only AWS access keys. |
| **What is imported** | The AI agent's prompt and tools, when you save. |
| **What is checked** | Whether the agent called each tool a scenario expects, with the arguments and result of every call. |
| **What else you get** | An **Agent Trace** for each call: every agent turn with the model calls and tool calls inside it. |
| **When tool calls appear** | Up to a minute after the call ends. |

## Prerequisites

---

These prerequisites are for a Phone Caller agent. An IVR agent needs no Amazon Q in Connect agent: see [IVR Prerequisites](#ivr-prerequisites).

### In AWS

- An Amazon Connect instance with an agentic self-service AI agent in Amazon Q in Connect, and a phone number whose contact flow routes callers to it. The AI agent must be the **ORCHESTRATION** type. Other AI agent types aren't supported.
- An access key ID and secret access key for an IAM user or role with read-only access: the describe, list, and search permissions for Amazon Connect, Amazon Q in Connect, and Contact Lens. Use a dedicated identity for testing.

### In TestMu AI

- A Phone Caller agent with the call type **Inbound (Bot receives calls)**, with the Amazon Connect phone number added on its **Phone Numbers** tab. See [Test an Inbound Phone Agent](/support/docs/phone-agent/#test-an-inbound-phone-agent-pre-analysis).

:::warning
AWS access keys are secrets. Enter them only in the integration form, never in a scenario, prompt, test data file, or source code.
:::

## Connect Amazon Connect

---

1. Open the Phone Caller agent and select **Integrations**.
2. Select **Connect** on the **Amazon Connect** card.

<img loading="lazy" src={require('../assets/images/agent-to-agent/amazon-connect-integration-settings.webp').default} alt="Amazon Connect Integration Settings panel open over the Integrations tab, with the AWS Region, Connect Instance ID, AI Agent ID, and Access Key ID fields" width="1915" height="943" className="doc_img"/>

3. Fill in the fields, then select **Save**. TestMu AI imports the AI agent's prompt and tools.

| Field | Where to find it |
|---|---|
| **AWS Region** | The region your Connect instance runs in, such as `us-west-2`. A region that doesn't match the instance is the most common reason the instance isn't found. |
| **Connect Instance ID** | Copy the instance ARN from the instance's overview page in the AWS console, and keep only the UUID after `instance/`. |
| **AI Agent ID** | In the Connect console, under **Amazon Q** → **AI agents**. Pick the agentic self-service agent that answers your test number. On an IVR agent this field is optional. Leave it blank for a classic IVR. |
| **Access Key ID** and **Secret Access Key** | The keys of the read-only IAM user or role from [Prerequisites](#prerequisites). |
| **Session Token** (optional) | Only for temporary credentials from AWS STS, such as an assumed role. Leave it blank for long-lived IAM user keys. Temporary credentials expire, so a dedicated IAM user with long-lived keys needs less upkeep. |

TestMu AI stores the credentials as HyperExecute secrets, scoped to this agent. One provider can be connected per agent, so use a separate TestMu AI agent to test another AI agent or provider.

## Check the Prompt and Tools

---

Open the **Prompt** tab to check the imported prompt, then generate your scenarios from it. The imported tools appear in the scenario editor.

After you change the AI agent in Amazon Connect, select **Re-sync** on the **Amazon Connect** card so the prompt and tools match what is deployed.

## Select the Expected Tools for Each Scenario

---

Open a scenario and, in the scenario editor, select each tool from the imported catalog that the scenario expects the agent to call.

| Example scenario | Expected tools |
|---|---|
| Order status | `lookup_order` |
| Address change | `verify_customer`, `update_address` |

- Select only the tools the scenario must check. The tool check passes only if the agent called all of them.
- Scenarios with no tools selected still run, without a tool check.
- If the agent's tools change, select **Re-sync** and review the tools selected on each scenario.

## Run a Test and Read the Tool Calls

---

Start with one short scenario and one expected tool in a small suite, to confirm that the call reaches the right AI agent and the tool check works. Then run your suites as for any [inbound phone agent](/support/docs/phone-agent/#test-an-inbound-phone-agent-pre-analysis).

The transcript, recording, and grading are ready as soon as a call ends. The tool calls take up to a minute longer, because Amazon Connect makes a call searchable only once it ends, and TestMu AI reads the tool calls after that.

Open a call and select the **Tool Calls** tab.

| Section | What it shows |
|---|---|
| **Expected Tool Validation** | Each tool selected on the scenario, marked **Called** or **Not Called**. |
| **Selected AUT Tool Calls** | Each call the agent made to a selected tool, with its status, arguments, and result. |
| **AUT Tool Calls** | Every tool the agent called, including tools you didn't select, so unexpected calls are visible. |
| **Other AUT Tool Calls With Issues** | Calls with a problem to tools the scenario didn't select. |
| **Agent Trace** | The agent's own trace of the call: each turn with its model calls and tool calls as a timeline, and any failed step with the reason. |

- Read the transcript and the tool calls together. If the agent says it updated or transferred something while the tool shows **Not Called**, it claimed an action it didn't take.
- A tool that returned an error still shows **Called**, and the call is flagged with the error.
- Each call's arguments are compared with the call's test data and marked **Matches** or **Differs**. These checks don't change the call's result.
- **Not Called** can be the right outcome, for example when the caller never gave the agent the details it needed.

## Amazon Connect for IVR Agents {#amazon-connect-for-ivr-agents}

---

An IVR under test is a contact flow: a keypad menu tree that Amazon Connect runs on its own, with no Amazon Q in Connect agent behind it. So there is no AI agent prompt to import and no tool calls to read back. The flow definition holds every prompt, keypad digit, and route instead, and the integration turns it into the IVR agent's **IVR System Map**. After each test call, TestMu AI compares what the IVR said with the wording in the imported flow, and reads back what Connect recorded for that contact, which gives you evidence from the IVR's own side that a transcript can't.

If you only want to dial the number and grade transcripts, recordings, and call quality, you don't need the integration. Connect it when you want the system map read from the deployed flow, the prompt wording checked against it, or evidence of what the IVR did.

### How the IVR Integration Works {#ivr-integration-at-a-glance}

| Item | Details |
|---|---|
| **Agent type** | IVR. |
| **Supported IVRs** | Any published Amazon Connect contact flow of type `CONTACT_FLOW`. No Amazon Q in Connect agent is required. |
| **Where you connect** | The agent's **Integrations** tab, on the **Amazon Connect** card. |
| **What you need** | The AWS region, the Connect instance ID, and an access key pair for a read-only IAM identity. |
| **What is imported** | The contact flow as the **IVR System Map**, plus a written specification of the flow as the agent's prompt. |
| **What is checked** | The scripted keypad walk, the wording the IVR played against the flow's own prompts, and the contact Amazon Connect recorded for the call. |
| **When results appear** | The graded walk and the prompt wording check come with the call result. The Connect read-back follows within a few minutes, because Connect indexes a contact some time after the call ends. |

### IVR Prerequisites {#ivr-prerequisites}

**In AWS:**

- An Amazon Connect instance with a published contact flow of type `CONTACT_FLOW`, and a phone number routed to it.
- An access key ID and secret access key for a read-only IAM identity. Use a dedicated identity for testing, so you can rotate its keys without touching anything else.

The integration never writes to your Connect instance. These are the only permissions it uses:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "ConnectRead",
      "Effect": "Allow",
      "Action": [
        "connect:ListPhoneNumbersV2",
        "connect:ListContactFlows",
        "connect:DescribeContactFlow",
        "connect:DescribeContactFlowModule",
        "connect:SearchContacts",
        "connect:DescribeContact",
        "connect:ListIntegrationAssociations"
      ],
      "Resource": [
        "arn:aws:connect:REGION:ACCOUNT_ID:instance/INSTANCE_ID",
        "arn:aws:connect:REGION:ACCOUNT_ID:instance/INSTANCE_ID/*",
        "arn:aws:connect:REGION:ACCOUNT_ID:phone-number/*"
      ]
    }
  ]
}
```

- Replace `REGION`, `ACCOUNT_ID`, and `INSTANCE_ID` with your own values.
- `connect:DescribeContactFlowModule` is needed only if your flow hands off to flow modules.
- `connect:SearchContacts` and `connect:DescribeContact` read back the contact after each call. Without them the import still works, but the Connect panel on the call result stays empty.

**In TestMu AI:**

- An agent of type **IVR**. The import and the Connect panel appear only for this agent type. See [IVR Agent Testing](/support/docs/ivr-agent/).
- The Connect phone number added on the agent's **Phone Numbers** tab, so test calls have a number to dial.

:::warning
AWS access keys are secrets. Enter them only in the Amazon Connect integration form, where they are stored as HyperExecute secrets scoped to this agent. Never put them in a scenario, prompt, test data file, or source code.
:::

### Connect Amazon Connect to an IVR Agent {#connect-ivr-agent}

1. Open the IVR agent and select **Integrations**.
2. Select **Connect** on the **Amazon Connect** card.
3. Fill in the fields, then select **Save**. TestMu AI checks the credentials by listing the instance's phone numbers before it stores them, then points you to the **IVR System Map** tab to [import the contact flow](#import-contact-flow).

| Field | Where to find it |
|---|---|
| **AWS Region** | The region your Connect instance runs in, such as `us-west-2`. |
| **Connect Instance ID** | In the Connect console under **Account overview**, or the UUID after `instance/` in the instance ARN. |
| **AI Agent ID** (optional) | Leave it blank for a classic IVR. A contact flow has no Amazon Q in Connect agent, so there is no ID to enter. Fill it in only if your flow hands off to an agentic self-service (**ORCHESTRATION**) agent and you also want that agent's tool calls observed. A saved ID can be removed. |
| **Access Key ID** and **Secret Access Key** | The keys of the read-only IAM identity from [IVR Prerequisites](#ivr-prerequisites). Enter both together: they're saved as a pair. The secret access key is shown only once, when the access key is created. |
| **Session Token** (optional) | Only for temporary credentials from AWS STS. A saved token can be removed. |

One Amazon Connect connection is stored per agent, so saving again replaces it. Once linked, the card shows **Connected**. Select **Re-sync** to re-read the instance after you change anything in AWS. On an IVR agent, the **Prompt** page doesn't offer **Sync from Amazon Connect**: the prompt comes from the flow import.

<img loading="lazy" src={require('../assets/images/agent-to-agent/amazon-connect-ivr-integrations-connected.webp').default} alt="Integrations tab of an IVR agent with the Amazon Connect card showing Connected and a Re-sync button, and the How it works panel linking the IVR agent and Amazon Connect for IVR agents guides" width="1915" height="951" className="doc_img"/>

### Import the Contact Flow as the IVR System Map {#import-contact-flow}

Without the integration, the platform builds the map by reconstructing the phone tree from your prompt and uploaded files. With Amazon Connect linked, you can read the real flow instead.

1. Open the **IVR System Map** tab.
2. Select **Import from Amazon Connect**. It sits beside the map heading, and it also appears in the empty state when no map has been built yet.

<img loading="lazy" src={require('../assets/images/agent-to-agent/amazon-connect-ivr-system-map-import.webp').default} alt="IVR System Map tab of an IVR agent with the Import from Amazon Connect button beside the heading, counts of menus, decision points, deepest path, reachable paths and dead-ends, and the flow drawn as a node diagram" width="1918" height="943" className="doc_img"/>

3. Pick the contact flow that answers your test number. Only flows of type `CONTACT_FLOW` are listed, with archived flows last.
4. Leave **Follow hand-offs to other flows** on unless the flow stands alone, then select **Import flow**. This option stitches the flows this one transfers to into a single map, so a caller's whole journey is covered.

The import does two things: it stores the map, and it writes a specification of the flow into the agent's prompt, which is what scenario generation reads. The result step says what happened to the prompt.

| Prompt result | What it means |
|---|---|
| **Scenario source written** | The agent had no prompt. The flow's specification is now the prompt, so generated scenarios describe the real menus and keypresses. |
| **Scenario source refreshed** | An earlier imported specification was replaced with the flow as it stands now. |
| **Your prompt was left alone** | The agent already has a prompt that an import didn't write, so it was kept. Scenario generation keeps using that text, not the flow. Clear the prompt first if you want the flow to drive it. |

After the import, the map heading names the source and the time of the import, and the action becomes **Re-import from Amazon Connect**. Re-import whenever you change the flow in Connect.

:::caution
Generating scenarios rebuilds the map from the prompt, and the newest map wins. If you import a flow and then generate scenarios, the map you see afterwards is the generated one. Check the heading, which names the map's source, and re-import to put the flow's map back.
:::

### Generate Scenarios From the Imported Flow {#generate-ivr-scenarios}

Generate scenarios as usual from the **Scenarios** tab. Because the prompt now holds the flow's specification, each scenario names a route that exists in the contact flow, such as a billing menu that returns to the main menu.

<img loading="lazy" src={require('../assets/images/agent-to-agent/amazon-connect-ivr-generate-scenarios.webp').default} alt="Generate Scenarios panel open over the Scenarios list of an IVR agent, whose three scenarios each name a route in the imported contact flow, such as Billing Menu to Main Menu navigation" width="1918" height="940" className="doc_img"/>

- Set **Who Speaks First** to **IVR speaks first** on each scenario. An IVR starts talking as soon as it answers, so this keeps the simulated caller from talking over the greeting.
- Read the **Digits to enter** line in each scenario. That is exactly what the simulated caller presses.

### Run an IVR Test and Read the Results {#ivr-connect-read-back}

Start with a single call before you run a whole suite, and check the call count in the **Confirm Run** dialog before anything is dialed. [IVR Testing Tips](#ivr-testing-tips) explains why IVR calls should run one at a time.

<img loading="lazy" src={require('../assets/images/agent-to-agent/amazon-connect-ivr-confirm-run.webp').default} alt="Confirm Run dialog for an IVR suite that will dial 1 call in region US, listing the scenario with its voice, background noise and iteration, and the Trigger 1 call button" width="1918" height="940" className="doc_img"/>

Open the call result and select **Validation Results**. For an IVR run, it shows the graded walk instead of the usual criteria list: each hop the scenario scripted, whether it happened, and when.

#### Prompt Wording {#prompt-wording}

The walk shows whether each step was reached, not whether the IVR said the right words when it got there. Below the walk, **Prompt wording** compares each expected prompt from the imported flow with the transcript, word for word, and scores it. A prompt counts as played at 80% or above, and one that falls short names the word it failed on. The comparison is deterministic, so the same call always gets the same score.

- **As scripted:** the prompt was played as the flow has it, allowing for ordinary transcription noise.
- **Differs:** read it against the transcript before you treat it as a defect. On a short prompt, a wrong branch and a transcription slip look alike, and transcription often clips the opening greeting at call start.

:::note
An absent **Prompt wording** panel means nothing was measured, not that everything passed. The expected wording comes from the imported flow, so without an import the panel doesn't appear. Re-import after you change prompts in Connect, so the expected wording matches what callers now hear.
:::

#### What Amazon Connect Recorded {#what-connect-recorded}

Below that is what Amazon Connect recorded for the same call, read back from your instance. It's the IVR counterpart to [tool call checking](#run-a-test-and-read-the-tool-calls) on a Phone Caller agent, and it doesn't come from the transcript.

| Field | What it shows |
|---|---|
| **Reached a queue** | Whether the contact actually entered a queue. A transfer step that announces "connecting you now" isn't proof that the call connected. |
| **Captured by the IVR** | The contact attributes the flow stored. This is the only evidence of what the IVR captured, as opposed to what it read back. An IVR can speak a plausible account number whatever it stored, so a transcript can't catch a capture bug. |
| **How it ended** | Connect's own disconnect reason, which tells the flow hanging up apart from the caller hanging up. |
| **Start skew** and **Connect duration** | How closely the Connect contact matches the test call, so you can see that the two were matched correctly. |

The read-back appears within a few minutes of the call, because Connect indexes a contact some time after the call ends.

An empty **Captured by the IVR** list is normal. Only values a flow writes with an **Update contact attributes** block appear there, and most flows don't store menu selections. To make menu choices verifiable this way, add that block to your flow.

### IVR Troubleshooting {#ivr-troubleshooting}

| Problem | What to do |
|---|---|
| **Import from Amazon Connect** is missing | The agent isn't an IVR agent. The import appears only on IVR agents. |
| "Amazon Connect is not set up for this agent yet" | The integration is missing or incomplete. Add the region, instance ID, and keys on the **Integrations** tab. |
| "Amazon Connect refused the request" | AWS rejected the call. Check the keys, the region, and that the IAM identity can list and describe contact flows on this instance. |
| The flow list is empty or missing a flow | Only published flows of type `CONTACT_FLOW` are listed. Check that the flow is published and that the IAM identity can list it. |
| The map doesn't match the flow you imported | Scenario generation rebuilt it. Check the heading for the map's source, then re-import. |
| The prompt didn't change after an import | The agent already had a prompt that an import didn't write, so it was kept. Clear it and import again. |
| The **Prompt wording** panel is missing | There is no imported flow to take the expected wording from, so nothing was measured. Import the contact flow, then run the call again. The check runs when a call is analyzed and isn't added to calls already graded. |
| A prompt reads **Differs** but sounds right on the recording | Compare it with the transcript. The check reads the transcript, so words that were never transcribed, most often the opening greeting, count as not played. |
| The Connect panel is missing on a call result | Either the agent has no Amazon Connect integration, or Connect hadn't indexed the contact yet. TestMu AI retries for several minutes after the call. |
| "No Connect contact could be matched" | The call never reached Connect. If it also ended with no audio, see the first tip in [IVR Testing Tips](#ivr-testing-tips). |
| Calls end immediately as busy | Two calls from the same caller number to the same Connect number at once are rejected. Run IVR suites one call at a time. |

### IVR Testing Tips {#ivr-testing-tips}

- **Run IVR suites one call at a time.** Concurrent calls from the same caller number to the same Connect number are rejected by the carrier, and those calls never reach Connect: they show as busy, with no contact and no transcript.
- **Re-import after changing the flow.** The map, the prompt, and the expected wording are a snapshot, and the heading on the **IVR System Map** tab shows when it was taken.
- **Store what you want to verify.** Add an **Update contact attributes** block wherever you want a captured value checkable from outside the transcript, such as stored digits, a chosen branch, or a retry counter.
- **Read the walk and the Connect panel together.** The walk shows what the caller experienced, and the panel shows what the IVR did about it.
- **Read a differing prompt before you file it.** Prompt wording is a measurement, not a verdict. It points you to the transcript, and the transcript tells you whether the IVR or the transcription was at fault.

## Troubleshooting

---

| Problem | What to do |
|---|---|
| Saving fails with an authentication error | Check both access keys, and that the IAM user is active. With temporary credentials, enter the session token too. |
| The integration stops working after it worked before | Temporary credentials have expired. Save new keys and a new session token, or switch to long-lived keys for a dedicated IAM user. |
| The instance or AI agent isn't found | Check that the region is the instance's region, and that both IDs were copied in full. |
| The AI agent is rejected, or no tools import | Check that the AI agent is an agentic self-service (**ORCHESTRATION**) agent. Other AI agent types aren't supported. |
| The call connects, but the AI agent never answers | The contact flow doesn't route this number to the AI agent. Call the number yourself to check the routing in Amazon Connect. |
| No tool calls a minute after the call ended | Refresh the call. If they still don't appear, check that the call reached the AI agent and that the IAM identity has the read permissions for Contact Lens and Amazon Q in Connect. |
| No tools appear in the scenario editor | Confirm the AI agent has tools, then select **Re-sync**. |
| A call ends as **dispatch-failed** | The number on the **Phone Numbers** tab is wrong or not in international format. Fix it and run the call again. |
| A key may have been exposed | Deactivate it in IAM, create a new one, and save it in TestMu AI. |

## Security and Credentials

---

- Saved credentials are stored as HyperExecute secrets, scoped to the agent where you save them.
- Give the IAM user or role only the read-only describe, list, and search permissions for Amazon Connect, Amazon Q in Connect, and Contact Lens.
- Use separate access keys for testing, rotate them on your usual schedule, and disconnect the integration when you no longer need it.
- On an IVR agent with a classic IVR (no AI Agent ID), grant only the Amazon Connect read permissions listed in [IVR Prerequisites](#ivr-prerequisites). The integration never writes to your Connect instance.

## Testing Tips for Amazon Connect

---

- **The contact flow is part of the call.** Queue routing, hold, and transfer to a representative are part of what callers experience, so build scenarios that reach them.
- **Contact attributes.** Contact attributes carry state between the contact flow and the agent, so a value set in one place and read in another is a real failure point.
- **Amazon Lex bots.** If your contact flow uses an Amazon Lex bot instead of an AI agent, there is no AI agent to connect on a Phone Caller agent. Test the number as a [phone caller agent](/support/docs/phone-agent/), and see how to [test Amazon Lex bots](/support/docs/test-amazon-lex-bots/) for the bot itself. To test the contact flow's keypad menus, create an IVR agent and import the flow, as described in [Amazon Connect for IVR Agents](#amazon-connect-for-ivr-agents).

## Other Integrations

---

- **Phone Caller agents:** [Cartesia](/support/docs/test-cartesia-agents/), [ElevenLabs](/support/docs/test-elevenlabs-agents/), [Google CES](/support/docs/test-google-ces-agents/), [Retell](/support/docs/test-retell-agents/), [Vapi](/support/docs/test-vapi-agents/), and [Salesforce Agentforce](/support/docs/test-agentforce-agents/).
- **Voice agents:** [Deepgram Voice Agent](/support/docs/test-deepgram-voice-agents/).
- See [Phone Agent Testing](/support/docs/phone-agent/) for everything else a phone test covers.
