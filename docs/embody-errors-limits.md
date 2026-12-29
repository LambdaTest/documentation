---
id: embody-errors-limits
title: What Errors and Limits Does TestMu Embody Have?
sidebar_label: Errors and Limits
description: Learn every error TestMu Embody returns with the next step for each, and the limits on lease time, idle time, steps, output, files, recordings, network and cloud Chrome.
keywords:
  - testmu embody errors
  - testmu embody limits
  - embody INSUFFICIENT_CREDITS
  - embody CONCURRENCY_LIMIT_REACHED
  - embody AMBIGUOUS_LEASE
  - embody LEASE_ENDED
  - embody REF_STALE
  - embody WAIT_TIMEOUT
  - embody BLOCKED_BY_POLICY
  - embody lease time limit
  - embody idle timeout
  - embody release_reason
url: https://www.testmuai.com/support/docs/embody-errors-limits/
site_name: TestMu AI
slug: embody-errors-limits/
canonical: https://www.testmuai.com/support/docs/embody-errors-limits/
---

# What Errors and Limits Does TestMu Embody Have?

Every TestMu Embody error names what went wrong and the next call to make. A lease runs 30 minutes by default, can run up to 6 hours, and ends after 10 idle minutes. This page lists each error and limit.

For an introduction to the product, see [TestMu Embody overview](/support/docs/embody-overview/). To run your first session, see [How to start your first TestMu Embody session](/support/docs/embody-quickstart/).

## Errors

---

A failed call returns `CODE: message`, then `Next: <the call to make>`. Some errors also carry `Candidates` and `Details` (`lease_id`, `idempotency_key`, `release_reason`, `allowed`). Do what `Next` says, and do not retry blindly.

### Sign-in and access

| Error | What it means | What to do |
| --- | --- | --- |
| `UNAUTHORIZED` or HTTP 401 | Sign-in is missing or expired, or the username and access key are wrong | Sign in again (in Claude Code, run `/mcp`, pick `embody` and choose Authenticate), or check the username and access key |
| HTTP 403 "carries no LambdaTest access key" | The sign-in has no access key | Sign in again at accounts.lambdatest.com, or use Basic auth |
| HTTP 403 `GUEST_READ_ONLY` | Your role in the organization is Guest. Guests can view sessions but cannot start machines or cloud Chrome (403 GUEST_READ_ONLY). A free trial owns its own new organization, so it is not affected | Ask an organization admin for a role that can start sessions |
| HTTP 503 "Sign-in check is temporarily unavailable" | The sign-in check is down for a moment | Retry after 5 seconds. Do not sign in again |
| `NETWORK`, `UNAVAILABLE`, `AUTH_UNAVAILABLE` | TestMu Embody is unavailable right now | Try again in a few minutes |

### Leases

| Error | What it means | What to do |
| --- | --- | --- |
| `NOT_FOUND` | No such lease. A lease of another user is never visible | Call `lease_get {}` to list your leases |
| `NO_LEASE` | You hold no lease | Call `lease_create` |
| `AMBIGUOUS_LEASE` | A call had no `lease_id` and you hold more than one lease | Pass the `lease_id`, one of the candidates the error lists |
| `LEASE_NOT_READY` | The lease is still queued or provisioning | Call `lease_get {lease_id, wait_seconds: 30}` until it is ready |
| `LEASE_RECOVERING` | A real phone is briefly unusable. It is not billed, and its idle clock is paused | Retry the same call in a few seconds. Do not release |
| `LEASE_ENDED` | The lease is over | Call `lease_create` with a new `idempotency_key`. `release_reason` says why |
| `LEASE_FAILED` | The lease could not start | Call `lease_create` again. If it repeats, try another `os_version` or `device` |
| `CONCURRENCY_LIMIT_REACHED` | You hold as many leases as your plan allows | Release a lease, or move to a plan with more parallel sessions |
| `DEVICE_NOT_FOUND`, `NOT_IN_PLAN`, `DEVICE_OFFLINE` | No phone of that device and OS is in your plan or online now | Call `lease_create` with a pair from `Candidates` |
| `RELEASE_UNCONFIRMED` | The release got no answer and the lease may still run | Call `lease_release {lease_id}` again |
| `CONFLICT` | The machine refused the call in its current state | Read the message |

### Cloud browser

A cloud browser connection that is refused fails at the WebSocket handshake with an HTTP status.

| Status | What it means | What to do |
| --- | --- | --- |
| HTTP 403 | Your plan does not include the cloud browser | Tell the person. The free trial can open a cloud browser |
| HTTP 404 | The cloud browser is not available for this account or region | Tell the person. Do not retry |
| HTTP 429 | The account is at its limit of sessions at once. Cloud browser sessions and leases share it | Close a browser or release a lease you no longer need, then connect again |
| The connection waits, then times out | Every warm browser is in use, so the connection is queued | Connect with a timeout of about 120 seconds. The queue waits up to `queueTimeout` (default 600 seconds), and queue time is not charged |

### Arguments and machine support

| Error | What it means | What to do |
| --- | --- | --- |
| `INVALID_ARGUMENT` | An argument is wrong: template, `os_version`, `ttl_seconds`, `screenshot_id`, selector and so on | Fix the argument the message names |
| `UNSUPPORTED_ON_MACHINE` | The machine cannot do it, such as `exec` on a real phone or `device_logs` on a desktop | Call `lease_get {lease_id}` to read `capabilities`, then pick another machine or tool |
| `NOT_AVAILABLE` | Not built yet for this machine type | Do what `Next` names, usually an `exec` command or another call |
| `BLOCKED_BY_POLICY` | The action is deliberately refused on this machine (Settings toggles, Control Center, power off and similar on real phones) | Stop. Do not look for another route. Tell the person the rule's name |
| `SIMULATOR_NOT_BOOTED` | The iOS Simulator is not running | Call `simulator {action: "boot"}` |
| `WRONG_APP_TYPE` | The build does not fit the machine | See the apps guide: `guide {topic: "apps"}` |
| `LOCAL_PATH_UNAVAILABLE` | The hosted server cannot read files on your computer | Pass an https URL or inline content |
| `RECORDING_IN_PROGRESS` | A recording is already running on this lease | Stop it first |
| `RECORDING_NOT_FOUND` | There is no running recording to stop | Check `recordings` on `lease_get` |

### Look, act and wait

| Error | What it means | What to do |
| --- | --- | --- |
| `REF_STALE` | The screen changed since the look the ref came from, or an earlier step of the same `act` touched the screen | Look again and use a ref from the new tree, or use a selector |
| `ELEMENT_NOT_FOUND` | A selector matched nothing | Look to see the screen |
| `AMBIGUOUS_SELECTOR` | A selector matched more than one element | Use a ref from `look`, or a more specific selector. The error lists the matches |
| `WAIT_TIMEOUT` | `wait_for` did not see the change in time | Look at the screen, then decide: wait longer or act again |
| `DEVICE_LOGS_NOT_READY` | The lease is releasing | Call `device_logs {lease_id}` again in a few seconds to read the log kept at release |
| `DEVICE_LOGS_NOT_FOUND` | The ended lease kept no device log | Create a lease with `device_logs: true` and reproduce the problem again |

### Credits and plans

| Error | What it means | What to do |
| --- | --- | --- |
| `INSUFFICIENT_CREDITS` | The balance is 0 or less | Tell the person. Top up or change plan, then retry |
| `BILLING_UNAVAILABLE` | Billing could not be reached | Retry in a few seconds |
| `CLAIM_REQUIRED` | An unclaimed trial account cannot buy credits | Show the person the claim link, then sign in as them |
| `CREDITS_NOT_ALLOWED` | This user may not buy for the account | Ask an account admin, or use the billing page |
| `PAYMENT_REFUSED` | The payment credential was refused (expired, wrong amount or not issued here) | If you sent it before, call `credits_balance` first. Otherwise call `buy_credits` again for a fresh price. From `subscribe_plan`, `Next` says whether a new approval or a fresh quote is needed |
| `PLANS_NOT_ALLOWED`, `PLAN_MOVED_TO_CARD`, `NO_PLAN` | The account cannot buy or change a plan this way | A person manages plans on the TestMu AI billing page |
| `BILLING_DETAILS_REQUIRED`, `BILLING_DETAILS_SET` | A new account needs billing details, or they are already set | See [How do credits and plans work in TestMu Embody?](/support/docs/embody-credits-plans/) |

### Cloud Chrome connections

Cloud Chrome is not driven through MCP tools, so a refusal arrives as a failed WebSocket handshake with an HTTP status, not as `CODE: message`.

| HTTP status | What it means | What to do |
| --- | --- | --- |
| 400 | A capability was rejected: a value out of range, a browser other than Chrome, an unknown country, `tunnel` with no tunnel running, or `tunnel` with `geoLocation` | Fix the capabilities, or start the tunnel |
| 401 | The credential was rejected | Check the username and access key, or sign in to the MCP server again and call `browser_endpoint` again |
| 402 | No credits are left | Tell the person. Top up or change plan |
| 403 | The account has no TestMu Embody plan | Tell the person |
| 404 | Cloud Chrome is not available for this account or region | Do not retry. Offer a browser on an `ubuntu` lease |
| 429 | The account is at its limit of parallel sessions | Close a session or release a lease, then connect again |
| 503 or another 5xx | The service is busy or unavailable | Wait a few seconds and try once more |

Never print the raw connection error, because it can contain the `Authorization` header. For the full table, see [When the connection fails](/support/docs/embody-cloud-browser/#when-the-connection-fails).

### Transient and server errors

| Error | What it means | What to do |
| --- | --- | --- |
| `TIMEOUT` | The call took too long | Retry, or raise `timeout_seconds`. After `exec` or `act`, check the machine's state first |
| `MACHINE_UNREACHABLE` | The machine did not answer | Retry. If it repeats, release the lease and create a new one. After `exec` or `act`, check the state first |
| `DEVICE_UNAVAILABLE` | The phone's agent never took the call and nothing ran | Retry in a few seconds |
| `DEVICE_ERROR` | The phone failed the call, for example a tap that timed out | After `act`, check the screen before repeating |
| `RATE_LIMITED` | Too many calls | Slow down and retry |
| `INTERNAL` | An unexpected server error | Retry a call that is safe to repeat (`look`, `lease_get`). Report the message if it repeats. After `exec` or `act`, check the state first |

For the balance and plan behind `INSUFFICIENT_CREDITS` and `CONCURRENCY_LIMIT_REACHED`, see [How do credits and plans work in TestMu Embody?](/support/docs/embody-credits-plans/). For the rules behind `BLOCKED_BY_POLICY`, see [TestMu Embody security and data](/support/docs/embody-security-data/).

### Release reasons

When a lease ends, `release_reason` on `lease_get` says why.

| `release_reason` | Meaning |
| --- | --- |
| `user` | The agent called `lease_release` |
| `expired` | The lease reached its end time (`expires_at`) |
| `idle` | No machine call for `idle_timeout_seconds` |
| `device_lost` | The phone went away. Lease another |
| `credits_exhausted` | The account ran out of credits. See [How do credits and plans work in TestMu Embody?](/support/docs/embody-credits-plans/) |
| `billing_unavailable` | The lease ended before it was ready because billing was down. It was not charged. Lease again |

### After any failure

- `lease_create` never loses a lease. A transient failure returns `status: provisioning` with the `lease_id` and `idempotency_key`, and an error after the lease existed carries both in `Details`. Retry `lease_create` only with that `idempotency_key`.
- `exec` and `act` steps are never retried for you. After `INTERNAL`, `MACHINE_UNREACHABLE`, `TIMEOUT`, `NETWORK` or `DEVICE_ERROR` they may still have run. Look at the screen, or run a read-only `exec`, before repeating the action.
- Resource reads fail with an MCP error that has the same `CODE: message` and `Next` text.

## Limits

---

A lease runs 30 minutes by default, can run up to 6 hours, and ends early after 10 idle minutes.

:::note
Limits on this page are not final and are subject to change. Where this page and the server disagree, the server is right: read `guide {topic: "limits"}`. For the limits that depend on your plan, see [How do credits and plans work in TestMu Embody?](/support/docs/embody-credits-plans/).
:::

### Lease time

| Limit | Value | Notes |
| --- | --- | --- |
| Default lease time | 30 minutes (`ttl_seconds` 1,800) | Set `ttl_seconds` at create |
| Lease time range | 60 to 21,600 seconds (6 hours) | A Free account's lease lasts at most 30 minutes from ready. Builder allows 4 hours and Team 6 hours. A larger `ttl_seconds` fails with `INVALID_ARGUMENT`, which names the maximum |
| Idle timeout | 10 minutes (`idle_timeout_seconds` 600) | At most the TTL. Cannot be raised after create |

At `expires_at` the lease ends with the reason `expired`. Release the lease when you are done, because the time limit is a guard against forgotten leases, not a plan.

### Idle timeout

A ready lease with no machine call (`look`, `act`, `exec` and so on) for `idle_timeout_seconds` ends with the reason `idle`. Reading the lease with `lease_get` does not count, and it shows `idle_seconds_left`. `lease_get` and `lease_create` warn when under 2 minutes of idle time is left. A recovering phone's idle clock is paused. To let a lease sit idle for longer, set a larger `idle_timeout_seconds` (up to the TTL) at `lease_create`.

### Extending a lease

`lease_extend {lease_id, seconds}` works on ready leases only. It moves `expires_at` out, capped at the ready time plus the maximum lifetime, and restarts the idle clock. When `capped: true` is returned, it gave less than you asked: finish, or lease a new machine before the lease expires. Extending does not stop the idle timeout: a lease with no machine call for `idle_timeout_seconds` after the extend still ends with `idle`. Call `lease_release` on a lease that already ended and the answer says `already_ended`.

### Waits, sizes and output

| Limit | Value | Notes |
| --- | --- | --- |
| Create and get wait | 45 seconds a call | Then poll `lease_get` with `wait_seconds: 30` |
| Simulator boot | Answers within 45 seconds | Then reports `booting` |
| Steps per `act` | 1 to 20 | |
| `wait_for` timeout | 30 seconds at most. `text` and `gone` 15 seconds at most | `stable_ms` is 100 to 10,000 |
| `exec` time | `timeout_seconds` 1 to 600, default 60 | Output over 20,000 characters keeps the end |
| File pull | 256 KB inline a call | On desktops, larger files in parts with `offset` and `length` |
| Device log read | About 64 KB a call | The answer keeps the last part and says `truncated`. Continue with `next_offset` |
| `logs` | The last `lines` entries, default 200 | `app`, `system` and `crash` read the last 512 KB of a phone's or the emulator's device log. Strings are cut at 200 characters |
| Screenshot size | Long edge 1,024 px on phones and the Simulator, 1,280 px on desktops | `look` takes `max_edge` from 256 to 1,568 |
| Recording | 1 hour at most, one at a time per lease | Desktops, the Simulator, the Android emulator and real phones |
| Live view link | `viewer_url` is valid for 1 hour | View-only |
| Request body | 20 MB at most | On the hosted server |
| Parallel sessions | 1, 2, 5 or 20 | Free, Starter, Builder, Team. Cloud Chrome sessions count too |

### Cloud Chrome

| Limit | Value | Notes |
| --- | --- | --- |
| Browser | Chrome on Linux or macOS | `browser_endpoint {os}`: `ubuntu` (the default), `macos-tahoe` or `macos-sequoia` |
| Idle timeout | 5 minutes (`idleTimeout` 300) | 120 to 600 seconds. A session with no traffic for that long is closed |
| Queue wait | Up to 10 minutes (`queueTimeout` 600) | When no warm browser is free, the connection waits. Queue time is free |
| Window size | 1920x1080 by default | Set `resolution`, for example `1280x720` |
| Longest session | Your plan's longest session | A Free account's sessions last at most 30 minutes |
| State | None kept | Each connection is a fresh browser, and a dropped session cannot be reconnected |
| Live view | On the dashboard | Watch the session live while it is connected |
| Recording | Not available | Open a browser on a Linux desktop or a Mac lease to record |
| Tunnel and country | One or the other | `tunnel` and `geoLocation` cannot be combined |

For the capabilities, see [How to run browser tasks in cloud Chrome](/support/docs/embody-cloud-browser/#capabilities).

### Network

Each lease has a traffic rate limit and a quota of internet traffic (received and sent together), both set by your plan. Everything the machine moves counts, including a fresh Mac VM's own background downloads, which can be tens of MB in its first minutes.

When the quota is used, the lease has no internet. On a Mac, HTTPS fails with `CONNECT tunnel failed, response 403`, and Safari says "network connection was lost". On Linux, connections time out. `lease_metrics` shows how much of the quota is used and the MB in and out per minute. When the internet stops, check the quota before debugging, and lease a new machine to get a fresh quota.

### Not supported today

- Shell and file access on real phones (`UNSUPPORTED_ON_MACHINE`).
- Uploading a local build through the hosted server. The hosted server cannot read files on your computer, so pass an https URL or inline content.
- Keeping a machine's state between leases, or a cloud Chrome's sign-ins between sessions.
- A browser other than Chrome in cloud Chrome. For Safari or a phone's browser, lease a real phone or the iOS Simulator.
- Recording of a cloud Chrome session.

## Runner Errors and Limits

---

### Runner job answers

| Answer | Meaning |
| --- | --- |
| 404 "no such GitHub job" | We never saw this job. Its label is not one of ours, or the repository is not connected |
| 409 "the GitHub job has no output yet" | The job has not written a line. Retry in a few seconds |
| 410 on a job's log | No log was kept for this job |

Cloud Chrome refusals are HTTP statuses at connect. See [Cloud Chrome](/support/docs/embody-cloud-browser/). For a job that never starts, see [Runner troubleshooting](/support/docs/embody-runner-troubleshooting/).

### Runner limits

| Limit | Value |
| --- | --- |
| Jobs at once | 1, 5, 30 or 100 by plan. Extra jobs wait |
| Sizes | Ubuntu 2 to 32 vCPU. macOS M4 6 vCPU, M6 10 vCPU. The Free plan: Ubuntu x64 2 vCPU only |
| Labels in `runs-on` | One: ours, alone |
| Sticky disks in one job | 5 |
| Unused sticky disk | Deleted after 7 days |
| Free Actions cache | A week: 1 GB in total per organization on Free. 10 or 25 GB for each repository on paid plans |
| Longest job | 30 minutes on the Free plan. 6 hours on paid plans. |
| Runner time on the Free plan | 10 hours in total, on `embody-2vcpu-ubuntu-2404` or `embody-2vcpu-ubuntu-2604` only |
| A finished job's log | Kept 10 minutes after the runner ends. After that it is on GitHub only |

## Related Pages

---

- [TestMu Embody overview](/support/docs/embody-overview/)
- [How to start your first TestMu Embody session](/support/docs/embody-quickstart/)
- [TestMu Embody leases and controls](/support/docs/embody-leases-controls/)
- [How to run browser tasks in cloud Chrome](/support/docs/embody-cloud-browser/)
- [TestMu Embody tools](/support/docs/embody-tools/)
- [TestMu Embody FAQs](/support/docs/embody-faqs/)
