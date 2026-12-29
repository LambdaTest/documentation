---
id: embody-sign-in
title: "How to Sign In to TestMu Embody"
sidebar_label: "Sign In"
description: "TestMu Embody signs in with OAuth (your TestMu AI account) or, for CI, with HTTP Basic auth."
keywords:
  - testmu embody
  - testmu embody sign in
  - ai agent sandbox
  - embody mcp server
url: https://www.testmuai.com/support/docs/embody-sign-in/
site_name: TestMu AI
slug: embody-sign-in/
canonical: https://www.testmuai.com/support/docs/embody-sign-in/
---

# How to Sign In to TestMu Embody

TestMu Embody signs in with OAuth (your TestMu AI account) or, for CI, with HTTP Basic auth. The MCP server is `https://embody-mcp.lambdatest.com/mcp`; its authorization server is `https://auth.lambdatest.com` (advertised at `/.well-known/oauth-protected-resource`).

Never ask the person for an access key, token or password in the chat.

## On the person's computer

---

The client signs in by itself. In Claude Code:

1. `claude mcp add --transport http embody https://embody-mcp.lambdatest.com/mcp`
2. The person runs `/mcp`, chooses `embody` and signs in. Claude Code opens the browser and receives the code on a `http://localhost:<port>/callback` redirect.

Cursor, VS Code, Codex CLI (`codex mcp login embody`) and Gemini CLI do the same on first use. Do not build an authorize URL yourself here.

## In the cloud or a container

---

Here (`CLAUDE_CODE_REMOTE=true`, or no browser can reach localhost) the agent drives the sign-in:

1. Register a client at `https://auth.lambdatest.com/oauth2/register` with `token_endpoint_auth_method: "none"`, `grant_types: ["authorization_code","refresh_token"]`, `client_name: "<agent name> (cloud)"` and `redirect_uris: ["https://embody.lambdatest.com/auth/code"]` (the hosted code page: the MCP host without `-mcp`, plus `/auth/code`).
2. Make a PKCE pair (S256) and a random `state`. Keep the `code_verifier` private.
3. Give the person this link, with your values URL-encoded: `https://auth.lambdatest.com/oauth2/authorize?response_type=code&client_id=<id>&redirect_uri=<redirect_uri>&code_challenge=<challenge>&code_challenge_method=S256&state=<state>&resource=https%3A%2F%2Fembody-mcp.lambdatest.com%2Fmcp`
4. After they authorize, the page shows a one-time code; they paste it back. It is single-use and worthless without your `code_verifier`, so taking it is safe.
5. Check `state`, then `POST https://auth.lambdatest.com/oauth2/token` with `grant_type=authorization_code`, `code`, `client_id`, `code_verifier` and the same `redirect_uri`.
6. Send `Authorization: Bearer <access_token>` to the MCP server; refresh with `grant_type=refresh_token`.

If the client cannot finish the exchange, ask the person to add the server as a connector in their client (claude.ai: Customize, then Connectors), sign in there and start a new session.

## CI and headless agents

---

Build the header in the CI environment from secrets; never write it into a file:

```bash
export EMBODY_BASIC=$(printf '%s:%s' "$LT_USERNAME" "$LT_ACCESS_KEY" | base64 | tr -d '\n')
```

Claude Code expands it in the project's `.mcp.json`:

```json
{ "mcpServers": { "embody": { "type": "http", "url": "https://embody-mcp.lambdatest.com/mcp", "headers": { "Authorization": "Basic ${EMBODY_BASIC}" } } } }
```

Codex: `env_http_headers = { "Authorization" = "EMBODY_AUTH" }` under `[mcp_servers.embody]`, with `EMBODY_AUTH="Basic $EMBODY_BASIC"` in the environment. From code, `@testmuai/embody-sdk` reads `LT_USERNAME` and `LT_ACCESS_KEY` itself.

## Problems

---

| Answer | Do |
| --- | --- |
| HTTP 401, `UNAUTHORIZED` | Sign in again (Claude Code: `/mcp`, `embody`, Authenticate) |
| HTTP 403 "carries no LambdaTest access key" | Sign in again at accounts.lambdatest.com, or use Basic auth |
| HTTP 503 "Sign-in check is temporarily unavailable" | Retry after 5 s; do not sign in again |
