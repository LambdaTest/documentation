---
id: embody-browser-troubleshooting
title: "How to Troubleshoot a Cloud Chrome Connection in TestMu Embody"
sidebar_label: "Troubleshooting"
description: "The refusal arrives as a failed WebSocket handshake. Read the HTTP status from the error, tell the person the status and what it means, never the raw error (it can contain the Authorization header),."
keywords:
  - testmu embody
  - testmu embody troubleshooting
  - ai agent sandbox
  - embody mcp server
url: https://www.testmuai.com/support/docs/embody-browser-troubleshooting/
site_name: TestMu AI
slug: embody-browser-troubleshooting/
canonical: https://www.testmuai.com/support/docs/embody-browser-troubleshooting/
---

# How to Troubleshoot a Cloud Chrome Connection in TestMu Embody

The refusal arrives as a failed WebSocket handshake. Read the HTTP status from the error, tell the person the status and what it means, never the raw error (it can contain the Authorization header), and do not retry in a loop.

| What you see | Meaning | Do |
| --- | --- | --- |
| 400 at connect | a capability was rejected: a value out of range, a browser other than Chrome, an unknown country, `tunnel` with no tunnel running under that name, or `tunnel` together with `geoLocation` | fix the capabilities, or ask the person to start the tunnel; do not retry unchanged |
| 404 at connect | the browser is not available for this account or region | tell the person; do not retry |
| 401 at connect | the credential was rejected | for Basic, check `LT_USERNAME` and `LT_ACCESS_KEY`. An exported `EMBODY_TOKEN` wins over Basic in the examples: unset a stale one. For OAuth, refresh or reauthenticate the MCP connection first, then call `browser_endpoint` and retry once with the refreshed headers. Report the status if it still fails |
| 403 at connect | the account's plan does not include the browser | tell the person |
| 402, or a message about credits | no credits left | tell the person; buy only if they asked (`embody` skill, credits) |
| 429, or a message about concurrency | the account is at its limit of sessions at once | close a session or release a lease you no longer need, then connect again |
| 503, or another 5xx | the service is busy or unavailable | wait a few seconds and try once more; if it repeats, tell the person |
| the connect call hangs, then times out | queued behind other sessions, or a proxy on the way dropped the idle wait | connect again with the 120 s timeout; behind a corporate proxy, say so to the person |
| the browser disconnects mid-task | idle for longer than `idleTimeout`, maximum length reached, or credits ran out | start a new session; check `credits_balance` first |

`browser_endpoint` returns the bearer used on the current MCP connection. Calling it again before refreshing or reauthenticating can return the same credential.
