---
id: embody-linux-backend
title: How to Run a Backend on Linux With TestMu Embody
sidebar_label: Run a Linux Backend
description: Ask your coding agent to lease a TestMu Embody Linux desktop, clone a repo, run the API or test suite with exec and pull the results back.
keywords:
  - testmu embody
  - run backend on linux
  - embody linux machine
  - ubuntu lease for ai agents
  - run api tests on linux
  - embody exec
  - embody file_transfer
  - ai agent linux desktop
url: https://www.testmuai.com/support/docs/embody-linux-backend/
site_name: TestMu AI
slug: embody-linux-backend/
canonical: https://www.testmuai.com/support/docs/embody-linux-backend/
---

# How to Run a Backend on Linux With TestMu Embody

To run a backend on Linux with TestMu Embody, ask your agent to lease the `ubuntu` machine, then run commands on it with `exec` as the lease user. The agent starts the API, the database or a script on a Linux desktop while it works on the app.

This use case runs on a Linux desktop (`ubuntu`) with 2 vCPU and 4 GB, on the Free plan and up. For other scenarios, see the [TestMu Embody use cases](/support/docs/embody-use-cases/). To connect your agent first, see the [Quick Start](/support/docs/embody-quickstart/).

:::note
The example cost on this page is not final. Credit rates, prices and limits are subject to change. See [credits and plans](/support/docs/embody-credits-plans/).
:::

## Ask

---

```text
Clone our API repo on a TestMu Embody Linux machine, install the dependencies
and run the test suite. Show me any failures.
```

## What the Agent Does

---

For this ask, the agent leases the machine, runs the commands and pulls the results file. The example of 1 hour is 18 credits. A free account's lease lasts at most 1800 seconds (30 minutes), so the 3600 second example needs a paid plan. On a free account, set `ttl_seconds: 1800` or lower.

```text
lease_create {template: "ubuntu", ttl_seconds: 3600, name: "api tests", idempotency_key: "api-tests-001"}

exec {command: "command -v git node npm"}
exec {command: "git clone https://github.com/you/api.git", timeout_seconds: 600}
exec {command: "npm ci", cwd: "~/api", timeout_seconds: 600}
exec {command: "npm test", cwd: "~/api", timeout_seconds: 600}

file_transfer {action: "pull", remote_path: "~/api/test-results.xml"}
lease_release
```

The first `exec` checks which tools the machine has. The Linux machine has no package manager for the agent to use, so download anything that is missing into the home directory with `curl -fLo` and run it from there. Each `exec` sets its own working directory with `cwd`. The sources for the product do not say a shell keeps its directory between calls, so pass `cwd` instead of chaining `cd`.

## How exec Behaves

---

- **User.** `exec` runs a shell command as the lease user. `~` is that user's home.
- **Timeout.** `timeout_seconds` is 1 to 600, default 60. The answer says `timed_out` when a command hit it.
- **Output.** Standard output and error over 20,000 characters keep the end, and the answer says `truncated: true`. Write long output to a file and pull it.
- **Never retried.** A lost response may still have run the command, so check the machine's state with a read-only `exec` before you run it again.
- **Long jobs.** Detach them in the command, for example `nohup <command> > ~/out.log 2>&1 &`, and read the log file later. This is how the agent keeps an API server running while it runs tests.
- **Secrets.** Put them in `env` or set `sensitive: true`.
- **Careful.** A command can change or delete anything on the machine.

## Pull Files Back

---

`file_transfer` moves files between the machine and the agent.

- `push {remote_path, content | content_base64}` writes a file. A `url` is `NOT_AVAILABLE`: download with `exec` and `curl -fLo`.
- `pull {remote_path}` returns a file inline up to 256 KB, as text in `content` or binary in `content_base64`.
- For a larger file on Linux, split it with `exec`, for example `split -b 262144 <file> <file>.part-`, and pull each part.
- `list {remote_path}` lists a folder (default `~`). `stat`, `delete`, `move` and `mkdir` are macOS only, so on Linux use `exec`.

## Tips

---

- **It has a desktop too.** `look` and `act` work on the Linux screen, so the agent can use a browser or a desktop app. There is no UI tree on Linux, so `act` targets `x`,`y` with the `screenshot_id` from `look`. `look` returns an image of at most 1280 pixels on the long edge.
- **Input.** Desktop actions are `left_click`, `right_click`, `double_click`, `move`, `scroll up` or `down`, `type` and `key` (for example `ctrl+s`). Linux has no drag, no long press and no horizontal scroll. Typing is slow, about 60 ms a character, so for long text write a file with `file_transfer` or use `exec`.
- **Open a URL.** `open_url` is `NOT_AVAILABLE` on Linux. Run `exec` with `xdg-open '<url>'`.
- **Logs.** Run `exec` with `journalctl --user -n 200`. The `logs` sources `app`, `system` and `crash` and `device_logs` are not available on desktops. `logs` with `source: "actions"` shows what agents did on the lease.
- **Usage.** `lease_metrics` shows CPU, memory and network per minute, and how much of the network quota is used.
- **Network quota.** Each lease has a traffic rate limit and a quota set by your plan, counting received and sent data together. When the quota is used up, Linux connections time out. If the internet stops, check `lease_metrics` first, then lease a new machine for a fresh quota.
- **Acceptable use.** Do not reach TestMu AI internal hosts or other devices on the network, scan networks, send email, or run IRC, command-and-control, mining, torrents or traffic floods. These are refused as `BLOCKED_BY_POLICY` or a blocked connection, and may end the lease.
- **Lease controls.** A lease with no machine call for 10 minutes ends as `idle` by default. Set `idle_timeout_seconds` at create, and call `lease_extend` before `expires_at`. Always call `lease_release` when done, also after a failure.

For lease limits and controls, see [leases and controls](/support/docs/embody-leases-controls/). For how the machine is isolated, see [security and data](/support/docs/embody-security-data/). For an introduction to the product, see the [TestMu Embody overview](/support/docs/embody-overview/).
