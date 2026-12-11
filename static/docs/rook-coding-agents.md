# Use Rook with Coding Agents

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Rook shows you the evidence behind every verdict, and it tells you when it could not check something instead of guessing. This page lets a coding agent run Rook for you on an agent like refund-desk. You still read the evidence.

| | |
|---|---|
| **Who this is for** | A tester who wants a coding agent, such as Claude Code or Codex, to run Rook for them |
| **You will be able to** | Install the Rook skill and prompt your coding agent through each stage of a test |
| **Before you start** | `rook --version` prints `0.1.30` ([Install Rook](https://www.testmuai.com/support/docs/rook-installation/)). You own the agent and have a safe test environment. |
| **Needs** | A signed-in coding tool. The installer needs Node.js 22 or newer, newer than Rook itself needs. A manual copy needs Git and Bash. |
| **Applies to** | Rook 0.1.30 |
| **Spends credits** | Yes, in stages 2 to 5 |
| **Calls your agent** | Yes, in stages 3 and 5. Rook does not undo what the agent does. Use a test target. |

> **What this cannot tell you**
> - The coding agent's summary is not evidence. Only a run ID and the saved verdict files are.
> - Exit code `0` does not prove a passing run. A halted run can exit `0`.

| If you want to | Go to |
|---|---|
| Find your tool's page | [Which page for my tool?](#which-page-for-my-tool) |
| Copy the prompts | [Prompts](#test-your-agent-through-a-prompt) |
| See each stage's commands | [What the agent runs](#what-the-agent-runs) |

## What the skill is

The Rook skill is a folder of instructions: one `SKILL.md` file and a `references/` folder. It teaches a coding agent to run the `rook` commands you would type. It comes from the [public Rook repository](https://github.com/LambdaTest/rook/tree/main/skill-installer/skills) only.

Example, literal: `SKILL.md` starts with

```yaml
name: rook
license: Apache-2.0
```

The skill is not the Rook program, an editor extension or a Rook MCP server. Install the [CLI](https://www.testmuai.com/support/docs/rook-installation/) separately. Updating Rook does not update the skill.

Where the skill and these docs disagree, these docs win: see the [command reference](https://www.testmuai.com/support/docs/agent-assurance-command-reference/).

## Which page for my tool? {#which-page-for-my-tool}

| Tool and its page | Type | Install method | Skill location |
|---|---|---|---|
| [Claude Code](https://www.testmuai.com/support/docs/rook-claude-code/) | CLI | npm installer | `~/.claude/skills/rook/` |
| [Codex CLI](https://www.testmuai.com/support/docs/rook-codex/) | CLI | npm installer | `~/.agents/skills/rook/` |
| [Gemini CLI](https://www.testmuai.com/support/docs/rook-gemini-cli/) | CLI | npm installer | `~/.gemini/skills/rook/` |
| [GitHub Copilot CLI](https://www.testmuai.com/support/docs/rook-copilot-cli/) | CLI | Manual copy | `.github/skills/rook/` |
| [OpenCode](https://www.testmuai.com/support/docs/rook-opencode/) | CLI | Manual copy | `.opencode/skills/rook/` |
| [Cursor CLI](https://www.testmuai.com/support/docs/rook-cursor-cli/) | CLI | Manual copy | `.cursor/skills/rook/` |
| [Antigravity CLI](https://www.testmuai.com/support/docs/rook-antigravity-cli/) | CLI | Manual copy | `.agents/skills/rook/` |
| [VS Code with GitHub Copilot](https://www.testmuai.com/support/docs/rook-vscode/) | IDE | Manual copy | `.github/skills/rook/` |
| [Windsurf Cascade](https://www.testmuai.com/support/docs/rook-windsurf/) | IDE | Manual copy | `.windsurf/skills/rook/` |
| [Antigravity IDE](https://www.testmuai.com/support/docs/rook-antigravity-ide/) | IDE | Manual copy | `.agents/skills/rook/` |

The npm installer `@testmuai/rook-skill` supports the first three tools only. For the other seven, you copy the folder into the project.

The installer gives the text in the latest npm release, `0.1.28` when this page was written. The manual copy gives one pinned revision, dated 2026-10-13 and written for Rook 0.1.11. Both can be older than Rook 0.1.30, so send the [correction prompt](#correct-the-skill) first.

## Install the skill {#install-the-skill}

For one tool, use the command on its page. This command installs for Claude Code, Codex and Gemini CLI at once, under your home directory.

```bash
npx @testmuai/rook-skill@latest
```

**Expect:** exit code `0`. stdout: three lines that start with `Installed v`, one per tool. `cat ~/.claude/skills/rook/VERSION` prints the same version. A manual copy has no `VERSION` file.

Gemini CLI then sees two identical copies, its own and the Codex one.

On Windows PowerShell, finish [Rook's Windows setup](https://www.testmuai.com/support/docs/rook-installation/#windows) and type `npx.cmd`. The manual copy scripts need WSL.

## Check Rook is ready {#check-it-worked}

Run these in the shell your coding agent uses.

```bash
rook --version
```

**Expect:** exit code `0`. stdout: `0.1.30`.

Sign in by setting `LT_USERNAME` and `LT_ACCESS_KEY` as environment variables. Never put the access key on a command line or in chat.

```bash
rook whoami
```

**Expect:** exit code `0`. stdout: a line that starts with `signed in as`. Exit code `1` means not signed in.

## Test Your Agent Through Prompts {#test-your-agent-through-a-prompt}

Type these requests in your coding assistant's chat, not in a terminal, in one conversation. In the prompts, "discovery" means explore, "the target" means your agent, and "tool grants" means `--allow` rules.

The coding agent runs Rook with no terminal, so Rook never prompts. `--yes` approves every tool call for that one command, so Rook does not ask about them. It does not answer other questions, and it does not override a saved deny rule. For narrower `--allow` rules, see [Permissions and safety](https://www.testmuai.com/support/docs/rook-permissions-and-safety/).

### Correct an older skill text {#correct-the-skill}

Send this before step 1. The list may not be complete.

```text
Your Rook skill text may be older than Rook 0.1.30. These rules win over it:
use --local, never --test. Pass --total <n> to every rook generate. If Rook
asks for rook migrate, stop and tell me: a person reviews that diff. Where the skill and the Rook command reference disagree,
the command reference is right.
```

### What the agent runs at each stage {#what-the-agent-runs}

| Stage | Commands | Spends credits | Calls the agent | Check |
|---|---|---|---|---|
| 1 | `rook doctor`, `rook status --json`, `rook plan --json` | No | No | Exit code `0`. In the plan, `credits` of `null` means unknown, not unlimited. |
| 2 | `rook project use "<name-or-project-id>"`, `rook explore . --yes`, `rook agent use "<agent-id>"` | Yes | No | `rook agent` exits `0` and prints a line that starts with `*` |
| 3 | `rook profile add "<name>" --from "<file>" --yes`, then `rook profile test "<profile-id>" --goal "<reply-only goal>"` | Yes | Yes | Exit code `0`. stdout has `verified`. On exit code `1`, ask before `rook profile fix`. |
| 4 | `rook generate --total 6 --yes --json`, then `rook scenarios list --json` | Yes | No | `"ok": true` and IDs in `written`, then `runnable` of 1 or more |
| 5 | `rook sync`, then `rook run --profile "<profile-id>" --only "<scenario-id>" --concurrency 1 --no-rca --yes --json > rook-run.json; run_code=$?` | Yes | Yes | `run_code` is `0`, `ok` is `true`, `halted` is `false`. `2` means a scenario got Fail. |
| 6 | `rook report "<run-id>" --json`, then `rook ui --local --no-open` | No | No | Exit code `0`. `report.totals.executed` is 1 or more. |
| 7 | None. The agent writes pipeline files. | No | No | A diff |

`explore`, `sync` and the `profile` commands print text, not JSON ([list](https://www.testmuai.com/support/docs/agent-assurance-command-reference/#which-commands-print-json)). Stricter pass or fail rules: the [CI gate](https://www.testmuai.com/support/docs/agent-assurance-ci-cd/#gate-on-completion-and-verdicts).

### 1. Check Readiness

```text
Use the rook skill. Inspect this repository and my Rook setup.
Confirm the loaded skill and its references, CLI version, authentication,
selected project and agent, profiles, and available credit balance.
Explain what is missing. Do not install or update software, change definitions,
invoke the target, or run paid Rook operations yet.
```

### 2. Select and Understand the Agent

```text
Use the rook skill to prepare testing for the refund agent in this repository.
Show the available projects and agents so I can choose; ask before creating one.
Reuse existing discovery if it is current. Otherwise propose a focused discovery
of the relevant source and wait for approval of its scope and Agent Assurance credit use.
Explain the discovered features, tools, write-capable calls, and coverage gaps.
Do not generate scenarios or invoke the target yet.
```

[Explore](https://www.testmuai.com/support/docs/rook-concepts/#glossary-explore) is the step where Rook reads your codebase to find agents and what they do. It spends [credits](https://www.testmuai.com/support/docs/rook-concepts/#glossary-credits).

**Read yourself:** the folders the agent wants to explore, and the feature list: `issue_refund` is a write.

### 3. Create or Repair a Profile from a Description

```text
Use the rook skill to prepare a staging profile for this agent.
Infer the invocation from its source and existing configuration, and ask me for
any missing endpoint, command, or MCP details instead of guessing.
Show the proposed profile, required environment-variable names, and hooks.
Explain prepare, open, execute, close, and collect; Rook owns judging.
Keep secret values out of chat, profiles, and committed files. Before creation, repair, or
testing, explain costs and possible target writes and wait for my approval.
After approval, validate with a reply-only goal and show the observed response.
```

A [profile](https://www.testmuai.com/support/docs/rook-concepts/#glossary-profile) tells Rook how to reach one agent in one environment. It does so through [hook](https://www.testmuai.com/support/docs/rook-concepts/#glossary-hook) scripts.

**Read yourself:** the hook script, before it runs. A reply-only goal, such as the status of order `10021`, lowers the risk but does not sandbox the target.

### 4. Generate and Review Scenarios

```text
Use the rook skill to cover this agent's refund limits and identity checks.
Propose a small functional and adversarial suite of at most six scenarios and
explain the Agent Assurance credit use.
Wait for my approval before generation. Then list the saved scenario IDs,
feature coverage, acceptance criteria, and any excluded or unrunnable cases.
Recommend one safe smoke scenario. Do not execute the suite yet.
```

A [scenario](https://www.testmuai.com/support/docs/rook-concepts/#glossary-scenario) is one test: the messages Rook sends, the goal, and the acceptance criteria that decide the result.

**Read yourself:** the acceptance criteria in each saved file.

If Rook asks for a migration: run `rook migrate` on your own machine, review the diff, commit.

### 5. Run Only the Reviewed Scope

```text
Use the rook skill to run the one smoke scenario I selected with the staging
profile and isolated test fixtures. Confirm its exact ID, hooks, tool grants,
possible target writes, and Agent Assurance credit use before asking for my approval.
I want a shared result: explain and sync the reviewed definitions before running.
After approval, run only that scenario and preserve the run ID and evidence,
including failures or partial results. Do not retry or run paid RCA automatically.
```

A [run](https://www.testmuai.com/support/docs/rook-concepts/#glossary-run) is one execution of chosen scenarios through one profile. RCA is Rook's explanation of why scenarios failed.

In the sample, `issue_refund` only changes data held in memory. On a real agent it moves money and cannot be undone, so point Rook at a test target.

**Read yourself:** the exact scenario ID and what it can write.

For a private rehearsal, replace the entire sentence beginning “I want a shared result” with “Keep this run local-only; do not sync or publish it.” The agent then adds `--local`.

### 6. Read Evidence and Open the Right UI {#review-the-actual-result}

```text
Use the rook skill to review the exact run ID from the operation we just ran,
not an older default report. Show completion state, planned/executed counts,
Pass, Fail, Unable to Verify, incomplete work, and reported credit spend.
For failures and verification gaps, cite criterion-level saved evidence.
Open the local Rook UI for this workspace, or give me its local address if you
cannot open a browser. If the run was uploaded, help me find that same run in
the hosted Web UI. Do not rerun tests or start paid analysis.
```

A [verdict](https://www.testmuai.com/support/docs/rook-concepts/#glossary-verdict) is Rook's answer for one criterion or one scenario. [Evidence](https://www.testmuai.com/support/docs/rook-concepts/#glossary-evidence) is the saved proof behind it.

**Read yourself:** the evidence for each verdict ([Results and evidence](https://www.testmuai.com/support/docs/agent-assurance-results-and-evidence/)). Hosted: open [Rook projects](https://rook.lambdatest.com/projects) and match the run ID.

### 7. Set Up CI

```text
Use the rook skill to turn this reviewed suite into a pipeline for my CI platform.
Keep discovery and generation out of the gate, preserve evidence, and show the
proposed files and secret names. Do not push, trigger, or deploy.
```

See [CI/CD](https://www.testmuai.com/support/docs/agent-assurance-ci-cd/).

## Check it worked

Ask for the run ID, or list `.testmuai/rook/projects/<project-id>/agents/<agent-id>/runs/`: each folder name is a run ID. Then run `rook report "<run-id>" --json`. **Expect:** exit code `0` and the counts the agent gave.

## Safety {#safety}

Your tool's approvals and Rook's [permission rules](https://www.testmuai.com/support/docs/rook-concepts/#glossary-permission-rule) are separate. The coding agent must ask before:

| Ask before | Why |
|---|---|
| Any stage marked Yes in the [stage table](#what-the-agent-runs), `rook ask`, and RCA | It spends credits or calls your real agent |
| `--yes` | It approves tool calls nobody reviewed |
| `rook sync` | It uploads your agent's description, scenarios and profiles |
| A retry, a resume, a switch to `--local`, an install or a code edit | Each changes what you agreed |

A prompt is **not a hard spending cap**. Your tool's model usage is billed apart from Rook credits. Keep secret values out of chat, the skill and committed files.

## More actions you can ask for {#guided-skill-actions}

Start each with “Use the rook skill to”. Replace each `<...>`.

| Action | Prompt to send | Check in the answer |
| --- | --- | --- |
| Refresh changed features | “inspect the changed refund code and propose a focused rediscovery. Refresh only stale scenarios after I approve the credit use. Show the definition diff; do not run tests.” | The definition diff |
| Broaden test coverage | “propose functional boundary tests and adversarial prompt-injection tests. Ask before paid generation.” | No `non_functional` scenarios: 0.1.30 cannot generate them |
| Curate the suite | “list scenarios, exclude `<scenario-id>` from future runs and re-include `<other-scenario-id>`. Keep both on disk; do not permanently delete anything.” | Which IDs changed |
| Choose a filtered run | “preview runnable adversarial scenarios tagged refunds. Wait for approval before running only that selection.” | Exact IDs and count |
| Manage target credentials | “name this profile's environment variables and check their masked values. Never reveal values in chat, logs, or committed files.” | No value shown |
| Connect MCP tools | “list configured and discovered MCP servers. Ask before trusting one or making tool calls.” | Origin and command ([MCP](https://www.testmuai.com/support/docs/agent-assurance-mcp/)) |
| Disconnect an MCP server | “show where this server is configured and which tests need it. After I confirm, disable it. Do not remove its configuration unless I explicitly request removal.” | Name and scope |
| Repair a broken connection | “inspect the saved profile response and hook records. Ask before a profile repair or a new reply-only test, because either can invoke the target.” | Diagnosis first |
| Resume interrupted work | “inspect run `<run-id>`. Explain what a resumed run would carry forward, repeat, or invoke. Wait for approval of writes and credits before resuming.” | A new run ID |
| Wait for delayed evidence | “plan a phased run that stops after prepare, open, execute, and close. Ask before execution. Later, propose collect and judge for that same run ID without rerunning the agent, and ask again.” | One run ID |
| Explain saved results | “read only the saved evidence for `<run-id>`. Do not start setup, a new test, or paid analysis.” | Evidence cited |
| Compare two runs | “compare saved verdicts for `<run-id-a>` and `<run-id-b>`. Do not rerun either suite.” | No flakiness rate claimed |
| Request root-cause analysis | “explain `<run-id>` from saved evidence first. Ask for separate approval before paid root-cause analysis. Do not retry tests or edit agent code.” | Verdict unchanged |
| Find the next step | “explain what is blocking progress. Ask before using Rook's paid question-answering operation. Do not execute a suggested command automatically.” | No unapproved `rook ask` |
| Prepare a support report | “diagnose this saved failure without rerunning it. Export logs locally for my review; do not upload them.” | Logs redacted |
| Review an update | “compare my installed Rook version with the public release. Ask before changing the installation.” | The skill version too |
| Add CI/CD | The prompt in [step 7](#7-set-up-ci) | The diff |

Source: the [public Rook skill](https://github.com/LambdaTest/rook/blob/main/skill-installer/skills/SKILL.md) and its [references](https://github.com/LambdaTest/rook/tree/main/skill-installer/skills/references).

## If it goes wrong {#if-it-goes-wrong}

| What you see | What to do |
|---|---|
| The skill is missing, or the wrong one loads | Check the `SKILL.md` name, its `references/` folder and the open workspace. Look for a second `rook` skill. |

Other messages: [Troubleshooting](https://www.testmuai.com/support/docs/agent-assurance-troubleshooting/).

## Changes by version

| Version | Change |
|---|---|
| 0.1.30 | `rook generate` with no terminal needs `--total`. |
| 0.1.29 | `rook run --local` replaced `--test`. |

Full history: [changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
