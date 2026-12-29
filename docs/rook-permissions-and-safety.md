---
id: rook-permissions-and-safety
toc_max_heading_level: 2
title: Rook Permissions and Safety
hide_title: false
sidebar_label: Permissions & Safety
description: Control Rook tool calls with phase-scoped rules, understand unattended execution, and test autonomous agents against safe targets.
keywords:
  - rook permissions
  - rook allow rules
  - autonomous agent testing safety
url: https://www.testmuai.com/support/docs/rook-permissions-and-safety/
site_name: TestMu AI
slug: rook-permissions-and-safety/
canonical: https://www.testmuai.com/support/docs/rook-permissions-and-safety/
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
      "@id": "https://www.testmuai.com/support/docs/rook-permissions-and-safety/"
    },
    "headline": "Rook Permissions and Safety",
    "description": "Control Rook tool calls with phase-scoped rules, understand unattended execution, and test autonomous agents against safe targets.",
    "url": "https://www.testmuai.com/support/docs/rook-permissions-and-safety/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "rook permissions",
      "rook allow rules",
      "autonomous agent testing safety"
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
        "name": "Rules identify the tool and the allowed subject",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "bash(npm test)              exact command\nbash(git *)                 glob over the command\nread_file(.)                any file below the current path\nmcp_tools(billing)           one named MCP server\nmcp_call(billing.get_refund_status)    one server tool"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Add @phase to limit a grant to one phase",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "bash(git *)@explore\nread_file(.)@generate"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "These flags solve different problems",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "rook explore . \\\n  --allow 'bash(npm test)' \\\n  --allow 'bash(git *)@explore'\n\nrook run --yes"
      }
    ],
    "dateModified": "2026-09-28"
  }) }}
/>

# Rook Permissions and Safety

Rook shows you the evidence behind every verdict, and it tells you when it could not check something instead of guessing. This page says what Rook may do to your machine and your agent while it gathers that evidence.

| | |
|---|---|
| **Who this is for** | A QE engineer or a coding agent about to run Rook against an agent that can change real data |
| **You will be able to** | Choose between `--yes` and `--allow`, write an `--allow` rule, and check a target is safe to test |
| **Before you start** | `rook --version` prints a version number ([Install Rook](/support/docs/rook-installation/)) |
| **Applies to** | The current Rook release. Check yours with `rook --version`. |
| **Spends credits** | Only the `rook run` example in [Find the rule a command needs](#find-the-rule) |
| **Calls your agent** | Only that `rook run` example. Rook does not undo what the agent does. Use a test target. |

> **What this cannot tell you**
> - A [permission rule](/support/docs/rook-concepts/#glossary-permission-rule) limits the tools Rook's own AI steps choose. It does not limit your agent.
> - Rook cannot roll back or fake a write. If the refund-desk agent calls `issue_refund`, the refund happens.
> - `--allow` adds authority. It is not a sandbox.
> - A refused check does not stop a run. The judge grades without that read, and the criterion can become [Unable to Verify](/support/docs/rook-concepts/#glossary-unable-to-verify).

| If you want to | Go to |
|---|---|
| Run with no person at the keyboard | [How approval works](#how-approval-works) |
| Choose `--yes` or `--allow` | [`--yes` and `--allow`](#yes-and-allow) |
| Write a rule | [Rule grammar](#allow-rules) |
| Know which rule a command needs | [Find the rule a command needs](#find-the-rule) |
| Know which rule wins | [Which rule wins](#which-rule-wins) |
| Check a target before a run | [Before you run against anything real](#before-you-run) |

<GithubSamplesCard />

## What Rook can damage {#what-rook-can-damage}

A permission rule says whether Rook may use one of its own tools without asking, such as `bash(npm test)`. Rules cover only the third of these three risks.

| Risk | What happens and what limits it |
|---|---|
| Rook runs your [hook](/support/docs/rook-concepts/#glossary-hook) scripts | `rook run`, `rook profile test` and `rook profile fix` run the profile's hook scripts on your machine, as your user. They run only after you approve them on this machine with `rook profile approve <profile-id>`, and again after any change. Read every hook before you approve it, especially in a repository you did not write. |
| Rook calls your live [agent](/support/docs/rook-concepts/#glossary-agent) | Your `execute` hook calls the agent for each [scenario](/support/docs/rook-concepts/#glossary-scenario), and the agent does whatever it decides. Use a test target, test accounts and read-only credentials. |
| Rook's own AI steps use tools | The steps that explore, write profiles, write scenarios and [judge](/support/docs/rook-concepts/#glossary-judge) can run shell commands, write files, fetch URLs and call [MCP server](/support/docs/rook-concepts/#glossary-mcp-server) tools. Permission rules limit these. |

:::danger Agent actions are not rolled back
Rook calls the agent the way a user would. Refunds, tickets, messages, file and database changes can be real. Rook cannot fake or reverse a write.
:::

In the sample, `issue_refund` only changes data held in memory. On a real agent it moves money and cannot be undone, so point Rook at a test target.

The judge is told to check without changing anything. Give it a read to check with, such as `get_refund_status` or `read_notes`, never `issue_refund`.

## How approval works {#how-approval-works}

Every tool call from one of Rook's AI steps passes one gate. The gate answers in this order.

| Check, in order | Result |
|---|---|
| 1. A `deny` rule matches | Refused. Nothing overrides this. |
| 2. An allowing rule matches | Runs without asking. |
| 3. `--yes` is set, or you answered **always** earlier in this command | Runs without asking. |
| 4. A person is at the terminal | Rook asks. |
| 5. Nobody can be asked | Refused, with a message that names the `--allow` flag to add. |

These tools never ask, because they only read: `read_file`, `list_files`, `grep`, `describe_file`, `list_outputs`, `ask_user`, and the tools that read Rook's own records. A `deny` rule still stops them.

### With a terminal

Rook asks in the [TUI](/support/docs/rook-concepts/#glossary-tui) and when you type a command at a terminal. Read the tool and its exact target before you answer.

| Answer | What it does |
|---|---|
| **yes** | Allows this one call. Nothing is saved. |
| **always** | Allows the matching call for this run without writing a disk grant |
| **no** | Declines this one call. Nothing is saved. |
| **never** | Refuses the call from now on. Rook saves a `deny` rule for this project. |

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-profile-authoring.png').default} alt="Rook profile authoring paused at a write_file permission prompt, with yes, always, no and never choices" width="2200" height="1366" className="doc_img"/>

### With no terminal {#headless-mode}

Rook has nobody to ask when standard input is not a terminal, such as a pipe or a coding agent's shell. The same holds when `CI`, `GITHUB_ACTIONS`, `GITLAB_CI`, `BUILDKITE` or `JENKINS_URL` is set to any non-empty value.

| What Rook wants | What happens with nobody to ask |
|---|---|
| A tool call no rule covers | Refused. The AI step is told to try another way. |
| An answer to a question | The command stops with `needs a decision rook cannot make without you:` and the question. |
| Approval of a `rook run` plan | Not asked. Rook writes the [run](/support/docs/rook-concepts/#glossary-run) plan to `run.yaml` and proceeds. |
| Approval of a `rook generate` plan | Not asked, so generate needs `--total <n>`, the most scenarios it may write. Without it, generate refuses before spending anything and exits `2`. `--replace` alone, `--resume` and `--from-scan` need none. |
| A link in a hook's reply that leads to localhost or a private network | Skipped as evidence unless a rule names its host, such as `--allow 'fetch_url(http://localhost:8080/*)'` or a `download(…)` rule. The run ends by listing each skipped link with its rule. At a terminal, Rook asks during the run. Links to the cloud metadata address, redirects into localhost or from `https` to `http`, and more than five redirects are always skipped. |
| A profile whose hook scripts are not approved here | The command exits `1` before any hook runs. Approve them first with `rook profile approve <profile-id>`. `--yes` and `--allow` do not approve them. |

## `--yes` and `--allow` {#yes-and-allow}

Both flags approve tool calls for one command. Neither writes anything to a settings file.

| | `--yes` | `--allow '<rule>'` |
|---|---|---|
| Approves | Every tool call that no rule settles | Only calls that match the rule. Repeat the flag for more rules. |
| Overrides a `deny` rule | No | No |
| Answers a question | No | No |

`--yes` approves every tool call for that one command, so Rook does not ask about them. It does not answer other questions, and it does not override a saved deny rule. Only `rook generate` also treats `--yes` as "no terminal", so `rook generate --yes` needs `--total <n>`.

Both flags work on `explore`, `sync`, `profile add`, `profile fix`, `generate`, `run` and `report`. `profile test` accepts them and uses neither.

Use `--yes` on a disposable target. For a release gate, pass one `--allow` per call you have read. With neither flag and nobody to ask, uncovered calls are refused. The run continues, and the judge grades without them.

A rule that does not parse is rejected with this message:

```text
bad --allow "bash" — expected tool(specifier), optionally @phase. e.g. bash(npm test) or bash(git *)@explore
```

The message goes to stderr, and the command exits `1` before doing any work.

## Rule grammar {#allow-rules}

A rule has the form `tool(spec)@phase`.

<VerifiedTag value="Verified" />

```text
bash(npm test)
bash(git *)@explore
mcp_call(billing.get_refund_status)@run
```

| Part | Required | Meaning |
|---|---|---|
| `tool` | Yes | The name of one of Rook's tools. Rook lowercases it. |
| `spec` | Yes | What the tool acts on. `*` matches any run of characters, including `/`. `?` matches one character. An empty `spec` means `*`. |
| `@phase` | No | The command that asks, such as `@run`. It limits an allowing rule to that command. Without it the rule applies to every command. A `deny` rule ignores it. Leave it off for `rook profile` commands. |

### Tools and what `spec` matches {#rule-grammar}

| Tool | `spec` is matched against | Example rule |
|---|---|---|
| `bash` | The whole command line, trimmed | `bash(npm test)` |
| `write_file` | The file path, relative to the folder you run Rook in, with `/` separators | `write_file(scripts/*)` |
| `fetch_url`, `download` | The URL as scheme, host, port, path and query | `fetch_url(https://docs.example.com/*)` |
| `mcp_tools` | The MCP server name. The call starts the server and lists its tools. | `mcp_tools(billing)` |
| `mcp_call` | The server name, a dot, the tool name | `mcp_call(billing.get_refund_status)` |
| `run_hook` | The text `run`, the script path, and the hook phase in brackets | `run_hook(run scripts/staging.mjs (execute))` |
| `save_profile` | The text `save_profile` | `save_profile(*)` |

### Phase names {#why-rules-are-phase-scoped}

Here `@phase` names a command. It is not a run [phase](/support/docs/rook-concepts/#glossary-phase) such as `execute`. A grant given for exploring then does not apply while Rook judges.

For most commands the value is the command name: `explore`, `sync`, `generate`, `run`, `report` or `ask`. For `rook profile add` and `rook profile fix` it is `profile_test`, which is easy to get wrong, so leave `@phase` off for those two.

### Three rules for the refund-desk case

| Goal | Rule |
|---|---|
| Let the judge read a refund's state during a run | `mcp_call(billing.get_refund_status)@run` |
| Let the judge start the `billing` server and list its tools | `mcp_tools(billing)@run` |
| Let explore read git history | `bash(git *)@explore` |

The judge picks these calls itself to check a claim, for example when no hook reported the call. `mcp_call(billing.*)` would also allow `issue_refund`.

To set up the `billing` server so the judge can use it, see [MCP servers](/support/docs/agent-assurance-mcp/).

## Find the rule a command needs {#find-the-rule}

An AI step chooses its tool calls while it works, so no fixed list of rules exists.

| Command | Tools it can ask for |
|---|---|
| `rook explore` | `bash`, `fetch_url`, `mcp_tools`, `mcp_call` |
| `rook generate` | `bash`, `fetch_url` |
| `rook profile add`, `rook profile fix` | `write_file`, `save_profile`, `run_hook`, `fetch_url`, `bash` |
| `rook profile test` | None. Rook runs `prepare`, `open`, `execute` and `close` itself, so it needs neither `--yes` nor `--allow`. |
| `rook run` | `fetch_url`, `download`, `mcp_tools`, `mcp_call`, `bash` |
| `rook report --rca` | `bash` |

To learn the exact rule with no interactive terminal, run the command with nobody to ask, without `--yes` and with `--verbose`. Each refused call prints its reason to stderr. This command spends credits and calls your agent:

<VerifiedTag value="Verified" />

```bash
run_code=0
rook run --only SC-001 --concurrency 1 --no-rca --verbose --json > rook-run.json 2> rook-err.txt || run_code=$?
grep -o -- "--allow '[^']*'" rook-err.txt | sort -u
```

**Expect:** stdout: one `--allow` flag for each refused call, or nothing when no call was refused. On Windows the rule is in double quotes.

Example. The reason line is the literal form; the rule inside it is illustrative:

```text
    ! mcp_call(billing.get_refund_status) was chosen by a model, not asked for, and there is nobody to confirm it. Pass --allow 'mcp_call(billing.get_refund_status)' to authorise it for this run, or add it to the project's autonomous list.
```

If you accept a rule, add its flag and run again. This spends credits and calls your agent:

<VerifiedTag value="Verified" />

```bash
run_code=0
rook run --only SC-001 --concurrency 1 --no-rca \
  --allow 'mcp_tools(billing)@run' \
  --allow 'mcp_call(billing.get_refund_status)@run' \
  --verbose --json > rook-run.json 2> rook-err.txt || run_code=$?
echo "exit code: $run_code"
grep -c -- "--allow '" rook-err.txt || true
```

**Expect:** exit code `0`, with `ok` `true` and `halted` `false` in `rook-run.json`. stdout: `0`, the count of calls still refused. Exit code `2` means a scenario is Fail. The full rule is on [the gate](/support/docs/agent-assurance-ci-cd/#gate-on-completion-and-verdicts).

A worked set for `rook profile add`, which writes a hook script, saves the profile and tests the script. It spends credits and calls your agent:

<VerifiedTag value="Verified" />

```bash
rook profile add claude-cli --command 'claude -p "{{goal}}"' \
  --allow 'write_file(*)' --allow 'save_profile(*)' --allow 'run_hook(*)'
```

**Expect:** exit code `0`. `rook profile test claude-cli` then exits `0` when the profile works. On exit `1`, run `rook profile fix claude-cli --yes`. `write_file(*)` allows any file; narrow it to the path a refusal names.

Read the hook scripts it wrote before any run.

## Where rules are stored {#where-rules-are-stored}

No file inside your repository grants a permission, so a cloned repository cannot approve its own commands.

| File | Path | Who writes it |
|---|---|---|
| Your settings | `~/.testmuai/rook/settings.json`, or `settings.json` under `ROOK_HOME` when that variable is set | Rook, when you answer **never**, and `rook profile approve`, which records hook approvals here. You, by hand. |
| Managed settings | macOS: `/Library/Application Support/rook/managed-settings.json`. Linux: `/etc/rook/managed-settings.json`. Windows: `C:\ProgramData\rook\managed-settings.json` | An administrator. Rook never writes it, and no environment variable moves it. |

Your settings file has `defaults` for every project, and `projects` keyed by absolute path. Example, illustrative values:

```json
{
  "version": 1,
  "defaults": { "allow": [], "deny": ["bash(rm *)"], "autonomous": [] },
  "projects": {
    "/home/you/rook-samples/samples/refund-desk": {
      "allow": [],
      "deny": ["mcp_call(billing.issue_refund)"],
      "autonomous": ["mcp_call(billing.get_refund_status)@run"]
    }
  }
}
```

The managed file is one JSON object with the same three lists at the top level.

### The three lists {#permission-lists}

| List | Covers |
|---|---|
| `deny` | Every call, in every command. Rook adds to it when you answer **never**. |
| `autonomous` | Calls an AI step chose. Only a person editing the file adds to it. |
| `allow` | Calls a person typed |

To approve a call across runs, add the rule to `autonomous`. To approve it for one command, pass `--allow`.

## Which rule wins {#which-rule-wins}

| Rule | Detail |
|---|---|
| A matching `deny` always wins | From the managed file, your `defaults` list or your project list. `--yes`, `--allow` and `autonomous` cannot lift it. |
| Allowing sources add up | A match in the managed `autonomous` list, your `autonomous` lists or an `--allow` rule is enough. |
| No "deny all, allow some" | A `deny` of `bash(*)` refuses `npm test` even when another rule allows it. Grant the narrow set and deny nothing. |
| A rule that does not parse is not in force | Rook warns and names the rule, such as `bash` with no brackets. |
| An unreadable settings file, or a broken `deny` list | Until you fix the file, `--allow` and the `autonomous` lists stop applying. |
| An unreadable managed file | No managed rules apply. Rook warns with `could not be read, so no managed rules are in force`. |

## Before you run against anything real {#before-you-run}

| Check | What to do |
|---|---|
| Test target | Point the profile at staging, with test accounts, test data and read-only credentials where you can. |
| Reviewed hooks | Read every script the [profile](/support/docs/rook-concepts/#glossary-profile) names, then approve them with `rook profile approve <profile-id>`. Reset what a scenario creates in the `open` hook ([Profiles and hooks](/support/docs/rook-profiles-and-hooks/)). |
| Least permissions | In CI, pass narrow `--allow` rules with `@phase`, not `--yes`. Give the judge read-only tools. |
| Credits | A run spends [credits](/support/docs/rook-concepts/#glossary-credits) with no quote first. Run `rook plan --json` and read `credits`. Add `--no-rca` to skip root cause analysis. |
| Concurrency | Pass `--concurrency 1` until you know how scenarios share state, such as one refund ledger. |

## What Rook sends and what stays local {#what-leaves}

| Data | Leaves your machine |
|---|---|
| Your repository | Excerpts only, when a model step needs them. `rook sync` also sends the lines quoted in saved `rook scan` findings, with keys masked. |
| Rook project files in `.testmuai/rook/` | When you run `rook sync` |
| Run evidence | On a recorded run. A `--local` run sends only a summary. |
| Secrets and settings in `~/.testmuai/rook/` | No. Never part of a sync. |
| Usage and error events | Yes, by default. Turn off with `ROOK_TELEMETRY=off`. |

The full account, with hosts and retention, is in [Technical and security overview](/support/docs/agent-assurance-technical-security/).

Saved requests, replies and files can hold secrets and customer data. Check them before you share a result. In the text files it uploads, Rook replaces credential ids your hooks report as `credential`, 8 characters or longer, with `REDACTED_CREDENTIAL`.

## Changes by version

| Version | Change |
|---|---|
| 0.3.0 | `rook profile test` runs `prepare` first. `rook generate --from-scan` needs no `--total`. `rook sync` also sends the lines quoted in saved `rook scan` findings, with keys masked. |
| 0.2.4 | Credential ids your hooks report are masked in uploaded text files. |
| 0.2.0 | Hook scripts run only after `rook profile approve` on each machine. Localhost and private-network links in a hook's reply need a yes or an `--allow` rule. |
| 0.1.30 | `rook generate` with nobody to ask, or with `--yes`, needs `--total <n>`. Without it, generate exits `2`. |

Full history: [CHANGELOG](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
