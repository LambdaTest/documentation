---
id: embody-check-change-real-phone
title: How to Check a Change on a Real Phone With TestMu Embody
sidebar_label: Test on a Real Phone
description: Learn how to ask a TestMu Embody agent to install a new build on a real phone before a pull request, walk the changed screen and report what it saw.
keywords:
  - testmu embody
  - check a change on a real phone
  - embody real android phone
  - embody real iphone
  - test app build before pull request
  - ai agent real device testing
  - lease_create real-android
  - install apk on real device
  - embody app upload
url: https://www.testmuai.com/support/docs/embody-check-change-real-phone/
site_name: TestMu AI
slug: embody-check-change-real-phone/
canonical: https://www.testmuai.com/support/docs/embody-check-change-real-phone/
---

# How to Check a Change on a Real Phone With TestMu Embody

Before a pull request, ask the TestMu Embody agent to install your new build from an https URL on a real Android phone or real iPhone, walk the changed screen and report what it saw. A 9-minute check costs 72 credits.

For an introduction to the product, see [TestMu Embody overview](/support/docs/embody-overview/). To run your first session, see [How to start your first TestMu Embody session](/support/docs/embody-quickstart/). For more scenarios, see [TestMu Embody use cases](/support/docs/embody-use-cases/).

| Detail | Value |
| --- | --- |
| Machine | Real Android phone or real iPhone |
| Example cost | 9 minutes = 72 credits |
| Plan | Starter and up; the latest models need Builder |

:::note
Rates and limits are subject to change. See [How do credits and plans work in TestMu Embody?](/support/docs/embody-credits-plans/) for current figures.
:::

## Ask

---

Give the agent the build URL and what to check:

```text
Install https://builds.example.com/app-1432.apk on a real Pixel,
sign up with a test account and check the new onboarding screens.
```

To explore without a script, ask the agent to walk a flow as a user would:

```text
Explore our checkout flow on an iPhone and list anything confusing, with screenshots.
```

To check hardware behavior, ask a direct question:

```text
Does our app's camera screen work on a real iPhone?
```

## Tips

---

- **The build must be at an https URL or an `lt://` ID.** The hosted server cannot read files on your computer, and real phones take no uploads. A local build for a real phone returns `NOT_AVAILABLE`. Upload it to TestMu AI app storage and install its `lt://` ID, or host it at an https URL.
- **Real phones can queue.** They come from a shared pool, and a lease waits up to 600 seconds for a free phone. If the lease is not ready after one or two `lease_get {lease_id, wait_seconds: 30}` waits, release it and ask for another `device` and `os_version` from `lease_get {}`, or stop and tell the user.
- **If an install fails, report the error and stop.** Do not retry in a loop or lease more phones to get around it. A build of the wrong type fails with `WRONG_APP_TYPE` (an `.apk` on an iPhone, an `.ipa` on Android).
- **iPhone builds are re-signed.** Re-signing for the phone drops push notifications, App Groups and associated domains, so do not judge those on a real iPhone.
- **A ref goes stale after the first step.** A ref such as `@e4` belongs to one screenshot. After the screen changes, use a selector (`text=`, `id=`, `label=`) or `look` again.
- **Some iPhone screens have no UI tree.** If `look` returns `tree_error` (the home screen, for example), target `x,y`. The phone refuses taps while the tree cannot be read, as `BLOCKED_BY_POLICY`. Open the app with `app_control {action: "launch"}`, `look` and retry.
- **Some actions are blocked on purpose.** `BLOCKED_BY_POLICY` on a real phone (Settings toggles, Control Center, power off) is deliberate. Do not work around it: tell the user.
- **No shell on real phones.** `exec` and `file_transfer` return `UNSUPPORTED_ON_MACHINE`. `device_control` `open_url` is also unsupported: launch Safari (`com.apple.mobilesafari`) or Chrome (`com.android.chrome`) and type the URL.
- **Stop is not available.** `app_control` `stop`, `reset` and `uninstall` return `NOT_AVAILABLE` on real phones. Releasing the lease wipes the phone.
- **Real phones need a paid plan.** A Starter lease runs for up to 2 hours, a Builder lease for 4 hours and a Team lease for 6 hours.

:::warning
Actions on a real phone are real. A message sent or an order placed is sent or placed. Use test accounts, and sign out of any account before you release.
:::

For how sessions and data are handled, see [TestMu Embody security and data](/support/docs/embody-security-data/).
