---
id: rook-cursor-cli
title: Use Rook with Cursor CLI
sidebar_label: Cursor CLI
description: "Copy the Rook skill into .cursor/skills/rook for Cursor CLI, start it with the agent command, and check which file it read."
toc_max_heading_level: 2
hide_title: false
slug: rook-cursor-cli/
---

import GithubSamplesCard from '@site/src/component/GithubSamplesCard';

# Use Rook with Cursor CLI

This page sets up Cursor CLI to run Rook for you on an agent like refund-desk. Rook still saves the evidence behind every verdict, and you read it.

| | |
|---|---|
| **Who this is for** | A tester who wants Cursor CLI to run Rook for them |
| **You will be able to** | Install the Rook skill for Cursor CLI, invoke it, and check that it loaded |
| **Before you start** | Cursor CLI is installed and signed in. Its account is separate from your Rook account. `rook --version` prints `0.1.30` in the shell Cursor CLI uses ([Install Rook](/support/docs/rook-installation/)). |
| **Needs** | Git, Bash and network access to GitHub. On Windows, use a shell such as WSL. Every step after step 1 needs the interactive terminal. |
| **Type** | CLI |
| **Applies to** | Rook 0.1.30 |
| **Skill text** | Pinned revision `439480f`, dated 2026-10-13, written for Rook 0.1.11 |
| **Spends credits** | No, on this page. The [shared workflow](/support/docs/rook-coding-agents/#test-your-agent-through-a-prompt) does. |
| **Calls your agent** | No, on this page. The shared workflow does. |

> **What this cannot tell you**
> - A listed skill shows that Cursor CLI found the files. It does not show that a Rook test ran.
> - Rook's docs do not claim a live end-to-end test in every Cursor CLI version. Your account policy and environment can differ.
> - There is no headless way on this page to confirm that Cursor CLI loaded the skill.
> - The pinned skill text was written for Rook 0.1.11. It uses `--test`, which is now `--local`, and does not mention `--total` or `rook migrate`. Where it disagrees with these docs, these docs win: see the [command reference](/support/docs/agent-assurance-command-reference/).

<GithubSamplesCard />

## What is the same in every tool

The prompts for each stage, what the coding agent must ask you first, and the shared fixes are the same in every tool. They live on [Use Rook with coding agents](/support/docs/rook-coding-agents/). This page holds only what differs in Cursor CLI.

## Steps

### 1. Install the skill

The npm installer cannot install for Cursor CLI: it is **not a named target of `@testmuai/rook-skill`**. You copy the unchanged skill folder from the [public Rook repository](https://github.com/LambdaTest/rook/tree/main/skill-installer/skills) yourself. Cursor CLI reads it through the Agent Skills format.

Run this from the root of your agent repository. It clones the public Rook repository into a temporary folder and writes `.cursor/skills/rook/`. It stops before cloning if that path exists.

```bash
(
  set -eu
  if test -e .cursor/skills/rook || test -L .cursor/skills/rook; then
    echo "An existing rook skill needs review; nothing was overwritten." >&2
    exit 1
  fi
  rook_skill_checkout=$(mktemp -d)
  # Download the public Rook repository, fetching file contents only when needed.
  git clone --filter=blob:none https://github.com/LambdaTest/rook.git "$rook_skill_checkout/rook"
  # Switch to the one pinned revision, without creating a branch.
  git -C "$rook_skill_checkout/rook" checkout --detach 439480f2ef3084fcbc0997a59a70f5f8adcd4ad8
  mkdir -p .cursor/skills
  cp -R "$rook_skill_checkout/rook/skill-installer/skills" .cursor/skills/rook
)
```

**Expect:** exit code `0`. File: `.cursor/skills/rook/SKILL.md`. If the path exists: exit code `1`. stderr: `An existing rook skill needs review; nothing was overwritten.`

The temporary clone holds public source only. Delete it after you have read the copied files. Read them before you commit them for your team.

### 2. Start Cursor CLI

Start a fresh Cursor CLI session from the repository. The program is named `agent`. This step needs the interactive terminal.

```bash
agent
```

**Expect:** the Cursor CLI prompt opens. If `agent` is not found, see the [Cursor CLI overview](https://cursor.com/docs/cli/overview).

### 3. Invoke Rook

Name the skill and its folder in your request.

```text
Use the rook skill from .cursor/skills/rook. Inspect this repository and my Rook setup.
Name the skill file you loaded. Do not invoke the target or run paid Rook operations yet.
```

**Expect:** a readiness summary that names `.cursor/skills/rook/SKILL.md`. Later, do not accept “passed” with no run ID: only a run ID and the saved verdict files are evidence. The full prompts for all seven stages are in the [shared workflow](/support/docs/rook-coding-agents/#test-your-agent-through-a-prompt).

## Check it worked

The files are in place:

```bash
test -f .cursor/skills/rook/SKILL.md && test -d .cursor/skills/rook/references
```

**Expect:** exit code `0`.

In Cursor CLI, the answer should show that it read `.cursor/skills/rook/SKILL.md` and can open the files in `references/`.

## What is different in Cursor CLI

| Fact | Value |
|---|---|
| Skill location | `.cursor/skills/rook/` |
| Scope | Project: this repository only |
| How to invoke | Name it in the prompt: “Use the rook skill from .cursor/skills/rook” |
| How it is found | Ask a fresh session to load `rook` |
| Launch command | `agent` |
| Shared folder | Cursor's editor Agent can use the same folder |
| Cloud Agent | Not covered. This page does not set one up or copy your local credentials to one. |
| npm installer | Not supported. It does not update or remove this copy. |
| Update | Review a newer public revision, back up the folder, and replace the whole folder in a reviewed change |
| Remove | Save any custom changes, then remove only this project's `.cursor/skills/rook` |

If `rook` is not found, check `PATH` in the shell Cursor CLI uses. If the skill is missing, check the folder name and that `references/` sits next to `SKILL.md`. More: [shared fixes](/support/docs/rook-coding-agents/#if-it-goes-wrong).

## Next

[Test your agent through prompts](/support/docs/rook-coding-agents/#test-your-agent-through-a-prompt): the prompts for explore, profile, generate, run, results and CI.

Sources: the [public Rook skill](https://github.com/LambdaTest/rook/blob/main/skill-installer/skills/SKILL.md) and the [Cursor CLI skill documentation](https://cursor.com/docs/skills).
