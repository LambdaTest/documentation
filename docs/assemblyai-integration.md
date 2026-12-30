---
id: assemblyai-integration
toc_max_heading_level: 2
title: AssemblyAI Integration for TestMu AI Agent Testing
hide_title: false
sidebar_label: AssemblyAI
description: See how TestMu AI Agent Testing uses AssemblyAI speech-to-text to transcribe uploaded audio, generate test scenarios, and score production call recordings.
keywords:
 - assemblyai integration
 - assemblyai speech-to-text
 - assemblyai agent testing
 - call recording transcription
 - voice agent testing
url: https://www.testmuai.com/support/docs/assemblyai-integration/
site_name: TestMu AI
slug: assemblyai-integration/
canonical: https://www.testmuai.com/support/docs/assemblyai-integration/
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
      "@id": "https://www.testmuai.com/support/docs/assemblyai-integration/"
    },
    "headline": "AssemblyAI Integration for TestMu AI Agent Testing",
    "description": "See how TestMu AI Agent Testing uses AssemblyAI speech-to-text to transcribe uploaded audio, generate test scenarios, and score production call recordings.",
    "url": "https://www.testmuai.com/support/docs/assemblyai-integration/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Testing",
    "keywords": [
      "assemblyai integration",
      "assemblyai speech-to-text",
      "assemblyai agent testing"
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
    "dateModified": "2026-12-30T12:00:00+05:30"
  }) }}
/>

The AssemblyAI integration transcribes the audio you upload to the TestMu AI Agent Testing Platform. TestMu AI sends the audio to AssemblyAI's speech-to-text API, then uses the transcript to generate test scenarios for your agent and to score recordings of your production calls.

The integration is built in, so you don't need an AssemblyAI account or API key. AssemblyAI handles the transcription. TestMu AI generates the scenarios, runs the tests, and grades the results.

## Integration at a Glance

---

| Item | Details |
|---|---|
| **Agent type** | Voice Agent and Phone Caller for scenario generation. Phone Caller, inbound and outbound, for production recordings. |
| **Where you use it** | **Upload Files** on the agent's **Prompt** tab, and **Upload Recordings** on the **Voice Analysis** tab in **Post Analysis**. |
| **What you need** | Audio files to upload. No AssemblyAI account or API key. |
| **What is transcribed** | The audio files and call recordings you upload. |
| **What the transcript is used for** | Generating test scenarios, and scoring production calls against your metrics. |
| **Speech-to-text model** | AssemblyAI-STT-3.7 |

## Prerequisites

---

- A TestMu AI workspace with agent-testing permissions. You don't need an AssemblyAI account or API key.
- An agent to test: a **Voice Agent** or **Phone Caller** agent to generate scenarios from audio, or a **Phone Caller** agent to score production calls. If the **Phone Caller Agent** card is locked, click **Request access**. See [Voice Agent Testing](/support/docs/voice-agent/) and [Phone Agent Testing](/support/docs/phone-agent/).
- The agent's prompt, which describes how the agent should behave.
- Audio files in a supported format:
  - For scenario generation: MP3, WAV, or M4A, up to 5 MB each.
  - For production call scoring: MP3 or WAV.
- For inbound agents, enough credits to analyze your recordings.
- Optional: your own transcript of a call, to compare with the speech-to-text output.

## Generate Scenarios From Audio

---

A recorded call shows how real customers phrase a request, what they leave out, and where they change their minds. Add it next to your prompt so the generated scenarios reflect those conversations.

1. Open the agent and select the **Prompt** tab.
2. Fill in the **Agent-Under-Evaluation Prompt**.
3. Under **Upload Files**, add your audio files. You can add documents and images in the same place.
4. Click **Save Prompt**.

<img loading="lazy" src={require('../assets/images/agent-to-agent/voice-agent-prompt-tab-upload-files.webp').default} alt="Prompt tab with the Agent-Under-Evaluation Prompt editor and optional file upload for a voice agent" width="1918" height="940" className="doc_img"/>

5. On the **Scenarios** tab, click **Generate Scenarios**, choose the number of scenarios, the scenario types, and the languages, then confirm.
6. Review each scenario and its validation criteria, then add the scenarios to a suite and run it.

| Example recording | Scenarios to look for |
|---|---|
| A customer reschedules an appointment twice in one call | Changing a request partway through, and confirming the final booking |
| A caller gives the wrong date of birth | Failed identity check, retry, and handoff to a person |
| A caller asks about a refund and a delivery together | Two requests in one conversation |

## Score Production Call Recordings

---

Post Analysis scores recordings of real calls with the same metrics as live test calls, without placing new calls. For every option, see [Analyze Production Calls](/support/docs/phone-agent/#analyze-production-calls-post-analysis).

1. Open the Phone Caller agent and select **Post Analysis** from the analysis dropdown at the top right.
2. For an inbound agent, open **Agent Context** and add the prompt and files the recordings are graded against.
3. On the **Metric Config** tab, select the metrics to run. Do this before you upload, because a custom metric grades only recordings analyzed after you create it.
4. On the **Voice Analysis** tab, click **Upload Recordings** and add your files. Upload several at once to analyze them in parallel.

<img loading="lazy" src={require('../assets/images/agent-to-agent/phone-agent-post-analysis-voice-analysis.webp').default} alt="Post Analysis mode of an inbound phone agent showing the Voice Analysis and Metric Config tabs and the Upload Recordings button" width="1918" height="946" className="doc_img"/>

If you already have a call's transcript, add it at upload to compare it with the speech-to-text output.

## Read the Transcript and Results

---

On the **Voice Analysis** tab, open a recording to see its result.

| Section | What it shows |
|---|---|
| **Recording** | The call audio, which you can play and download. |
| **Transcript** | The speaker-identified conversation, with any keypad inputs. |
| **Result** | Pass, fail, or needs improvement, based on the metrics you selected. |

- Read the transcript and the result together. If a call failed on a name, number, or product term, play that moment to check whether your agent or the transcription got it wrong.
- For inbound agents, the **Insights** tab summarizes all analyzed recordings, including top issues and sentiment.
- To retest a call that failed, upload its audio on the **Prompt** tab, generate scenarios from it, and add them to a suite you run after each change to the agent.

## Troubleshooting

---

| Problem | What to do |
|---|---|
| An audio file isn't accepted on the **Prompt** tab | Check that it is MP3, WAV, or M4A and no larger than 5 MB. Trim or split longer calls. |
| A recording isn't accepted in **Post Analysis** | Convert it to MP3 or WAV. M4A is accepted only on the **Prompt** tab. |
| The scenarios don't reflect the audio | Check that you clicked **Save Prompt** after uploading, then generate the scenarios again. |
| The transcript has wrong or missing words | Play that part of the recording. Background noise and people talking over each other are common causes, so upload a cleaner copy if you have one. |
| A custom metric has no result for a recording | The recording was analyzed before the metric was created. Upload it again. |

## Security and Credentials

---

- There are no AssemblyAI credentials to enter, store, or rotate.
- Audio you upload is sent to AssemblyAI for transcription.
- Remove or mask personal data your tests don't need before you upload a recording.

## Other Integrations

---

- **Phone Caller agents:** [Amazon Connect](/support/docs/test-amazon-connect-bots/), [Cartesia](/support/docs/test-cartesia-agents/), [ElevenLabs](/support/docs/test-elevenlabs-agents/), [Google CES](/support/docs/test-google-ces-agents/), [Retell](/support/docs/test-retell-agents/), [Vapi](/support/docs/test-vapi-agents/), and [Salesforce Agentforce](/support/docs/test-agentforce-agents/).
- **Voice agents:** [Deepgram Voice Agent](/support/docs/test-deepgram-voice-agents/).
- To test an agent you built with AssemblyAI, see [Voice Agent Testing](/support/docs/voice-agent/) or [Phone Agent Testing](/support/docs/phone-agent/).
