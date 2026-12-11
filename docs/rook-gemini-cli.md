---
id: rook-gemini-cli
title: Use Rook with Gemini CLI
sidebar_label: Gemini CLI
description: "Install the Rook skill for Gemini CLI with the npm installer, invoke it by name, and check which copy Gemini CLI loaded."
toc_max_heading_level: 2
hide_title: false
slug: rook-gemini-cli/
---

import GithubSamplesCard from '@site/src/component/GithubSamplesCard';

# Use Rook with Gemini CLI

This page sets up Gemini CLI to run Rook for you on an agent like refund-desk. Rook still saves the evidence behind every verdict, and you read it.

| | |
|---|---|
| **Who this is for** | A tester who wants Gemini CLI to run Rook for them |
| **You will be able to** | Install the Rook skill for Gemini CLI, invoke it, and check that it loaded |
| **Before you start** | Gemini CLI is installed and signed in. Its account is separate from your Rook account. `rook --version` prints `0.1.30` in the shell Gemini CLI uses ([Install Rook](/support/docs/rook-installation/)). |
| **Needs** | Node.js 22 or newer and npm. Every step after step 1 needs the interactive terminal. |
| **Type** | CLI |
| **Applies to** | Rook 0.1.30 |
| **Skill text** | The latest npm release of `@testmuai/rook-skill`: `0.1.28` when this page was written. Its number does not track the Rook version. |
| **Spends credits** | No, on this page. The [shared workflow](/support/docs/rook-coding-agents/#test-your-agent-through-a-prompt) does. |
| **Calls your agent** | No, on this page. The shared workflow does. |

> **What this cannot tell you**
> - A listed skill shows that Gemini CLI found the files. It does not show that a Rook test ran.
> - Rook's docs do not claim a live end-to-end test in every Gemini CLI version. Your account policy and environment can differ.
> - There is no headless way on this page to confirm that Gemini CLI loaded the skill.
> - The `0.1.28` skill text does not mention `--total` or `rook migrate`. Send the [correction prompt](/support/docs/rook-coding-agents/#correct-the-skill) first. Where the skill disagrees with these docs, these docs win.

<GithubSamplesCard />

## What is the same in every tool

The prompts for each stage, what the coding agent must ask you first, and the shared fixes are the same in every tool. They live on [Use Rook with coding agents](/support/docs/rook-coding-agents/). This page holds only what differs in Gemini CLI.

## Steps

### 1. Install the skill

The [public Rook installer](https://github.com/LambdaTest/rook/tree/main/skill-installer) has a target for Gemini CLI. It installs the skill, not the Rook program. This writes `~/.gemini/skills/rook/` in your home directory.

```bash
npx @testmuai/rook-skill@latest install --agent gemini-cli
```

**Expect:** exit code `0`. stdout: one line that starts with `Installed v` and names `gemini-cli`.

Gemini CLI can find a second copy. A `rook` skill in `.agents/skills` or `~/.agents/skills` wins over the `.gemini` copy at the same level. The installer's Codex target writes `~/.agents/skills/rook/`. List any other copies:

```bash
ls -d ~/.agents/skills/rook .agents/skills/rook 2>/dev/null || true
```

**Expect:** exit code `0`. stdout: nothing when the `.gemini` copy is the only one. A copy from the same installer run is identical to this one.

### 2. Start Gemini CLI

Start Gemini CLI from your agent repository. This step needs the interactive terminal.

```bash
gemini
```

**Expect:** the Gemini CLI prompt opens.

### 3. Check the skill is listed

Run `/skills list`.

**Expect:** `rook` is in the output. If it is missing, run `/skills reload`.

### 4. Invoke Rook

Name the skill in your request. Gemini CLI then asks to activate the skill. Read that request before you allow it to load the instructions and files.

```text
Use the rook skill. Inspect this repository and my Rook setup.
Name the skill file you loaded. Do not invoke the target or run paid Rook operations yet.
```

**Expect:** a readiness summary that names `~/.gemini/skills/rook/SKILL.md`. Later, do not accept “passed” with no run ID: only a run ID and the saved verdict files are evidence. The full prompts for all seven stages are in the [shared workflow](/support/docs/rook-coding-agents/#test-your-agent-through-a-prompt).

## Check it worked

The files are in place:

```bash
test -f ~/.gemini/skills/rook/SKILL.md && test -d ~/.gemini/skills/rook/references
```

**Expect:** exit code `0`.

Print the installed skill version:

```bash
cat ~/.gemini/skills/rook/VERSION
```

**Expect:** exit code `0`. stdout: the version from step 1, `0.1.28` or newer.

In Gemini CLI, you should see `rook` in the output of `/skills list`.

## What is different in Gemini CLI

| Fact | Value |
|---|---|
| Skill location | `~/.gemini/skills/rook/` |
| Scope | Personal: your home directory, every repository |
| How to invoke | Name it in the prompt: “Use the rook skill” |
| How it is found | `/skills list`, and `/skills reload` after a new install |
| Activation | Gemini CLI asks before it loads a skill's instructions and files |
| Two copies | See step 1. Do not keep copies that differ. |
| Update | `npx @testmuai/rook-skill@latest update --agent gemini-cli` |
| Remove | `npx @testmuai/rook-skill@latest uninstall --agent gemini-cli`. Do not run it as a setup step. |
| Edited skill files | The installer refuses to overwrite an edited or unowned skill. Save your changes first. |

If `rook` is not found, check `PATH` in the shell Gemini CLI uses. If the skill is missing, check the folder name and that `references/` sits next to `SKILL.md`. More: [shared fixes](/support/docs/rook-coding-agents/#if-it-goes-wrong).

## Next

[Test your agent through prompts](/support/docs/rook-coding-agents/#test-your-agent-through-a-prompt): the prompts for explore, profile, generate, run, results and CI.

Sources: the [public Rook skill](https://github.com/LambdaTest/rook/blob/main/skill-installer/skills/SKILL.md) and the [Gemini CLI skill documentation](https://geminicli.com/docs/cli/skills/).
