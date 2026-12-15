---
id: embody-store-screenshots
title: How to Capture App Store Screenshots With TestMu Embody
sidebar_label: Capture Store Screenshots
description: Have a TestMu Embody agent open each screen of your app in each language on an iOS Simulator or Android emulator and save full-size PNG screenshots.
keywords:
  - testmu embody screenshots
  - capture app store screenshots
  - ios simulator screenshots
  - android emulator screenshots
  - localized store screenshots
  - xcrun simctl screenshot
  - embody use cases
  - ai agent screenshots
url: https://www.testmuai.com/support/docs/embody-store-screenshots/
site_name: TestMu AI
slug: embody-store-screenshots/
canonical: https://www.testmuai.com/support/docs/embody-store-screenshots/
---

# How to Capture App Store Screenshots With TestMu Embody

Ask a TestMu Embody agent to install your build on an iOS Simulator or Android emulator. It opens each screen in each language and saves full-size PNG screenshots. This takes about 15 minutes, or 23 credits, on the Free plan and up.

For other tasks you can hand to an agent, see the [TestMu Embody use cases](/support/docs/embody-use-cases/). For an introduction to the product, see [TestMu Embody overview](/support/docs/embody-overview/).

| Item | Value |
| --- | --- |
| Machine | iOS Simulator (`ios-simulator`) or Android emulator (`android-emulator`) |
| Example cost | 15 minutes = 23 credits |
| Plan | Free and up |

:::note
Credit rates, prices and limits are subject to change. For how credits and plans work, see [How do credits and plans work in TestMu Embody?](/support/docs/embody-credits-plans/). To run your first session, see [How to start your first TestMu Embody session](/support/docs/embody-quickstart/).
:::

## Ask

---

Give the agent a prompt like this one.

```text
On an iPhone 17 Pro simulator, install our build and capture the home,
search and profile screens in English, German and Japanese.
```

## What the Agent Does

---

The agent leases an iOS Simulator that is already booted, downloads and installs your build, and then loops over the languages and the screens. For each language it sets the language and relaunches the app. For each screen it navigates there, checks the screen and captures a PNG on the machine. It pulls the files and releases the lease.

```text
lease_create {template: "ios-simulator", device: "iPhone 17 Pro", name: "store screenshots", idempotency_key: "shots-001"}
exec {command: "curl -fLo ~/agent-apps/App.zip https://builds.example.com/App.zip"}
simulator {action: "install", path: "~/agent-apps/App.zip"}
exec {command: "mkdir -p ~/shots"}

for lang in [en, de, ja]:
    exec {command: "xcrun simctl terminate booted com.you.app"}
    exec {command: "xcrun simctl spawn booted defaults write -g AppleLanguages '(<lang>)'"}
    simulator {action: "launch", bundle_id: "com.you.app"}

    for screen in [home, search, profile]:
        look {target: "simulator"}                                   # find the tab or button
        act {target: "simulator", screenshot_id, steps: [{action: "tap", selector: "label=<screen>"}]}
        wait_for {target: "simulator", stable_ms: 1000}               # let the screen settle
        exec {command: "xcrun simctl io booted screenshot ~/shots/<lang>-<screen>.png"}

for each file in ~/shots:
    file_transfer {action: "pull", remote_path: "~/shots/<lang>-<screen>.png", offset: 0, length: 262144}
    # repeat with next_offset until the whole file is read

lease_release {lease_id}
```

The loop runs three languages by three screens, so it saves nine files. The `<lang>` and `<screen>` values are placeholders the agent fills in. Check the first screenshot of each language before the agent captures the rest.

## Pull Large Files

---

A store-size PNG is often larger than 256 KB. `file_transfer` `pull` returns a file inline only up to 256 KB. On a macOS lease, pull a larger file in parts with `pull {remote_path, offset, length}`, at most 262144 bytes each. The answer's `next_offset` says where the next part starts.

## iOS Simulator Details

---

- **Start.** `lease_create` with `template: "ios-simulator"` gives a Mac with the Simulator booted when the lease is ready. Pick the model with `device` and the iOS version with `os_version`. It is billed as that Mac. To choose the macOS version yourself, lease a `macos-…` template and run `simulator {action: "boot"}`.
- **Build.** Use a simulator `.app` zipped with `ditto -c -k --keepParent MyApp.app MyApp.zip`. An `.ipa` is a device build and fails with `WRONG_APP_TYPE` here. Download it onto the VM with `exec` and `curl -fLo ~/agent-apps/App.zip <https url>`, because local files never reach the hosted server.
- **Screen.** `look` with `target: "simulator"` returns the Simulator screenshot and its UI tree. `act` and `wait_for` take `target: "simulator"` too.
- **Input.** The Simulator supports tap, double tap, long press, swipe, type and key. It has no scroll, so swipe instead. It does not rotate.
- **Not booted.** A `look` or `act` before boot fails with `SIMULATOR_NOT_BOOTED`. Run `simulator {action: "boot"}`.
- **Deep links.** `simulator {action: "open_url", url}` opens a deep link straight to a screen.
- **Reset the app.** `xcrun simctl terminate booted <bundle id>` stops the app. `shutdown` is not available, so boot another device or release for a fresh VM.
- **Logs.** Run `exec` with `xcrun simctl spawn booted log show --last 5m --style compact`.

## Android Emulator Details

---

- **Start.** `lease_create` with `template: "android-emulator"`. Pick the version with `os_version`.
- **Build.** Upload an `.apk` with `app_upload {url}` (an https URL), or install an `lt://` ID with `app_control {action: "install", source: "lt://…"}`. Launch with `app_control {action: "launch", app_id}`.
- **Files.** The emulator supports `exec` and `file_transfer`. For a pulled file larger than 256 KB, split it with `exec` (`split -b 262144 <file> <file>.part-`) and pull each part.
- **Reset the app.** `app_control` `stop` and `reset` are not available. Use the `exec` commands the error names: `am force-stop <package>` and `pm clear <package>`.
- **Rotate.** `device_control {action: "rotate", orientation: "landscape"}` rotates the emulator. Then `look` again, because `x`,`y` follow the new orientation.
- **Logs.** Create with `device_logs: true`, then read `device_logs`.

## Tips

---

- **Full-size images.** `look` returns a JPEG scaled for the agent to read: the long edge is at most 1024 pixels on phones and the Simulator, and `max_edge` accepts 256 to 1568. For store-size PNGs, capture on the machine with a shell command and pull the file.
- **Pick the model** with `device` and the iOS version with `os_version`. `lease_get {}` lists the models and versions your account can lease.
- **Verify each screen.** Use `look` or `wait_for` before each capture. Never assume a tap worked.
- **Release when done.** Idle time is charged, and an idle lease ends after 10 minutes by default.

For how to control and release a lease, see [Leases and controls in TestMu Embody](/support/docs/embody-leases-controls/). For how TestMu Embody handles your build and data, see [Security and data in TestMu Embody](/support/docs/embody-security-data/).
