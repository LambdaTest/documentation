---
id: agent-assurance-command-reference
toc_max_heading_level: 3
title: Rook CLI Reference
hide_title: false
sidebar_label: CLI Reference
description: Every Rook command with its flags, exit codes and --json keys, and a headless example for each.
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
    "description": "Every Rook command with its flags, exit codes and --json keys, and a headless example for each.",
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
| **You will be able to** | Write any `rook` command and check its result in a script. |
| **Before you start** | Rook is installed: `rook --version` prints a version number. See [Install Rook](/support/docs/rook-installation/). |
| **Needs** | A shell. Examples that read JSON use `jq`. Bare `rook` needs the interactive terminal. |
| **Applies to** | The current Rook release. Check yours with `rook --version`. |
| **Spends credits** | Only `explore`, `generate`, `profile add`, `profile fix`, `run`, `ask` and `report --rca`. |
| **Calls your agent** | Only `profile add`, `profile fix`, `profile test` and `run`. Rook does not undo what the agent does. Use a test target. |

> **What this cannot tell you**
> - Exit code `0` does not always mean a run finished. A run stopped with Ctrl+C or SIGTERM can exit `0`: read `halted`.
> - Exit code `0` does not mean every scenario passed: Unable to Verify never changes it.
> - `--json` does not always put JSON on stdout. Some commands accept the flag and print text.

| If you want to | Go to |
|---|---|
| Find a command and what it costs | [Find a command](#command-index) |
| Run with no person at the keyboard | [Shared flags](#structured-output-and-progress) |
| Gate a build on a run | [`rook run`](#run), [exit codes](#exit-codes), [run JSON keys](#run-json) |
| Read a saved result as data | [`rook report`](#rook-report), [report JSON keys](#report-json) |
| Know which commands print JSON | [Which commands print JSON](#which-commands-print-json) |

<GithubSamplesCard />

## Find a command {#command-index}

`rook help` shows these three groups. **No terminal** says whether a command works from a script or CI job. Every command also has a slash form, such as `/run`, typed inside the [TUI](/support/docs/rook-concepts/#glossary-tui).

**The sequence**, in the order of a first test.

| Command | What it does | Spends credits | Calls your agent | No terminal |
|---|---|---|---|---|
| [`ask`](#rook-ask) | Answers a question and names a command | Yes | No | Yes |
| [`project`](#project) | Lists, selects or creates a project | No | No | Yes |
| [`explore`](#explore) | Reads your codebase to find agents | Yes | No | Needs flags |
| [`generate`](#generate) | Writes scenarios | Yes | No | Needs flags |
| [`profile`](#profile) | Creates, repairs, tests, approves or selects a profile | `add`, `fix` | `add`, `fix`, `test` | `add`, `fix` need flags |
| [`sync`](#sync) | Copies the project to the Rook service | No | No | Yes |
| [`run`](#run) | Runs scenarios and judges them | Yes | Yes | Needs flags |
| [`report`](#rook-report) | Prints a saved run | `--rca` only | No | Yes; `--rca` needs flags |

**The workspace.** None of these spends credits or calls your agent.

| Command | What it does | No terminal |
|---|---|---|
| [`agent`](#agent) | Lists agents or selects one | Yes |
| [`env`](#env) | Stores values your profiles read | Yes |
| [`mcp`](#mcp) | Manages MCP servers | Yes |
| [`migrate`](#migrate) | Converts older scenario files | Needs `--yes` |
| [`runs`](#runs) | Sends results that runs still owe upstream | Yes |
| [`scan`](#scan) | Checks the project's files for security problems | Yes |
| [`scenarios`](#scenarios) | Lists, excludes, includes or deletes scenarios | Yes |
| [`status`](#status) | Compares this machine with the Rook service | Yes |

**Session.** None of these spends credits or calls your agent.

| Command | What it does | No terminal |
|---|---|---|
| [`auth`](#auth), [`whoami`](#rook-whoami) | Check who is signed in | Yes |
| [`docs`](#docs) | Prints the documentation link | Yes |
| [`doctor`](#doctor) | Checks the environment | Yes |
| [`export`](#export) | Bundles logs for a bug report | Yes |
| [`guide`](#guide), [`help`](#help) | Print the order of work, or a command's flags | Yes |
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
| `--json` | Asks for one JSON document on stdout. [Not every command prints one](#which-commands-print-json). |
| `--verbose` | Shows tool activity and credits as work happens. |
| `--yes` | Approves every tool call for that one command, so Rook does not ask about them. Saves nothing. |
| `--allow <rule>` | Approves the tool calls that match one [permission rule](/support/docs/rook-concepts/#glossary-permission-rule), such as `bash(npm test)` or `bash(git *)@explore`, for this one command. Repeatable. |
| `--debug` | A root option, written before the command: `rook --debug run`. Writes more diagnostic detail to the local log. |

### No terminal {#headless-detection}

Rook treats a command as having nobody to ask, and never prompts, when either of these is true:

- Standard input is not a terminal: a pipe, a redirect or a CI job.
- `CI`, `GITHUB_ACTIONS`, `GITLAB_CI`, `BUILDKITE` or `JENKINS_URL` is set to any non-empty value, including `false`.

`--yes` approves every tool call for that one command, so Rook does not ask about them. It does not answer other questions, and it does not override a saved deny rule. Only `rook generate` also treats `--yes` as "no terminal".

### `--yes` or `--allow` {#yes-or-allow}

With nobody to ask, Rook decides each tool call in this order:

1. A saved deny rule matches: refused, even with `--yes` or `--allow`.
2. A saved rule or an `--allow` rule matches: allowed.
3. `--yes` was passed: allowed.
4. None of these: refused. stderr names the flag to add, such as `Pass --allow 'bash(npm test)'`.

A rule that does not parse stops the command with exit code `1` before anything is spent. Rule grammar: [Permissions and safety](/support/docs/rook-permissions-and-safety/).

### Which commands print JSON {#which-commands-print-json}

| With `--json` | Commands |
|---|---|
| One JSON document on stdout | `ask`, `doctor`, `generate`, `mcp`, `migrate`, `plan`, `project`, `report` without `--rca`, `run`, `scan`, `scenarios`, `status`, `update auto` |
| No JSON result document: text on stdout | `explore`, `sync`, `profile add`, `profile fix`, `profile test`, `report --rca`, `update` without `auto` |

The second row can emit text even when they accept `--json`. Progress goes to stderr: never use `2>&1` for a result file. A failed command prints `{"ok": false, "error": "..."}` or nothing: check the exit code first.

## The sequence

### rook ask {#rook-ask}

```text
rook ask [prompt...] [--json] [--verbose]
```

`prompt...` is your question. Spends [credits](/support/docs/rook-concepts/#glossary-credits). With no terminal or with `--json`, it prints the answer and any suggested command without executing that suggestion.

`--json` keys: `answer`; `command`, when it suggests one; `blocked_by`, when something is missing first. **Expect:** `rook ask "Which agent is active?" --json` exits `0` with `answer` on stdout.


<span id="projects-and-discovery" />

### rook project {#project}

```text
rook project [--workspace] [--json]
rook project use <name...>
rook project create <name>
```

- No subcommand: lists the [projects](/support/docs/rook-concepts/#glossary-project) your account can open. `*` marks the active one.
- `--workspace`: lists only the projects selected in this folder, with their state upstream.
- `use <name...>`: makes a project active, by name or ID. In scripts, use the ID: two projects can share a name.
- `create <name>`: creates a project in your organization and selects it.


`--json` keys: `ok`; `projects`, each with `project_id`, `name`, `active`, and with `--workspace` also `status`; `partial`, set when the list may be incomplete.

```bash
rook project create "refund-desk quickstart"
```

**Expect:** exit code `0`. stdout: a line that ends with `is now the active project`.

### rook explore {#explore}

```text
rook explore [path] [--force] [--yes] [--allow <rule>] [--json] [--verbose] [-- instruction...]
```

- `path`, default `.`: a local file or folder to read. A URL is refused. It is not an access boundary.
- `instruction...`: text after `--`, what to focus on or ignore.
- `--force`: reads every agent again, even when files look unchanged.

[Explore](/support/docs/rook-concepts/#glossary-explore) spends credits. It writes each [agent](/support/docs/rook-concepts/#glossary-agent)'s description and features under `.testmuai/rook/projects/`. It sends your agent nothing. No JSON result document.

**Exit codes.** `4` when credits ran out before an agent's features were read. Agents finished earlier are kept, and the next `rook explore` picks up the rest.

No terminal: add `--yes` or `--allow` rules. Rook then registers only an agent that a file declares, such as `.claude/agents/refund-desk.md`.

```bash
rook explore . --yes
```

**Expect:** exit code `0`. stdout: a line that starts with `written:`.

### rook generate {#generate}

```text
rook generate [--total <n>] [--per-feature <n>] [--class <names>] [--category <names>]
              [--feature <ids>] [--replace <ids>] [--force] [--resume <plan-id>] [--from-scan]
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
| `--replace <ids>` | none | Writes these scenarios again on their own IDs. Only ones Rook wrote and nobody edited. An ID it did not replace makes `ok` `false` and exits `2`. |
| `--force` | off | Plans every feature, and replaces Rook's own unedited scenarios in each cell it plans. A cell is one feature and category pair. |
| `--resume <plan-id>` | none | Writes what an approved plan did not finish. Takes no other request flag or text. |
| `--from-scan` | off | Writes at most one attack for each open [`rook scan`](#scan) finding that a run can test, and links it to the finding. Takes only `--total` with it. |

Writes [scenario](/support/docs/rook-concepts/#glossary-scenario) files for the active agent, and its `generate-record.json`. Spends credits. Never replaces a scenario you wrote or edited.

No terminal, or `--yes`: Rook takes the plan as proposed, so `--total` is required, except with `--replace` alone, `--resume` or `--from-scan`. Without it, generate refuses with code `total_required` before spending anything.

**Exit codes.** `0`: it finished, you declined the plan, or there was nothing to do. `2`: it refused the request, could not finish it, or did not replace an ID `--replace` named. `3` or `4`: a lost sign-in or running out of credits stopped it, even part-way.

| `--json` key | Meaning |
|---|---|
| `ok` | `true` when nothing was refused, every planned cell finished, and every ID `--replace` named was replaced. For an ID that was not, `reason` can be `not replaced: <id> — each kept as it was; its note says why`. |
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

<span id="profiles-and-scenarios" />

### rook profile {#profile}

```text
rook profile
rook profile use <profile-id>
rook profile show <profile-id>
rook profile add [name] [--from <file>] [--command <argv>] [--yes] [--allow <rule>] [--json] [--verbose]
rook profile fix [profile-id] [--what <text>] [--yes] [--allow <rule>] [--json] [--verbose]
rook profile test [profile-id] [--goal <text>] [--yes] [--allow <rule>] [--json] [--verbose]
rook profile approve <profile-id> | --all [--json]
```

| Subcommand or flag | Default | Meaning |
|---|---|---|
| No subcommand | | Lists [profiles](/support/docs/rook-concepts/#glossary-profile). `*` marks the active one. `unverified` and `needs` mark one that is not ready. |
| `use <profile-id>` | | Makes it the active profile. |
| `show <profile-id>` | | Prints which scripts it runs and what they need. |
| `add [name]` | | Rook writes the hook script, runs it, and corrects it from the real answer. |
| `add --from <file>` | stdin | A file with the material: a curl command, a spec or notes. |
| `add --command <argv>` | none | A command line. Rook writes the script that runs it. |
| `fix [profile-id]` | active profile | Runs a broken profile, finds the cause, and repairs its scripts. |
| `fix --what <text>` | none | What is wrong, if you know. |
| `test [profile-id]` | active profile | Calls the agent once and prints what came back. No model call. |
| `test --goal <text>` | `Say hello and nothing else.` | The message to send. |
| `approve <profile-id>` | | Approves this profile's hook scripts on this machine, after you read them: its `hooks` and `hook_env` settings and every file in the agent's `scripts/`, as they are now. Prints each file it covers. Never asks, so CI can run it. |
| `approve --all` | | Approves every profile of the active agent. |

`add` and `fix` spend credits and write a profile file and `.mjs` hook scripts. All three call your agent. In the sample, `issue_refund` only changes data held in memory. On a real agent it moves money and cannot be undone, so point Rook at a test target. No JSON result document.

No terminal: `add` and `fix` need `--yes` or `--allow` rules, and stop at their credit ceiling instead of asking. `test` needs neither flag: it makes no AI step and no tool call. It accepts both flags and uses neither.

```bash
rook profile add claude-cli --command 'claude -p "{{goal}}"' --yes
```

**Expect:** exit code `0`. stdout: a line that ends with `profiles/claude-cli.yaml`.

```bash
rook profile test claude-cli --goal "What is the status of order 10021?"
```

**Expect:** exit code `0`. stdout: `claude-cli: answered in <n>ms — verified`, then the reply. On exit code `1`, run `rook profile fix claude-cli --yes`.

`use` and `show` exit `0` on success and `1` for an unknown ID. Profiles are plain files: there is no `profile edit` or `profile remove`.

**Approval.** `run`, `test` and `fix` run a profile's hooks only on a machine where the profile was approved, because a cloned repository can bring a profile and its scripts. Until then, and after any change to its hook settings or to a file in `scripts/`, they stop before any hook runs and exit `1`. stderr names the profile, what is not approved or what changed, and the command, for example `claude-cli: its hook scripts are not approved on this machine — read its profile …, then run: rook profile approve claude-cli`. With `--json`, `rook run` prints `discarded: "refused"` and the text in `reason`. `add` stops when `scripts/` holds files nobody approved on this machine; the scripts `add` and `fix` write are approved as they are written. A script outside the repository never runs. `show` ends with `approved on this machine`, `not approved on this machine` or `changed since you approved it`. Approvals are kept in `settings.json` in the Rook home, never in the repository.

```bash
rook profile approve claude-cli
```

**Expect:** exit code `0`. stdout: `approved claude-cli on this machine`, then the files it covers. Fields and hooks: [Profiles and hooks](/support/docs/rook-profiles-and-hooks/).

<span id="synchronization-runs-and-results" />

### rook sync {#sync}

```text
rook sync [--agent <id>] [--yes] [--allow <rule>] [--json] [--verbose]
```

`--agent <id>` sends only that agent. The default is every agent.

[Sync](/support/docs/rook-concepts/#glossary-sync) uploads each agent's description, features, scenarios, profiles and hook scripts as written, and the saved [`rook scan`](#scan) results with keys masked. No credits. No JSON result document. It needs a plan that includes Rook cloud. Otherwise it exits `1` and stderr has `Not available on your Agent Assurance plan.`

**Exit codes.** `1` also when the service did not answer for every agent, even if others were recorded. Run it again.

**Expect:** `rook sync` exits `0`. Then `rook status --json` shows `"tree": "clean"` for the agent.

A normal `rook run` needs the agent synced, and synced again after its scenarios or profile change. `rook run --local` does not.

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
| `--phases <names>` | all six | Runs only these [phases](/support/docs/rook-concepts/#glossary-phase): `prepare`, `open`, `execute`, `close`, `collect`, `judge`. A selection that leaves a hole is refused, and so is a new run without `execute` that asks for a later phase, such as `--phases judge` without `--run`. |
| `--skip <names>` | none | Runs every phase except these. Not with `--phases`. |
| `--concurrency <n>` | See [defaults](#defaults-and-limits) | Scenarios in flight at once. |
| `--local` | off | Runs on this machine only. Only totals go upstream, outside the project timeline. A run continued with `--run`, or started with `--resume` from a local run, stays local without the flag. |
| `--run <id>` | none | Continues that run in place with the phases in `--phases`. Selection flags choose among its scenarios. `--phases judge` checks each scenario against the hooks its evidence was recorded under, not today's profile. A scenario it cannot judge that way is refused with a command that records it again. |
| `--resume <id>` | none | Starts a new run that carries finished work forward, but only when an instruction follows `--`. |
| `--rca`, `--no-rca` | neither: Fail and compromised clusters are explained | `--rca` also explains Unable to Verify results, for more credits. `--no-rca` explains nothing and spends no credits on it. |

A [run](/support/docs/rook-concepts/#glossary-run) spends credits. It calls your agent in the `execute` phase, and Rook cannot undo what the agent does. It writes a run folder under the agent's `runs/` and records results upstream. [RCA](/support/docs/rook-concepts/#glossary-rca) is Rook's explanation of why scenarios failed.

- **No terminal:** add `--yes` or `--allow` rules. Rook does not ask you to approve the run plan.
- **Re-judge:** `--run <id> --phases judge` spends credits, with no agent call. It runs no hook, so it needs no [approval](#profile).
- **Selection limit:** without `--only`, a run takes at most two adversarial scenarios for each attack pattern. The rest are left out before the plan, so they are not in `report.totals`. See them in the `capped` key of `rook scenarios list --json`.

**Exit codes.** `0`: no scenario got Fail; the run may still have been interrupted, or declined at a terminal. `1`: the command failed, Rook refused to start the run, or the run [halted](/support/docs/agent-assurance-results-and-evidence/#why-a-run-halted) for a reason other than sign-in or credits. Also `1`: the run finished, but the agent answered only with errors, so nothing was tested. `2`: at least one scenario got Fail, in a run that finished or was interrupted, and stderr has `rook: 1 of 3 scenarios failed — exit 2 (run <run-id>; rook report <run-id> for details)`. `3`: the run halted because the sign-in was lost. `4`: it halted because credits ran out. A halt outranks Fail, and stderr has `rook: <why> — run halted, exit <n> (run <run-id>; rook report <run-id> for details)`. A run that did not halt and has no Fail also exits `1`, `3` or `4` when Rook's session stopped while it was explaining, with `halted` `false` and stderr `rook: <why> — run stopped, exit <n>`.

```bash
run_code=0
rook run --profile claude-cli --concurrency 1 --no-rca --yes --json > rook-run.json || run_code=$?
jq -e '.ok == true and .halted == false' rook-run.json
```

**Expect:** the minimum rule for a gate: `run_code` is `0`, `ok` is `true` and `halted` is `false`. `run_code` is `2` when a scenario got Fail. File: `rook-run.json` holds the [run document](#run-json). Stricter policies, such as failing on Unable to Verify: [CI/CD](/support/docs/agent-assurance-ci-cd/#gate-on-completion-and-verdicts).

### rook report {#rook-report}

```text
rook report [runId] [--rca] [--yes] [--allow <rule>] [--json] [--verbose]
```

- `runId`: which run to read. Default: the active agent's most recent run.
- `--rca`: explains each failure cluster and what to change. Spends credits.

When the project has a [`rook scan`](#scan), the report also lists its findings with their status, such as Suspected or Confirmed. In `--json` they are in `findings`.

Without `--rca` it reads files on this machine: no credits, no network. `--json` then prints the [report document](#report-json). With `--rca` there is no JSON result document.

**Exit codes.** `0` means the report was read, not that the agent passed. `1` with `no runs yet — rook run` means there is no run to read. With `--rca`, `1`, `3` or `4` mean the explanation stopped part-way: Rook's service could not be reached or is older than this CLI, the sign-in was lost, or credits ran out. stderr has `rook: <why> — report stopped, exit <n>`.

```bash
rook report --json > report.json
```

**Expect:** exit code `0`. File: `report.json` has `run_id` and `report.totals`.

#### Explain a saved run {#root-cause-analysis}

The command form is `rook report <run-id> --rca`, for a run that already failed. It runs no scenario and does not call your agent. Read the saved report first. Then approve the additional Agent Assurance credit use and request the analysis:

```bash
rook report "<run-id>" --rca --yes
```

**Expect:** exit code `0`. stdout: a line that ends with `credits`.

`--rca` updates `report.yaml` and writes no `remedies/` files. Then run `rook report "<run-id>" --json` again: the structured read, not a second RCA request. Each explained cluster now has `cause` and `remedy`.

- `cause` and `remedy` are hypotheses. RCA never changes a verdict.
- A changed or unknown version can require fresh paid analysis.
- Tell a coding agent that does this: "Do not edit the agent or retry."

## The workspace

### rook agent {#agent}

```text
rook agent
rook agent use <id>
```

With no subcommand it lists the agents in the active project. `use <id>` makes that agent active for later commands. There is no `agent list`. There is no way to remove an agent. **Expect:** `rook agent use refund-desk` exits `0`; `rook agent` then marks `refund-desk` with `*`.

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
- `rm <key>`: removes one value. Exits `0`.

Values are stored under the Rook home, for the folder you run Rook in. A variable your shell exports wins. A name starts with a letter or `_` and holds only letters, digits, `_`, `-` and `.`, and is stored in upper case. If one name fails, nothing is stored.

Keep a `--from` file outside the repository. **Expect:** `rook env set --from "$HOME/refund-desk.env"` exits `0`; `rook env list` then prints each name, masked.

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
| `add <name> [command...]` | | Declares a server. For a stdio server, put its command after `--`. stdout: a line that starts `added "<name>" to local scope`. |
| `-s`, `--scope <scope>` | `local` | `user`, `project` or `local`. On `add` and `remove`. |
| `-t`, `--transport <transport>` | `stdio` | `stdio`, `http`, `sse` or `ws`. Rook accepts all four, but only stdio and http connections execute. |
| `--url <url>` | none | Needed for a transport other than stdio. |
| `-e`, `--env <KEY=VALUE>` | none | An environment value for the server. Repeatable. |
| `-H`, `--header <NAME: VALUE>` | none | A header for a remote server. Repeatable. |
| `remove <name>`, `enable <name>`, `disable <name>` | | Drops a server from one scope, or starts or stops using it. `remove` prints `removed "<name>" from local scope`. |
| `approve <name>` | | Trusts a project or discovered server. Read what it runs first. Rook's judge may then read through it, with permission for each use. stdout: `approved "<name>" (discovered)`. |
| `--origin <origin>` | none | `project` or `discovered`. On `approve`, when a name is declared twice. |
| `tools <name>` | | Starts or connects to one enabled server and keeps its tools' input schemas for `rook generate`. Exits `1` on failure, as every subcommand does. |

`--json` keys: `list` prints `errors` and `servers`, each server with `name`, `origin`, `transport`, `state`, `source`, `changed_since_approval`, `shadowed_by`. Every other subcommand prints `ok` and `lines`.

Every subcommand exits `0` on success.

Setup and trust: [MCP servers](/support/docs/agent-assurance-mcp/).

### rook migrate {#migrate}

```text
rook migrate [--yes] [--recheck] [--json]
```

- `--yes`: writes without asking.
- `--json`: prints one JSON document. Without `--yes` it is a preview: nothing is written.
- `--recheck`: before writing, asks generate's scenario check about each converted file it can check, and writes a file it rejects as excluded, with the reason. It needs sign-in and spends credits. Without it, `migrate` calls no model and spends nothing.

Converts every agent's scenario files in the active project to the `rook.scenario.v1` format, the only one Rook reads. It first copies each file it changes or deletes into `.migrate-backup/<UTC time>/` in that agent's `scenarios/` folder. The write is all or nothing.

Each file gets one `action`: `convert`; `exclude`, converted with `excluded: true` and an `excluded_reason`; `delete`, a coverage-gap placeholder whose reason moves to `coverage-gaps.yaml`; `fix`, left as it is because it cannot become valid, including a file that is not valid YAML; `unrule`, a `rook.scenario.v1` file whose criterion ends in the `Rule: the reply …` sentence an earlier `migrate` added, which the judge read as binding: only that sentence is removed; `skip` or `unchanged`.

An old `regex`, `json_path` or `mcp_probe` criterion becomes a plain judged statement, and the preview names the dropped pattern. A file generate had held back from running (`executable: false`) is named with generate's reason, because the converted file runs; `--json` carries it as `held_reason`.

**Exit codes.** `1` while any file is left to fix by hand, after the rest were converted.

`--json` keys: `applied`; `left_to_fix`, the number of `fix` files; `agents`, each with `agent_id`, `applied`, `backup`, and `files` with each file's `action` and reason.

At a terminal, run `rook migrate`, answer yes, review the diff, commit. With no terminal, preview only:

```bash
rook migrate --json > migrate-preview.json
```

**Expect:** exit code `0`, or `1` when files need a fix by hand. Nothing is written. File: `migrate-preview.json` has `left_to_fix`. Then stop for a person to review. `rook migrate --yes` writes without asking; do not use it in a pipeline, because it can change what a scenario tests.

### rook runs {#runs}

```text
rook runs sync [agent]
```

`sync` is the only subcommand, and `agent` defaults to the active agent. The command sends the results that finished runs still owe upstream, for example after a network failure. It does not call your agent, judge again or spend credits. For the project itself, use `rook sync`.

**Finding run IDs.** No command lists runs. `rook status --json`, key `runs.last`, has the last run's ID for a synced agent. For every run ID, list the run folders: their names are the run IDs.

```bash
ls .testmuai/rook/projects/*/agents/*/runs/
```

**Expect:** exit code `0`. stdout: one name per run, such as `2026-12-11T09-30-00Z`.

### rook scan {#scan}

```text
rook scan [path] [--project <id>] [--fail-on <severity>] [--diff <range>]
          [--only <ids>] [--skip <ids>] [--list-rules] [--json]
          [--format <format>] [--out <path>] [--lookups] [--offline]
          [--baseline <path>] [--write-baseline <path>]
          [--secrets] [--verify-secrets] [--secret-engine <path>]
```

| Argument or flag | Default | Meaning |
|---|---|---|
| `[path]` | `.` | The repository or folder to scan. |
| `--project <id>` | the selected project | The local project the scan is saved in. With neither, the scan exits `2`. |
| `--fail-on <severity>` | none | `critical`, `high`, `medium`, or `low`. Exits `1` when an open fact has this severity or a higher one. A finding from a pattern never fails the scan. |
| `--diff <range>` | none | Lists only findings in files that a Git range changed, such as `origin/main...HEAD`. |
| `--only <ids>`, `--skip <ids>` | every rule | Comma-separated rule IDs to run, or to leave out. Repeat to add more. |
| `--list-rules` | off | Lists the rules without scanning. Needs no sign-in. |
| `--json` | off | Prints one result object. Not with `--format` or `--out`. |
| `--format <format>` | `text` | `text`, `json`, or `sarif`. |
| `--out <path>` | none | Writes the chosen format to a file. |
| `--lookups` | off | Allows questions to public package registries and advisory databases. Private packages are never named. |
| `--offline` | off | Forbids lookups and key checks. The sign-in is still needed. |
| `--baseline <path>`, `--write-baseline <path>` | none | Compares with approved skills, hooks, and MCP servers, or approves the current ones. |
| `--secrets`, `--secret-engine <path>` | off | Also looks for secrets of no known format, with a scanner you installed, such as TruffleHog. |
| `--verify-secrets` | off | Lets that scanner check a key with its issuer. The key leaves your machine. |

Checks agent settings, MCP servers, hooks, skills, instruction files and agent code for security problems. It runs none of the code it reads, starts no MCP server and calls no model. No credits. It needs a sign-in, also with `--offline`.

**Exit codes.** `0`: finished, and nothing blocks. `1`: a fact meets `--fail-on`. `2`: could not finish, including no selected project. `3`: `--fail-on` was given, but a check it needs did not run, usually the package check (add `--lookups`). `4`: not signed in. `5`: nothing to scan. `130` or `143`: interrupted or terminated. These differ from the [other commands](#exit-codes).

```bash
rook scan . --fail-on high --lookups --json > scan.json
```

**Expect:** exit code `0` or `1`. File: `scan.json` has the findings in `data.result.findings` and the gate in `data.result.scan.gate`.

Reading, testing and dismissing findings, and a CI job: [Rook Scan](/support/docs/rook-scan/).

### rook scenarios {#scenarios}

```text
rook scenarios [list] [--json]
rook scenarios exclude <ids...> [--json]
rook scenarios include <ids...> [--json]
rook scenarios delete <ids...> [--json]
```

- `list`, the default: what would run, and what could not, with why.
- `exclude <ids...>`: keeps the scenarios on disk but leaves them out of runs.
- `include <ids...>`: undoes an exclude, and clears the reason `migrate` recorded.
- `delete <ids...>`: removes the scenario files. This cannot be undone.

Here IDs are separate arguments, not a comma list.

**Exit codes.** `2` when Rook refuses the agent's scenario files, for example files in the older format, or a file that is not valid YAML. Run `rook migrate` first, or fix the file it names.

`--json` keys of `list`: `agent_id`, `profile_id`, `total`, `runnable`, and `scenarios`, each with `scenario_id`, `title`, `feature_id`, `class`, `category`, `state`, `excluded`, `excluded_reason`, `unrunnable`, `capped`, `multi_turn`, `criteria`.

`--json` keys of the other three: `ok`, `verb`, `changed`, `unknown`. `unknown` lists IDs Rook did not find, so `ok: true` alone does not prove an ID changed. **Expect:** `rook scenarios exclude "<scenario-id>" --json` exits `0` with that ID in `changed`.


### rook status {#status}

```text
rook status [--agent <id>] [--json]
```

`--agent <id>` picks whose run counts to show; the default is the active agent. The command reads local and hosted state and writes nothing. It exits `0` even when the tree is not clean: the state is data.

`--json` keys: `project_id`; `offline` and `offlineReason`, set when the Rook service could not be read; `runs`, with `agent_id`, `total`, `running`, `aborted`, `pending_scenarios` and `last`, the last run; `agents`, each with `local_id`, `name`, `tree`, `offline`, version fields, `features`, `scenarios`, `profiles`, `unfinished_runs`, `owed_runs`.

| `tree` value | Meaning and next action |
|---|---|
| `unsynced` | Never recorded upstream. Run `rook sync`. |
| `clean` | Local content matches the recorded version. |
| `ahead` | Local content changed since the last sync. Review, then `rook sync`. |
| `behind`, `diverged` | Upstream moved, or both moved. Reconcile before syncing: Rook does not overwrite. |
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
rook login --token-stdin --identity <name>
```

- `--username <username>`, `--access-key <key>`: sign in with no browser. Pass both. Discouraged: the key lands in your shell history. Use the two variables instead.
- `--oauth`: uses the browser flow even with no terminal. Not with the other two.
- `--token-stdin`, `--token <token>`, `--identity <name>`: sign in with the token of a free one-hour trial that needs no account. `--token-stdin` reads it from stdin; `--token` leaves it in your shell history. `--identity` is required with a token and says who uses the trial, such as `claude-code`, `codex` or `human`. A trial keeps its work on this machine: runs stay local and `rook sync` is refused until the trial is claimed or you sign in with your account. How a coding assistant starts one: [Set Up Rook from One Prompt](/support/docs/rook-coding-agents/#set-up-rook-from-one-prompt).

With no terminal, bare `rook login` exits `1`. The headless way to sign in needs no `login`: set `LT_USERNAME` and `LT_ACCESS_KEY` as environment variables. Commands use that pair ahead of a stored sign-in. Never put the access key on a command line.

```bash
rook whoami
```

**Expect:** exit code `0`. stdout: a line that starts with `signed in as`. Exit code `1`: one of the two variables is missing or wrong.

### rook logout {#logout}

```text
rook logout
```

Revokes the stored token and clears the local credential, for every folder that uses this Rook home. It does not unset `LT_USERNAME` or `LT_ACCESS_KEY`. **Expect:** exit code `0`; `rook whoami` then exits `1` unless those are set.

### rook auth {#auth}

```text
rook auth status
```

Same as [`rook whoami`](#rook-whoami).

### rook whoami {#rook-whoami}

```text
rook whoami
```

An alias for `auth status`. Exits `1`, with the reason on stderr, when you are not signed in or the session expired or was revoked.

**Expect:** `rook whoami` exits `0`. stdout: `signed in as <username> · <organization> · <plan>`.

### rook plan {#plan}

```text
rook plan [--json]
```

Reads your subscription plan, account and credit balance. The balance is not a spending cap for one task. `rook plan --json` exits `0`.

`--json` keys: `username`, `user_id`, `org_name`, `org_id`, `subscription`, and `credits`, where `null` means unknown, not zero.

Plan refusals: [Troubleshooting](/support/docs/agent-assurance-troubleshooting/#plan-refusals).

### rook doctor {#doctor}

```text
rook doctor [--session <id>] [--json]
```

`rook doctor --session <session-id>` shows the paths of a recorded session's diagnostic files. A session ID is not a run ID.

Checks the environment, even when sign-in or network problems block other commands. It does not test your agent: use `rook profile test`. `rook doctor --json` exits `0`.

`--json` keys: `version`, `node`, `os`, `workspace`, `environment`, `project`, `controller` and `api` (each with `url` and `status`), `identity`, `auth`, `uploads`, `mode` (`cli`, `headless` or `tui`), `tty`, `diagnostic_session`, `diagnostic_log`, `upstream_session`, `session_logs`, `registration`, `log_level`, `env`.

### rook export {#export}

```text
rook export logs --out <path> [--session <id>] [--all-sessions]
```

- `logs`: what to export. The only choice.
- `--out <path>`: required. A folder, or a file name ending `.zip` or `.tgz`.
- `--session <id>`: also includes this session's transcript.
- `--all-sessions`: includes every session recorded for this project.

Writes a local bundle and uploads nothing. A transcript holds prompts, tool calls and your agent's replies. Masking of secrets is best effort, so review the bundle before you send it.

**Expect:** `rook export logs --out ./rook-diagnostics.zip` exits `0` and prints the bundle path and its size in KB.

### rook help {#help}

```text
rook help [command]
```

Lists every command, or one command's subcommands and flags. `rook help run` exits `0` and prints `OPTIONS`.

### rook guide {#guide}

```text
rook guide
```

Prints the order of work and what spends credits. Exits `0`; stdout has `THE SEQUENCE`.

### rook docs {#docs}

```text
rook docs [--no-open]
```

Prints the documentation link and opens it in a browser. `--no-open` prints the link only: exit code `0`, one URL on stdout.

### rook ui {#ui}

```text
rook ui [--local] [--no-open]
```

- No flag: prints and opens the hosted Web UI, which shows what `sync` and `run` uploaded.
- `--local`: serves the files on this machine from a loopback address, until you stop the command. Read-only; needs no sign-in or network.
- `--no-open`: prints the link without opening a browser. `rook ui --no-open` exits `0` with one URL on stdout.

<span id="ui-hosted-access" />

Screens: [Web UI](/support/docs/rook-web-ui/).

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
| Homebrew, global npm, or the shell installer with an install record | Performs the update: `brew upgrade`, `npm install -g`, or the installer. |
| Any other install, such as `npx` or a project-local copy | Installs nothing. Prints the command to run and exits `1`. |

It also exits `1` when the installer changed nothing or the check failed. The service sets a minimum CLI version and can raise it. For an older CLI, stderr has two lines: first `Unsupported CLI version.`, then the server's sentence naming the installed and required versions. Exit code `1`. A script should match the first line.

```bash
rook update
```

**Expect:** exit code `0`. Then `rook --version` prints the new version.

### rook {#rook}

```text
rook [--no-animation] [--debug]
rook --version
rook --free-onboarding
```

- No option: starts the TUI, Rook's interactive terminal, in the current folder.
- `--no-animation`: starts without the animated banner.
- `-v`, `--version`: prints the version number and exits.
- `--free-onboarding`: prints the steps to start a free one-hour trial with no account, and how a coding assistant can buy a plan during the trial when you ask for one. Then it exits `0`. It calls nothing and never buys anything itself. stdout is one JSON object when it is not a terminal. Help lists this option only when nobody is at the terminal.

There is no headless way to use bare `rook`.

### Interactive terminal commands {#interactive-keys}

Only inside the TUI, not in a shell.

#### /clear {#clear}

Clears the screen. Deletes no data.

#### /exit {#exit}

`/exit` and `/quit` leave the TUI without signing you out. **Esc** asks a running command to stop. **Ctrl-C** exits the TUI.

#### /budget {#budget}

Removed. Use `/plan`, or `rook plan` in a shell.

#### /new {#new}

Removed. Exit and start `rook` again.

## Exit codes {#exit-codes}

| Exit code | Meaning |
|---|---|
| `0` | The command did what it was asked. For `rook run`: no scenario got Fail, and the run finished or was interrupted. |
| `1` | The command failed for a reason not listed here. `rook migrate`: files are left to fix by hand. `rook run` and `rook report --rca`: also a halt for any reason other than sign-in or credits. `rook run`: also when the agent answered only with errors. |
| `2` | `rook run`: at least one scenario got Fail, in a run that finished or was interrupted. `rook generate` and `rook scenarios`: the request was refused or could not finish; for `rook generate`, also an ID `--replace` named that was not replaced. |
| `3` | Sign-in is needed: there is no session, or it expired or was rejected, before or during the command. |
| `4` | Out of credits: the command was refused for it, or ran out part-way. |
| `130` | A second interrupt. The first Ctrl+C asks Rook to stop in an orderly way; a second one exits at once. |

Rules for a gate:

- **Exit `0` does not always mean a run finished.** A run stopped with Ctrl+C or SIGTERM is a [halted run](/support/docs/rook-concepts/#glossary-halted-run) with `reason: "interrupted"`, and it keeps exit `0` or `2`. A gate must read `halted` in `rook run --json`.
- A run that runs out of credits part-way is halted with `reason: "budget"` and exits `4`. A lost sign-in exits `3`, and any other halt `1`. A halt outranks Fail.
- Unable to Verify results do not change the exit code. Read `report.totals.unverifiable`.

A worked gate: [CI/CD](/support/docs/agent-assurance-ci-cd/#gate-on-completion-and-verdicts).

`rook scan` has its own codes, where `3`, `4` and `5` mean something else: see [`rook scan`](#scan).

## `rook run --json` keys {#run-json}

| Key | Type | Present | Meaning |
|---|---|---|---|
| `ok` | boolean | always | Whether the command worked, not whether the agent passed. Also `true` for a run Rook refused or a person declined. |
| `error` | string | with `ok: false` | What went wrong. |
| `run_id` | string | when a run exists | The run's ID and folder name, such as `2026-12-11T09-30-00Z`. |
| `discarded` | `declined` or `refused` | when nothing ran | `declined`: a person said no to the plan. `refused`: Rook would not start it, and the exit code is `1`. |
| `halted` | boolean | with a run outcome | `true` when the run stopped early. |
| `reason` | string | when nothing ran, it halted, or the agent sent only errors | Why. `agent_only_errors`: the run finished, but the agent answered only with errors. Halt values: [Why a run halted](/support/docs/agent-assurance-results-and-evidence/#why-a-run-halted). |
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

Top-level keys: `run_id`; `name`, the run's label, when it has one; `dir`, the run folder on this machine; `report`; `findings`, the [`rook scan`](#scan) findings with their status, when the project has a scan. There is no `halted` and no `reason`: those are only in `rook run --json`.

**Keys of `report`**, the same in both documents:

| Key | Type | Meaning |
|---|---|---|
| `run_id`, `agent_id` | string | The run and the agent. |
| `agent_version_id` | string, optional | The synced agent version that ran. |
| `generated` | string | When the report was written, as an ISO time. |
| `headline`, `narrative`, `next` | optional | Summary text and suggested next steps, for people. Do not gate on them. |
| `totals` | object | Scenario counts. |
| `metrics` | object, optional | `credits`, `duration_ms`, `tokens_in`, `tokens_out`, `latency_p50_ms`, `latency_p95_ms`, `turns_total`, `quality`, `quality_samples`. |
| `clusters` | array | Groups of failed, compromised or unverifiable scenarios. |
| `credits` | number | What the report step spent. Less than the top-level `credits`. |
| `judges` | array, optional | Each has `rook`, the version that judged, `final_hash` and `scenarios`. |
| `summary_claims` | array, optional | The checked statements behind the summary. Each has `scenario_id`, `status`, `compromised`, `grounded`. Do not gate on them. |
| `coverage_gaps` | optional | Coverage notes. |
| `redteam_coverage` | object, optional | Coverage of adversarial scenarios: `total`, `risks`, `patterns`, `editions` (`agentic`, `llm`), `scope`, `unrepresented_patterns`. |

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
- `summary`, `cause`, `remedy`, `confidence`, `fault`, `where`: optional, added by RCA. A cluster with no `cause` was not explained.
- `forced_answer`: optional and internal. Do not gate on it.

<span id="defaults" />

## Defaults and limits {#defaults-and-limits}

| Setting | Value |
|---|---|
| Scenarios one writer call writes | 4. A writer is the AI step that writes one cell's scenarios; a larger request is split across writers. |
| `rook run --concurrency`, typed | Used as given. Rook sets no upper limit. |
| `rook run` [concurrency](/support/docs/rook-concepts/#glossary-concurrency) with no flag | The profile's `concurrency`, at most 8. Otherwise the planner's proposal, at most 8. Otherwise 1. |
| Your plan's scenarios-at-a-time limit | Lowers any higher value, typed or not. |
| Adversarial scenarios per attack pattern, without `--only` | 2 |
| `execute` failures in a row before a run halts | 3. A failure whose hook reported a 5xx the agent answered (`http_status`) does not count; see [Profiles and hooks](/support/docs/rook-profiles-and-hooks/#lifecycle). |
| Hook timeouts | See [Profiles and hooks](/support/docs/rook-profiles-and-hooks/). |

## Environment variables {#user-configured-environment-variables}

The variables a command-line user needs most. Runner variables such as `CI`: [No terminal](#headless-detection). The full list: [Environment and secrets](/support/docs/rook-environment-and-secrets/).

| Variable | Effect |
|---|---|
| `LT_USERNAME`, `LT_ACCESS_KEY` | Sign-in for scripts and CI. Set both. They win over a stored sign-in. |
| `ROOK_HOME` | Where Rook keeps credentials and stored values. Default: `~/.testmuai/rook`. |
| `ROOK_TELEMETRY` | `off`, `0` or `false` stops operational telemetry for this process. |
| `ROOK_LOG_LEVEL` | `debug` does what `--debug` does, for every command. Default: `info`. |

## Changes by version

| Version | Change |
|---|---|
| 0.3.4 | `rook run` exits `1` with `reason: "agent_only_errors"` when the agent answered only with errors. `rook generate` exits `2` when a rejected scenario is lost because its correction failed, and `rook generate --from-scan` when it could not write any attack. |
| 0.3.0 | `rook scan` and `rook generate --from-scan` are new. `rook explore` exits `4` when credits run out before an agent's features are read; before, it saved that agent with none and exited `0`. |
| 0.2.4 | `rook generate --replace` keeps the scenario when its new draft would lose criteria to the check, and exits `2`. `rook profile approve` keeps the selected project. |
| 0.2.0 | `rook profile approve` is new: hook scripts run only after approval on each machine. `rook login --token-stdin` and `rook --free-onboarding` start a no-account trial. `rook migrate --recheck` is new, and `migrate` lists a file that is not valid YAML to fix by hand. Such a file also stops `run`, `sync`, `generate` and `scenarios`. `--resume` of a `--local` run stays local. The minimum version is 0.2.0. |
| 0.1.31 | A halted `rook run` exits `1`, `3` or `4`, not `0` or `2`; an interrupted run keeps its code. `rook report --rca` that halts exits `1`, `3` or `4`; `rook generate` stopped by sign-in or credits exits `3` or `4`. A new run without `execute` that asks for `judge` is refused. `rook generate --replace` exits `2` when an ID was not replaced. |
| 0.1.30 | `rook migrate` is new. Every command reads only `rook.scenario.v1` scenario files. `rook generate`: new `--per-feature`, `--feature`, `--replace`, `--resume`. `--force` replaces only Rook's own unedited scenarios. `--yes` skips the plan question, so `--total` is required. Exit code `2` for a refusal. `rook mcp tools` is new. |
| 0.1.29 | `rook run --local` replaces `--test`. `--test` still works, prints `--test is deprecated; use --local`, and is hidden from help. |

Full history: [CHANGELOG](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
