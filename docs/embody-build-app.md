---
id: embody-build-app
title: How to Build an App and See It Run With TestMu Embody
sidebar_label: Build and Run an App
description: Learn how a TestMu Embody agent builds your iOS app on a Mac lease, runs the unit tests, opens the app in the iOS Simulator and checks the result.
keywords:
  - testmu embody build app
  - embody ios simulator
  - embody mac lease
  - xcodebuild test on cloud mac
  - ai agent build and run ios app
  - embody lease_create
  - embody simulator install launch
  - embody exec
url: https://www.testmuai.com/support/docs/embody-build-app/
site_name: TestMu AI
slug: embody-build-app/
canonical: https://www.testmuai.com/support/docs/embody-build-app/
---

# How to Build an App and See It Run With TestMu Embody

Your agent writes the code. On a TestMu Embody Mac lease it can also compile it, run the tests, open the app in the iOS Simulator and look at the result. A 20-minute run costs 30 credits at 1.5 credits a minute.

For other use cases, see [TestMu Embody use cases](/support/docs/embody-use-cases/). To run your first session, see [How to start your first TestMu Embody session](/support/docs/embody-quickstart/).

:::note
Plans, prices, credits and limits on this page are not final and are subject to change. See [How credits and plans work in TestMu Embody](/support/docs/embody-credits-plans/) for the current rates.
:::

| | |
| --- | --- |
| Machine | Mac (`ios-simulator` or `macos-...`) |
| Example cost | 20 minutes = 30 credits |
| Plan | Free and up (a Free lease lasts at most 30 minutes) |

## Ask

---

```text
Build this repo's iOS app on a TestMu Embody Mac, run the unit tests,
open it in the simulator and tell me if the home screen matches the design.
```

## What the Agent Does

---

The `ios-simulator` template leases a Mac with the iOS Simulator already booted. It is billed as that Mac. To pick the macOS version yourself, lease a `macos-...` template and boot the Simulator with `simulator {action: "boot"}`.

```text
lease_create {template: "ios-simulator", device: "iPhone 17 Pro",
              ttl_seconds: 1800, name: "ios build",
              idempotency_key: "build-run-01"}

exec {lease_id, command: "git clone https://github.com/you/app.git && cd app && xcodebuild test -scheme App -destination 'platform=iOS Simulator,name=iPhone 17 Pro'",
      timeout_seconds: 600}

exec {lease_id, command: "cd app && xcodebuild -scheme App -sdk iphonesimulator -derivedDataPath build && ditto -c -k --keepParent build/Build/Products/Debug-iphonesimulator/App.app ~/agent-apps/App.zip"}

simulator {lease_id, action: "install", path: "~/agent-apps/App.zip"}
simulator {lease_id, action: "launch", bundle_id: "com.you.app"}

look {lease_id, target: "simulator"}
act  {lease_id, target: "simulator", screenshot_id: "...", steps: [{action: "tap", x: 120, y: 640}]}

lease_release {lease_id}
```

When the lease answer includes a `viewer_url`, the agent shares it so you can watch the build and the app live. The link is view-only and valid for 1 hour.

## Install a Build From a URL

---

The install call depends on the machine. Local files never reach the hosted server, so host the build at an https URL the machine can reach.

| Machine | Install | Launch |
| --- | --- | --- |
| `macos-...` or `ios-simulator` | `exec {command: "curl -fLo ~/agent-apps/App.zip <https url>"}`, then `simulator {action: "install", path: "~/agent-apps/App.zip"}` | `simulator {action: "launch", bundle_id}` |
| `android-emulator` | `app_upload {url}` | `app_control {action: "launch", app_id}` |
| `real-android`, `real-ios` | `app_control {action: "install", source}` with an https URL or an `lt://` ID | `app_control {action: "launch", app_id}` |

- **The Simulator takes a zipped simulator `.app`.** Create it with `ditto -c -k --keepParent MyApp.app MyApp.zip`. An `.ipa` is a device build and fails with `WRONG_APP_TYPE` on macOS. Use a real iPhone for an `.ipa`.
- **If an install fails, report the error and stop.** Do not retry in a loop or lease more machines to get around it.

## Tips

---

- **Long commands.** `exec` runs up to 600 seconds a call (default 60) and keeps the end of output over 20,000 characters. For a longer job, detach it with `nohup ... > ~/out.log 2>&1 &` and read the file later. A lost `exec` response is never retried, so check the machine's state before you run the command again.
- **Files.** `file_transfer` pushes and pulls files and lists directories. A pull returns up to 256 KB inline. On a Mac, a bigger file comes in parts with `offset` and `length`.
- **Secrets.** Pass `sensitive: true` on `exec` to keep the command out of the logs.
- **Simulator input.** The Simulator takes tap, double_tap, long_press, swipe, type and key. It has no scroll, so swipe instead. A `look` or `act` before the Simulator boots fails with `SIMULATOR_NOT_BOOTED`: run `simulator {action: "boot"}`.
- **Refs go stale.** After the first step of an `act`, a ref such as `@e3` may be stale. Use selectors (`text=`, `id=`, `label=`) for later steps, or `look` again.
- **Simulator logs.** Run `xcrun simctl spawn booted log show --last 5m --style compact` with `exec`.
- **Mac apps.** Start a GUI app with `open -a <App>`. An app run straight from `exec` stays behind Finder and your typing goes to Finder.
- **Lease length.** A Free lease lasts at most 30 minutes (Builder 4 hours, Team 6 hours). `lease_extend` moves `expires_at` out, capped at the plan maximum. A lease with no machine call for 10 minutes ends as `idle`.
- **Android.** Use `android-emulator`. It has a shell, takes `app_upload {url}` and gives logcat with `device_logs`.
- **Everything is wiped at release.** Pull anything you want to keep before you release.
