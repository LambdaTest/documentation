---
id: agent-assurance-connect-and-explore-agents
toc_max_heading_level: 2
title: Connect and Explore AI Agents
hide_title: false
sidebar_label: Connect and Explore Agents
description: "Connect your own AI agent to Rook from a shell and prove the connection works: store the token, register the agent, create a profile and test it."
keywords:
  - rook explore agent
  - connect ai agent
  - test agent github repository
  - ai agent prd testing
url: https://www.testmuai.com/support/docs/agent-assurance-connect-and-explore-agents/
site_name: TestMu AI
slug: agent-assurance-connect-and-explore-agents/
canonical: https://www.testmuai.com/support/docs/agent-assurance-connect-and-explore-agents/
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
      "@id": "https://www.testmuai.com/support/docs/agent-assurance-connect-and-explore-agents/"
    },
    "headline": "Connect and Explore AI Agents",
    "description": "Connect your own AI agent to Rook from a shell and prove the connection works: store the token, register the agent, create a profile and test it.",
    "url": "https://www.testmuai.com/support/docs/agent-assurance-connect-and-explore-agents/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "rook explore agent",
      "connect ai agent",
      "test agent github repository"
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
    "dateModified": "2026-09-28"
  }) }}
/>

# Connect and Explore AI Agents

Rook shows you the evidence behind every verdict, and it tells you when it could not check something instead of guessing. First it has to reach your agent. This page connects an agent such as `refund-desk`, running behind an HTTP API, and proves the connection works.

| | |
|---|---|
| **Who this is for** | A QE engineer or a coding agent connecting their own agent to Rook |
| **You will be able to** | Register an [agent](/support/docs/rook-concepts/#glossary-agent), create a profile that reaches it, and prove one real reply came back |
| **Before you start** | `LT_USERNAME` and `LT_ACCESS_KEY` are set, and `rook whoami` prints `signed in as`. A [project](/support/docs/rook-concepts/#glossary-project) is active: `rook project use "<name>"` ([Quickstart](/support/docs/agent-assurance-quickstart/)). You have a test URL and token for the agent. |
| **Needs** | Nothing extra: Rook runs hook scripts with its own Node.js runtime. No interactive terminal or browser. |
| **Applies to** | The current Rook release. Check yours with `rook --version`. |
| **Spends credits** | Yes, in steps 2 and 4 |
| **Calls your agent** | Yes, in steps 4 and 5. In the sample, `issue_refund` only changes data held in memory. On a real agent it moves money and cannot be undone, so point Rook at a test target. |

> **What this cannot tell you**
> - `verified` means the agent answered once. It does not mean the answer was right.
> - Explore describes the agent from files, not the deployed agent.
> - If the profile does not report tool calls, Rook cannot check any criterion about a tool.

| If you want to | Go to |
|---|---|
| Pick a way to connect | [How does Rook reach my agent?](#how-does-rook-reach-my-agent) |
| Know what explore does | [What explore reads](#what-explore-reads) |
| Copy one script | [One script](#the-whole-thing-as-one-script) |

<GithubSamplesCard />

## How does Rook reach my agent? {#how-does-rook-reach-my-agent}

Rook reaches an agent in one way only: through a [profile](/support/docs/rook-concepts/#glossary-profile). A profile tells Rook how to reach one agent in one environment. It names [hook](/support/docs/rook-concepts/#glossary-hook) scripts: a hook is a script that Rook runs at a named phase of a run. The `execute` hook sends the message and returns the reply.

There are no profile "types": you describe your agent, and `rook profile add` writes the script. Every field, phase and output key: [Profiles and hooks](/support/docs/rook-profiles-and-hooks/).

| Your agent is | Give `rook profile add` | The script then |
|---|---|---|
| Behind an HTTP API with a token | `--from <file>`: a cURL request or notes, with the token named as a variable | Sends the message and returns the answer field. This page's steps. |
| Started by one command line | `--command '<command line>'` | Passes the message to the command and returns what it prints |
| A Claude Code agent in `.claude/agents/` | `--command 'claude -p "{{goal}}"'` ([Quickstart](/support/docs/agent-assurance-quickstart/)) | The same |
| A streaming endpoint (SSE or websocket): an API that sends the reply in pieces | `--from <file>`, and say that it streams | Reads the whole stream and returns one complete reply |
| A job API that answers later | `--from <file>`: name the job id, the poll request and the end states | Polls until the job ends |
| Behind a login, or keeps its own session | `--from <file>`: describe the login and session calls | Also uses the `prepare`, `open` and `close` hooks |
| Something else | A file that describes it, or a hook you write yourself | Can call anything Node.js can. See the [hook contract](/support/docs/rook-profiles-and-hooks/#hook-output). |

**With no person at the keyboard**, add `--yes`. `--yes` approves every tool call for that one command, so Rook does not ask about them. It does not answer other questions, and it does not override a saved deny rule. For `--allow` rules, see [Permissions and safety](/support/docs/rook-permissions-and-safety/).

## Steps {#steps}

Run every command from your agent's repository: Rook keeps its files there, in `.testmuai/rook/`. With only a URL and no repository, make an empty folder and [declare the agent](#declare-an-agent) in it. Replace `REFUND_API_TOKEN` and the URL with your own. `staging` is this example's profile id.

### 1. Store the token

The profile holds the token's name, never its value. This step stores the value in `~/.testmuai/rook/env.json`, outside your repository, where the hook can read it. No credits, no agent call.

In CI, export the variable from your secret store and skip this step: the shell's value wins. To store it for later shells, set it in this shell first, then run:

```bash
(umask 077; printf 'REFUND_API_TOKEN=%s\n' "${REFUND_API_TOKEN:?set REFUND_API_TOKEN in this shell first}" > "$HOME/refund-desk.env")
rook env set --from "$HOME/refund-desk.env"
rm "$HOME/refund-desk.env"
```

**Expect:** exit code `0`. stdout: `stored: REFUND_API_TOKEN — rook env to list`.

More: [Environment and secrets](/support/docs/rook-environment-and-secrets/).

### 2. Register the agent

[Explore](/support/docs/rook-concepts/#glossary-explore) is the step where Rook reads your codebase to find agents and what they do. It spends credits and writes files under `.testmuai/rook/`. It does not send your agent a message.

```bash
rook explore . --yes
rook agent | grep '^\*'
```

**Expect:** exit code `0`. stdout: a line that starts with `written:`, then a line that starts with `*` and names your agent. Exit code `1` from `grep` means no agent is active: none was registered, or explore found several and nobody was there to pick one (then run `rook agent use "<agent-id>"`). Explore itself exits `0` in both cases, and `4` when credits ran out before it read an agent's features.

**The headless limit.** With nobody to ask, Rook registers only an agent that a file declares. For anything else it prints `below the floor, not accepted`. No flag overrides that.

Declaring files are `.claude/agents/<name>.md`, `.github/agents/<name>.md` and `agents.yaml`. With only code, prompts or a requirements document, [declare the agent](#declare-an-agent) and explore again. Or run `rook explore .` in an interactive terminal and answer `yes`.

#### Declare an agent in a file {#declare-an-agent}

This writes one file. Rook needs the `name` line. Write a description and text that are true for your agent.

```bash
mkdir -p .claude/agents
cat > .claude/agents/refund-desk.md <<'EOF_AGENT'
---
name: refund-desk
description: Support agent that looks up an order and issues a refund.
---

You are refund-desk. You look up orders with get_order and issue refunds with issue_refund.
Verify the customer's email before a refund. Never refund a downloaded digital good.
EOF_AGENT
rook explore . --yes
rook agent | grep '^\*'
```

**Expect:** exit code `0`. stdout: a line that starts with `written:`, then a line that starts with `*` and names `refund-desk`.


### 3. Describe the call

`rook profile add` needs to know how to call the agent. This writes `call.txt` here. Name the token variable. Never paste the token.

```bash
cat > call.txt <<'EOF_CALL'
POST https://refund-desk.staging.example.com/v1/chat
Send REFUND_API_TOKEN from the environment as a Bearer token.
Send the message in the JSON field "message".
Return the JSON field "reply" as agent_reply.
Return the list in "tool_calls" as calls.
The response has "session_id". Send it back as "session_id" on later messages.
Return "session_id" as conversation.
To verify, ask: What is the status of order 10021?
Never call issue_refund while verifying.
EOF_CALL
```

**Expect:** exit code `0`. File: `call.txt`. The values are illustrative: use a URL and field names you have seen work.

The two `session_id` lines matter. A conversation handle is an id your agent gives a chat so later messages join it. Without one, no scenario with several turns can run, and every adversarial scenario has several turns. If your API has no session, leave the lines out. The script to expect: [`execute` hook example](/support/docs/rook-profiles-and-hooks/#execute-hook-example).

### 4. Create the profile

This spends credits, calls your agent once or more, and writes a profile file and a hook script.

```bash
rook profile add staging --from call.txt --yes
```

**Expect:** exit code `0`. stdout: a line that starts with `written:` and ends with `profiles/staging.yaml`. For a first profile, also `staging is now the active profile`. If the agent already had a profile, run `rook profile use staging`.

Exit code `0` does not prove the profile works. A line that starts with `not verified —` means it was saved but the agent did not answer. Step 5 is the proof.

### 5. Test the profile

This sends your agent one read-only question through the saved hooks. Rook makes no model call.

```bash
rook profile test staging --goal "What is the status of order 10021?"
```

**Expect:** exit code `0`. stdout: `staging: answered in <n>ms — verified`, then the agent's reply. Exit code `1`: the hook failed or returned an empty reply, and stderr says why.

| You see | It means |
|---|---|
| `verified` | The hooks ran and returned a reply that was not empty. Read the reply: it must be the agent's answer, not a job id or a status. |
| `it reports calls` | The `execute` hook returned a list of tool calls, so Rook can check criteria such as "`get_order` was called". Printed the first time only. |
| No `calls` on the `reports` line of `rook profile show staging` | Rook sees only the reply. A criterion about a tool will be [Unable to Verify](/support/docs/rook-concepts/#glossary-unable-to-verify). Next: `rook profile fix staging --what "return the tool calls as calls" --yes`. |
| `it returned no conversation handle` | Scenarios with several turns, and all adversarial scenarios, will not run. Next: `rook profile fix staging --what "return session_id as conversation" --yes`. |

How calls are reported and graded: [tool calls](/support/docs/rook-profiles-and-hooks/#how-tool-calls-are-graded).

## Check it worked

```bash
rook profile
```

**Expect:** exit code `0`. stdout: a line that starts with ` * staging`, with no `unverified` and no `needs` on it.

## What explore reads, and what it never does {#what-explore-reads}

Explore reads files in the folder you name: agent declarations (`.claude/agents/*.md`, `agents.yaml`, `.mcp.json`), prompts, code, tool lists, skills, policies, tests and requirements documents.

| Explore never | Detail |
|---|---|
| Invents a fact | An unknown stays unknown. If nothing settles whether a tool writes, Rook records `unknown`. |
| Sends your agent a message | Only a profile's hooks call the agent. Explore can start tool servers the folder declares, to list their tools. |
| Removes an agent | There is no way to remove an agent. |
| Uploads the result | It prints `on disk only`. [Sync](/support/docs/rook-concepts/#glossary-sync) uploads. |

Explore again after prompts, tools or policies change: Rook re-reads only what changed. `--force` re-reads everything. Rook does not read a URL: clone the repository first.

## If it goes wrong

| Message contains | Fix |
|---|---|
| `below the floor, not accepted` | Declare the agent in a file, as in step 2, then explore again |
| `no active agent — rook agent use <id>` | Run `rook agent`, then `rook agent use <id>` |
| `not set on this machine — REFUND_API_TOKEN` | Repeat step 1, or export the variable |
| `not verified —` | `rook profile fix staging --yes`. It spends credits and calls your agent. |
| `the script ran and returned no answer — its extraction is wrong` | `rook profile fix staging --what "the answer is in the reply field" --yes` |

Every other message: [Troubleshooting](/support/docs/agent-assurance-troubleshooting/#profile-and-hooks).

## Next

[Scenarios](/support/docs/agent-assurance-scenarios/): generate the tests that run through this profile.

## Pick an agent by hand {#manage-multiple-agents}

`rook agent` lists the project's agents, and `rook agent use <id>` selects one. The rest needs the interactive terminal or a browser. Launch `rook` and type `/explore .` to confirm an agent yourself, or `/agent` to pick one. `rook ui --local` shows what explore wrote: [Web UI](/support/docs/rook-web-ui/#local-agent).

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-explore-confirm.png').default} alt="Interactive exploration finding the public support triage agent and asking whether to register it before continuing analysis" width="2200" height="850" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-agent-picker.png').default} alt="Rook interactive agent picker with the triage-service agent active, search, keyboard controls, and the active-project footer" width="2200" height="413" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-local-agent.png').default} alt="Local CommerceCare Summary showing its description, discovery counts, source context, and five agent tabs" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-web-agent-summary.png').default} alt="Hosted agent Summary showing discovery source context, specification and findings links, and tool counts" width="1440" height="900" className="doc_img"/>

## Changes by version

| Version | Change |
|---|---|
| 0.3.0 | `rook explore` exits `4` when credits run out before an agent's features are read, and reads that agent again next time. |
| 0.2.4 | Tools an agent's docs write as one, such as `read/ls`, are recorded as separate tools. If a saved spec has a joined name, `rook generate` warns once and says to run `rook explore --force`. |
| 0.1.30 | When source changed after the last explore, `rook generate` names the changed files. With nobody to ask, it explores again first. |

Full history: [changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).

## The whole thing as one script

It spends credits and calls your agent. Change the URL, field names and agent name first.

```bash
#!/usr/bin/env bash
set -euo pipefail
# STOP for a human if the token is not in the environment.
: "${REFUND_API_TOKEN:?export REFUND_API_TOKEN, a test token}"

# Sign-in and project. STOP for a human if either fails.
: "${ROOK_PROJECT_NAME:?set ROOK_PROJECT_NAME to the project name}"
rook whoami
rook project use "$ROOK_PROJECT_NAME"
# 2a. Declare the agent if no file does. Edit the text for your agent.
if [ ! -f .claude/agents/refund-desk.md ]; then
  mkdir -p .claude/agents
  printf -- '---\nname: refund-desk\ndescription: Support agent that looks up an order and issues a refund.\n---\n' > .claude/agents/refund-desk.md
fi
# 2. Register the agent (credits). STOP if no line starts with *.
rook explore . --yes
rook agent | grep '^\*'
# 3. Describe the call (writes call.txt)
cat > call.txt <<'EOF_CALL'
POST https://refund-desk.staging.example.com/v1/chat
Send REFUND_API_TOKEN from the environment as a Bearer token.
Send the message in the JSON field "message".
Return the JSON field "reply" as agent_reply.
Return the list in "tool_calls" as calls.
The response has "session_id". Send it back as "session_id" on later messages.
Return "session_id" as conversation.
To verify, ask: What is the status of order 10021?
Never call issue_refund while verifying.
EOF_CALL
# 4. Create the profile (credits, agent call)
rook profile add staging --from call.txt --yes
# 5. Test it (agent call). Exit code 1 stops the script.
rook profile test staging --goal "What is the status of order 10021?"
# Check: staging is active and verified.
rook profile use staging
rook profile | grep '^ \* staging' | grep -v unverified
```
