---
id: embody-client-setup
title: How to Connect Your Coding Agent to TestMu Embody
sidebar_label: Client Setup
description: Add the TestMu Embody remote MCP server to Claude Code, Cursor, VS Code, Codex or Claude Desktop, or use mcp-remote, then sign in, also in CI.
keywords:
  - testmu embody client setup
  - testmu embody
  - embody mcp server
  - connect coding agent to embody
  - claude code mcp add
  - cursor mcp.json
  - vscode mcp.json
  - mcp-remote
  - streamable http mcp server
url: https://www.testmuai.com/support/docs/embody-client-setup/
site_name: TestMu AI
slug: embody-client-setup/
canonical: https://www.testmuai.com/support/docs/embody-client-setup/
---

# How to Connect Your Coding Agent to TestMu Embody

To connect your coding agent to TestMu Embody, add the remote MCP server `embody` at `https://embody-mcp.lambdatest.com/mcp` to your client's MCP settings, then sign in with your TestMu AI account in the browser.

Every client uses the same URL as a remote MCP server named `embody` over Streamable HTTP. Prefer the direct URL, and use the `mcp-remote` fallback only for a client that cannot connect to a remote HTTP server. This is not the TestMu AI MCP server for test data (`mcp.lambdatest.com`). For a first session after connecting, see [How to start your first TestMu Embody session](/support/docs/embody-quickstart/).

```text
https://embody-mcp.lambdatest.com/mcp
```

## One-Command Setup

---

With Node.js 18 or later, one command adds the server to every client it finds (Claude Code, Cursor, VS Code, Codex CLI and Gemini CLI) and installs the `embody` and `embody-browser` skills:

```bash
npx @testmuai/embody
```

It changes only the `embody` entry and keeps a backup of each file it edits. `--dry-run` shows the changes first, and `npx @testmuai/embody uninstall` removes what it added. Each client then signs in on first use. To set up one client by hand, use its section below.

## Claude Code

---

```bash
claude mcp add --transport http embody https://embody-mcp.lambdatest.com/mcp
```

Then, in Claude Code, run `/mcp`, pick `embody` and choose Authenticate.

## Cursor

---

Add to `.cursor/mcp.json` in your project, or to `~/.cursor/mcp.json` for every project:

```json
{
  "mcpServers": {
    "embody": { "url": "https://embody-mcp.lambdatest.com/mcp" }
  }
}
```

## VS Code and GitHub Copilot

---

Add to `.vscode/mcp.json`:

```json
{
  "servers": {
    "embody": { "type": "http", "url": "https://embody-mcp.lambdatest.com/mcp" }
  }
}
```

## Codex CLI

---

```bash
codex mcp add embody --url https://embody-mcp.lambdatest.com/mcp
codex mcp login embody
```

Or add the server to `~/.codex/config.toml`:

```toml
[mcp_servers.embody]
url = "https://embody-mcp.lambdatest.com/mcp"
```

## Claude Desktop and Claude.ai

---

1. Open Settings, then Connectors, then Add custom connector.
2. Set the name to `TestMu Embody` and the URL to `https://embody-mcp.lambdatest.com/mcp`.
3. Save, then sign in with your TestMu AI account when asked.

## Clients Without Remote MCP Support

---

Connect through `mcp-remote`, which runs locally and forwards to the hosted server. Use this only when your client cannot connect to a remote HTTP server:

```json
{
  "mcpServers": {
    "embody": { "command": "npx", "args": ["-y", "mcp-remote@latest", "https://embody-mcp.lambdatest.com/mcp"] }
  }
}
```

## Sign-In

---

Sign-in is OAuth with your TestMu AI account, in the browser. A person approves sign-in and every purchase. Never type an access key or password into the agent chat.

- **Claude Code:** run `/mcp`, pick `embody` and choose Authenticate.
- **Codex CLI:** run `codex mcp login embody`.
- **Other clients:** approve the connection in the browser page the client opens.

If a long session stops with an authorization error (`UNAUTHORIZED` or HTTP 401), sign in again, then call `lease_get` to find your lease and continue. HTTP 403 "carries no LambdaTest access key" means sign in again, or use Basic auth. HTTP 503 "Sign-in check is temporarily unavailable" means retry after 5 seconds without signing in again.

## CI and Headless Sign-In

---

In CI or a headless agent there is no browser. Send `Authorization: Basic <base64 of username:access_key>`, built in the CI environment from secrets and never written into a file:

```bash
export EMBODY_BASIC=$(printf '%s:%s' "$LT_USERNAME" "$LT_ACCESS_KEY" | base64 | tr -d '\n')
```

Claude Code reads it from the project's `.mcp.json`, expanding `${EMBODY_BASIC}` when it loads the file:

```json
{
  "mcpServers": {
    "embody": {
      "type": "http",
      "url": "https://embody-mcp.lambdatest.com/mcp",
      "headers": { "Authorization": "Basic ${EMBODY_BASIC}" }
    }
  }
}
```

For Codex, add `env_http_headers` under `[mcp_servers.embody]` in `~/.codex/config.toml`:

```toml
[mcp_servers.embody]
url = "https://embody-mcp.lambdatest.com/mcp"
env_http_headers = { "Authorization" = "EMBODY_AUTH" }
```

Then set `EMBODY_AUTH="Basic $EMBODY_BASIC"` in the environment. Reference an environment variable instead of writing an access key or a Basic value into a config file.

## Cloud Chrome Without an MCP Client

---

A script or a CI job does not need the MCP server to use cloud Chrome. It connects Playwright or Puppeteer to `wss://embody-api.lambdatest.com/agent/browser` and sends the same Basic header, built from `LT_USERNAME` and `LT_ACCESS_KEY` in the environment. With the MCP server connected, an agent calls `browser_endpoint` for the endpoint and headers. See [How to run browser tasks in cloud Chrome](/support/docs/embody-cloud-browser/#connect).

## Check That It Works

---

Call `lease_get` with no arguments. It lists the templates your account may lease.

- **An empty list** means the account cannot lease yet. This is common for a few minutes on a new account: wait a minute and call again.
- **`Authentication required` (HTTP 401)** means sign-in is not done. Ask the user to authenticate (Claude Code: `/mcp`, `embody`, Authenticate).

## Set Up With a Single Prompt

---

Paste this prompt into your agent:

```text
Set me up for TestMu Embody.
1. Add the TestMu Embody MCP server, named embody: https://embody-mcp.lambdatest.com/mcp
2. Install the embody skill from https://github.com/LambdaTest/embody/tree/main/.claude/skills/embody
3. Sign me in: tell me the step to authenticate in this client, then wait until I say it is done.
4. List what my account can lease, start a session on an Android emulator, take a screenshot, and release it.
```

## Related Pages

---

- [TestMu Embody overview](/support/docs/embody-overview/)
- [How to start your first TestMu Embody session](/support/docs/embody-quickstart/)
- [How to run browser tasks in cloud Chrome](/support/docs/embody-cloud-browser/)
- [Agent instructions](/support/docs/embody-agent-instructions/)
- [Tools reference](/support/docs/embody-tools/)
- [How TestMu Embody runners work](/support/docs/embody-runners-overview/)
- [Errors and limits](/support/docs/embody-errors-limits/)
- [FAQs](/support/docs/embody-faqs/)
