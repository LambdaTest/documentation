---
id: embody-app-tasks
title: How to Do a Task Inside an App With TestMu Embody
sidebar_label: Automate an App Task
description: Let your coding agent sign in to a mobile app on a real phone or Android emulator and complete a task such as closing a ticket, the way a person would.
keywords:
  - testmu embody app tasks
  - testmu embody
  - ai agent mobile app task
  - automate task in mobile app
  - real android phone for ai agents
  - lease_create real-android
  - embody sensitive true
  - BLOCKED_BY_POLICY
url: https://www.testmuai.com/support/docs/embody-app-tasks/
site_name: TestMu AI
slug: embody-app-tasks/
canonical: https://www.testmuai.com/support/docs/embody-app-tasks/
---

# How to Do a Task Inside an App With TestMu Embody

To do a task inside a mobile app with TestMu Embody, ask your agent to lease a real Android phone or an emulator, install the app, sign in and complete the task the way a person would, then release the machine.

Some work lives inside mobile apps and has no API. The agent fills the form, books, orders or updates the record the way a person would. This page is part of the [TestMu Embody use cases](/support/docs/embody-use-cases/). If you have not connected your agent yet, start with the [Quick Start](/support/docs/embody-quickstart/).

| | |
|---|---|
| Machine | Real phone (`real-android`, `real-ios`) or Android emulator |
| Example cost | 10 minutes on a real phone = 70 credits |
| Plan | Free and up |

:::note
Credit rates, prices and limits on this page are not final and are subject to change. See [TestMu Embody credits and plans](/support/docs/embody-credits-plans/).
:::

## Ask

---

```text
On a real Android phone, install our field-service app from this URL,
sign in with the test account and close ticket 4471 with the note "Replaced filter".
```

## What the Agent Does

---

```text
lease_create {template: "real-android", app: "https://builds.example.com/field.apk", name: "close ticket 4471", idempotency_key: "ticket-4471-001"}
lease_get {lease_id, wait_seconds: 30}    # repeat until the lease is ready
look {lease_id}
act {lease_id, screenshot_id, steps: [
  {action: "type", selector: "id=username", text: "tester@example.com"},
  {action: "type", selector: "id=password", text: "...", sensitive: true},
  {action: "tap",  selector: "text=Sign in"}
]}
wait_for {lease_id, text: "Tickets"}
... open the ticket, type the note, save ...
look {lease_id}      # confirm the ticket shows Closed
lease_release {lease_id}
```

## Install the App

---

- **Real phones.** Pass `app` at `lease_create` or call `app_control {action: "install", source: "https://…" or "lt://…"}` mid-lease. The URL must be https. A local build is `NOT_AVAILABLE`, so upload it to TestMu AI app storage and install its `lt://` ID, or host it at an https URL.
- **Android emulator.** Use `app_upload {url}`, or `app_control` `install` with an `lt://` source.
- **iPhone builds** are re-signed for the phone. That drops push notifications, App Groups and associated domains.
- **Launch** with `app_control {action: "launch", app_id}` using the package or bundle ID, or look and tap the icon.
- **Wrong build for the machine** fails with `WRONG_APP_TYPE` (an `.ipa` on Android, an `.apk` on macOS).
- Real phones have no `exec` and no `file_transfer`. They return `UNSUPPORTED_ON_MACHINE`.

## Rules That Apply

---

- **Your own accounts and apps only.** Use accounts you own or are allowed to use.
- **Type secrets with `sensitive: true`.** The value is redacted in the call log and the action log.
- **Sign out and remove what you added before release.** Release wipes a real phone, so sign-ins and installs do not carry to the next lease, but the agent should still sign out of any account it signed into and remove what it added first.
- **Device settings are blocked.** Wi-Fi, VPN, developer options, reset and power off return `BLOCKED_BY_POLICY`, with the rule name in the message, for example `sensitive_setting` or `power_key`. Do not work around a refusal. Tell the person what was blocked.
- **The notification shade is blocked.** Close it with `key back` or `home`.
- **Do not accept** "Allow USB debugging", wireless debugging or iOS profile-install prompts, and do not try to get a shell on a real phone.
- **A person stays in charge.** The agent should confirm with you before anything that spends money or sends a real message.

:::warning
An agent that works inside a real app takes real actions: it can change records, spend money or send messages that cannot be undone. Ask the agent to confirm with you before any step like that.
:::

## Real Phone Tips

---

- **Phones queue.** Real phones come from a shared pool. If the lease is not ready after one or two `lease_get` waits of 30 seconds, release it and ask for another `device` and `os_version`, or tell the person.
- **`LEASE_RECOVERING`.** The phone is briefly unusable, not billed, and its idle clock is paused. Retry the same call in a few seconds and do not release.
- **`release_reason: device_lost`** means the phone went away. Lease another.
- **iPhone taps refused.** On a real iPhone, if the screen tree cannot be read, taps and swipes can fail as `BLOCKED_BY_POLICY` with rule `unverified_target`, `x`,`y` taps included. Launch the app with `app_control`, look and retry.
- **Alerts.** `device_control` `alert` is `NOT_AVAILABLE` on real phones. Look and tap the alert button.
- **Rotate** with `device_control {action: "rotate", orientation: "portrait" | "landscape"}`, then look again, because `x`,`y` follow the new orientation.
- **Typing** is sent in pieces of up to 1000 bytes. `look` returns a scaled JPEG, so `x`,`y` are in that image's pixels.
- **Debug a failure.** Create with `device_logs: true` to capture the device log from the first second, then read it with `device_logs`.

For lease limits and controls, see [Leases and controls](/support/docs/embody-leases-controls/). For what TestMu Embody logs and blocks, see [Security and fair use](/support/docs/embody-security-data/). For an introduction to the product, see the [TestMu Embody overview](/support/docs/embody-overview/).
