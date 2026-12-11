---
id: rook-antigravity-cli
title: Use Rook with Antigravity CLI
sidebar_label: Antigravity CLI
description: "Copy the Rook skill into .agents/skills/rook for Antigravity CLI, invoke it with /rook in agy, and check it with /skills."
toc_max_heading_level: 2
hide_title: false
slug: rook-antigravity-cli/
---

import GithubSamplesCard from '@site/src/component/GithubSamplesCard';

# Use Rook with Antigravity CLI

This page sets up Antigravity CLI to run Rook for you on an agent like refund-desk. Rook still saves the evidence behind every verdict, and you read it.

| | |
|---|---|
| **Who this is for** | A tester who wants Antigravity CLI to run Rook for them |
| **You will be able to** | Install the Rook skill for Antigravity CLI, invoke it, and check that it loaded |
| **Before you start** | Antigravity CLI is installed and signed in ([Google's guide](https://antigravity.google/docs/cli/install/)): `agy --version` and `agy --help` work. Its account is separate from your Rook account. `rook --version` prints `0.1.30` in the shell Antigravity uses ([Install Rook](/support/docs/rook-installation/)). |
| **Needs** | Git, Bash and network access to GitHub. On Windows, use a shell such as WSL. Every step after step 1 needs the interactive terminal. |
| **Type** | CLI. For the editor, use [Antigravity IDE](/support/docs/rook-antigravity-ide/). |
| **Applies to** | Rook 0.1.30 |
| **Skill text** | Pinned revision `439480f`, dated 2026-10-13, written for Rook 0.1.11 |
| **Spends credits** | No, on this page. The [shared workflow](/support/docs/rook-coding-agents/#test-your-agent-through-a-prompt) does. |
| **Calls your agent** | No, on this page. The shared workflow does. |

> **What this cannot tell you**
> - A listed skill shows that Antigravity found the files. It does not show that a Rook test ran.
> - Only the version and help commands of `agy` 1.1.2 were checked. That is not a minimum version or a live end-to-end test: these steps are untested end to end.
> - There is no headless way on this page to confirm that Antigravity loaded the skill.
> - The pinned skill text was written for Rook 0.1.11. It uses `--test`, which is now `--local`, and does not mention `--total` or `rook migrate`. Where it disagrees with these docs, these docs win: see the [command reference](/support/docs/agent-assurance-command-reference/).

<GithubSamplesCard />

## What is the same in every tool

The prompts for each stage, what the coding agent must ask you first, and the shared fixes are the same in every tool. They live on [Use Rook with coding agents](/support/docs/rook-coding-agents/). This page holds only what differs in Antigravity CLI.

## Steps

### 1. Install the skill

Antigravity is **not a named target of `@testmuai/rook-skill`**. You copy the complete [public Rook skill folder](https://github.com/LambdaTest/rook/tree/main/skill-installer/skills) into the project. The installer's `--agent gemini-cli` option installs for Gemini CLI, not Antigravity.

Run this from the root of your agent repository. It clones the public Rook repository into a temporary folder and writes `.agents/skills/rook/`. It stops before cloning if that path exists.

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

The temporary clone holds public source only. Delete it after you have read the copied files. Read them before you commit them for your team. If you already copied the folder with the Antigravity IDE page, check that copy and skip this step.

### 2. Start Antigravity CLI

Start Antigravity from the repository root. This step needs the interactive terminal.

```bash
agy
```

**Expect:** the Antigravity prompt opens.

### 3. Check the skill is listed

Inside the prompt, enter `/skills`.

**Expect:** `rook` is in the list. If you added the skill while a session was open, start a fresh session.

### 4. Invoke Rook

Antigravity shows skills as slash commands, so start your request with `/rook`. `/skills` and `/rook` are Antigravity prompt commands, not shell commands.

```text
/rook Inspect this repository and my Rook setup.
Name the skill file you loaded. Do not invoke the target or run paid Rook operations yet.
```

**Expect:** a readiness summary that names `.agents/skills/rook/SKILL.md`. Later, do not accept “passed” with no run ID: only a run ID and the saved verdict files are evidence. The full prompts for all seven stages are in the [shared workflow](/support/docs/rook-coding-agents/#test-your-agent-through-a-prompt).

## Check it worked

The files are in place:

```bash
test -f .agents/skills/rook/SKILL.md && test -d .agents/skills/rook/references
```

**Expect:** exit code `0`.

In Antigravity CLI, you should see `rook` in the `/skills` list, and the answer should name `.agents/skills/rook/SKILL.md`.

## What is different in Antigravity CLI

| Fact | Value |
|---|---|
| Skill location | `.agents/skills/rook/` |
| Scope | Project: this repository only. Antigravity IDE and other compatible tools can share it. |
| How to invoke | `/rook` at the start of the prompt |
| How it is found | Enter `/skills` inside `agy` ([CLI reference](https://antigravity.google/docs/cli/reference/), [skill locations](https://antigravity.google/docs/skills#cli-skill-locations)) |
| Approvals | Keep Antigravity's command review on. Do not use `--dangerously-skip-permissions` for this. |
| npm installer | Not supported. It does not update or remove this copy. |
| Update | Review a newer public revision, back up the folder, and replace the whole folder in a reviewed change |
| Remove | Save any custom changes, then remove only this project's `.agents/skills/rook`. Other tools may use it too. |

## If it goes wrong

| What you see | What to do |
|---|---|
| `agy` is not found | Follow Google's CLI install guide and reopen the terminal. Installing the IDE alone does not install the CLI. |
| `/skills` does not list `rook` | Start `agy` in the repository that holds `.agents/skills/rook/SKILL.md`, in a fresh session. Check for duplicate copies. |
| You installed with `--agent gemini-cli` | That target is for Gemini CLI. Use the copy script on this page. |
| Rook works in another terminal but not through Antigravity | Check `PATH`, the working directory and access in Antigravity's command environment |
| Sign-in, sandbox or network failure | Check Rook sign-in in that environment. Allow only the access the approved step needs. |

Shared fixes: [Use Rook with coding agents](/support/docs/rook-coding-agents/#if-it-goes-wrong).

## Next

[Test your agent through prompts](/support/docs/rook-coding-agents/#test-your-agent-through-a-prompt): the prompts for explore, profile, generate, run, results and CI.

Sources: the [public Rook skill](https://github.com/LambdaTest/rook/blob/main/skill-installer/skills/SKILL.md) and Google's [Antigravity CLI overview](https://antigravity.google/docs/cli/overview/) and [Agent Skills documentation](https://antigravity.google/docs/skills).
