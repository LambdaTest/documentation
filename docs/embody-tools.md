---
id: embody-tools
title: What Tools Does TestMu Embody Provide to Agents?
sidebar_label: Tools
description: See every tool TestMu Embody gives an AI agent to lease a machine, open a cloud Chrome, see and act on a screen, run apps and commands, debug, record and manage credits.
keywords:
  - testmu embody tools
  - embody agent tools
  - lease_create
  - embody look act wait_for
  - embody file_transfer exec
  - embody device_logs
  - embody record screen
  - embody credits_balance
  - embody browser_endpoint
  - ai agent device control tools
url: https://www.testmuai.com/support/docs/embody-tools/
site_name: TestMu AI
slug: embody-tools/
canonical: https://www.testmuai.com/support/docs/embody-tools/
---

# What Tools Does TestMu Embody Provide to Agents?

An agent needs five tools for most work: `lease_create`, `look`, `act`, `wait_for` and `lease_release`. TestMu Embody groups its other tools by task: apps and files, debugging and recording, a cloud browser, and credits and plans. The server has 27 tools in all.

Machine tools take `lease_id`. The exceptions are `lease_create`, `lease_get`, `browser_endpoint`, `guide` and the credit and plan tools. Pass `lease_id` on every call once you hold a lease: leaving it out acts on your only active lease, which may not be the one you meant, and with more than one lease it fails with `AMBIGUOUS_LEASE`.

For an introduction to the product, see [TestMu Embody overview](/support/docs/embody-overview/). To run your first session, see [How to start your first TestMu Embody session](/support/docs/embody-quickstart/). For the parameters and limits of leases and controls, see [TestMu Embody leases and controls](/support/docs/embody-leases-controls/).

## Lease a Machine

---

| Tool | What it does |
| --- | --- |
| `lease_get` | Without `lease_id`: your active leases and the templates and OS versions you may lease. With it: state, `expires_at`, `idle_seconds_left`, capabilities, recordings. `wait_seconds: 30` polls until `ready` |
| `lease_create` | Lease a machine. Set `ttl_seconds` (60 to 21,600, default 1,800) for the time the work needs. Waits up to 45 seconds, then returns `provisioning` to poll. Reuse the `idempotency_key` on a retry |
| `lease_extend` | Extend a lease before `expires_at`. Also restarts the idle clock |
| `lease_release` | End the lease now. The machine is cleaned for the next user. On a real phone, sign out of accounts you signed into first |

Options on `lease_create` include `template`, `os_version`, `device`, `name` (shown on the dashboard), `device_logs`, `app`, `ttl_seconds`, `idle_timeout_seconds` (default 600) and `idempotency_key`. When the answer has a `viewer_url`, share it: it is a view-only link to watch the session live.

## Open a Cloud Chrome

---

| Tool | What it does |
| --- | --- |
| `browser_endpoint` | Returns a cloud Chrome's CDP WebSocket `endpoint` and the `headers` to connect with, with no lease. `os` is `ubuntu` (the default), `macos-tahoe` or `macos-sequoia`. Playwright or Puppeteer connects to it, and each connection is a new billed browser |

The agent connects with `chromium.connectOverCDP(endpoint, { headers })` in Playwright or `connect({ browserWSEndpoint, headers })` in Puppeteer, drives the page with that client, and closes the browser when done. `look`, `act` and the other machine tools do not apply to cloud Chrome. Signed in with Basic auth, the tool returns `auth: "basic"` with empty `headers`, and the script builds the header itself. After an HTTP 401, sign in to the MCP server again before calling it again. See [How to run browser tasks in cloud Chrome](/support/docs/embody-cloud-browser/).

## See and Act

---

| Tool | What it does |
| --- | --- |
| `look` | Screenshot plus a numbered element list where the machine has one |
| `act` | 1 to 20 steps. Phones: `tap`, `double_tap`, `long_press`, `type`, `key`, `swipe`, `scroll`, `launch`. Desktops: `left_click`, `right_click`, `double_click`, `key` combos, `scroll`. Target a ref, a selector or x,y. Some steps are not on every machine: the Android emulator has no double tap, and the Simulator has no scroll |
| `wait_for` | Wait for `text` to appear, for it to be `gone`, or for the screen to be `stable_ms` |
| `device_control` | `home`, `back` (Android), `volume_up`, `volume_down` (phones), `rotate` portrait or landscape (phones and the Android emulator), `open_url` (Simulator), `pose` with `fold` (folded, book or unfolded) and `orientation` (an iPhone Duo, when the lease shows `capabilities.fold: true`) |

A ref such as `@e3` needs the `screenshot_id` of the `look` it came from, and can be stale after the first step. Mark passwords and tokens `sensitive: true` on `type` steps. Verify with `look` or `wait_for`. If `device_control` answers `NOT_AVAILABLE` or `UNSUPPORTED_ON_MACHINE`, do what `Next` says. To accept or dismiss an alert, `look` and tap its button. For the steps each machine supports, see [Act](/support/docs/embody-leases-controls/#act).

## Apps, Shell and Files

---

| Tool | What it does |
| --- | --- |
| `app_upload` | `app_upload {url}` puts a build on the Android emulator |
| `app_control` | `install` (https URL or `lt://…`; also on real phones mid-lease, with iPhone builds re-signed), `launch`, `stop`, `reset`, `uninstall`; `windows` lists app windows on a Mac. Where a machine cannot do an action, the error names what to use |
| `simulator` | The iOS Simulator inside a macOS lease: `list`, `boot`, `open_url`, `install` (a zipped .app already on the VM), `launch`. Then `look` and `act` with `target: simulator` |
| `exec` | Run a shell command as the lease user on a Mac, a Linux machine or the Android emulator. Timeout 1 to 600 seconds (default 60). `sensitive: true` keeps it out of logs |
| `file_transfer` | Push, pull and list files. Pull is inline up to 256 KB. On a Mac also `stat`, `delete`, `move` and `mkdir` |

`exec` and `file_transfer` are not available on real phones. Hosted request bodies are up to 20 MB, and the hosted server cannot read files on your computer: pass an https URL or inline content. If an install fails, report the error and stop; do not retry in a loop.

## Debug and Record

---

| Tool | What it does |
| --- | --- |
| `device_logs` | The device's logcat or iOS syslog, from an `offset`, on real phones and the Android emulator. Pass `device_logs: true` at create to capture from the first second; otherwise the first call starts the capture. The newest part is kept and marked `truncated` past about 64 KB. After the lease ends it still reads the saved log |
| `logs` | `source: actions` is what agents did on this lease through this server. `app`, `system` and `crash` come from a phone's or the emulator's device log |
| `lease_metrics` | Per-minute CPU, memory and network of the machine. Desktops and the emulator |
| `record` | `start`, then `stop`: record the screen of a desktop, the Simulator, the Android emulator or a real phone, up to an hour. `stop` answers with the video's link |
| `dashboard` | The lease's page on the TestMu Embody dashboard (`dashboard_url`), where the person watches the screen, activity and recording live. The hosted server cannot open it for them, so show the person the link |

## Cloud Browser

---

| Tool | What it does |
| --- | --- |
| `browser_endpoint` | The CDP WebSocket `endpoint` and `headers` of a cloud Chrome, with no lease. Connect Playwright (`chromium.connectOverCDP`) or Puppeteer (`connect`) to it. `os` is `ubuntu` (default), `macos-tahoe` or `macos-sequoia`. Each connection is a new billed browser, and closing it ends it |

A cloud browser session uses the same credits as a lease and counts toward your parallel sessions. Without the MCP server, connect to `wss://embody-api.lambdatest.com/agent/browser` with an `Authorization` header: see the [TestMu Embody browser skill](https://github.com/LambdaTest/embody/blob/main/.agents/skills/embody-browser/SKILL.md).

## Credits, Plans and Help

---

| Tool | What it does |
| --- | --- |
| `credits_balance` | Credits left, and whether the account can buy more |
| `plan_status` | The account's plan, its status and next charge, and whether a renewal needs approval |
| `buy_credits` | Buy more credits with real money, only when the person asks. It answers with a price first; a person approves the payment |
| `subscribe_plan`, `cancel_plan`, `set_billing_details` | Machine plans and billing details, only when the person asks. `cancel_plan` ends a plan at the end of its paid period |
| `report_issue` | A link to a pre-filled bug report or feature request in the public LambdaTest/embody GitHub repository. It files nothing: the person reads, edits and submits it. Keys, tokens and emails are removed. Ask the person first |
| `guide` | How-to text from the server by topic: getting-started, choosing-a-machine, look-and-act, apps, desktop, simulator, real-phones, errors, limits, security, credits, plans |

## Prompts and Resources

---

The server also offers four prompts: `test-app`, `reproduce-bug`, `explore-device` and `run-on-desktop`. Resources are for viewing; to act, call `look`:

- `agent-infra://templates`: the templates you may lease.
- `agent-infra://leases` and `agent-infra://leases/{lease_id}`, with `/screen`, `/ui-tree` and `/actions` for one lease.
- `agent-infra://guides/{topic}`: the same text as the `guide` tool.

For the rules an agent should follow, see [What should an AI agent know before using TestMu Embody?](/support/docs/embody-agent-instructions/). For plan prices and limits, see [How do credits and plans work in TestMu Embody?](/support/docs/embody-credits-plans/). For error codes, see [TestMu Embody errors and limits](/support/docs/embody-errors-limits/).
