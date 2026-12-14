---
id: test-google-ces-agents
toc_max_heading_level: 2
title: Google CES Integration for TestMu AI Agent Testing
hide_title: false
sidebar_label: Google CES
description: "Connect a Google Customer Engagement Suite (CES) agent app to TestMu AI to import its instructions and tools, check its tool calls, and trace each call."
keywords:
 - google ces integration
 - test google ces agents
 - google customer engagement suite testing
 - ces agent app testing
 - google ces tool call testing
 - google ces phone agent testing
url: https://www.testmuai.com/support/docs/test-google-ces-agents/
site_name: TestMu AI
slug: test-google-ces-agents/
canonical: https://www.testmuai.com/support/docs/test-google-ces-agents/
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
      "@id": "https://www.testmuai.com/support/docs/test-google-ces-agents/"
    },
    "headline": "Google CES Integration for TestMu AI Agent Testing",
    "description": "Connect a Google Customer Engagement Suite (CES) agent app to TestMu AI to import its instructions and tools, check its tool calls, and trace each call.",
    "url": "https://www.testmuai.com/support/docs/test-google-ces-agents/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Testing",
    "keywords": [
      "google ces integration",
      "test google ces agents",
      "google customer engagement suite testing"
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
    "dateModified": "2026-12-14T12:00:00+05:30"
  }) }}
/>

The Google CES integration connects an agent app built in Google Customer Engagement Suite (CES) to a Phone Caller agent in the TestMu AI Agent Testing Platform. When you save the connection, TestMu AI imports the app's instructions and tools. After each test call ends, it finds the conversation Google recorded for that call, reads the tool calls the agent made, and checks them against the scenario.

Without the integration, TestMu AI still tests any phone number that reaches a CES agent, with transcripts, recordings, grading, and call quality metrics. Connect it when you also want the instructions imported, the tool calls checked, and the agent's own trace of each call.

## Integration at a Glance

---

| Item | Details |
|---|---|
| **Agent type** | Phone Caller, inbound. TestMu AI calls the phone number that routes to your CES app. The **Integrations** tab isn't shown on outbound agents. |
| **Where you connect** | The agent's **Integrations** tab, on the **Google CES** card. |
| **What you need** | The Google Cloud project ID, the app's location, the app ID, and a JSON key for a service account with read-only access. |
| **What is imported** | The app's instructions as the agent's prompt, and its tools, when you save. |
| **What is checked** | Whether the agent called each tool a scenario expects, with the arguments and result of every call. |
| **What else you get** | An **Agent Trace** for each call: every agent turn with the model calls and tool calls inside it. |
| **When tool calls appear** | Usually within a minute of the call ending. |

## Prerequisites

---

### In Google Cloud

- A CES agent app, and a phone number that routes callers to it.
- Conversation logging turned on for the app. In the CES app, open **Settings** → **Advanced** → **Logging** and enable **Log your customer conversations**. Without it Google records no conversation, so there are no tool calls to read back.
- The CES API enabled on the project.
- A service account with the **CES viewer** role (`roles/ces.viewer`) on the project that owns the app, and a JSON key for it. Use a dedicated service account for testing. See [Create the Service Account Key](#create-the-service-account-key).

### In TestMu AI

- A Phone Caller agent with the call type **Inbound (Bot receives calls)**, with the CES phone number added on its **Phone Numbers** tab. See [Test an Inbound Phone Agent](/support/docs/phone-agent/#test-an-inbound-phone-agent-pre-analysis).

:::warning
A service account key is a secret. Enter it only in the integration form, never in a scenario, prompt, test data file, or source code.
:::

## Create the Service Account Key {#create-the-service-account-key}

---

1. In the Google Cloud console, open **IAM & Admin** → **Service Accounts** in the project that owns the CES app, and create a service account.
2. On **IAM & Admin** → **IAM**, grant that service account the **CES viewer** role (`roles/ces.viewer`).
3. Open the service account, select **Keys** → **Add key** → **Create new key**, choose **JSON**, and download the file.

Google lets you download the key file only once. If the service account lives in a different project from the app, grant it the role on the app's project.

## Connect Google CES

---

1. Open the Phone Caller agent and select **Integrations**.
2. Select **Connect** on the **Google CES** card.

<img loading="lazy" src={require('../assets/images/agent-to-agent/google-ces-integration-settings.webp').default} alt="Integrations tab of a Phone Caller inbound agent with the Google CES Integration Settings panel open, showing the CES app URL or resource name, Google Cloud Project ID, Location, App ID, and Service account key (JSON) fields" width="1918" height="940" className="doc_img"/>

3. Fill in the fields. Pasting the app's console URL fills the project ID, location, and app ID for you.
4. Select **Test connection** to check the details before you save. See [Test the Connection](#test-the-connection).
5. Select **Save**. TestMu AI imports the app's instructions and tools.

| Field | Where to find it |
|---|---|
| **CES app URL or resource name** (optional) | The app's URL in the CES console, `https://ces.cloud.google.com/projects/…/locations/…/apps/…`, or its resource name, `projects/…/locations/…/apps/…`. It fills the next three fields and isn't stored itself. |
| **Google Cloud Project ID** | The project that owns the CES app, such as `demo-project-123456`. It is filled from the key file when left blank. |
| **Location** | The app's location, such as `us`, `eu`, or `global`. It is the value after `/locations/` in the app's console URL. |
| **App ID** | The ID after `/apps/` in the app's console URL. |
| **Service account key (JSON)** | The whole key file from [Create the Service Account Key](#create-the-service-account-key). Paste its contents, or select **Choose file** and pick the `.json` file. The file is read in your browser. |

Once a key is entered, the form shows whose key it is: the service account's email, its project, and the start of the key ID. The private key itself is never displayed. If the key belongs to a different project from the **Project ID** you entered, the form says so. That works only when the service account was granted access to the app's project.

TestMu AI stores the key as an encrypted secret scoped to this agent, and it is never shown again. To replace a saved value, enter a new one and save. One provider can be connected per agent, so use a separate TestMu AI agent to test another CES app or provider.

### Test the Connection {#test-the-connection}

**Test connection** runs three checks with the values in the form, and uses the saved value for any field you left blank. Nothing is stored by the test.

| Check | What a pass means |
|---|---|
| **Service account key** | Google accepted the key. |
| **CES app** | The app was found with this project ID, location, and app ID. Its display name is shown, so you can confirm it's the right app. |
| **Conversations** | The service account can read the app's conversations. If the app has none yet, the check still passes and says so. |

A check that comes after a failed one is shown as **not checked**, not as failed.

### What Save Reports

| Message | What it means |
|---|---|
| **Prompt and tools imported from Google CES** | The agent had no prompt. The app's instructions are now the prompt, and its tools are in the catalog. |
| **Existing project prompt kept; Google CES tools synchronized** | The agent already had a prompt, so it was kept. Only the tools were imported. |
| **Google CES app has no instructions; tools synchronized** | The app has no instructions to import. Only the tools were imported. |

## Check the Prompt and Tools

---

Open the **Prompt** tab to check the imported prompt, then generate your scenarios from it. For an app with several agents, the prompt holds the app's global instruction, then the root agent's instructions, then each other agent's. The imported tools appear in the scenario editor.

After you change the app in Google CES, select **Re-sync** on the **Google CES** card so the tools match what is deployed.

## Select the Expected Tools for Each Scenario

---

Open a scenario and, in the scenario editor, select each tool from the imported catalog that the scenario expects the agent to call.

| Example scenario | Expected tools |
|---|---|
| Order status | `lookup_order` |
| Address change | `verify_customer`, `update_address` |

- Select only the tools the scenario must check. The tool check passes only if the agent called all of them.
- Scenarios with no tools selected still run, without a tool check. Their calls still get an **Agent Trace**.
- If the app's tools change, select **Re-sync** and review the tools selected on each scenario.

## Run a Test and Read the Tool Calls

---

Start with one short scenario and one expected tool in a small suite, to confirm that the call reaches the right app and the tool check works. Then run your suites as for any [inbound phone agent](/support/docs/phone-agent/#test-an-inbound-phone-agent-pre-analysis).

The transcript, recording, and grading are ready as soon as a call ends. The tool calls usually follow within a minute, because Google completes a conversation's record only after the caller hangs up, and TestMu AI reads it after that. It keeps looking for up to 15 minutes.

Open a call and select the **Tool Calls** tab.

| Section | What it shows |
|---|---|
| **Expected Tool Validation** | Each tool selected on the scenario, marked **Called** or **Not Called**. |
| **Selected AUT Tool Calls** | Each call the agent made to a selected tool, with its status, arguments, and result. |
| **AUT Tool Calls** | Every tool the agent called, including tools you didn't select, so unexpected calls are visible. |
| **Other AUT Tool Calls With Issues** | Calls with a problem to tools the scenario didn't select. |
| **Agent Trace** | What the agent did during the call, from Google's own record: each agent turn with the model calls and tool calls inside it, drawn to scale with durations, token counts, the model used, and any failed step with the reason. Each turn also shows the perceived latency. |

- Read the transcript and the tool calls together. If the agent says it updated or transferred something while the tool shows **Not Called**, it claimed an action it didn't take.
- A tool that returned an error still shows **Called**, and the call is flagged with the error.
- Each call's arguments are compared with the call's test data and marked **Matches** or **Differs**. These checks don't change the call's result.
- **Not Called** can be the right outcome, for example when the caller never gave the agent the details it needed.

### How a Call Is Matched to Its Conversation {#how-a-call-is-matched}

A CES conversation doesn't record the caller's phone number, so TestMu AI matches a test call to its conversation by when it started and how long it lasted. To keep that match reliable, calls to the same CES app are started a few seconds apart, and a conversation that could belong to more than one call is never guessed at.

:::note
Avoid other traffic to the same app while a suite runs. A real call that starts at the same moment as a test call can leave the match ambiguous, and that call then shows no tool calls.
:::

## Troubleshooting

---

| Problem | What to do |
|---|---|
| The key is rejected in the form | Enter the whole key file as Google downloaded it. It must be a service account key in JSON, not an API key or an OAuth client file. |
| "That file could not be read" | Paste the file's contents into the key field instead. The upload accepts a single `.json` file. |
| The **Service account key** check fails | The key was deleted or the service account is disabled. Create a new key and enter it. |
| "Google denied access to the CES app" | Grant the service account the **CES viewer** role (`roles/ces.viewer`) on the app's project, and check that the CES API is enabled. |
| "Google CES app was not found" | Check the project ID, location, and app ID. Pasting the app's console URL avoids copying mistakes. A wrong location is the most common cause. |
| The **Conversations** check says "No conversations yet" | Expected for an app that hasn't taken a call. If it still says so after a call, enable **Log your customer conversations** in the CES app. |
| The **Integrations** tab is missing | The agent is an outbound Phone Caller agent. Integrations are for inbound agents. |
| No tools appear in the scenario editor | Confirm the app has tools, then select **Re-sync**. |
| The prompt didn't change after saving | The agent already had a prompt, so it was kept. Clear it and select **Re-sync** if you want the app's instructions instead. |
| No tool calls a few minutes after the call ended | Refresh the call. If they still don't appear, check that conversation logging is on, that the call reached this app, and that no other call to the app started at the same moment. See [How a Call Is Matched to Its Conversation](#how-a-call-is-matched). |
| The call connects, but the agent never answers | The phone number doesn't route to this app. Call the number yourself to check the routing. |
| A key may have been exposed | Delete it in Google Cloud, create a new one, and save it in TestMu AI. |

## Security and Credentials

---

- The saved key is stored as an encrypted secret, scoped to the agent where you save it, and is never shown again.
- Give the service account only the **CES viewer** role. The integration reads the app, its tools, and its conversations, and never writes to your project.
- Use a separate service account for testing, rotate its key on your usual schedule, and select **Disconnect** on the **Google CES** card when you no longer need the integration.

## Other Integrations

---

- **Phone Caller agents:** [Amazon Connect](/support/docs/test-amazon-connect-bots/), [Cartesia](/support/docs/test-cartesia-agents/), [ElevenLabs](/support/docs/test-elevenlabs-agents/), [Retell](/support/docs/test-retell-agents/), [Vapi](/support/docs/test-vapi-agents/), and [Salesforce Agentforce](/support/docs/test-agentforce-agents/).
- **Voice agents:** [Deepgram Voice Agent](/support/docs/test-deepgram-voice-agents/).
- See [Phone Agent Testing](/support/docs/phone-agent/) for everything else a phone test covers.
