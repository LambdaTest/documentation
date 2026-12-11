---
id: rook-codex
title: Use Rook with Codex CLI
sidebar_label: Codex CLI
description: "Install the Rook skill for Codex CLI with the npm installer, invoke it with $rook, and check that Codex loaded it."
toc_max_heading_level: 2
hide_title: false
slug: rook-codex/
---

import GithubSamplesCard from '@site/src/component/GithubSamplesCard';

# Use Rook with Codex CLI

This page sets up Codex CLI to run Rook for you on an agent like refund-desk. Rook still saves the evidence behind every verdict, and you read it.

| | |
|---|---|
| **Who this is for** | A tester who wants Codex CLI to run Rook for them |
| **You will be able to** | Install the Rook skill for Codex CLI, invoke it, and check that it loaded |
| **Before you start** | Codex CLI is installed and signed in. Its account is separate from your Rook account. `rook --version` prints `0.1.30` in the shell Codex uses ([Install Rook](/support/docs/rook-installation/)). |
| **Needs** | Node.js 22 or newer and npm. Every step after step 1 needs the interactive terminal. |
| **Type** | CLI |
| **Applies to** | Rook 0.1.30 |
| **Skill text** | The latest npm release of `@testmuai/rook-skill`: `0.1.28` when this page was written. Its number does not track the Rook version. |
| **Spends credits** | No, on this page. The [shared workflow](/support/docs/rook-coding-agents/#test-your-agent-through-a-prompt) does. |
| **Calls your agent** | No, on this page. The shared workflow does. |

> **What this cannot tell you**
> - A listed skill shows that Codex found the files. It does not show that a Rook test ran.
> - Rook's docs do not claim a live end-to-end test in every Codex version. Your account policy and environment can differ.
> - There is no headless way on this page to confirm that Codex loaded the skill.
> - The `0.1.28` skill text does not mention `--total` or `rook migrate`. Send the [correction prompt](/support/docs/rook-coding-agents/#correct-the-skill) first. Where the skill disagrees with these docs, these docs win.

<GithubSamplesCard />

## What is the same in every tool

The prompts for each stage, what the coding agent must ask you first, and the shared fixes are the same in every tool. They live on [Use Rook with coding agents](/support/docs/rook-coding-agents/). This page holds only what differs in Codex CLI.

## Steps

### 1. Install the skill

The [public Rook installer](https://github.com/LambdaTest/rook/tree/main/skill-installer) has a target for Codex CLI. It installs the skill, not the Rook program. This writes `~/.agents/skills/rook/` in your home directory.

```bash
npx @testmuai/rook-skill@latest install --agent codex
```

**Expect:** exit code `0`. stdout: one line that starts with `Installed v` and names `codex`.

### 2. Start Codex

Start Codex from your agent repository. This step needs the interactive terminal.

```bash
codex
```

**Expect:** the Codex prompt opens.

### 3. Check the skill is listed

Run `/skills`.

**Expect:** `rook` is in the list. Restart Codex if a newly installed skill is not visible.

### 4. Invoke Rook

Type `$rook` at the start of the prompt, or pick `rook` from `/skills`.

```text
$rook Inspect this repository and my Rook setup.
Name the skill file you loaded. Do not invoke the target or run paid Rook operations yet.
```

**Expect:** a readiness summary that names `~/.agents/skills/rook/SKILL.md`. Later, do not accept “passed” with no run ID: only a run ID and the saved verdict files are evidence. The full prompts for all seven stages are in the [shared workflow](/support/docs/rook-coding-agents/#test-your-agent-through-a-prompt).

## Check it worked

The files are in place:

```bash
test -f ~/.agents/skills/rook/SKILL.md && test -d ~/.agents/skills/rook/references
```

**Expect:** exit code `0`.

Print the installed skill version:

```bash
cat ~/.agents/skills/rook/VERSION
```

**Expect:** exit code `0`. stdout: the version from step 1, `0.1.28` or newer.

In Codex, you should see `rook` in the `/skills` list. Restart Codex if a newly installed skill is not visible.

## What is different in Codex CLI

| Fact | Value |
|---|---|
| Skill location | `~/.agents/skills/rook/` |
| Scope | Personal: your home directory, every repository |
| How to invoke | `$rook` in the prompt, or `/skills` then select `rook` |
| How it is found | Run `/skills` in Codex |
| Sandbox and approvals | Codex's sandbox and approval policy stay in control of commands. If a network request or target command is blocked, fix that one restriction. Do not turn the sandbox off to make a test pass. |
| Remote environments | Install the skill and Rook inside the remote environment if Codex runs commands there |
| Update | `npx @testmuai/rook-skill@latest update --agent codex` |
| Remove | `npx @testmuai/rook-skill@latest uninstall --agent codex`. Do not run it as a setup step. |
| Edited skill files | The installer refuses to overwrite an edited or unowned skill. Save your changes first. |

If `rook` is not found, check `PATH` in the shell Codex uses. If the skill is missing, check the folder name and that `references/` sits next to `SKILL.md`. More: [shared fixes](/support/docs/rook-coding-agents/#if-it-goes-wrong).

## Next

[Test your agent through prompts](/support/docs/rook-coding-agents/#test-your-agent-through-a-prompt): the prompts for explore, profile, generate, run, results and CI.

Sources: the [public Rook skill](https://github.com/LambdaTest/rook/blob/main/skill-installer/skills/SKILL.md) and the [Codex CLI skill documentation](https://learn.chatgpt.com/docs/build-skills).
