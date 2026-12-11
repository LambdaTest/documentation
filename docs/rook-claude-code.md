---
id: rook-claude-code
title: Use Rook with Claude Code
sidebar_label: Claude Code
description: "Install the Rook skill for Claude Code with the npm installer, invoke it with /rook, and check that Claude Code loaded it."
toc_max_heading_level: 2
hide_title: false
slug: rook-claude-code/
---

import GithubSamplesCard from '@site/src/component/GithubSamplesCard';

# Use Rook with Claude Code

This page sets up Claude Code to run Rook for you on an agent like refund-desk. Rook still saves the evidence behind every verdict, and you read it.

| | |
|---|---|
| **Who this is for** | A tester who wants Claude Code to run Rook for them |
| **You will be able to** | Install the Rook skill for Claude Code, invoke it, and check that it loaded |
| **Before you start** | Claude Code is installed and signed in. Its account is separate from your Rook account. `rook --version` prints `0.1.30` in the shell Claude Code uses ([Install Rook](/support/docs/rook-installation/)). |
| **Needs** | Node.js 22 or newer and npm. Every step after step 1 needs the interactive terminal. |
| **Type** | CLI |
| **Applies to** | Rook 0.1.30 |
| **Skill text** | The latest npm release of `@testmuai/rook-skill`: `0.1.28` when this page was written. Its number does not track the Rook version. |
| **Spends credits** | No, on this page. The [shared workflow](/support/docs/rook-coding-agents/#test-your-agent-through-a-prompt) does. |
| **Calls your agent** | No, on this page. The shared workflow does. |

> **What this cannot tell you**
> - A listed skill shows that Claude Code found the files. It does not show that a Rook test ran.
> - Rook's docs do not claim a live end-to-end test in every Claude Code version. Your account policy and environment can differ.
> - There is no headless way on this page to confirm that Claude Code loaded the skill.
> - The `0.1.28` skill text does not mention `--total` or `rook migrate`. Send the [correction prompt](/support/docs/rook-coding-agents/#correct-the-skill) first. Where the skill disagrees with these docs, these docs win.

<GithubSamplesCard />

## What is the same in every tool

The prompts for each stage, what the coding agent must ask you first, and the shared fixes are the same in every tool. They live on [Use Rook with coding agents](/support/docs/rook-coding-agents/). This page holds only what differs in Claude Code.

## Steps

### 1. Install the skill

The [public Rook installer](https://github.com/LambdaTest/rook/tree/main/skill-installer) has a target for Claude Code. It installs the skill, not the Rook program. This writes `~/.claude/skills/rook/` in your home directory.

```bash
npx @testmuai/rook-skill@latest install --agent claude-code
```

**Expect:** exit code `0`. stdout: one line that starts with `Installed v` and names `claude-code`.

### 2. Start Claude Code

Start a new session from your agent repository. This step needs the interactive terminal.

```bash
claude
```

**Expect:** the Claude Code prompt opens.

### 3. Check the skill is listed

Type `/`.

**Expect:** `rook` is in the list. Select it.

### 4. Invoke Rook

Start your request with `/rook`.

```text
/rook Inspect this repository and my Rook setup.
Name the skill file you loaded. Do not invoke the target or run paid Rook operations yet.
```

**Expect:** a readiness summary that names `~/.claude/skills/rook/SKILL.md`. Later, do not accept “passed” with no run ID: only a run ID and the saved verdict files are evidence. The full prompts for all seven stages are in the [shared workflow](/support/docs/rook-coding-agents/#test-your-agent-through-a-prompt).

## Check it worked

The files are in place:

```bash
test -f ~/.claude/skills/rook/SKILL.md && test -d ~/.claude/skills/rook/references
```

**Expect:** exit code `0`.

Print the installed skill version:

```bash
cat ~/.claude/skills/rook/VERSION
```

**Expect:** exit code `0`. stdout: the version from step 1, `0.1.28` or newer.

In Claude Code, you should see `rook` in the list after you type `/`. If it is missing, ask “What skills are available?” and check the personal skill folder.

## What is different in Claude Code

| Fact | Value |
|---|---|
| Skill location | `~/.claude/skills/rook/` |
| Scope | Personal: your home directory, every repository |
| How to invoke | `/rook` at the start of the prompt |
| How it is found | Type `/` in a new session and select `rook` |
| Approvals | Claude Code's own approval settings still apply. Loading `/rook` does not approve shell commands, network access, target writes or credit spending. |
| Remote sessions | Not covered. A personal skill is not installed in a remote session automatically. |
| Update | `npx @testmuai/rook-skill@latest update --agent claude-code` |
| Remove | `npx @testmuai/rook-skill@latest uninstall --agent claude-code`. Do not run it as a setup step. |
| Edited skill files | The installer refuses to overwrite an edited or unowned skill. Save your changes first. |

If `rook` is not found, check `PATH` in the shell Claude Code uses. If the skill is missing, check the folder name and that `references/` sits next to `SKILL.md`. More: [shared fixes](/support/docs/rook-coding-agents/#if-it-goes-wrong).

## Next

[Test your agent through prompts](/support/docs/rook-coding-agents/#test-your-agent-through-a-prompt): the prompts for explore, profile, generate, run, results and CI.

Sources: the [public Rook skill](https://github.com/LambdaTest/rook/blob/main/skill-installer/skills/SKILL.md) and the [Claude Code skill documentation](https://code.claude.com/docs/en/skills).
