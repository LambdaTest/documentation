---
id: embody-evaluate-agent
title: How to Evaluate an AI Agent With TestMu Embody
sidebar_label: Evaluate an Agent
description: Run the same task many times on clean TestMu Embody machines, lease a new machine per run, verify the end state and record pass or fail.
keywords:
  - evaluate ai agent
  - ai agent evaluation
  - testmu embody
  - agent success rate
  - android emulator lease
  - lease_create
  - wait_for
  - parallel agent runs
url: https://www.testmuai.com/support/docs/embody-evaluate-agent/
site_name: TestMu AI
slug: embody-evaluate-agent/
canonical: https://www.testmuai.com/support/docs/embody-evaluate-agent/
---

# How to Evaluate an AI Agent With TestMu Embody

To evaluate an AI agent with TestMu Embody, run the same task many times, leasing a new clean machine for each run, then verify the end state and record pass or fail to measure how often the agent succeeds.

This page is one of the [TestMu Embody use cases](/support/docs/embody-use-cases/). For connecting your agent first, see the [Quick Start](/support/docs/embody-quickstart/).

| Item | Detail |
|---|---|
| Machine | Android emulator, iOS Simulator, Mac or Linux |
| Example cost | 100 runs of 4 minutes on an emulator = 600 credits |
| Plan | Free and up; 100 runs need Starter, because Free has 500 credits. More parallel sessions on paid plans |

:::note
Credit rates and limits are subject to change.
:::

## How to Set It Up

---

1. Write the task and the check for success, for example "add a contact named Ada and confirm it appears in the list".
2. For each run, lease a new machine. A released machine is cleaned for the next user, so runs do not affect each other.
3. Let the agent work, then verify the end state with `look` or `wait_for`. Never assume an action worked.
4. Record pass or fail, call `lease_release`, and start the next run.

```text
lease_create {template: "android-emulator", idempotency_key: "eval-7-run-031",
              name: "contacts run 031", labels: {suite: "contacts", run: "031"},
              ttl_seconds: 600, idle_timeout_seconds: 120}
... the agent under test does the task ...
wait_for {lease_id, text: "Ada"}      # WAIT_TIMEOUT = fail
lease_release {lease_id}
```

## Harness Tips

---

- **Clean machine per run.** Use a new `idempotency_key` for each run. Reusing a key on a retry returns the same lease instead of leasing twice. After `LEASE_ENDED`, create with a new key, because that key's lease is over.
- **Do not reuse a lease.** `reuse_if_exists: true` returns your active lease with the same template and labels, which defeats a clean start. Leave it off.
- **Always release.** Call `lease_release` after a pass, after a failure and when the user stops you. The `ttl_seconds` limit is only the guard against orphaned leases, and idle time is charged.
- **Set a short `ttl_seconds`** (60 to 21600; the default is 1800) so a stuck run cannot burn credits. Set `idle_timeout_seconds` (default 600) for the same reason. A free account's lease lasts at most 1800 seconds.
- **Verify the end state, not the log.** Use `look`, or `wait_for {text | gone | stable_ms}`. `text` and `gone` need a UI tree, so on a machine without one use `stable_ms` or compare screenshots. A `wait_for` waits at most 30 seconds (15 for `text` and `gone`).
- **Label runs.** `labels` and `name` make runs easy to find on the dashboard, and `lease_get {}` lists your active leases.
- **Run in parallel** up to your plan's number of parallel sessions. Pass `lease_id` on every call, because omitting it acts on the only active lease, which may not be the one you meant.
- **Read why a run ended.** A failed call carries `release_reason` in its details: `user`, `expired`, `idle`, `device_lost` or `credits_exhausted`. Count those apart from agent failures.
- **Keep the evidence.** `logs` with `source: "actions"` returns what the agent did on the lease (the last 200 entries by default, set with `lines`), live while it runs and kept after it ends. On a phone or emulator, create with `device_logs: true`, and use `logs` with `source: "crash"` to catch crashes.
- **Measure the machine.** `lease_metrics` gives per-minute CPU, memory and network for desktops and the emulator.
- **Evaluating a web agent.** Give each run a fresh cloud Chrome in place of a lease: one connection per run, closed in a `finally` block. Each connection is a new, single-use browser, so runs do not affect each other. See [How to run browser tasks in cloud Chrome](/support/docs/embody-cloud-browser/#web-tasks-for-agents).
- **Retry safely.** `exec` and `act` are never retried for you and may have run after `TIMEOUT`, `MACHINE_UNREACHABLE` or `INTERNAL`. Check the machine's state before repeating them.

## Related Pages

---

- [TestMu Embody overview](/support/docs/embody-overview/)
- [Leases and controls](/support/docs/embody-leases-controls/)
- [Credits and plans](/support/docs/embody-credits-plans/)
- [Security and data](/support/docs/embody-security-data/)
