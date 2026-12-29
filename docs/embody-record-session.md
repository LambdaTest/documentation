---
id: embody-record-session
title: How to Record a Session in TestMu Embody
sidebar_label: Record a Session
description: Start a screen recording on a TestMu Embody lease with the record tool, stop it to get the MP4 link and learn the limits that apply.
keywords:
  - testmu embody record session
  - embody screen recording
  - record ai agent session
  - record tool mcp
  - ios simulator recording
  - android emulator recording
  - real phone recording
  - lease_get recordings
url: https://www.testmuai.com/support/docs/embody-record-session/
site_name: TestMu AI
slug: embody-record-session/
canonical: https://www.testmuai.com/support/docs/embody-record-session/
---

# How to Record a Session in TestMu Embody

To record a TestMu Embody session, call the `record` tool with `{action: "start"}` on your lease, do the work, then call it with `{action: "stop"}`. The stop answer returns the link to the MP4. Recording is off unless you start it.

Use a recording when you want a video of what the agent did. It works on desktops, the iOS Simulator, the Android emulator and real phones. For the full list of use cases, see [TestMu Embody use cases](/support/docs/embody-use-cases/).

## Availability

---

| Item | Detail |
| --- | --- |
| Machine | Mac and Linux desktops, iOS Simulator, Android emulator, real Android phones and real iPhones |
| Plan | Free and up; a real phone needs Starter or higher |

## Start and Stop a Recording

---

```text
record {lease_id, action: "start"}                      # the whole screen
record {lease_id, action: "start", view: "simulator"}   # only the iOS Simulator, on a macOS lease
... do the work ...
record {lease_id, action: "stop"}  -> url of the MP4
```

On a real phone, `record` captures the whole screen. The `view: "simulator"` option is for the iOS Simulator on a macOS lease only.

## Limits and Behavior

---

- **One recording per lease at a time.** Start a second one only after you stop the first.
- **At most an hour each.** A recording ends when you call `stop`, after an hour, or when the lease ends.
- **The lease service keeps each recording as an MP4.** The `stop` answer includes its `url`, and `lease_get` lists every recording under `recordings`.
- **Download** the MP4 with the same TestMu AI credentials you use for the lease, also after the lease has ended.
- **Pass `lease_id`.** Once you hold more than one lease, name the lease you mean on every call.
- **Recording a browser.** `record` works on a leased machine, so to record a web session, open the browser on a Linux desktop or a Mac lease. A [cloud Chrome](/support/docs/embody-cloud-browser/) session has no video; take screenshots from your Playwright or Puppeteer script.

:::tip
Pair a recording with the action log. `logs` with `source: "actions"` lists what agents did on the lease, in order, so you can match the video to each step.
:::

## Related Guides

---

- [Quick Start](/support/docs/embody-quickstart/) shows how to connect your agent and lease a machine.
- [Leases and controls](/support/docs/embody-leases-controls/) explains lease time and release.
- [Credits and plans](/support/docs/embody-credits-plans/) explains how credits are billed per minute.
