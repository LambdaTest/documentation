---
id: embody-setup-cli
title: "How to Set Up TestMu Embody With the Setup CLI"
sidebar_label: "Setup CLI"
description: "npx @testmuai/embody-skill is the same package for the skills only: it never changes MCP client settings, and npx @testmuai/embody-skill uninstall removes the skills."
keywords:
  - testmu embody
  - testmu embody setup cli
  - ai agent sandbox
  - embody mcp server
url: https://www.testmuai.com/support/docs/embody-setup-cli/
site_name: TestMu AI
slug: embody-setup-cli/
canonical: https://www.testmuai.com/support/docs/embody-setup-cli/
---

# How to Set Up TestMu Embody With the Setup CLI

Sets up TestMu Embody in your AI clients with one command.

```bash
npx @testmuai/embody               # set up, or update
npx @testmuai/embody uninstall     # remove what setup added
npx -y @testmuai/embody mcp        # a local stdio MCP server (see below)
```

`npx @testmuai/embody-skill` is the same package for the skills only: it never changes MCP client settings, and `npx @testmuai/embody-skill uninstall` removes the skills. Both are published together, with the same version.

## setup

---

1. Adds the hosted MCP server `https://embody-mcp.lambdatest.com/mcp`, named `embody`, to every client it finds:

   | Client | Found by | Where it goes |
   | --- | --- | --- |
   | Claude Code | the `claude` command | `claude mcp add --scope user --transport http embody <url>` |
   | Cursor | `~/.cursor` | `~/.cursor/mcp.json`, `mcpServers.embody.url` |
   | VS Code | the `code` command | `code --add-mcp` (user `mcp.json`, `servers.embody`) |
   | Codex CLI | `~/.codex` | `~/.codex/config.toml`, `[mcp_servers.embody]` |
   | Gemini CLI | `~/.gemini` | `~/.gemini/settings.json`, `mcpServers.embody.httpUrl` |

   Each client signs you in itself the first time it uses the server (Codex: run `codex mcp login embody`). Claude Desktop takes remote servers only as connectors, so setup prints the steps for it.
2. Installs the `embody` and `embody-browser` skills for Claude Code (`~/.claude/skills`) and for Codex CLI and Gemini CLI (`~/.agents/skills`, which both read).

It changes only the `embody` entry and the two skill folders. JSON files are merged, not replaced, and the first change keeps a copy as `<file>.embody-backup`. A file that is not plain JSON (with comments, for example) is left unchanged. Running setup again changes nothing.

It will not replace an `embody` entry that points to another URL, or a same-named skill folder it did not install (a folder counts as its own with a `.embody-skill` file, or with the skill's `name` and `author: TestMu AI` in its `SKILL.md` frontmatter, as the README's curl install leaves it). Add `--force` to replace or remove them.

Options: `--client=claude,cursor,vscode,codex,gemini` (only these), `--no-skills`, `--no-mcp`, `--dry-run`, `--force`.

## mcp

---

`npx -y @testmuai/embody mcp` is a stdio MCP server that forwards every message to the hosted server. Use it for a client that only starts local servers, or to use TestMu Embody with no account:

- With `LT_USERNAME` and `LT_ACCESS_KEY` set, it signs in with them.
- Without them, it starts the [free trial](https://github.com/LambdaTest/embody/blob/main/docs/free-trial.md) (60 minutes, 100 credits) and prints the link that keeps your work in an account. The token is kept in `~/.config/embody/trial-token` (mode 0600) and is never printed. `EMBODY_TRIAL=0` turns this off.

```json
{ "mcpServers": { "embody": { "command": "npx", "args": ["-y", "@testmuai/embody", "mcp"] } } }
```

## Releases

---

Every push to `main` that changes `cli/` or the bundled skills (`.agents/skills`) publishes the next patch version to npm with provenance and tags it `cli-v<version>` ([release workflow](https://github.com/LambdaTest/embody/blob/main/.github/workflows/release-cli.yml)). For a minor or major release, raise `version` in `cli/package.json`, or run the workflow by hand with a bump or an exact version. The skills' guide references are synced from the MCP server after each prod release, so they ship here too.

Requires Node.js 18 or higher. License: Apache-2.0.

:::note
**Coming with Runners.** The next release adds `npx @testmuai/embody runners`, the command line for TestMu Embody Runners, and raises the requirement to Node.js 22.18 or later. `setup` and `mcp` do not change. See the [Embody CLI Reference](/support/docs/embody-cli/).
:::
