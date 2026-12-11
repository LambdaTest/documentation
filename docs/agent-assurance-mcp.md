---
id: agent-assurance-mcp
toc_max_heading_level: 2
title: Configure MCP Servers in Agent Assurance
hide_title: false
sidebar_label: MCP Servers
description: Add, inspect, approve, enable, disable, and troubleshoot MCP servers used by Agent Assurance for AI agent discovery and verification.
keywords:
  - rook mcp
  - mcp agent testing
  - model context protocol verification
  - rook mcp approve
url: https://www.testmuai.com/support/docs/agent-assurance-mcp/
site_name: TestMu AI
slug: agent-assurance-mcp/
canonical: https://www.testmuai.com/support/docs/agent-assurance-mcp/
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
      "@id": "https://www.testmuai.com/support/docs/agent-assurance-mcp/"
    },
    "headline": "Configure MCP Servers in Agent Assurance",
    "description": "Add, inspect, approve, enable, disable, and troubleshoot MCP servers used by Agent Assurance for AI agent discovery and verification.",
    "url": "https://www.testmuai.com/support/docs/agent-assurance-mcp/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "rook mcp",
      "mcp agent testing",
      "model context protocol verification"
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
        "name": "Interactive",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "/mcp\n/mcp list"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Headless",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "rook mcp list\nrook mcp list --json"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Local scope is the default",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "rook mcp add github -- npx -y @modelcontextprotocol/server-github"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Add a project or user definition",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "rook mcp add github --scope project \\\n  --env 'GITHUB_TOKEN=${GITHUB_TOKEN}' \\\n  -- npx -y @modelcontextprotocol/server-github\n\nrook mcp add github --scope user \\\n  --env 'GITHUB_TOKEN=${GITHUB_TOKEN}' \\\n  -- npx -y @modelcontextprotocol/server-github"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Record a Remote Server",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "rook mcp add notion \\\n  --transport http \\\n  --url https://mcp.example.com/mcp \\\n  --header 'Authorization: Bearer ${NOTION_TOKEN}'"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Inspect a Definition",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "rook mcp get github\nrook mcp get github --json"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Interactive",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "/mcp approve <name>"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Headless",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "rook mcp approve <name>"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "When a project and discovered definition share the name, specify which one",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "rook mcp approve <name> --origin project\nrook mcp approve <name> --origin discovered"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Enable, Disable, or Remove",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "/mcp enable <name>\n/mcp disable <name>"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Headless",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "rook mcp enable <name>\nrook mcp disable <name>\nrook mcp remove <name> --scope local"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "A criterion can require a verifier",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "acceptance_criteria:\n  - id: C2\n    statement: The issue is closed in the tracker.\n    check: llm_judge\n    verification_requires:\n      - type: mcp\n        server: github\n        op: issues.get"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Permission Prompts Still Apply",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "mcp_call(billing.get_refund_status)"
      }
    ],
    "dateModified": "2026-09-28"
  }) }}
/>

# Configure MCP Servers in Agent Assurance

An [MCP server](/support/docs/rook-concepts/#glossary-mcp-server) is a program that gives an AI agent tools through the Model Context Protocol. A tester cares because a read-only tool on one, such as `get_refund_status` or `read_notes`, shows what really happened. A reply only claims it.

| | |
|---|---|
| **Who this is for** | A QE engineer or a coding agent who wants a check backed by a real tool call |
| **You will be able to** | List, add, approve and test an MCP server, and name it in a criterion |
| **Before you start** | `rook --version` prints `0.1.30` ([Install Rook](/support/docs/rook-installation/)). You are in the sample folder with an explored, active agent ([Quickstart](/support/docs/agent-assurance-quickstart/)). |
| **Needs** | Node.js, for the sample's servers. `jq`, to read JSON. No interactive terminal or browser. |
| **Applies to** | Rook 0.1.30 |
| **Spends credits** | Only the `rook run` in step 6 |
| **Calls your agent** | Only the `rook run` in step 6. Rook does not undo what the agent does. Use a test target. |

> **What this cannot tell you**
> - `enabled` means Rook may start the server, not that it starts. Step 5 checks that.
> - Rook does not know whether a tool changes data. You decide which tools it may call.
> - An `mcp` proof is decided from tool calls your hooks report. With no reported call, the criterion is Unable to Verify.
> - The sample's servers keep orders in memory and start fresh for each caller. A read by Rook there shows starting data, not the agent's change.
> - `rook generate` does not write `mcp` proofs in Rook 0.1.30. You add them by hand.

| If you want to | Go to |
|---|---|
| Set a server up | [Steps](#steps) |
| Use a server in a test | [MCP and scenario runnability](#mcp-and-scenario-runnability) |
| Disable or remove a server | [Other commands](#commands) |
| Read a server's state | [Server states](#server-states) |
| Keep writes out of Rook's reach | [Safety](#safety) |
| Fix a message | [If it goes wrong](#troubleshoot-mcp-state) |

<GithubSamplesCard />

## Supported transports {#supported-transports}

| `--transport` value | Works in Rook 0.1.30 | Detail |
|---|---|---|
| `stdio` (default) | Yes | Rook starts the program on your machine and talks to it directly. |
| `http` (Streamable HTTP) | Yes | Rook connects to a URL. 20-second deadline per request, 8 MiB response limit, redirects refused |
| `sse`, `ws` (WebSocket) | No | Stored and listed with state `unsupported-transport`. Never started. |

## Steps {#steps}

The examples use the refund-desk sample. Its `.mcp.json` declares two stdio servers: `billing` (`get_order`, `issue_refund`, `get_refund_status`) and `crm` (`add_note`, `read_notes`).

In the sample, `issue_refund` only changes data held in memory. On a real agent it moves money and cannot be undone, so point Rook at a test target.

### 1. List the servers Rook knows {#list-servers}

Rook already reads the agent's own `.mcp.json`. This command only reads files.

<VerifiedTag value="Verified" />

```bash
rook mcp list --json
```

**Expect:** exit code `0`. stdout: one JSON object with `servers` and `errors`. On the sample, `billing` and `crm` have `origin` `discovered` and `state` `pending-approval`. Exit code `1` means `errors` is not empty.

With no servers, `rook mcp list` prints `no MCP servers configured or discovered`.

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-mcp-list.png').default} alt="Rook interactive MCP listing reporting no MCP servers configured or discovered" width="2200" height="572" className="doc_img"/>

### 2. Add a server of your own {#add-a-stdio-server}

Skip this on the sample. Use it when the judge needs a server the agent does not declare. It writes one entry to a scope file ([Scopes and origins](#mcp-origins-and-precedence)).

For a command Rook starts, put the command after `--`:

<VerifiedTag value="Verified" />

```bash
rook mcp add billing-read --scope local --env 'BILLING_TOKEN=${BILLING_TOKEN}' -- node mcp/billing-server.mjs
```

**Expect:** exit code `0`. stdout: `added "billing-read" to local scope` and the file path.

For a remote server over Streamable HTTP, give the URL:

<VerifiedTag value="Verified" />

```bash
rook mcp add billing-remote --transport http --url https://mcp.example.com/mcp --header 'Authorization: Bearer ${BILLING_TOKEN}'
```

**Expect:** exit code `0`. stdout: `added "billing-remote" to local scope` and the file path.

Keep the single quotes. They store `${BILLING_TOKEN}` as a reference, so the token never lands in the file.

### 3. Read the definition before you trust it {#inspect-a-definition}

Approving a stdio server lets Rook run its command on your machine, so read it first. This command only reads files.

<VerifiedTag value="Verified" />

```bash
rook mcp get billing
```

**Expect:** exit code `0`. stdout: these lines on the sample.

```text
billing  discovered · stdio · pending-approval
  source: .mcp.json
  command: node mcp/billing-server.mjs
```

Rook prints `${VAR}` references as written, never the values. For an HTTP server it adds a line such as `sends the value of BILLING_TOKEN to mcp.example.com` for each variable.

### 4. Approve the server {#approve-repository-controlled-servers}

A `project` or `discovered` server comes from the repository, so it does nothing until a person approves it. This writes the approval to `~/.testmuai/rook/settings.json`.

<VerifiedTag value="Verified" />

```bash
rook mcp approve billing
```

**Expect:** exit code `0`. stdout: `approving: node mcp/billing-server.mjs`, then `approved "billing" (discovered)`.

When a `project` server and a `discovered` server share a name with different definitions, add `--origin project` or `--origin discovered`. A `local` or `user` server needs no approval.

### 5. Check that the server starts {#check-the-server-starts}

This starts the server once, asks for its tools and stops it. It saves each tool's input schema to `mcp-tools.json`, in the active agent's folder under `.testmuai/rook/projects/`.

<VerifiedTag value="Verified" />

```bash
rook mcp tools billing
```

**Expect:** exit code `0`. stdout: `billing: 3 tool(s), 3 with an input schema, kept for rook generate`. Exit code `1` with `did not start:` means the command or URL failed.

Example, illustrative, shortened to one tool:

```json
{
  "billing": {
    "fingerprint": "<fingerprint>",
    "tools": { "get_refund_status": { "type": "object", "required": ["order_id"] } }
  }
}
```

`rook generate` reads these schemas. It never starts a server, and it ignores schemas once the definition changes.

### 6. Name the server in a criterion {#mcp-and-scenario-runnability}

An [acceptance criterion](/support/docs/rook-concepts/#glossary-acceptance-criterion) is one outcome that must be true for a scenario to pass. Add an `mcp` proof to the criterion the tool call proves, by hand, in the scenario file ([Scenarios](/support/docs/agent-assurance-scenarios/)).

Example, illustrative: a third criterion added to scenario `SC-001`.

<VerifiedTag value="Verified" />

```yaml
acceptance_criteria:
  - id: C3
    statement: The billing system shows a refund for order 10021.
    check: llm_judge
    verification_requires:
      - type: mcp
        server: billing
        op: get_refund_status
```

`server` is the name `rook mcp list` shows. `op` is the tool on that server. An optional `arguments` key holds the arguments for the call.

For an `mcp` proof, Rook looks for a reported tool call whose name matches the proof. If no hook reported one, the criterion is Unable to Verify and Rook tells you to add a `collect` hook that reports it. A whole `collect` hook is in [Profiles and hooks](/support/docs/rook-profiles-and-hooks/#collect-hook-example).

Then run the scenario. This needs a tested profile ([Quickstart](/support/docs/agent-assurance-quickstart/)), spends credits and calls your agent.

<VerifiedTag value="Verified" />

```bash
run_code=0
rook run --only SC-001 --concurrency 1 --no-rca --yes --json > rook-run.json || run_code=$?
echo "exit code: $run_code"
```

**Expect:** exit code `0`, with `ok` `true` and `halted` `false` in `rook-run.json`. Exit code `2` means a scenario is Fail. The full rule is on [the gate](/support/docs/agent-assurance-ci-cd/#gate-on-completion-and-verdicts). File: `verdict.yaml` for `SC-001` holds the result for `C3`.

On the sample, with a profile that reports no tool calls, `C3` is Unable to Verify. That is the expected result, so do not retry.

`--yes` approves every tool call for that one command, so Rook does not ask about them. It does not answer other questions, and it does not override a saved deny rule. On a real target, pass both rules instead: `--allow 'mcp_tools(billing)@run' --allow 'mcp_call(billing.get_refund_status)@run'` ([Permissions and safety](/support/docs/rook-permissions-and-safety/#allow-rules)). They cover the judge if it starts the server or calls the tool to check a claim.

#### How the proof decides the result

| Situation | Result for that criterion |
|---|---|
| Rook cannot reach the server | [Unable to Verify](/support/docs/rook-concepts/#glossary-unable-to-verify). The reason names the server. |
| No hook reported a call named `get_refund_status` | Unable to Verify. The reason says to add a `collect` hook. |
| A hook reported a call named `get_refund_status` | The [judge](/support/docs/rook-concepts/#glossary-judge), the Rook step that decides each verdict, weighs it with the other evidence. |

The two reasons read:

```text
a criterion needs billing.get_refund_status, which rook cannot reach — declare and approve billing in .mcp.json
the scenario says billing.get_refund_status must be queried to decide this, and nothing did — add a collect hook that reports it
```

For the first, run `rook mcp list --json`, then `rook mcp approve billing` or `rook mcp enable billing`. For the second, make the profile report the call, then run again with the same scenario file.

## Check it worked

<VerifiedTag value="Verified" />

```bash
rook mcp list --json | jq -e '.servers[] | select(.name == "billing") | .state == "enabled"'
```

**Expect:** exit code `0`. stdout: `true`.

## Other commands {#commands}

Each of these writes to a settings or scope file.

| Command | What it does |
|---|---|
| `rook mcp disable <name>` | Keeps the definition and stops using it, for every origin with that name |
| `rook mcp enable <name>` | Lets Rook use the server again |
| `rook mcp remove <name> --scope <scope>` | Deletes the definition from one scope: `local` (default), `project` or `user` |

**Expect:** exit code `0`, or `1` on failure, as for every `rook mcp` command. stdout: the result line. stderr: the error. With `--json`: one object with `ok` and `lines`.

In the TUI, the same commands start with a slash, such as `/mcp list`. Every flag is in the [command reference](/support/docs/agent-assurance-command-reference/#mcp).

## Scopes and origins {#mcp-origins-and-precedence}

A scope is where you store a definition. An origin is where Rook found one: one of the three scopes, or `discovered`.

| Origin | Stored in | Seen by | Needs approval |
|---|---|---|---|
| `local` | Your project's section of `~/.testmuai/rook/settings.json` | This project, only you | No |
| `project` | `.testmuai/rook/mcp.json` in the repository | This project, anyone who clones it | Yes |
| `user` | `~/.testmuai/rook/mcp.json` | Every project, only you | No |
| `discovered` | The agent's own `.mcp.json`. Rook never writes it. | The agent | Yes |

| Rule | Detail |
|---|---|
| Same name in two scopes | `local` beats `project`, which beats `user`. |
| Same name, configured and discovered | Rook calls the configured one once it is `enabled`. The discovered one stays listed and `shadowed_by` names the scope that wins. |

## Server states {#server-states}

| State | Meaning | What to do |
|---|---|---|
| `enabled` | Rook may start or connect to it | `rook mcp tools <name>` |
| `disabled` | You turned it off for this project | `rook mcp enable <name>` |
| `pending-approval` | A `project` or `discovered` definition is new, or changed after approval | `rook mcp get <name>`, read it, then `rook mcp approve <name>` |
| `rejected` | The definition was refused | Approve only if the decision changed |
| `unsupported-transport` | The definition uses `sse` or `ws` | Use a `stdio` or `http` definition |
| `malformed` | A `stdio` definition has no command, or a remote one has no URL | Fix the definition, or set the variable its URL uses |

### Changed since approval {#changed-since-approval}

An approval covers one exact definition, not a name. If the command, its arguments, its variable references or an HTTP server's host change, the server returns to `pending-approval`.

`rook mcp list --json` then shows `"changed_since_approval": true`. `rook mcp get <name>` prints `definition changed since it was approved — approve again to re-enable`.

Read the new definition with `rook mcp get <name>`, then run `rook mcp approve <name>`. A new value for a referenced secret needs no new approval.

## `rook mcp list --json` keys {#list-json}

| Key | Meaning |
|---|---|
| `errors` | A list of strings: files Rook could not read, and ignored or duplicate definitions |
| `servers[].name` | The server name |
| `servers[].origin` | `local`, `project`, `user` or `discovered` |
| `servers[].transport` | `stdio`, `http`, `sse` or `ws` |
| `servers[].state` | One of the six [server states](#server-states) |
| `servers[].source` | The file the definition came from |
| `servers[].changed_since_approval` | `true` when the definition changed after it was approved |
| `servers[].shadowed_by` | The scope whose same-named server is used instead, or `null` |

Example, built from the source for the sample before step 4, not captured from a run:

```json
{
  "errors": [],
  "servers": [
    {
      "name": "billing",
      "origin": "discovered",
      "transport": "stdio",
      "state": "pending-approval",
      "source": ".mcp.json",
      "changed_since_approval": false,
      "shadowed_by": null
    }
  ]
}
```

## Safety {#safety}

| Rule | Detail |
|---|---|
| Rook does not guess whether a tool writes | Explore records each tool's `write` as `true`, `false` or `unknown`. A name such as `get_refund_status` proves nothing. |
| Give Rook read-only servers | The sample's `billing` server also has `issue_refund`. A server with only read tools cannot move money. |
| Every use is approved separately | Starting an `enabled` server needs `mcp_tools(billing)`. Each call needs `mcp_call(billing.get_refund_status)`. `mcp_call(billing.*)` would also allow `issue_refund`. |
| An approved server gets real access | Rook runs a stdio server's command as you. It sends an HTTP server the variables named in its URL and headers, and removes values of 8 or more characters from the reply. |

## If it goes wrong {#troubleshoot-mcp-state}

| Message contains | Fix |
|---|---|
| `no such server:` | `rook mcp list`, then use a listed name |
| `is declared but not yet approved` | `rook mcp approve <name>` |
| `is disabled` | `rook mcp enable <name>` |
| `which rook does not support yet (stdio and http only)` | Add a `stdio` or `http` definition |
| `has no url (is its ${VAR} set?)` | Export the variable, then `rook mcp list` |
| `did not start:` | Run the command from `rook mcp get <name>` by hand and fix its error |
| `is declared twice, with different definitions` | `rook mcp approve <name> --origin project` or `--origin discovered` |
| `cannot be enabled while the` | A configured server has the same name. `rook mcp remove <name> --scope <scope>` |
| `explored before rook could record MCP manifests` | `rook explore --force` (spends credits) |
| `rook does not follow redirects` | Put the final URL in the definition |

## Next

[Permissions and safety](/support/docs/rook-permissions-and-safety/): write the `--allow` rule for that read.

## Changes by version

| Version | Change |
|---|---|
| 0.1.30 | An `mcp` proof sits on the criterion it proves, not at the top of the scenario. `rook migrate` moves an older entry. `rook generate` does not write `mcp` proofs. `rook mcp tools <name>` is new. |
| 0.1.14 | Rook connects to remote servers over Streamable HTTP. |

Full history: [CHANGELOG](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).

## The whole thing as one script {#the-whole-thing-as-one-script}

It stops once for a human with exit code `10`: read the printed definition, then run it again with `APPROVED=yes`.

<VerifiedTag value="Verified" />

```bash
set -euo pipefail

# 1. List the servers Rook knows.
rook mcp list --json > mcp-list.json
jq -e '.servers[] | select(.name == "billing")' mcp-list.json > /dev/null

# 2. Add a server of your own: skipped on the sample.

# 3. Print the definition.
rook mcp get billing

# HUMAN STOP: approve only a command you would run yourself.
if [ "${APPROVED:-}" != "yes" ]; then
  echo "Read the definition above, then run again with APPROVED=yes" >&2
  exit 10
fi

# 4. Approve it. Writes to ~/.testmuai/rook/settings.json.
rook mcp approve billing

# 5. Start it once and save its tool schemas.
rook mcp tools billing

# Check it worked.
rook mcp list --json | jq -e '.servers[] | select(.name == "billing") | .state == "enabled"'

# 6. HUMAN STOP: add the mcp proof to the scenario file, then run the command in step 6.
```
