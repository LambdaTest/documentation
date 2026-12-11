---
id: agent-assurance-command-reference
toc_max_heading_level: 3
title: Rook CLI Reference
hide_title: false
sidebar_label: CLI Reference
description: Every Rook 0.1.30 command with its flags, exit codes and --json keys, and a headless example for each.
keywords:
  - rook commands
  - rook cli reference
  - rook slash commands
  - rook command reference
url: https://www.testmuai.com/support/docs/agent-assurance-command-reference/
site_name: TestMu AI
slug: agent-assurance-command-reference/
canonical: https://www.testmuai.com/support/docs/agent-assurance-command-reference/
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
      "@id": "https://www.testmuai.com/support/docs/agent-assurance-command-reference/"
    },
    "headline": "Rook CLI Reference",
    "description": "Every Rook 0.1.30 command with its flags, exit codes and --json keys, and a headless example for each.",
    "url": "https://www.testmuai.com/support/docs/agent-assurance-command-reference/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "rook commands",
      "rook cli reference",
      "rook slash commands"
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
    "dateModified": "2026-12-08"
  }) }}
/>

# Rook CLI Reference

Rook shows you the evidence behind every verdict, and says so when it could not check something. This page lists every `rook` command, flag, exit code and `--json` key you use to get that evidence for an agent like `refund-desk`.

| | |
|---|---|
| **Who this is for** | A tester or coding agent that needs the exact form of a command. |
| **You will be able to** | Write any `rook` command, run it with no terminal, and check its result in a script. |
| **Before you start** | Rook is installed: `rook --version` prints `0.1.30`. See [Install Rook](/support/docs/rook-installation/). |
| **Needs** | A shell. Examples that read JSON use `jq`. Bare `rook` needs the interactive terminal. |
| **Applies to** | Rook 0.1.30 |
| **Spends credits** | Only `explore`, `generate`, `profile add`, `profile fix`, `run`, `ask` and `report --rca`. |
| **Calls your agent** | Only `profile add`, `profile fix`, `profile test` and `run`. Rook does not undo what the agent does. Use a test target. |

> **What this cannot tell you**
> - Exit code `0` does not mean a run finished. A halted run can exit `0`: read `halted`.
> - Exit code `0` does not mean every scenario passed. Unable to Verify results never change the exit code.
> - `--json` does not always put JSON on stdout. Some commands accept the flag and print text.
> - `--yes` does not override a saved deny rule, and it does not cap spending.

| If you want to | Go to |
|---|---|
| Find a command and what it costs | [Find a command](#command-index) |
| Run with no person at the keyboard | [Shared flags](#structured-output-and-progress) |
| Gate a build on a run | [`rook run`](#run), [exit codes](#exit-codes), [run JSON keys](#run-json) |
| Read a saved result as data | [`rook report`](#rook-report), [report JSON keys](#report-json) |
| Look up a default, limit or variable | [Defaults and limits](#defaults), [environment variables](#user-configured-environment-variables) |

<GithubSamplesCard />

## Find a command {#command-index}

`rook help` shows these three groups. **No terminal** says whether a command works from a script or CI job. Every command also has a slash form, such as `/run`, typed inside the [TUI](/support/docs/rook-concepts/#glossary-tui).

**The sequence**: the steps of a first test, in order.

| Command | What it does | Spends credits | Calls your agent | No terminal |
|---|---|---|---|---|
| [`ask`](#rook-ask) | Answers a question and names a command | Yes | No | Yes |
| [`project`](#project) | Lists, selects or creates a project | No | No | Yes |
| [`explore`](#explore) | Reads your codebase to find agents | Yes | No | Needs flags |
| [`generate`](#generate) | Writes scenarios | Yes | No | Needs flags |
| [`profile`](#profile) | Creates, repairs, tests or selects a profile | `add`, `fix` | `add`, `fix`, `test` | Needs flags |
| [`sync`](#sync) | Copies the project to Rook's hosted service | No | No | Yes |
| [`run`](#run) | Runs scenarios and judges them | Yes | Yes | Needs flags |
| [`report`](#rook-report) | Prints a saved run | `--rca` only | No | Yes; `--rca` needs flags |

**The workspace**: what Rook knows and has recorded. None of these spends credits or calls your agent.

| Command | What it does | No terminal |
|---|---|---|
| [`agent`](#agent) | Lists agents or selects one | Yes |
| [`env`](#env) | Stores values your profiles read | Yes |
| [`mcp`](#mcp) | Manages MCP servers | Yes |
| [`migrate`](#migrate) | Converts older scenario files | Needs `--yes` |
| [`runs`](#runs) | Sends results that runs still owe upstream | Yes |
| [`scenarios`](#scenarios) | Lists, excludes, includes or deletes scenarios | Yes |
| [`status`](#status) | Compares this machine with the hosted project | Yes |

**Session**: who you are, and Rook itself. None of these spends credits or calls your agent.

| Command | What it does | No terminal |
|---|---|---|
| [`auth`, `whoami`](#auth) | Check who is signed in | Yes |
| [`docs`](#docs) | Prints the documentation link | Yes |
| [`doctor`](#doctor) | Checks the environment | Yes |
| [`export`](#export) | Bundles logs for a bug report | Yes |
| [`guide`, `help`](#help) | Print the order of work, or a command's flags | Yes |
| [`login`](#login), [`logout`](#logout) | Sign in or out | `login` needs flags |
| [`plan`](#plan) | Shows your plan and credit balance | Yes |
| [`ui`](#ui) | Opens results in a browser | Yes |
| [`update`](#update) | Installs a newer Rook | Yes |
| [`rook`](#rook) alone | Starts the interactive terminal | No |

<span id="structured-output-and-exit-codes" />

## Shared flags {#structured-output-and-progress}

A flag works only where a command's synopsis shows it. These five mean the same everywhere, so command sections do not repeat them. A value named `<names>` or `<ids>` is a comma-separated list.

| Flag | Meaning |
|---|---|
| `--json` | Asks for one JSON document on stdout. [Not every command prints one](#json-commands). |
| `--verbose` | Shows tool activity and credits as work happens. |
| `--yes` | Approves every tool call for this one command. Saves nothing. |
| `--allow <rule>` | Approves the tool calls that match one [permission rule](/support/docs/rook-concepts/#glossary-permission-rule), such as `bash(npm test)` or `bash(git *)@explore`, for this one command. Repeatable. |
| `--debug` | A root option, written before the command: `rook --debug run`. Writes more diagnostic detail to the local log. |

### No terminal {#headless-detection}

Rook treats a command as having nobody to ask, and never prompts, when any one of these is true:

- `--yes` is passed, even at a terminal.
- Standard input is not a terminal: a pipe, a redirect or a CI job.
- `CI`, `GITHUB_ACTIONS`, `GITLAB_CI`, `BUILDKITE` or `JENKINS_URL` is set to any non-empty value, including `false`.

### `--yes` or `--allow` {#yes-or-allow}

With nobody to ask, Rook decides each tool call in this order:

1. A saved deny rule matches: refused, even with `--yes` or `--allow`.
2. A saved rule or an `--allow` rule matches: allowed.
3. `--yes` was passed: allowed.
4. None of these: refused. stderr names the flag to add, such as `Pass --allow 'bash(npm test)'`.

Use `--yes` when you accept every tool call Rook chooses. Use `--allow <rule>` when a reviewer must see what a job may do. A rule that does not parse stops the command with exit code `1` before anything is spent. `--yes` answers no question: each command's section says what happens to its question. Rule grammar: [Permissions and safety](/support/docs/rook-permissions-and-safety/).

### Which commands print JSON {#json-commands}

| With `--json` | Commands |
|---|---|
| One JSON document on stdout | `ask`, `doctor`, `generate`, `mcp`, `migrate`, `plan`, `project`, `report` without `--rca`, `run`, `scenarios`, `status`, `update auto` |
| No JSON result document: text on stdout | `explore`, `sync`, `profile add`, `profile fix`, `profile test`, `report --rca`, `update` without `auto` |

The second row can emit text even when they accept `--json`. Progress goes to stderr, so never use `2>&1` for a result file. A failed command prints `{"ok": false, "error": "..."}` or leaves stdout empty: check the exit code first.

## The sequence

### rook ask {#rook-ask}

```text
rook ask [prompt...] [--json] [--verbose]
```

`prompt...` is your question. Spends [credits](/support/docs/rook-concepts/#glossary-credits). Writes nothing. With no terminal or with `--json`, it prints the answer and any suggested command without executing that suggestion. At a terminal it asks **Run it?** first.

`--json` keys: `answer`; `command`, when it suggests one; `blocked_by`, when something is missing first.

```bash
rook ask "Which agent is active?" --json
```

**Expect:** exit code `0`. stdout: one JSON object with `answer`.

<span id="projects-and-discovery" />

### rook project {#project}

```text
rook project [--workspace] [--json]
rook project use <name...>
rook project create <name>
```

- No subcommand: lists the [projects](/support/docs/rook-concepts/#glossary-project) your account can open. `*` marks the active one.
- `--workspace`: lists only the projects this workspace has selected, with their state upstream.
- `use <name...>`: makes a project active, by name or ID. If two share a name, Rook asks for the ID. In scripts, use the ID.
- `create <name>`: creates a project in your organization and selects it.

Writes the active-project pointer in this workspace.

`--json` keys: `ok`; `projects`, each with `project_id`, `name`, `active`, and with `--workspace` also `status`; `partial`, set when the list may be incomplete.

```bash
rook project create "refund-desk quickstart"
```

**Expect:** exit code `0`. stdout: a line that ends with `is now the active project`.

### rook explore {#explore}

```text
rook explore [path] [--force] [--yes] [--allow <rule>] [--json] [--verbose] [-- instruction...]
```

- `path`, default `.`: a local file or folder to read. A URL is refused.
- `instruction...`: text after `--`, what to focus on or ignore.
- `--force`: reads every agent again, even when files look unchanged.

[Explore](/support/docs/rook-concepts/#glossary-explore) spends credits. It writes each [agent](/support/docs/rook-concepts/#glossary-agent)'s description and features under `.testmuai/rook/projects/`. It sends your agent nothing. No JSON result document.

No terminal: add `--yes` or `--allow` rules. Rook then registers only an agent that a file declares, such as `.claude/agents/refund-desk.md`.

```bash
rook explore . --yes
```

**Expect:** exit code `0`. stdout: a line that starts with `written:`.

The path is not an access boundary: Rook can read other files in the workspace.

### rook generate {#generate}

```text
rook generate [--total <n>] [--per-feature <n>] [--class <names>] [--category <names>]
              [--feature <ids>] [--replace <ids>] [--force] [--resume <plan-id>]
              [--yes] [--allow <rule>] [--json] [--verbose] [-- instruction...]
```

| Argument or flag | Default | Meaning |
|---|---|---|
| `instruction...` | none | Text after `--`, at most 2,000 characters, for the planner and the writers. |
| `--total <n>` | none | The most new scenarios this call may write. A ceiling, not a target. |
| `--per-feature <n>` | none | This many scenarios for each feature, counting the ones it has. |
| `--class <names>` | `functional,adversarial` | Classes to write. `non_functional` is coming soon. |
| `--category <names>` | all | Categories to write. `rook help generate` lists them. |
| `--feature <ids>` | features that need work | Only these features, current or not. |
| `--replace <ids>` | none | Writes these scenarios again on their own IDs. Only ones Rook wrote and nobody edited. |
| `--force` | off | Plans every feature, and replaces Rook's own unedited scenarios in each cell it plans. |
| `--resume <plan-id>` | none | Writes what an approved plan did not finish. Takes no other request flag or text. |

Writes [scenario](/support/docs/rook-concepts/#glossary-scenario) files for the active agent, and its `generate-record.json`. Spends credits. Does not call your agent. Never replaces a scenario you wrote or edited.

No terminal: Rook takes the plan as proposed, so `--total` is required, except with `--replace` alone or `--resume`. Without it, generate refuses with code `total_required` before spending anything.

**Exit codes.** `0`: it finished, you declined the plan, or there was nothing to do. `2`: it refused the request or could not finish it.

| `--json` key | Meaning |
|---|---|
| `ok` | `true` when nothing was refused and every planned cell finished. |
| `plan_id` | The approved plan. Pass it to `--resume`. |
| `written`, `replaced` | IDs of new scenarios, and of scenarios written again. |
| `counts`, `planned_total`, `written_total` | Per feature and category: `feature_id`, `category`, `planned`, `written`. Then the two sums. |
| `skipped`, `declined`, `gaps`, `dropped` | Notes with a `code` and `reason` for work not done, such as `over_total` or `writer_failed`. |
| `credits`, `credits_estimate`, `summaries` | Credits spent, the estimate shown with the plan, and the writers' summaries. |
| `discarded` | `declined` or `refused`, when nothing was written for that reason. |
| `code`, `reason` | Why it stopped: `total_required`, `plan_not_found`, `plan_stale`, `workspace_busy`, `workspace_unchecked`, `nothing_to_do`, `invalid_arguments`, `no_profile`, `budget_exhausted`, `interrupted`, `deadline_exceeded`, `upstream_unavailable`, `unauthorized` or `internal_error`. |

```bash
rook generate --total 2 --class functional --category happy_path --yes --json > generate.json
```

**Expect:** exit code `0`. File: `generate.json` has `"ok": true` and two IDs in `written`.

`rook generate --replace SC-002 --yes --json` writes one scenario again. It exits `2` when `SC-002` is not Rook's own unedited scenario.

<span id="profiles-and-scenarios" />

### rook profile {#profile}

```text
rook profile
rook profile use <id>
rook profile show <id>
rook profile add [name] [--from <file>] [--command <argv>] [--yes] [--allow <rule>] [--json] [--verbose]
rook profile fix [id] [--what <text>] [--yes] [--allow <rule>] [--json] [--verbose]
rook profile test [id] [--goal <text>] [--yes] [--allow <rule>] [--json] [--verbose]
```

| Subcommand or flag | Default | Meaning |
|---|---|---|
| No subcommand | | Lists [profiles](/support/docs/rook-concepts/#glossary-profile). `*` marks the active one. `unverified` and `needs` mark one that is not ready. |
| `use <id>` | | Makes it the active profile. |
| `show <id>` | | Prints which scripts it runs and what they need. |
| `add [name]` | | Rook writes the hook script, runs it, and corrects it from the real answer. |
| `add --from <file>` | stdin | A file with the material: a curl command, a spec or notes. |
| `add --command <argv>` | none | A command line. Rook writes the script that runs it. |
| `fix [id]` | active profile | Runs a broken profile, finds the cause, and repairs its scripts. |
| `fix --what <text>` | none | What is wrong, if you know. |
| `test [id]` | active profile | Calls the agent once and prints what came back. No model call. |
| `test --goal <text>` | `Say hello and nothing else.` | The message to send. |

`add` and `fix` spend credits and write a profile file and `.mjs` hook scripts. `add`, `fix` and `test` call your agent. In the sample, `issue_refund` only changes data held in memory. On a real agent it moves money and cannot be undone, so point Rook at a test target. Keep secrets out of the scripts. No JSON result document.

No terminal: `add`, `fix` and `test` need `--yes` or `--allow` rules. At their credit ceiling, `add` and `fix` stop instead of asking whether to continue.

```bash
rook profile add claude-cli --command 'claude -p "{{goal}}"' --yes
```

**Expect:** exit code `0`. stdout: a line that ends with `profiles/claude-cli.yaml`.

```bash
rook profile test claude-cli --goal "What is the status of order 10021?" --yes
```

**Expect:** exit code `0`. stdout: `claude-cli: answered in <n>ms — verified`, then the reply. On exit code `1`, run `rook profile fix claude-cli --yes`.

Profiles are plain files: there is no `profile edit` or `profile remove`. Fields and hooks: [Profiles and hooks](/support/docs/rook-profiles-and-hooks/).

<span id="synchronization-runs-and-results" />

### rook sync {#sync}

```text
rook sync [--agent <id>] [--yes] [--allow <rule>] [--json] [--verbose]
```

`--agent <id>` sends only that agent. The default is every agent, as one write.

[Sync](/support/docs/rook-concepts/#glossary-sync) uploads each agent's description, features, scenarios, profiles and hook scripts as written. Secret values stay on your machine. No credits. No JSON result document. It needs a plan that includes Rook cloud; otherwise it is refused with `upgrade_plan`.

**Exit codes.** `1` also when the service did not answer for every agent, even if others were recorded. Run it again.

```bash
rook sync
```

**Expect:** exit code `0`. Then `rook status --json` shows `"tree": "clean"` for the agent.

A normal `rook run` needs the agent synced at least once. `rook run --local` does not.

### rook run {#run}

```text
rook run [--only <ids>] [--class <names>] [--category <names>] [--tag <names>]
         [--profile <ref>] [--name <name>] [--phases <names>] [--skip <names>]
         [--concurrency <n>] [--local] [--run <id>] [--resume <id>] [--rca] [--no-rca]
         [--yes] [--allow <rule>] [--json] [--verbose] [-- instruction...]
```

| Argument or flag | Default | Meaning |
|---|---|---|
| `instruction...` | none | Text after `--` for the run planner. With it, a model builds the run plan. |
| `--only <ids>` | none | Runs these scenario IDs and nothing else. |
| `--class <names>` | all | `functional` or `adversarial`. `non_functional` is coming soon and runs nothing. |
| `--category <names>`, `--tag <names>` | all | Filter by category, or by tag. |
| `--profile <ref>` | active profile | The profile to call through. |
| `--name <name>` | none | A label for the run. |
| `--phases <names>` | all six | Runs only these [phases](/support/docs/rook-concepts/#glossary-phase): `prepare`, `open`, `execute`, `close`, `collect`, `judge`. A selection that leaves a hole is refused. |
| `--skip <names>` | none | Runs every phase except these. Not with `--phases`. |
| `--concurrency <n>` | See [defaults](#defaults) | Scenarios in flight at once. Use `1` when scenarios share state. |
| `--local` | off | Runs on this machine only. The detail stays here; only totals go upstream, outside the project timeline. |
| `--run <id>` | none | Continues that run in place with the phases in `--phases`. Selection flags choose among that run's own scenarios. |
| `--resume <id>` | none | Starts a new run that carries finished work forward, but only when an instruction follows `--`. |
| `--rca`, `--no-rca` | off | `--rca` also explains Unable to Verify results, for more credits. `--no-rca` explains nothing and spends no credits on it. |

A [run](/support/docs/rook-concepts/#glossary-run) spends credits. It calls your agent in the `execute` phase, and Rook cannot undo what the agent does. It writes a run folder under the agent's `runs/` and records results upstream. By default it also explains failed scenarios, which is [RCA](/support/docs/rook-concepts/#glossary-rca).

- **No terminal:** add `--yes` or `--allow` rules. Rook does not ask you to approve the run plan.
- **Re-judge:** `--run <id> --phases judge` spends credits and does not call your agent.
- **Selection limit:** without `--only`, a run takes at most two adversarial scenarios for each attack pattern. The rest are left out before the plan is made, so they are not in `report.totals`. `rook scenarios list --json` shows the reason in each one's `capped` key.

**Exit codes.** `0`: no scenario got Fail; the run may still be halted, or declined at a terminal. `1`: the command failed, or Rook refused to start the run. `2`: at least one scenario got Fail, and stderr has `rook: 1 of 3 scenarios failed — exit 2 (run <run-id>; rook report <run-id> for details)`.

```bash
rc=0
rook run --profile claude-cli --concurrency 1 --no-rca --yes --json > run.json || rc=$?
jq -e '.ok and (.halted | not) and .discarded == null and .report.totals.failed == 0' run.json
```

**Expect:** exit code `0` from both commands when the run finished with no Fail. `rc` is `2` when a scenario got Fail. File: `run.json` holds the [run document](#run-json). Check `report.totals.unverifiable` against your own policy.

How to choose flags: [Run tests](/support/docs/agent-assurance-run-tests/).

### rook report {#rook-report}

```text
rook report [runId] [--rca] [--yes] [--allow <rule>] [--json] [--verbose]
```

- `runId`: which run to read. Default: the active agent's most recent run.
- `--rca`: explains each failure cluster and what to change. Spends credits.

Without `--rca` it reads files on this machine: no credits, no agent call, no network. `--json` then prints the [report document](#report-json). With `--rca` there is no JSON result document.

**Exit codes.** `0` means the report was read, not that the agent passed. `1` with `no runs yet — rook run` means there is no run to read.

```bash
rook report --json > report.json
```

**Expect:** exit code `0`. File: `report.json` has `run_id` and `report.totals`.

#### Explain a saved run {#root-cause-analysis}

Use this for a run that already failed. The command form is `rook report <run-id> --rca`; the run ID is `run_id` in `rook run --json`. It runs no scenario and does not call your agent. Read the saved report first. Then approve the additional Agent Assurance credit use and request the analysis:

```bash
rook report "<run-id>" --rca --yes
```

**Expect:** exit code `0`. stdout: a line that ends with `credits`.

Then run `rook report "<run-id>" --json` again. It is the structured read, not a second RCA request. Each entry of `report.clusters` now has `cause` and `remedy` when it was explained.

- `cause` and `remedy` are hypotheses, not a verified fix. RCA never changes a verdict.
- The same agent version can reuse an earlier explanation. A changed or unknown version can require fresh paid analysis.
- If a coding agent does this for you, tell it: "Do not edit the agent or retry."

Triage steps: [Results and evidence](/support/docs/agent-assurance-results-and-evidence/#compare-runs-and-use-rca).

## The workspace

### rook agent {#agent}

```text
rook agent
rook agent use <id>
```

With no subcommand it lists the agents in the active project; `*` marks the active one. There is no `agent list`. `use <id>` makes that agent active for later commands. It writes the active-agent pointer only. No command removes an agent.

```bash
rook agent use refund-desk
```

**Expect:** exit code `0`. Then `rook agent` prints a line that starts with `*` and names `refund-desk`.

<span id="environment-and-diagnostics" />

### rook env {#env}

```text
rook env [list]
rook env set KEY VALUE
rook env set KEY=VALUE [KEY=VALUE...]
rook env set --from <file>
rook env set '{"KEY":"value"}'
rook env show <key>
rook env rm <key>
```

- `list`, the default: prints each stored name with a masked value.
- `set`: stores one value, several `KEY=VALUE` pairs, or one JSON object. Keep the single quotes around JSON.
- `set --from <file>`: reads many values from a `.env` or `.json` file. Not with names on the command line.
- `show <key>`: prints one value in full on stdout. Exits `1` when the name is not set.
- `rm <key>`: removes one value.

Values are stored under the Rook home, outside the project, for this workspace only. A variable your shell exports wins over a stored one. A name starts with a letter or `_` and holds only letters, digits, `_`, `-` and `.`. Names are stored in upper case. If one name fails, nothing is stored.

```bash
rook env set --from ./refund-desk.env
```

**Expect:** exit code `0`. Then `rook env list` prints each name with a masked value.

### rook mcp {#mcp}

```text
rook mcp [list] [--json]
rook mcp get <name> [--json]
rook mcp add <name> [command...] [-s <scope>] [-t <transport>] [--url <url>]
             [-e <KEY=VALUE>] [-H <NAME: VALUE>] [--json]
rook mcp remove <name> [-s <scope>] [--json]
rook mcp enable <name> [--json]
rook mcp disable <name> [--json]
rook mcp approve <name> [--origin <origin>] [--json]
rook mcp tools <name> [--json]
```

| Subcommand or flag | Default | Meaning |
|---|---|---|
| `list` | the default subcommand | Every [MCP server](/support/docs/rook-concepts/#glossary-mcp-server) with its origin, transport and state. |
| `get <name>` | | One server's config. A `${VAR}` reference is left unexpanded. |
| `add <name> [command...]` | | Declares a server. For a stdio server, put its command after `--`. |
| `-s`, `--scope <scope>` | `local` | `user`, `project` or `local`. On `add` and `remove`. |
| `-t`, `--transport <transport>` | `stdio` | `stdio`, `http`, `sse` or `ws`. Rook accepts all four, but only stdio and http connections execute. |
| `--url <url>` | none | Needed for a transport other than stdio. |
| `-e`, `--env <KEY=VALUE>` | none | An environment value for the server. Repeatable. |
| `-H`, `--header <NAME: VALUE>` | none | A header for a remote server. Repeatable. |
| `remove <name>`, `enable <name>`, `disable <name>` | | Drops a server from one scope, or starts or stops using it. |
| `approve <name>` | | Trusts a project or discovered server. Read what it runs first. |
| `--origin <origin>` | none | `project` or `discovered`. On `approve`, when a name is declared twice. |
| `tools <name>` | | Starts or connects to one enabled server and keeps its tools' input schemas for `rook generate`. Exits `1` on failure, as every subcommand does. |

`--json` keys: `list` prints `errors` and `servers`, each server with `name`, `origin`, `transport`, `state`, `source`, `changed_since_approval`, `shadowed_by`. Every other subcommand prints `ok` and `lines`.

```bash
rook mcp list --json
```

**Expect:** exit code `0`. stdout: one JSON object with `servers`.

Setup and trust: [MCP servers](/support/docs/agent-assurance-mcp/).

### rook migrate {#migrate}

Rook 0.1.30 reads only scenario files in the `rook.scenario.v1` format. Run `migrate` once in each project after an upgrade.

```text
rook migrate [--yes] [--json]
```

- `--yes`: writes without asking.
- `--json`: prints one JSON document. Without `--yes` it is a preview: nothing is written.

It converts the scenario files of every agent in the active project. First it copies each file it changes or deletes into `.migrate-backup/<UTC time>/` in that agent's `scenarios/` folder. The write is all or nothing. It needs no sign-in, network or credits.

Each file gets one `action`:

- `convert`: an older scenario.
- `exclude`: a file Rook would refuse to run. It is converted with `excluded: true` and an `excluded_reason`.
- `delete`: a coverage-gap placeholder. Its reason moves to `coverage-gaps.yaml`.
- `fix`: a file that cannot become valid. It is left as it is, with the reason.
- `skip`, `unchanged`: not a scenario, or already in the format.

No terminal: without `--yes` it writes nothing.

**Exit codes.** `1` while any file is left to fix by hand, after the rest were converted. So `rook migrate --yes && rook run` stops at the migrate.

`--json` keys: `applied`, `true` when files were written; `left_to_fix`, the number of `fix` files; `agents`, each with `agent_id`, `applied`, `backup`, and `files` with each file's `action` and reason.

```bash
rook migrate --yes --json > migrate.json
```

**Expect:** exit code `0`. File: `migrate.json` has `"left_to_fix": 0`. Review the diff and commit the converted files.

### rook runs {#runs}

```text
rook runs sync [agent]
```

`sync` is the only subcommand: `rook runs` does not list run IDs. Find a run ID in `run_id` of `rook run --json` or `rook report --json`. `agent` defaults to the active agent. The command sends the results that finished runs still owe upstream, for example after a network failure. It does not call your agent, judge again or spend credits. For the project itself, use `rook sync`.

```bash
rook runs sync
```

**Expect:** exit code `0`. Then `rook status --json` shows `"owed_runs": 0` for the agent.

### rook scenarios {#scenarios}

```text
rook scenarios [list] [--json]
rook scenarios exclude <ids...> [--json]
rook scenarios include <ids...> [--json]
rook scenarios delete <ids...> [--json]
```

- `list`, the default: what would run, and what could not, with the reason.
- `exclude <ids...>`: keeps the scenarios on disk but leaves them out of runs.
- `include <ids...>`: undoes an exclude, and clears the reason `migrate` recorded.
- `delete <ids...>`: removes the scenario files. This cannot be undone.

Here IDs are separate arguments: `rook scenarios exclude SC-004 SC-009`. `rook run --only` takes commas instead.

**Exit codes.** `2` when Rook refuses the agent's scenario files, for example files in the older format. Run `rook migrate` first.

`--json` keys of `list`: `agent_id`, `profile_id`, `total`, `runnable`, and `scenarios`, each with `scenario_id`, `title`, `feature_id`, `class`, `category`, `state`, `excluded`, `excluded_reason`, `unrunnable`, `capped`, `multi_turn`, `criteria`.

`--json` keys of the other three: `ok`, `verb`, `changed`, `unknown`. `unknown` lists IDs Rook did not find, so `ok: true` alone does not prove an ID changed.

```bash
rook scenarios exclude SC-004 --json
```

**Expect:** exit code `0`. stdout: JSON with `SC-004` in `changed`.

### rook status {#status}

```text
rook status [--agent <id>] [--json]
```

`--agent <id>` also shows that agent's runs; the default is the active agent. The command reads local and hosted state and writes nothing. It exits `0` even when the tree is not clean: the state is data.

`--json` keys: `project_id`; `offline` and `offlineReason`, set when the hosted project could not be read; `runs`; `agents`, each with `local_id`, `name`, `tree`, `offline`, version fields, `features`, `scenarios`, `profiles`, `unfinished_runs`, `owed_runs`.

| `tree` value | Meaning and next action |
|---|---|
| `unsynced` | Never recorded upstream. Run `rook sync`. |
| `clean` | Local content matches the recorded version. |
| `ahead` | Local content changed after the last sync. Review, then `rook sync`. |
| `behind` | Upstream moved while this machine stayed behind. Reconcile before syncing. |
| `diverged` | Local and upstream both moved. Reconcile: Rook does not overwrite. |
| `unknown` | Upstream could not be checked. Restore the connection. |

```bash
rook status --json | jq -r '.agents[] | "\(.local_id) \(.tree)"'
```

**Expect:** exit code `0`. stdout: one line per agent, such as `refund-desk clean`.

## Session {#terminal-and-help}

<span id="account-and-authentication" />

### rook login {#login}

```text
rook login [--username <username>] [--access-key <key>] [--oauth]
```

- `--username <username>`, `--access-key <key>`: your LambdaTest username and access key, to sign in with no browser. Pass both.
- `--oauth`: uses the browser flow even with no terminal. Not with the other two.

Stores a credential under the Rook home, not in the project. With no terminal, bare `rook login` exits `1`.

The headless way to sign in needs no `login`: set `LT_USERNAME` and `LT_ACCESS_KEY` as environment variables, in your shell or CI secret store. Commands use that pair ahead of a stored sign-in. Never put the access key on a command line.

```bash
rook whoami
```

**Expect:** exit code `0`. stdout: a line that starts with `signed in as`. Exit code `1`: one of the two variables is missing or wrong.

### rook logout {#logout}

```text
rook logout
```

Takes no options. Revokes the stored token and clears the local credential, for every workspace that uses this Rook home. It does not unset `LT_USERNAME` or `LT_ACCESS_KEY`.

**Expect:** exit code `0`. Then `rook whoami` exits `1`, unless those two variables are set.

### rook auth and rook whoami {#auth}

<span id="rook-whoami" />

```text
rook auth status
rook whoami
```

`whoami` is an alias for `auth status`. Neither takes options or changes anything. They exit `1`, with the reason on stderr, when you are not signed in or the session expired or was revoked.

```bash
rook whoami
```

**Expect:** exit code `0`. stdout: `signed in as <username> · <organization> · <plan>`.

### rook plan {#plan}

```text
rook plan [--json]
```

Reads your subscription plan, account and credit balance. Changes nothing. The balance is not a spending cap for one task.

`--json` keys: `username`, `user_id`, `org_name`, `org_id`, `subscription`, and `credits`, where `null` means unknown, not zero.

```bash
rook plan --json
```

**Expect:** exit code `0`. stdout: one JSON object with `credits`.

Plan refusals: [Troubleshooting](/support/docs/agent-assurance-troubleshooting/#plan-refusals).

### rook doctor {#doctor}

```text
rook doctor [--session <id>] [--json]
```

`--session <id>` shows the paths of a recorded Rook session's diagnostic files, as in `rook doctor --session <session-id>`. A session ID is not a run ID.

Checks the environment without starting anything, even when sign-in or network problems block other commands. It does not test your agent: use `rook profile test`.

`--json` keys: `version`, `node`, `os`, `workspace`, `environment`, `project`, `controller` and `api` (each with `url` and `status`), `identity`, `auth`, `uploads`, `mode` (`cli`, `headless` or `tui`), `tty`, `diagnostic_session`, `diagnostic_log`, `upstream_session`, `session_logs`, `registration`, `log_level`, `env`.

```bash
rook doctor --json | jq -r .mode
```

**Expect:** exit code `0`. stdout: `headless` when Rook has nobody to ask, otherwise `cli`.

The output can hold local paths and hostnames. Review it before you share it.

### rook export {#export}

```text
rook export logs --out <path> [--session <id>] [--all-sessions]
```

- `logs`: what to export. The only choice.
- `--out <path>`: required. A folder, or a file name ending `.zip` or `.tgz`.
- `--session <id>`: also includes this session's transcript.
- `--all-sessions`: includes every session recorded for this project.

Writes a local bundle and uploads nothing. A transcript holds prompts, tool calls and your agent's replies, and masking of secrets is best effort. Review the bundle before you send it.

```bash
rook export logs --out ./rook-diagnostics.zip
```

**Expect:** exit code `0`. stdout: the bundle path and its size in KB. File: `./rook-diagnostics.zip`.

### rook help and rook guide {#help}

<span id="guide" />

```text
rook help [command]
rook guide
```

`help` lists every command, or one command's subcommands and flags. `guide` prints the order of work and what spends credits.

```bash
rook help run
```

**Expect:** exit code `0`. stdout: starts with `rook run`, and lists the flags under `OPTIONS`.

### rook docs {#docs}

```text
rook docs [--no-open]
```

Prints the documentation link and opens it in a browser. `--no-open` prints the link only: exit code `0`, one URL on stdout.

### rook ui {#ui}

```text
rook ui [--local] [--no-open]
```

- No flag: prints and opens the hosted app, which shows what `sync` and `run` uploaded.
- `--local`: serves the files on this machine from a loopback address, until you stop the command. Read-only; needs no sign-in or network.
- `--no-open`: prints the link without opening a browser.

```bash
rook ui --no-open
```

**Expect:** exit code `0`. stdout: one URL.

<span id="ui-hosted-access" />

The local viewer lists the active project's agents. The hosted app starts on **Projects**. Screens: [Web UI](/support/docs/rook-web-ui/).

<img loading="lazy" src={require('../assets/images/rook/rook-local-agents.png').default} alt="Local viewer opened by rook ui --local, listing the agents of a workspace project" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-web-projects.png').default} alt="Hosted Projects page listing one project" width="1158" height="75" className="doc_img"/>

### rook update {#update}

```text
rook update [auto] [--json]
```

- No argument: checks for a newer Rook and installs it.
- `auto`: turns the update notice back on after "never ask again". With `--json` it prints `ok` and `pinned`.
- `--json` without `auto`: no JSON result document.

`update` is an installation-changing command, not a read-only version check. What it does depends on how Rook was installed:

| Install | What `rook update` does |
|---|---|
| Already the latest version | Prints `already on the latest version` and exits `0`. |
| Homebrew | Runs `brew upgrade` for the Rook formula. |
| Global npm | Runs `npm install -g` for the new version at the same prefix. |
| Shell installer, with an install record | Performs the update itself. |
| Anything else: an older shell install, `npx`, a project-local copy, or records that disagree | Installs nothing. Prints the command to run and exits `1`. |

It exits `1` when the installer changed nothing, or when it could not check for an update. The service refuses a CLI older than 0.1.22.

```bash
rook update
```

**Expect:** exit code `0`. Then `rook --version` prints the new version number.

### rook {#rook}

```text
rook [--no-animation] [--debug]
rook --version
```

- No option: starts the TUI, Rook's interactive terminal, in the current folder.
- `--no-animation`: starts without the animated banner.
- `-v`, `--version`: prints the version number and exits.

The current folder selects the local `.testmuai/rook/` store. There is no headless way to use bare `rook` in Rook 0.1.30.

<span id="clear" />
<span id="exit" />
<span id="interactive-keys" />

**Interactive terminal only.** These are not shell commands. `/clear` clears the output on screen and deletes no data. `/exit` and `/quit` leave the TUI without signing you out. **Esc** asks a running command to stop in an orderly way. **Ctrl-C** exits the TUI.

## Exit codes {#exit-codes}

| Exit code | Meaning |
|---|---|
| `0` | The command did what it was asked. For `rook run`: no scenario got Fail. |
| `1` | The command failed for a reason not listed here. `rook migrate`: files are left to fix by hand. |
| `2` | `rook run`: at least one scenario got Fail. `rook generate` and `rook scenarios`: the request was refused or could not finish. |
| `3` | Sign-in is needed: there is no session, or it expired or was rejected. |
| `4` | Out of credits, when the command is refused for it. |
| `130` | A second interrupt. The first Ctrl+C asks Rook to stop in an orderly way; a second one exits at once. |

Rules for a gate:

- **Exit `0` does not mean a run finished.** A [halted run](/support/docs/rook-concepts/#glossary-halted-run) can exit `0`. A gate must read `halted` in `rook run --json`.
- A run that runs out of credits part-way is halted with `reason: "budget"`. It exits `0` or `2` by its verdicts, not `4`.
- Unable to Verify results do not change the exit code. Read `report.totals.unverifiable`.
- `rook auth status` and `rook whoami` exit `1`, not `3`, when you are not signed in.

A worked gate: [CI/CD](/support/docs/agent-assurance-ci-cd/#gate-on-completion-and-verdicts).

## `rook run --json` keys {#run-json}

| Key | Type | Present | Meaning |
|---|---|---|---|
| `ok` | boolean | always | Whether the command worked, not whether the agent passed. Also `true` for a run Rook refused or a person declined. |
| `error` | string | with `ok: false` | What went wrong. |
| `run_id` | string | when a run exists | The run's ID and folder name, such as `2026-12-11T09-30-00Z`. |
| `discarded` | `declined` or `refused` | when nothing ran | `declined`: a person said no to the plan. `refused`: Rook would not start it, and the exit code is `1`. |
| `halted` | boolean | with a run outcome | `true` when the run stopped early. |
| `reason` | string | when nothing ran, or it halted | Why. Halt values: [Why a run halted](/support/docs/agent-assurance-results-and-evidence/#why-a-run-halted). |
| `unrunnable` | array | when that stopped the run | Scenarios that could not run, each with why. |
| `flag_problems` | array | when that stopped the run | Flag values that matched nothing. |
| `credits` | number | with a run outcome | What the whole command spent. |
| `report` | object | when a report was written | The same object as `report.yaml`. Its keys are in the next section. |

**Example**, with illustrative values and real keys. `refund-desk` was asked to refund order `10021` in scenario `SC-001`. It replied that the refund was issued, and the profile reported no tool calls. The one scenario is [Unable to Verify](/support/docs/rook-concepts/#glossary-unable-to-verify), so the exit code is `0`.

```json
{
  "ok": true,
  "run_id": "2026-12-11T09-30-00Z",
  "halted": false,
  "credits": 4.2,
  "report": {
    "run_id": "2026-12-11T09-30-00Z",
    "agent_id": "refund-desk",
    "generated": "2026-12-11T09:34:12.000Z",
    "totals": {
      "planned": 1, "executed": 1, "passed": 0, "failed": 0,
      "unverifiable": 1, "unjudged": 0, "not_run": 0, "unrunnable": 0,
      "decided": 0, "pass_rate": null, "carried_forward": 0,
      "unverified_criteria": 1, "total_criteria": 2
    },
    "credits": 0.4
  }
}
```

This is an excerpt: it leaves out `report.clusters`, which lists `SC-001`, and other optional keys. Next action for this result: [A scenario is Unable to Verify](/support/docs/agent-assurance-results-and-evidence/#a-scenario-is-unable-to-verify).

## `rook report --json` keys {#report-json}

Top-level keys: `run_id`; `name`, the run's label, when it has one; `dir`, the run folder on this machine; `report`. There is no `halted` and no `reason` here: the halt reason is only in `rook run --json`.

**Keys of `report`**, the same in both documents:

| Key | Type | Meaning |
|---|---|---|
| `run_id`, `agent_id` | string | The run and the agent. |
| `agent_version_id` | string, optional | The synced agent version that ran. |
| `generated` | string | When the report was written, as an ISO time. |
| `headline`, `narrative`, `next` | optional | The summary text, and suggested next steps. |
| `totals` | object | Scenario counts. |
| `metrics` | object, optional | `credits`, `duration_ms`, `tokens_in`, `tokens_out`, `latency_p50_ms`, `latency_p95_ms`, `turns_total`, `quality`, `quality_samples`. |
| `clusters` | array | Groups of failed, compromised or unverifiable scenarios. |
| `credits` | number | What the report step spent. Less than the top-level `credits`. |
| `judges` | array, optional | Each has `rook`, the version that judged, `final_hash` and `scenarios`. |
| `summary_claims` | array, optional | Each has `scenario_id`, `status`, `compromised`, `grounded`. |
| `coverage_gaps`, `redteam_coverage` | optional | Coverage notes, and coverage of adversarial scenarios. |

**Keys of `report.totals`**. What each count means: [Fields in `report.totals`](/support/docs/agent-assurance-results-and-evidence/#report-totals).

- Numbers: `planned`, `executed`, `passed`, `failed`, `unverifiable`, `unjudged`, `not_run`, `unrunnable`, `decided`, `carried_forward`.
- `pass_rate`: a number from 0 to 1, or `null` when nothing was decided.
- Optional numbers: `defended_by_provider`, `unverifiable_agent`, `unverifiable_harness`, `unverifiable_scenario`.
- Optional, number or `null`: `assurance_gap`, `unverified_criteria`, `total_criteria`.

**Keys of one `report.clusters` entry**

- `id`: stable inside one run.
- `kind`: `failed`, `unverifiable` or `compromised`, never mixed in one cluster.
- `why`, `feature_id`: what the scenarios have in common, and their feature.
- `scenarios`: each has `scenario_id`, `title`, `summary` and `criterion_evidence`.
- `summary`, `cause`, `remedy`, `confidence`, `fault`, `where`, `forced_answer`: optional, added by RCA. A cluster with no `cause` was not explained.

## Defaults and limits {#defaults}

| Setting | Value |
|---|---|
| `rook generate --class` | `functional,adversarial` |
| `rook generate` instruction after `--` | At most 2,000 characters |
| Scenarios one writer call writes | 4. A larger request is split across writers. |
| `rook run --concurrency`, typed | Used as given. Rook sets no upper limit. |
| `rook run` [concurrency](/support/docs/rook-concepts/#glossary-concurrency) with no flag | The profile's `concurrency`, at most 8. Otherwise the planner's proposal, at most 8. Otherwise 1. |
| Your plan's scenarios-at-a-time limit | Lowers any higher value, typed or not. |
| Adversarial scenarios per attack pattern, without `--only` | 2 |
| `execute` failures in a row before a run halts | 3 |
| Hook timeouts | See [Profiles and hooks](/support/docs/rook-profiles-and-hooks/). |

## Environment variables {#user-configured-environment-variables}

The variables a command-line user needs most. Runner variables such as `CI` are under [No terminal](#headless-detection). The full list is on [Environment and secrets](/support/docs/rook-environment-and-secrets/).

| Variable | Effect |
|---|---|
| `LT_USERNAME`, `LT_ACCESS_KEY` | Sign-in for scripts and CI. Set both. They win over a stored sign-in. |
| `ROOK_HOME` | Where Rook keeps credentials and stored values. Default: `~/.testmuai/rook`. |
| `ROOK_ENV` | Which deployment to use. Public packages default to `prod`. An unknown value stops the command. |
| `ROOK_TELEMETRY` | `off`, `0` or `false` stops operational telemetry for this process. |
| `ROOK_LOG_LEVEL` | `info` (default) or `debug`. `debug` does what `--debug` does, for every command. |

## Changes by version

| Version | Change |
|---|---|
| 0.1.30 | `rook migrate` is new. Every command reads only `rook.scenario.v1` scenario files. `rook generate`: new `--per-feature`, `--feature`, `--replace`, `--resume`. `--force` replaces only Rook's own unedited scenarios. `--yes` skips the plan question, so `--total` is required with nobody to ask. `--json` prints one result object. Exit code `2` for a refusal. `rook scenarios` exits `2` on older-format files. `rook mcp tools` is new. `rook run --run` selection flags choose among that run's own scenarios. |
| 0.1.29 | `rook run --local` replaces `--test`. `--test` still works, prints `--test is deprecated; use --local`, and is hidden from help. `rook project use` accepts a project name as well as an ID. `rook env set` checks names and stores all or none. `judges` is in `report.yaml` and `--json`. |
| 0.1.27 | `rook profile add` and `profile fix` ask whether to continue at the credit ceiling, at a terminal only. `rook doctor --json` has `uploads`. |

Full history: [CHANGELOG](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
