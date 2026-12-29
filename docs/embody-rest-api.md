---
id: embody-rest-api
title: "TestMu Embody REST API"
sidebar_label: "REST API"
description: "The REST API is the lease service behind the MCP server, the SDK and the dashboard. Use it for your own tooling, with a TestMu AI username and access key. Reading is free, and a lease spends credits."
keywords:
  - testmu embody
  - testmu embody rest api
  - ai agent sandbox
  - embody mcp server
url: https://www.testmuai.com/support/docs/embody-rest-api/
site_name: TestMu AI
slug: embody-rest-api/
canonical: https://www.testmuai.com/support/docs/embody-rest-api/
---

# TestMu Embody REST API

The REST API is the lease service behind the MCP server, the SDK and the dashboard. Use it for your own tooling, with a TestMu AI username and access key. Reading is free, and a lease spends credits.

:::warning
This page lists the routes available today. For leases, prefer the [SDK](/support/docs/embody-sdk/).
:::

## Basics

---

|   |   |
| --- | --- |
| Base URL | `https://embody-api.lambdatest.com` |
| Sign in | `Authorization: Basic base64(username:access_key)`, or `Authorization: Bearer <token>` |
| Version | `/v1` |
| Lease IDs | Look like `lse-real-android-…`, `lse-desktop-macos-…`, `lse-desktop-linux-…`, `lse-github-runner-…` |
| Errors | The same codes as the MCP server. See [Errors](/support/docs/embody-errors-limits/) |

```bash
curl -u "$LT_USERNAME:$LT_ACCESS_KEY" https://embody-api.lambdatest.com/v1/machines
```

## Sandboxes

---

| Route | What it returns | Status |
| --- | --- | --- |
| `GET /v1/machines` | The catalogue, with availability and price | Available |
| `GET /v1/leases` | Your leases, with `total` and `next_before` for paging | Available |
| `GET /v1/leases/{id}/activity` | The kept activity record of an ended lease, as NDJSON | Available |
| `GET /v1/leases/{id}/toolbox/activity?offset=N` | Live activity. `X-Activity-Size` is the next offset | Available |
| `GET /v1/usage` | Credits, and running leases against the plan's limit | Available |
| Create, extend and release a lease | Use the [SDK](/support/docs/embody-sdk/), which wraps these routes |   |

`scope=org` on lease lists returns 403 `ORG_SCOPE_DISABLED` today.

## Cloud Chrome

---

```text
wss://embody-api.lambdatest.com/agent/browser?capabilities=<URL-encoded JSON>
```

A WebSocket, not a REST route. See [Cloud Chrome](/support/docs/embody-cloud-browser/).

## Runner Jobs

---

| Route | What it returns | Status |
| --- | --- | --- |
| `GET /v1/github/jobs` | Jobs, newest first. Filters: `q`, `status`, `repository`, `machine`. The command line also filters by conclusion, workflow run and runner session, and pages with a limit of up to 50 and a `before` ID. Each job has `credits_used`, `credits_per_min` and `failed_step` | Available |
| `GET /v1/github/jobs/{id}` | One job with its run, runner and steps. 404 for a job we never saw | Available |
| `GET /v1/github/jobs/{id}/logs` | The job's output. 409 when it has no output yet, 410 when no log was kept. A finished job's log is kept 10 minutes after its runner ends | Available |
| A job's metrics | Average and peak CPU and memory. The command line reads CPU, memory, disk and network samples through the job's runner session, in pages of one hour. | Available |
| `GET /v1/github/usage` | Running against the runner limit, this month's minutes and credits, jobs an hour for the last 12 hours | Available |
| `GET /v1/github/last-jobs?repository=owner/a,owner/b` | Each repository's latest job: `name`, `url`, `status`, `conclusion`, `completed_at`, `duration_seconds`, `credits_used`. Up to 30 repositories a call | Available |

Job `status` is `queued`, `in_progress` or `completed`. `conclusion` is empty until the job completes.

## Related Pages

---

- [SDK](/support/docs/embody-sdk/)
- [Embody CLI Reference](/support/docs/embody-cli/)
- [Errors and Limits](/support/docs/embody-errors-limits/)
