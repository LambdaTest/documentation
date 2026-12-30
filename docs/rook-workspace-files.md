---
id: rook-workspace-files
toc_max_heading_level: 2
title: Rook Workspace Files
hide_title: false
sidebar_label: What Lands on Disk
description: Understand the Rook workspace tree, immutable run snapshots, local machine state, and generated gitignore rules.
keywords:
  - rook workspace
  - testmuai rook files
  - rook run evidence
url: https://www.testmuai.com/support/docs/rook-workspace-files/
site_name: TestMu AI
slug: rook-workspace-files/
canonical: https://www.testmuai.com/support/docs/rook-workspace-files/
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
      "@id": "https://www.testmuai.com/support/docs/rook-workspace-files/"
    },
    "headline": "Rook Workspace Files",
    "description": "Understand the Rook workspace tree, immutable run snapshots, local machine state, and generated gitignore rules.",
    "url": "https://www.testmuai.com/support/docs/rook-workspace-files/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "rook workspace",
      "testmuai rook files",
      "rook run evidence"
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
        "name": "Repository Tree",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": ".testmuai/rook/\n\u251c\u2500\u2500 settings.json                         active project and permission rules\n\u251c\u2500\u2500 .gitignore                            machine-only and sensitive exclusions\n\u251c\u2500\u2500 cache/                                derived indexes; safe to rebuild\n\u2514\u2500\u2500 projects/\n    \u2514\u2500\u2500 <project-id>/\n        \u251c\u2500\u2500 project.yaml\n        \u251c\u2500\u2500 active                        selected agent\n        \u251c\u2500\u2500 jobs/                         in-flight upstream writes\n        \u251c\u2500\u2500 scan/                         saved rook scan results (since 0.3.0)\n        \u2514\u2500\u2500 agents/\n            \u2514\u2500\u2500 <agent-id>/\n                \u251c\u2500\u2500 agent.yaml            derived agent definition\n                \u251c\u2500\u2500 coverage-gaps.yaml    attack patterns with no scenario\n                \u251c\u2500\u2500 generate-record.json  scenarios generate wrote and still owns\n                \u251c\u2500\u2500 mcp-tools.json        MCP tool schemas kept by rook mcp tools\n                \u251c\u2500\u2500 state.json            machine-local server IDs\n                \u251c\u2500\u2500 features/\n                \u2502   \u251c\u2500\u2500 F-001.yaml\n                \u2502   \u2514\u2500\u2500 F-005.yaml\n                \u251c\u2500\u2500 scenarios/\n                \u2502   \u251c\u2500\u2500 SC-001.yaml\n                \u2502   \u251c\u2500\u2500 SC-011.yaml\n                \u2502   \u2514\u2500\u2500 .migrate-backup/  originals kept by rook migrate\n                \u251c\u2500\u2500 profiles/\n                \u2502   \u251c\u2500\u2500 active\n                \u2502   \u2514\u2500\u2500 staging.yaml\n                \u251c\u2500\u2500 scripts/\n                \u2502   \u2514\u2500\u2500 order-desk.mjs\n                \u2514\u2500\u2500 runs/\n                    \u2514\u2500\u2500 01M0VPKFSDC07CWWF51FGAVCCR/\n                        \u251c\u2500\u2500 run.yaml\n                        \u251c\u2500\u2500 agent.yaml\n                        \u251c\u2500\u2500 features.yaml\n                        \u251c\u2500\u2500 profile.yaml\n                        \u251c\u2500\u2500 scenarios/\n                        \u2514\u2500\u2500 report.yaml"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "On first use, Rook adds a .gitignore below .testmuai/rook/ for data that should not travel",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Gitignore",
        "text": "*.log\n.env\ncache/\nprojects/*/jobs/\nprojects/*/agents/*/state.json"
      }
    ],
    "dateModified": "2026-10-23"
  }) }}
/>

# Rook Workspace Files

Rook uses plain files rather than a hidden workspace database. That makes agents, test definitions, profiles, and evidence packs available for normal review, diffing, editing, and version control.

<GithubSamplesCard />

## Repository Tree

<VerifiedTag value="Verified" />

```text
.testmuai/rook/
├── settings.json                         active project and permission rules
├── .gitignore                            machine-only and sensitive exclusions
├── cache/                                derived indexes; safe to rebuild
└── projects/
    └── <project-id>/
        ├── project.yaml
        ├── active                        selected agent
        ├── jobs/                         in-flight upstream writes
        ├── scan/                         saved rook scan results (since 0.3.0)
        └── agents/
            └── <agent-id>/
                ├── agent.yaml            derived agent definition
                ├── coverage-gaps.yaml    attack patterns with no scenario
                ├── generate-record.json  scenarios generate wrote and still owns
                ├── mcp-tools.json        MCP tool schemas kept by rook mcp tools
                ├── state.json            machine-local server IDs
                ├── features/
                │   ├── F-001.yaml
                │   └── F-005.yaml
                ├── scenarios/
                │   ├── SC-001.yaml
                │   ├── SC-011.yaml
                │   └── .migrate-backup/  originals kept by rook migrate
                ├── profiles/
                │   ├── active
                │   └── staging.yaml
                ├── scripts/
                │   └── order-desk.mjs
                └── runs/
                    └── 01M0VPKFSDC07CWWF51FGAVCCR/
                        ├── run.yaml
                        ├── agent.yaml
                        ├── features.yaml
                        ├── profile.yaml
                        ├── scenario-inventory.yaml
                        ├── scenarios/
                        └── report.yaml
```

Since 0.1.30, scenario files are `rook.scenario.v1` files. Only `rook generate` writes and reads `generate-record.json`: it is how generate knows which scenario files it wrote and nobody has edited since. `mcp-tools.json` appears after `rook mcp tools`. `rook migrate` copies every file it changes or deletes into `scenarios/.migrate-backup/<UTC time>/`, which Rook never reads.

## Why Runs Copy Their Inputs

Directory names can include a readable project slug and its ID, such as `<project-name>--<project-id>`. Use the evidence path printed by your run or `/report`; do not construct it from the hosted URL. Local run directory names can also differ from hosted run IDs.

Every run directory is self-contained. It snapshots:

- the agent definition as it was;
- the feature set as it was;
- the selected profile as it was;
- the scenarios as they were;
- all per-scenario verdicts and evidence;
- the final report.

This makes a verdict readable later even after the working agent, profile, features, and scenario definitions have all changed. It also lets reports distinguish a regression from a definition change.

## Files Excluded From Git

On first use, Rook adds a `.gitignore` below `.testmuai/rook/` for data that should not travel:

<VerifiedTag value="Verified" />

```gitignore
*.log
.env
cache/
projects/*/jobs/
projects/*/agents/*/state.json
```

These entries cover logs, credentials, derived caches, in-flight jobs, and machine-specific IDs. Rook appends missing defaults rather than rewriting the file, because a repository may have intentional local policy.

## What Is Safe to Review and Commit

Project YAML, agent definitions, features, scenarios, profiles containing references, hook scripts without embedded credentials, and completed evidence packs are designed to be readable project artifacts.

Before committing:

1. Review hook scripts for accidental literal secrets.
2. Confirm profile YAML names variables under `env` (for example `API_KEY`) and holds no literal secret, including in `hook_env`.
3. Inspect run evidence for target data that should not leave the test environment.
4. Keep machine-only `.gitignore` entries intact.

## Global State Lives Elsewhere

Credentials, actual environment values, history, logs, and installed versions are stored under `~/.testmuai/rook/` by default. Set `ROOK_HOME` to isolate that state for CI or another account.

Each session keeps a transcript at `~/.testmuai/rook/sessions/<project>/<session>/transcript.jsonl`, readable only by your user. It records every prompt Rook sent, every tool call and result, and every answer. Since 0.1.12 it also records each message sent to the agent under test with its reply, and how each job, sync, run phase, and scenario ended; lines use format version 2, and strings of 4 KiB or more are stored in a `blobs/` folder beside the transcript. Rook masks the credentials it holds or recognizes before writing each line, but masking is best effort and transcripts from earlier versions are not masked, so treat it like a log that can contain target data and environment values.

## Synchronization

`rook sync` copies a reviewed project tree upstream as one write. Run results are stored locally first; `rook runs sync` reconciles finished runs that still owe remote records. Neither operation changes the historical input snapshots inside an existing run.

Inside the interactive TUI, enter `/sync` after reviewing the files. This actual quickstart capture confirms that the triage agent was recorded upstream; it does not say that a test has run or passed:

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-sync.png').default} alt="Rook's interactive sync confirming that one local agent was recorded upstream" width="2200" height="651" className="doc_img"/>

## Review Files in Either UI

Use `rook ui --local` from this workspace to browse its agents and runs, then open a run's scenario and choose **Request**, **Response**, **Verdict**, or **Artefacts** in the **Evidence** panel. The local UI reads saved records, including unsynchronized work and `--local` runs, but does not list every file in the directory tree above. Keep that tree intact when moving an approved evidence bundle. See the [earlier layout](/support/docs/rook-web-ui/#earlier-local-ui) if your CLI has the old files list.

Use `rook ui` for the hosted Web UI's uploaded versions and run artifacts. Local edits are not visible there until synchronized, and `--local` runs (named `--test` before 0.1.29) keep their evidence local. Since 0.1.20, a synchronized agent's local runs are listed with their totals only, under **Local runs** (**Test runs** before 0.1.29). Hosted IDs may differ from run-directory IDs; use the UI's links instead of constructing URLs. See the [local and hosted walkthrough](/support/docs/rook-web-ui/#choose-your-ui).

### Local UI: Browse the Scenario's Files {#local-ui-example}

On a run's scenario result, open **Evidence → Artefacts**. The CommerceCare sample lists `collect.json` and `judge-working.json`; select **View** to inspect a file and the drawer's return control to go back. Request, response, and verdict have their own drawer tabs. Since 0.1.29 the local list also shows `hooks.json`, nested files and the agent's `coverage-gaps.yaml`; `snapshot.yaml`, and nested files past the list's limit, stay on disk only, so keep the original run directory for a complete investigation.

<img loading="lazy" src={require('../assets/images/rook/rook-local-evidence.png').default} alt="Local Artefacts drawer listing the CommerceCare collect.json and judge-working.json files" width="1440" height="900" className="doc_img"/>

### Hosted Web UI: Browse Uploaded Artifacts {#hosted-ui-example}

Open **run → scenario → Evidence → Artefacts** for additional uploaded files. The evidence drawer also has **Request**, **Response**, and **Verdict** tabs. Neither viewer's Artefacts list mirrors the complete run directory. This separate hosted triage sample lists judge-working.json here.

<img loading="lazy" src={require('../assets/images/rook/rook-web-result-artefacts.png').default} alt="Hosted Artefacts drawer listing the uploaded judge-working.json file for the triage scenario" width="1440" height="900" className="doc_img"/>

## Related Documentation

- [Concepts and data model](/support/docs/rook-concepts/)
- [Architecture](/support/docs/rook-architecture/)
- [Environment and secrets](/support/docs/rook-environment-and-secrets/)
- [Verdicts and reports](/support/docs/agent-assurance-results-and-evidence/)
