---
id: embody-leases-controls
title: How Do Leases and Look, Act, Wait Work in TestMu Embody?
sidebar_label: Leases, Look, Act and Wait
description: Learn how a TestMu Embody lease moves from queued to released, which options you set at create, how to extend it, and how look, act and wait drive a machine.
keywords:
  - testmu embody leases
  - embody lease_create
  - embody lease_extend
  - embody ttl_seconds idle_timeout_seconds
  - embody release_reason
  - embody look act wait
  - embody wait_for
  - embody device_control
  - ai agent machine control
url: https://www.testmuai.com/support/docs/embody-leases-controls/
site_name: TestMu AI
slug: embody-leases-controls/
canonical: https://www.testmuai.com/support/docs/embody-leases-controls/
---

# How Do Leases and Look, Act, Wait Work in TestMu Embody?

A TestMu Embody lease is one machine held by one account for a limited time, and each lease is one session on the dashboard. On a ready lease, the agent uses look, act and wait to read the screen, act on it and check the result.

This page covers the life of a lease, the options you set when you create one, and the controls the agent uses on every machine. A cloud Chrome session is not a lease: the agent connects Playwright or Puppeteer to it and closes the browser to end it, so nothing on this page applies to it. See [How to run browser tasks in cloud Chrome](/support/docs/embody-cloud-browser/). For an introduction to the product, see [TestMu Embody overview](/support/docs/embody-overview/). To run your first session, see [How to Start Your First TestMu Embody Session](/support/docs/embody-quickstart/). For rates and plan limits, see [Credits and plans](/support/docs/embody-credits-plans/).

## Leases

---

A lease is one machine held by one account for a limited time. Each lease is one session on the dashboard.

### Life of a lease

| State | Meaning | Billed |
| --- | --- | --- |
| Queued | Waiting for a free machine, most often a real phone. A real phone can queue for up to 600 seconds | No |
| Provisioning | The machine is starting | No |
| Ready | The agent can look and act | Yes, from ready to the end |
| Recovering | A real phone is briefly unusable. Its idle clock is paused. Retry the call, and do not release | No |
| Released | Ended by the agent, by its time limit, by the idle timeout or for another reason. The machine is wiped | No |

`lease_get {lease_id}` returns the state, the time left (`seconds_left` and `expires_at`), `idle_seconds_left`, the machine's `capabilities` and, once ended, the `release_reason`. Called with no `lease_id`, it lists your active leases and the templates and OS versions your account may lease.

`lease_create` waits up to 45 seconds. If the answer is `queued` or `provisioning`, call `lease_get {lease_id, wait_seconds: 30}` until the lease is `ready`. When the answer has a `viewer_url`, share it with the person: it is a view-only link to watch the session live, valid for 1 hour.

If a real phone is not ready after one or two waits, or the lease ends with a `failure_reason`, release it and ask for another `device` and `os_version`, or stop and tell the person.

### Why a lease ended

`release_reason` says why a lease is over.

| `release_reason` | Meaning |
| --- | --- |
| `user` | The agent called `lease_release` |
| `expired` | The lease reached `expires_at` |
| `idle` | No machine call for `idle_timeout_seconds` |
| `device_lost` | The phone went away. Lease another |
| `credits_exhausted` | The account ran out of credits |
| `billing_unavailable` | The lease ended before it was ready because billing was down. It was not charged |

Calling `lease_release` on a lease that had already ended says so (`already_ended`).

### Options at create

| Option | What it does |
| --- | --- |
| `template` | Required. The machine type, from `lease_get` |
| `device`, `os_version` | A model such as "iPhone 15" and an OS version. Real devices, emulator and simulator |
| `app` | Real devices: an https URL or `lt://` app id, installed before the lease is ready |
| `name`, `labels` | A session name and key-value labels shown on the dashboard |
| `device_logs` | Capture logcat or iOS syslog from the first second of this lease. Real phones and the emulator. Refused on desktops |
| `ttl_seconds` | How long the lease may run. 60 to 21,600 (6 hours), default 1,800 (30 minutes). A Free account's maximum is 1,800, Builder 4 hours, Team 6 hours. A larger value fails with `INVALID_ARGUMENT` |
| `idle_timeout_seconds` | How long it may sit with no machine call. Default 600 (10 minutes), at most the TTL. It cannot be raised after create |
| `idempotency_key` | Any unique string. Reuse it on a retry so a lost response never leases twice |
| `reuse_if_exists` | Return your active lease with the same template and labels in place of a new one |

Set `ttl_seconds` at create for the time the work needs. The time limit is the guard against forgotten leases, not a plan, so release the lease when you are done.

### Time

- `lease_extend {lease_id, seconds}` works on ready leases only. It moves `expires_at` out, capped at the ready time plus the maximum lifetime, and restarts the idle clock. Call it before `expires_at`.
- When the answer says `capped: true`, it gave less than you asked. Finish, or lease a new machine before the lease expires.
- Extending does not stop the idle timeout. A lease with no machine call for `idle_timeout_seconds` after the extend still ends with `idle`, and `idle_seconds_left` on `lease_get` says when. To leave a lease idle for longer, set a larger `idle_timeout_seconds` at create.
- Only machine calls such as `look`, `act` and `exec` count as activity. Reading the lease does not.
- If work runs past the end time, the lease ends and the machine is wiped. Lease a new one and set up again.

For every limit and error, see [What errors and limits does TestMu Embody have?](/support/docs/embody-errors-limits/)

## Look, Act, Wait

---

The agent reads the screen, acts on it and checks the result. This loop is the same on every machine.

### Look

`look` returns a JPEG screenshot with a `screenshot_id`, its width, height and scale. The long edge is at most 1,024 px on phones and the Simulator, and 1,280 px on desktops. Set `max_edge` from 256 to 1,568 to change it. Where the machine has a UI tree (the Android emulator, real Android, Mac desktops, the iOS Simulator, and some real iPhones), it also returns a compact numbered list of the interactive and labelled elements, each with a ref such as `@e1`.

- `tree: "full"` adds the whole element tree. `tree: "none"` returns only the image.
- On a Mac, `region` zooms into part of the screen at full resolution to read small text.
- `target: "simulator"` looks at the iOS Simulator inside a Mac lease and returns its screenshot and its own element list.
- If the element list cannot be read, such as the iPhone home screen, the result carries `tree_error`. Target by x,y. On a real iPhone, taps, long presses and swipes are refused while the tree cannot be read (`BLOCKED_BY_POLICY` rule `unverified_target`). Open the app with `app_control launch`, look and retry.
- Read `capabilities.tree` in the lease answer to know whether a machine has a tree.

### Act

`act` runs 1 to 20 steps in order and stops at the first failure, unless `stop_on_error: false`.

| Target | Example | When to use |
| --- | --- | --- |
| Ref | `ref: "@e3"` with the look's `screenshot_id` | The first step after a look |
| Selector | `selector: "text=Sign in"`, `"id=email"`, `"label=Close"` | Later steps, and anything you can name |
| Position | `x: 120, y: 640` in screenshot pixels, with `screenshot_id` | Machines without an element list |

Actions: `tap`, `double_tap`, `long_press`, `swipe`, `scroll`, `type`, `key`, `launch`. On desktops also `left_click`, `right_click`, `double_click`, `drag`, `move` and key chords such as `ctrl+s`. Mark passwords and tokens with `sensitive: true` on `type` steps.

A ref needs the `screenshot_id` of the look it came from. After the first step a ref may be stale, so use selectors for later steps or look again. Where there is an element list, `act` waits a moment for the screen to settle and returns what changed. Still verify with `look`.

Some steps are not available on every machine. Real phones and the Simulator take `double_tap`. The Android emulator has no double tap or move, and its long press has a fixed length. On Mac desktops, swipe is a drag. Linux has no drag, and desktops have no long press or horizontal scroll. The Simulator has no scroll, so use swipe. An unsupported step fails with `UNSUPPORTED_ON_MACHINE`.

### Wait

`wait_for` waits until `text` appears, `gone` disappears, or the screen is unchanged for `stable_ms`. `text` and `gone` need an element list and wait at most 15 seconds. `stable_ms` works on any machine and takes 100 to 10,000 ms. The overall timeout is at most 30 seconds. It fails with `WAIT_TIMEOUT`, and then you look at the screen.

### Other controls

`device_control` covers `home`, `back` (Android), `volume_up` and `volume_down` (phones), `rotate` to portrait or landscape (phones and the emulator), and `open_url` in the Simulator. If an action answers `NOT_AVAILABLE` or `UNSUPPORTED_ON_MACHINE`, do what `Next` says. To accept or dismiss an alert, look and tap its button. To open a URL on a real phone, launch Safari or Chrome and type it in the address bar.

`record` starts and stops a screen recording of a desktop, the Simulator (`view: "simulator"`), the Android emulator or a real phone. One recording runs at a time per lease, for up to an hour or until the lease ends. `stop` returns the link to the MP4, and `lease_get` lists recordings under `recordings`.

`logs` reads what happened. `source: actions` shows what agents did on the lease. `app`, `system` and `crash` read a phone's or the emulator's device log. For the full list of tools and error codes, see [TestMu Embody tools](/support/docs/embody-tools/) and [What errors and limits does TestMu Embody have?](/support/docs/embody-errors-limits/)
