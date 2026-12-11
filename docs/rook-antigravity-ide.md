---
id: rook-antigravity-ide
title: Use Rook with Antigravity IDE
sidebar_label: Antigravity IDE
description: "Copy the Rook skill into .agents/skills/rook for Antigravity IDE, invoke it by name in the agent side panel, and check it under Customizations."
toc_max_heading_level: 2
hide_title: false
slug: rook-antigravity-ide/
---

import GithubSamplesCard from '@site/src/component/GithubSamplesCard';

# Use Rook with Antigravity IDE

This page sets up Antigravity IDE to run Rook for you on an agent like refund-desk. Rook still saves the evidence behind every verdict, and you read it.

| | |
|---|---|
| **Who this is for** | A tester who wants Antigravity IDE to run Rook for them |
| **You will be able to** | Install the Rook skill for Antigravity IDE, invoke it, and check that it loaded |
| **Before you start** | Antigravity IDE is installed from [Google's download page](https://antigravity.google/download) and signed in. The agent repository is open as the workspace. `rook --version` prints `0.1.30` in the shell the IDE agent uses ([Install Rook](/support/docs/rook-installation/)). |
| **Needs** | Git, Bash and network access to GitHub. On Windows, use a shell such as WSL. Every step after step 1 needs the editor window. |
| **Type** | IDE. For the terminal client `agy`, use [Antigravity CLI](/support/docs/rook-antigravity-cli/). |
| **Applies to** | Rook 0.1.30 |
| **Skill text** | Pinned revision `439480f`, dated 2026-10-13, written for Rook 0.1.11 |
| **Spends credits** | No, on this page. The [shared workflow](/support/docs/rook-coding-agents/#test-your-agent-through-a-prompt) does. |
| **Calls your agent** | No, on this page. The shared workflow does. |

> **What this cannot tell you**
> - A listed skill shows that the IDE agent found the files. It does not show that a Rook test ran.
> - Rook's docs do not claim a live end-to-end test inside Antigravity IDE. Your client, account policy and workspace can differ.
> - There is no headless way on this page to confirm that the IDE agent loaded the skill.
> - The pinned skill text was written for Rook 0.1.11. It uses `--test`, which is now `--local`, and does not mention `--total` or `rook migrate`. Where it disagrees with these docs, these docs win: see the [command reference](/support/docs/agent-assurance-command-reference/).

<GithubSamplesCard />

## What is the same in every tool

The prompts for each stage, what the coding agent must ask you first, and the shared fixes are the same in every tool. They live on [Use Rook with coding agents](/support/docs/rook-coding-agents/). This page holds only what differs in Antigravity IDE.

## Steps

### 1. Install the skill

Antigravity is **not a named target of `@testmuai/rook-skill`**. You copy the complete [public Rook skill folder](https://github.com/LambdaTest/rook/tree/main/skill-installer/skills) into the workspace. Do not use the installer's Gemini CLI target for Antigravity.

Run this from the root of your agent repository, in the integrated terminal. It clones the public Rook repository into a temporary folder and writes `.agents/skills/rook/`. It stops before cloning if that path exists.

```bash
(
  set -eu
  if test -e .agents/skills/rook || test -L .agents/skills/rook; then
    echo "An existing rook skill needs review; nothing was overwritten." >&2
    exit 1
  fi
  rook_skill_checkout=$(mktemp -d)
  # Download the public Rook repository, fetching file contents only when needed.
  git clone --filter=blob:none https://github.com/LambdaTest/rook.git "$rook_skill_checkout/rook"
  # Switch to the one pinned revision, without creating a branch.
  git -C "$rook_skill_checkout/rook" checkout --detach 439480f2ef3084fcbc0997a59a70f5f8adcd4ad8
  mkdir -p .agents/skills
  cp -R "$rook_skill_checkout/rook/skill-installer/skills" .agents/skills/rook
)
```

**Expect:** exit code `0`. File: `.agents/skills/rook/SKILL.md`. If the path exists: exit code `1`. stderr: `An existing rook skill needs review; nothing was overwritten.`

The temporary clone holds public source only. Delete it after you have read the copied files. Read them before you commit them for your team. If you already copied the folder with the Antigravity CLI page, check that copy and skip this step.

### 2. Open the agent side panel

Open a new conversation in the [agent side panel](https://antigravity.google/docs/ide/agent-side-panel/). This step needs the editor window.

**Expect:** an empty conversation is open.

### 3. Check the skill is listed

Open the **Customizations** menu in the side panel.

**Expect:** `rook` is among the active skills. If you copied the folder during a session, reopen the workspace and start a new conversation.

### 4. Invoke Rook

Name the skill and its folder in your request. The CLI's `/skills` commands are not for the IDE terminal.

```text
Use the rook skill from .agents/skills/rook. Inspect this repository and my Rook setup.
Name the skill file you loaded. Do not invoke the target or run paid Rook operations yet.
```

**Expect:** a readiness summary that names `.agents/skills/rook/SKILL.md`. Later, do not accept “passed” with no run ID: only a run ID and the saved verdict files are evidence. The full prompts for all seven stages are in the [shared workflow](/support/docs/rook-coding-agents/#test-your-agent-through-a-prompt).

## Check it worked

The files are in place:

```bash
test -f .agents/skills/rook/SKILL.md && test -d .agents/skills/rook/references
```

**Expect:** exit code `0`.

In Antigravity IDE, you should see `rook` under **Customizations**, and the answer should name `.agents/skills/rook/SKILL.md`. A generated plan or an IDE artifact is not proof that a Rook test ran.

## What is different in Antigravity IDE

| Fact | Value |
|---|---|
| Skill location | `.agents/skills/rook/` |
| Scope | Workspace: this repository only. Antigravity CLI and other compatible tools can share it. |
| How to invoke | Name it in the prompt: “Use the rook skill from .agents/skills/rook” |
| How it is found | The **Customizations** menu in the agent side panel |
| Folder name | Google's [skill documentation](https://antigravity.google/docs/skills#antigravity-ide-skill-locations) gives `.agents/skills` for project skills. The older `.agent/skills` still works. Keep one copy, at the current path. |
| Which product | The standalone IDE only. Google documents Antigravity 2.0 and IDE extensions separately, and directs enterprise customers to Antigravity 2.0 or the CLI ([IDE overview](https://antigravity.google/docs/ide/overview/)). |
| Approvals | Keep command review on |
| npm installer | Not supported. It does not update or remove this copy. |
| Update | Review a newer public revision, back up the folder, and replace the whole folder in a reviewed change |
| Remove | Save any custom changes, then remove only this project's `.agents/skills/rook`. The CLI and other tools may use it too. |

## If it goes wrong

| What you see | What to do |
|---|---|
| `rook` is not among the active skills | Check the open workspace, `.agents/skills/rook/SKILL.md` and the **Customizations** menu. Start a new conversation. |
| The IDE cannot find Rook | Check `PATH` and sign-in in the integrated terminal. WSL or a remote workspace needs its own Rook install and credentials. |

Shared fixes: [Use Rook with coding agents](/support/docs/rook-coding-agents/#if-it-goes-wrong).

## Next

[Test your agent through prompts](/support/docs/rook-coding-agents/#test-your-agent-through-a-prompt): the prompts for explore, profile, generate, run, results and CI.

Sources: the [public Rook skill](https://github.com/LambdaTest/rook/blob/main/skill-installer/skills/SKILL.md) and Google's [Agent Skills documentation](https://antigravity.google/docs/skills).
