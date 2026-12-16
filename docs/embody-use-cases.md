---
id: embody-use-cases
title: What Can You Do With TestMu Embody?
sidebar_label: Use Cases
description: See what you can build, test and operate with TestMu Embody, which machine each use case needs, and what it costs in credits at the listed rates.
keywords:
  - testmu embody use cases
  - embody real device testing
  - ai agent mobile app testing
  - build ios app with ai agent
  - reproduce customer bug on real phone
  - test on many devices at once
  - evaluate ai agent on android emulator
  - app store screenshots every language
  - embody credit examples
url: https://www.testmuai.com/support/docs/embody-use-cases/
site_name: TestMu AI
slug: embody-use-cases/
canonical: https://www.testmuai.com/support/docs/embody-use-cases/
---

# What Can You Do With TestMu Embody?

TestMu Embody is not only a test runner. It gives your agent its own machine for as long as the work needs it: a macOS VM, a Linux desktop, an Android emulator, a real Android phone or a real iPhone. This page lists each use case with its machine and example cost.

For an introduction to the product, see [TestMu Embody overview](/support/docs/embody-overview/). To run your first session, see [How to start your first TestMu Embody session](/support/docs/embody-quickstart/).

:::note
The credit figures on this page are worked examples at the listed rates, not measurements. Plans, prices, credits and limits are not final and are subject to change. The pricing page is the source of truth.
:::

100 credits cost $1. For the rate of each machine and what each plan includes, see [How do credits and plans work in TestMu Embody?](/support/docs/embody-credits-plans/)

## Use Cases by Type of Work

---

Use TestMu Embody whenever the work needs a device or a desktop that your own computer does not have.

| Theme | What the agent does | Guide |
| --- | --- | --- |
| Develop and see it run | Builds on a macOS VM or installs a build on a phone, then looks at it, uses it and fixes what it sees | [Build and run an app](/support/docs/embody-build-app/) |
| Debug | Reproduces the bug and reads the device's own logs (logcat, iOS syslog) from the same moment | [Debug with device logs](/support/docs/embody-debug-device-logs/) |
| Explore | Walks an app or a flow as a user would and reports what it finds, with screenshots | [Explore an app on a real phone](/support/docs/embody-check-change-real-phone/) |
| Check on real hardware | Uses real iPhones and Android phones for what a simulator or emulator cannot show | [Check a change on a real phone](/support/docs/embody-check-change-real-phone/) |
| Do a task | Handles anything that needs a real phone or desktop: set up an environment, run a script on Linux, use an app | [Do a task inside an app](/support/docs/embody-app-tasks/) |
| Test | Runs a flow, verifies the result and keeps evidence | [Test many devices at once](/support/docs/embody-many-devices/) |

## Example Requests

---

Paste any of these into your agent once the `embody` server is connected:

```text
Build this iOS app on a Mac and show me the settings screen in the Simulator.
```

```text
Install this APK on a real Android phone, sign up with a test account, and tell me where it crashes, with the device logs.
```

```text
Explore our checkout flow on an iPhone and list anything confusing, with screenshots.
```

```text
Run this script on a Linux box and give me the output.
```

```text
Does our app's camera screen work on a real iPhone?
```

## Watch a Session Live

---

When a lease answer includes a `viewer_url`, the agent shares it with you. It is a view-only link to watch the session live, and it is valid for 1 hour.

## Build

---

| Use case | Machine | Example | Credits | Plan |
| --- | --- | --- | --- | --- |
| [Build an app and run its tests](/support/docs/embody-build-app/) | Mac | One 20-minute build and test run | 30 | Free and up |
| [See the app while building it](/support/docs/embody-build-app/) | iOS Simulator or Android emulator | 10 minutes of preview | 15 | Free and up |
| [Run the backend beside the app](/support/docs/embody-linux-backend/) | Linux desktop | 1 hour | 18 | Free and up |

## Test

---

| Use case | Machine | Example | Credits | Plan |
| --- | --- | --- | --- | --- |
| [Check a change before the pull request](/support/docs/embody-check-change-real-phone/) | Real phone | 9 minutes | 72 | Free and up; the latest models need Builder |
| [Cover many devices at once](/support/docs/embody-many-devices/) | Real phones | A 6-minute flow on 4 phones | 192 | Builder and up |
| [Reproduce a customer bug](/support/docs/embody-debug-device-logs/) | Real phone, exact model | 15 minutes | 120 | Free and up; the latest models need Builder |
| [Explore an app and report what breaks](/support/docs/embody-check-change-real-phone/) | Real phone or emulator | 15 minutes on an emulator | 23 | Free and up |
| [Run the tests you already have](/support/docs/embody-build-app/) | Mac, emulator or Linux | 30 minutes on an emulator | 45 | Free and up |

## Operate

---

| Use case | Machine | Example | Credits | Plan |
| --- | --- | --- | --- | --- |
| [Do a task inside an app](/support/docs/embody-app-tasks/) | Real phone or emulator | 10 minutes on a real phone | 80 | Free and up |
| [Store screenshots in every language](/support/docs/embody-store-screenshots/) | iOS Simulator or Android emulator | 15 minutes | 23 | Free and up |
| [Evaluate an agent](/support/docs/embody-evaluate-agent/) | Android emulator | 100 runs of 4 minutes | 600 | Starter and up for 100 runs |
| [Record a demo or a proof video](/support/docs/embody-record-session/) | Mac, Linux, simulator, emulator or real phone | 10 minutes on a Mac, simulator or emulator | 15 | Free and up |

## Give Each of Your Users a Device

---

Enterprise customers can give each of their users a device. This use case is priced by use, on any machine type, and is set by contract. For plan details, see [How do credits and plans work in TestMu Embody?](/support/docs/embody-credits-plans/)

| Use case | Machine | Example | Credits | Plan |
| --- | --- | --- | --- | --- |
| Give each of your users a device | Any | Priced by use | By contract | Enterprise |

## How the Credit Examples Add Up

---

Each example is the minutes multiplied by the machine's credits a minute, with the session total rounded up to the next whole credit. 100 credits cost $1.

| Example | Calculation | Credits | Dollars |
| --- | --- | --- | --- |
| Build and test run on a Mac | 20 minutes x 1.5 | 30 | $0.30 |
| Preview on a simulator or emulator | 10 minutes x 1.5 | 15 | $0.15 |
| Backend on Linux | 60 minutes x 0.3 | 18 | $0.18 |
| Check a change on a real phone | 9 minutes x 8 | 72 | $0.72 |
| Cover many devices | 4 phones x 6 minutes x 8 | 192 | $1.92 |
| Reproduce a customer bug | 15 minutes x 8 | 120 | $1.20 |
| Explore an app on an emulator | 15 minutes x 1.5 = 22.5, rounded up | 23 | $0.23 |
| Run the tests you already have | 30 minutes x 1.5 | 45 | $0.45 |
| Do a task inside an app | 10 minutes x 8 | 80 | $0.80 |
| Store screenshots in every language | 15 minutes x 1.5 = 22.5, rounded up | 23 | $0.23 |
| Evaluate an agent | 100 runs x 4 minutes x 1.5 | 600 | $6.00 |
| Record a demo or a proof video | 10 minutes x 1.5 | 15 | $0.15 |

Real phones come from a shared pool and can queue until one is free, so use an emulator or the iOS Simulator unless the work needs real hardware. Real phones cost 8 credits a minute. Macs, iOS Simulators and Android emulators cost 1.5 credits a minute. A Linux desktop costs 0.3 credits a minute. A cloud browser session costs 0.8 credits a minute on Mac and 0.1 on Linux.

The recording example uses the 1.5 credits a minute rate of a Mac, simulator or emulator. On a Linux desktop, the same 10 minutes costs 3 credits, and on a real phone it costs 80.
