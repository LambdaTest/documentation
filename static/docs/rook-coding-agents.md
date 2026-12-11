# Use Rook with Coding Agents

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Rook shows you the evidence behind every verdict, and it tells you when it could not check something instead of guessing. This page lets a coding agent run Rook for you on an agent like refund-desk. You still read the evidence.

| | |
|---|---|
| **Who this is for** | A tester who wants a coding agent, such as Claude Code or Codex, to run Rook for them |
| **You will be able to** | Install the Rook skill and prompt your coding agent through each stage of a test |
| **Before you start** | `rook --version` prints `0.1.30` ([Install Rook](https://www.testmuai.com/support/docs/rook-installation/)). You own the agent and have a safe test environment. |
| **Needs** | A signed-in coding tool. Node.js 22 or newer and npm, or Git and Bash for a manual copy. |
| **Applies to** | Rook 0.1.30 |
| **Spends credits** | Yes, in steps 2 to 5 |
| **Calls your agent** | Yes, in steps 3 and 5. Rook does not undo what the agent does. Use a test target. |

> **What this cannot tell you**
> - The coding agent's summary is not evidence. Only a run ID and the saved verdict files are.
> - Exit code `0` does not prove a finished, passing run. A halted run can exit `0`.

| If you want to | Go to |
|---|---|
| Find your tool's page | [Which page for my tool?](#which-page-for-my-tool) |
| Install the skill | [Install the skill](#install-the-skill) |
| Copy the prompts | [Prompts](#test-your-agent-through-a-prompt) |

## What the skill is

The Rook skill is a folder of instructions: one `SKILL.md` file and a `references/` folder. It teaches a coding agent to run the same `rook` commands you would type. It comes from the [public Rook repository](https://github.com/LambdaTest/rook/tree/main/skill-installer/skills) only.

Example, literal: `SKILL.md` starts with

```yaml
name: rook
license: Apache-2.0
```

The skill is not the Rook program, an editor extension or a Rook MCP server. Install the [CLI](https://www.testmuai.com/support/docs/rook-installation/) separately. Updating Rook does not update the skill.

## Which page for my tool? {#which-page-for-my-tool}

Each tool page holds only what differs for that tool.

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

The npm installer `@testmuai/rook-skill` supports the first three tools only. For the other seven, you copy the same folder into the project.

## Install the skill {#install-the-skill}

For one tool, use the command on its page. This command installs for Claude Code, Codex and Gemini CLI at once, under your home directory.

```bash
npx @testmuai/rook-skill@latest
```

**Expect:** exit code `0`. stdout: three lines that start with `Installed v`, one per tool.

| Fact | Value |
|---|---|
| Update | `npx @testmuai/rook-skill@latest update` |
| Remove | `npx @testmuai/rook-skill@latest uninstall` |
| Edited or unowned skill folder | The installer stops. Move the folder first. |
| Windows | In PowerShell, finish [Rook's Windows setup](https://www.testmuai.com/support/docs/rook-installation/#windows) and type `npx.cmd`. The manual copy scripts need Bash: use WSL for the tool, the skill and Rook. |

## Check it worked

Run these in the shell your coding agent uses. Neither spends credits.

```bash
rook --version
```

**Expect:** exit code `0`. stdout: `0.1.30`.

Sign in by setting `LT_USERNAME` and `LT_ACCESS_KEY` as environment variables. Never put the access key on a command line or in chat.

```bash
rook whoami
```

**Expect:** exit code `0`. stdout: a line that starts with `signed in as`.

Then use your tool's page.

## Test Your Agent Through Prompts {#test-your-agent-through-a-prompt}

Type these requests in your coding assistant's chat, not in a terminal, in one conversation. Start the first prompt the way your tool's page shows.

The coding agent runs Rook with no terminal, so Rook never prompts. The agent adds `--yes`, which approves every tool call for one command, unreviewed. `--yes` does not override a saved deny rule. For narrower `--allow` rules, see [Permissions and safety](https://www.testmuai.com/support/docs/rook-permissions-and-safety/).

### 1. Check Readiness

```text
Use the rook skill. Inspect this repository and my Rook setup.
Confirm the loaded skill and its references, CLI version, authentication,
selected project and agent, profiles, and available credit balance.
Explain what is missing. Do not install or update software, change definitions,
invoke the target, or run paid Rook operations yet.
```

- **The agent runs:** `rook doctor`, `rook status --json`, `rook plan --json`. No credits, no agent call.
- **Expect:** a readiness summary, not a claim that tests ran. A `credits` value of `null` means unknown, not unlimited.

### 2. Select and Understand the Agent

```text
Use the rook skill to prepare testing for the refund agent in this repository.
Show the available projects and agents so I can choose; ask before creating one.
Reuse existing discovery if it is current. Otherwise propose a focused discovery
of the relevant source and wait for approval of its scope and Agent Assurance credit use.
Explain the discovered features, tools, write-capable calls, and coverage gaps.
Do not generate scenarios or invoke the target yet.
```

- **The agent runs:** `rook project use` or `rook project create`, `rook explore . --json`, `rook agent use`.
- **Needs your approval:** [explore](https://www.testmuai.com/support/docs/rook-concepts/#glossary-explore) is the step where Rook reads your codebase to find agents and what they do. It spends [credits](https://www.testmuai.com/support/docs/rook-concepts/#glossary-credits).
- **Expect:** a project ID, an agent ID and a feature list that names `issue_refund` as a call that writes.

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

- **The agent runs:** `rook profile add` or `rook profile fix`, then `rook profile test`.
- **Needs your approval:** all three call your real agent. `add` and `fix` also spend credits.
- **Expect:** an observed reply. A [profile](https://www.testmuai.com/support/docs/rook-concepts/#glossary-profile) tells Rook how to reach one agent in one environment ([Profiles and hooks](https://www.testmuai.com/support/docs/rook-profiles-and-hooks/)).

A reply-only goal, such as the status of order `10021`, lowers the risk but does not sandbox the target.

### 4. Generate and Review Scenarios

```text
Use the rook skill to cover this agent's refund limits and identity checks.
Propose a small functional and adversarial suite of at most six scenarios and
explain the Agent Assurance credit use.
Wait for my approval before generation. Then list the saved scenario IDs,
feature coverage, acceptance criteria, and any excluded or unrunnable cases.
Recommend one safe smoke scenario. Do not execute the suite yet.
```

- **The agent runs:** `rook generate --total 6 --json`, then `rook scenarios list --json`.
- **Needs your approval:** generating spends credits. No agent call.
- **Expect:** saved [scenario](https://www.testmuai.com/support/docs/rook-concepts/#glossary-scenario) IDs.

Give the number. With no terminal, `rook generate` needs `--total`, the most scenarios it may write. If Rook asks for `rook migrate`, approve it alone: it converts scenario files and spends nothing.

### 5. Run Only the Reviewed Scope

```text
Use the rook skill to run the one smoke scenario I selected with the staging
profile and isolated test fixtures. Confirm its exact ID, hooks, tool grants,
possible target writes, and Agent Assurance credit use before asking for my approval.
I want a shared result: explain and sync the reviewed definitions before running.
After approval, run only that scenario and preserve the run ID and evidence,
including failures or partial results. Do not retry or run paid RCA automatically.
```

- **The agent runs:** `rook sync`, then `rook run` with `--only`, `--profile`, `--no-rca` and `--json`.
- **Needs your approval:** a [run](https://www.testmuai.com/support/docs/rook-concepts/#glossary-run) is one execution of chosen scenarios through one profile. It calls the real agent and spends credits.

In the sample, `issue_refund` only changes data held in memory. On a real agent it moves money and cannot be undone, so point Rook at a test target.

- **Expect:** a run ID. Exit code `2` means a scenario got Fail.

For a private rehearsal, replace the entire sentence beginning “I want a shared result” with “Keep this run local-only; do not sync or publish it.” The agent then adds `--local`, and the run stays off the hosted timeline.

### 6. Read Evidence and Open the Right UI {#review-the-actual-result}

```text
Use the rook skill to review the exact run ID from the operation we just ran,
not an older default report. Show completion state, planned/executed counts,
Pass, Fail, Unable to Verify, incomplete work, and reported credit spend.
For failures and verification gaps, cite criterion-level saved evidence.
Open the local Rook UI for this workspace, or give me its local address if you
cannot open a browser. If the run was uploaded, help me find that same run in
the hosted UI. Do not rerun tests or start paid analysis.
```

- **The agent runs:** `rook report` with the run ID and `--json`, then `rook ui --local --no-open`. No credits, no agent call.
- **Expect:** the run ID, where the [evidence](https://www.testmuai.com/support/docs/rook-concepts/#glossary-evidence) is saved, and each [verdict](https://www.testmuai.com/support/docs/rook-concepts/#glossary-verdict) ([Results and evidence](https://www.testmuai.com/support/docs/agent-assurance-results-and-evidence/)).
- **Hosted:** open [Rook projects](https://rook.lambdatest.com/projects) and match the run ID. A local-only run is absent.

### 7. Set Up CI

```text
Use the rook skill to turn this reviewed suite into a pipeline for my CI platform.
Keep discovery and generation out of the gate, preserve evidence, and show the
proposed files and secret names. Do not push, trigger, or deploy.
```

- **Expect:** a diff to review ([CI/CD](https://www.testmuai.com/support/docs/agent-assurance-ci-cd/)).

## Safety {#safety}

Your tool's approvals and Rook's [permission rules](https://www.testmuai.com/support/docs/rook-concepts/#glossary-permission-rule) are separate. Tell the coding agent to ask before:

| Ask before | Why |
|---|---|
| `rook explore`, `rook generate`, `rook profile add`, `rook profile fix`, `rook ask`, RCA | Each spends credits |
| `rook profile add`, `rook profile fix`, `rook profile test`, `rook run` | Each calls your real agent |
| `--yes` | It approves tool calls nobody reviewed |
| `rook sync` | It uploads your agent's description, scenarios and profiles |
| A retry, a resume, a switch to `--local`, an install or a code edit | Each changes what you agreed |

A prompt is **not a hard spending cap**. Your tool's model usage is billed apart from Rook credits. Keep secret values out of chat, the skill and committed files.

## More actions you can ask for {#guided-skill-actions}

Start each with “Use the rook skill to”. Replace each `<...>` with a saved ID.

| Action | Prompt to send | Check |
| --- | --- | --- |
| Refresh changed features | “inspect the changed refund code and propose a focused rediscovery. Refresh only stale scenarios after I approve the credits.” | The definition diff |
| Broaden test coverage | “propose functional boundary and integration tests, and adversarial prompt-injection or PII-leakage tests. Ask before paid generation.” | Rook 0.1.30 cannot generate `non_functional` scenarios |
| Curate the suite | “list scenarios, exclude `<scenario-id>` from future runs and re-include `<other-scenario-id>`. Do not delete anything.” | Which IDs changed |
| Choose a filtered run | “preview runnable adversarial scenarios tagged refunds. Wait for approval before running only that selection.” | Exact IDs and count |
| Manage target credentials | “name this profile's environment variables and check their masked values. Never reveal values in chat, logs, or committed files.” | No value shown |
| Connect MCP tools | “list configured and discovered MCP servers. Ask before trusting one or making tool calls.” | The server's origin and command ([MCP](https://www.testmuai.com/support/docs/agent-assurance-mcp/)) |
| Disconnect an MCP server | “show where this server is configured and which tests need it. After I confirm, disable it, not remove it.” | Name and scope |
| Repair a broken connection | “inspect the saved profile response and hook records. Ask before a profile repair or a new reply-only test.” | Both call the target |
| Resume interrupted work | “inspect run `<run-id>`. Explain what a resumed run would carry forward, repeat, or invoke. Wait for approval.” | A new run ID |
| Wait for delayed evidence | “plan a phased run that stops after prepare, open, execute, and close. Later, propose collect and judge for that same run ID.” | Judging spends credits |
| Explain saved results | “read only the saved evidence for `<run-id>`. Do not start setup, a new test, or paid analysis.” | Each verdict cites evidence |
| Compare two runs | “compare saved verdicts for `<run-id-a>` and `<run-id-b>`. Do not rerun either suite.” | Two differing runs give no flakiness rate |
| Request root-cause analysis | “explain `<run-id>` from saved evidence first. Ask for separate approval before paid root-cause analysis.” | The original verdict is kept |
| Find the next step | “explain what is blocking progress. Ask before using Rook's paid question-answering operation.” | `rook ask` spends credits |
| Prepare a support report | “diagnose this saved failure without rerunning it. Export logs locally for my review; do not upload them.” | Redact logs before sharing |
| Review an update | “compare my installed Rook version with the public release. Ask before changing the installation.” | The skill version too |
| Add CI/CD | The prompt in [step 7](#7-set-up-ci) | The diff and the verdict policy |

Source: the [public Rook skill](https://github.com/LambdaTest/rook/blob/main/skill-installer/skills/SKILL.md) and its [references](https://github.com/LambdaTest/rook/tree/main/skill-installer/skills/references).

## If it goes wrong

| What you see | What to do |
|---|---|
| The skill is missing, or the wrong one loads | Check the `SKILL.md` name, its `references/` folder and the open workspace. Look for a second `rook` skill. |
| `rook` is not found | Check `PATH` in the shell the coding agent uses |
| “Passed” with no run ID | Ask for the run ID and the saved verdict |

Rook's own messages: [Troubleshooting](https://www.testmuai.com/support/docs/agent-assurance-troubleshooting/).

## Changes by version

| Version | Change |
|---|---|
| 0.1.30 | `rook generate` with no terminal needs `--total`. |
| 0.1.29 | `rook run --local` replaced `--test`. |

Full history: [changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
