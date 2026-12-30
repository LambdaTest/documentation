---
id: embody-use-cases
title: What Can You Do With TestMu Embody?
sidebar_label: Use Cases
description: See what you can build, test and operate with TestMu Embody on a machine or in a cloud Chrome, which machine each use case needs, and which plan it needs.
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
  - browser automation use cases for ai agents
  - web agent use cases
url: https://www.testmuai.com/support/docs/embody-use-cases/
site_name: TestMu AI
slug: embody-use-cases/
canonical: https://www.testmuai.com/support/docs/embody-use-cases/
---

# What Can You Do With TestMu Embody?

TestMu Embody is not only a test runner. It gives your agent its own machine for as long as the work needs it: a macOS VM, a Linux desktop, an Android emulator, a real Android phone or a real iPhone. For web tasks it gives the agent a cloud Chrome, with no machine to lease. This page lists each use case with its machine and example length.

For an introduction to the product, see [TestMu Embody overview](/support/docs/embody-overview/). To run your first session, see [How to start your first TestMu Embody session](/support/docs/embody-quickstart/).

:::note
Plans, prices and limits are not final and are subject to change. The pricing page is the source of truth.
:::

TestMu Embody bills per minute in TestMu AI credits; 100 credits cost $1. For how billing works and what each plan includes, see [How do credits and plans work in TestMu Embody?](/support/docs/embody-credits-plans/)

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
| Work on the web | Runs Playwright or Puppeteer scripts, checks a preview or localhost, sees a site from another country, or extracts data, in a cloud Chrome | [Run browser tasks in cloud Chrome](/support/docs/embody-cloud-browser/) |
| Cross the web and the device | Does a step in a mobile app on a phone and checks the result on the web, or the other way round | [Chrome and a device together](/support/docs/embody-cloud-browser/#chrome-and-a-device-together) |

TestMu Embody also runs your GitHub Actions jobs. To set this up, see [How to run GitHub Actions jobs on TestMu Embody runners](/support/docs/embody-runners/).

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

```text
Run our Playwright smoke tests on cloud Chrome and tell me what failed.
```

```text
My app runs on localhost:3000 and my tunnel `dev` is running. Check the login page in cloud Chrome.
```

```text
Open our pricing page as a visitor from the UK and compare it with the US page.
```

```text
Check our signup page in cloud Chrome, then open it in Safari on a real iPhone and tell me what differs.
```

## Watch a Session Live

---

When a lease answer includes a `viewer_url`, the agent shares it with you. It is a view-only link to watch the session live, and it is valid for 1 hour. A cloud Chrome session can be watched live on the dashboard too.

## Build

---

| Use case | Machine | Example | Plan |
| --- | --- | --- | --- |
| [Build an app and run its tests](/support/docs/embody-build-app/) | Mac | One 20-minute build and test run | Free and up |
| [See the app while building it](/support/docs/embody-build-app/) | iOS Simulator or Android emulator | 10 minutes of preview | Free and up |
| [Run the backend beside the app](/support/docs/embody-linux-backend/) | Linux desktop | 1 hour | Free and up |

## Test

---

| Use case | Machine | Example | Plan |
| --- | --- | --- | --- |
| [Check a change before the pull request](/support/docs/embody-check-change-real-phone/) | Real phone | 9 minutes | Starter and up; the latest models need Builder |
| [Cover many devices at once](/support/docs/embody-many-devices/) | Real phones | A 6-minute flow on 4 phones | Builder and up |
| [Reproduce a customer bug](/support/docs/embody-debug-device-logs/) | Real phone, exact model | 15 minutes | Starter and up; the latest models need Builder |
| [Explore an app and report what breaks](/support/docs/embody-check-change-real-phone/) | Real phone or emulator | 15 minutes on an emulator | Free and up on an emulator; Starter and up on a real phone |
| [Run the tests you already have](/support/docs/embody-build-app/) | Mac, emulator or Linux | 30 minutes on an emulator | Free and up |

## Browse

---

Most of these use cases run in cloud Chrome, with no lease, on the Free plan and up. The two that use a real phone need Starter or higher. Each links to the prompt and the setting it needs.

| Use case | Where it runs | Example | Plan |
| --- | --- | --- | --- |
| [Run the Playwright or Puppeteer scripts you already have](/support/docs/embody-cloud-browser/#test) | Cloud Chrome | A 5-minute smoke suite | Free and up |
| [Check a preview deployment before merging](/support/docs/embody-cloud-browser/#test) | Cloud Chrome | 5 minutes | Free and up |
| [Test a site on localhost or staging](/support/docs/embody-cloud-browser/#test-localhost-and-private-sites) | Cloud Chrome with your tunnel | 10 minutes | Free and up |
| [Let a coding agent check its own web change](/support/docs/embody-cloud-browser/#test) | Cloud Chrome | 3 minutes a check | Free and up |
| [Run checks in parallel](/support/docs/embody-cloud-browser/#test) | Cloud Chrome, one connection per task | 30 URLs, 5 at a time | Builder and up for 5 at a time |
| [See a site from another country](/support/docs/embody-cloud-browser/#see-a-site-from-another-country) | Cloud Chrome with `geoLocation` | 5 minutes a country | Free and up |
| [Research and extract data from websites](/support/docs/embody-cloud-browser/#web-tasks-for-agents) | Cloud Chrome | 10 minutes | Free and up |
| [Fill in and submit a form](/support/docs/embody-cloud-browser/#web-tasks-for-agents) | Cloud Chrome | 5 minutes | Free and up |
| [Evaluate a web agent](/support/docs/embody-cloud-browser/#web-tasks-for-agents) | Cloud Chrome, one fresh browser a run | 50 runs of 3 minutes | Free and up; more parallel sessions on paid plans |
| [Check a page in Safari on a real iPhone](/support/docs/embody-check-change-real-phone/) | Real iPhone | 9 minutes | Starter and up; the latest models need Builder |
| [Check a web flow and its mobile app together](/support/docs/embody-cloud-browser/#chrome-and-a-device-together) | Cloud Chrome and a real phone | 10 minutes | Starter and up |
| [Watch and record a browser session](/support/docs/embody-record-session/) | A browser on a Linux desktop or Mac lease | 10 minutes | Free and up |

## Operate

---

| Use case | Machine | Example | Plan |
| --- | --- | --- | --- |
| [Do a task inside an app](/support/docs/embody-app-tasks/) | Real phone or emulator | 10 minutes on a real phone | Free and up on an emulator; Starter and up on a real phone |
| [Store screenshots in every language](/support/docs/embody-store-screenshots/) | iOS Simulator or Android emulator | 15 minutes | Free and up |
| [Evaluate an agent](/support/docs/embody-evaluate-agent/) | Android emulator | 100 runs of 4 minutes | Starter and up for 100 runs |
| [Record a demo or a proof video](/support/docs/embody-record-session/) | Mac, Linux, simulator, emulator or real phone | 10 minutes on a Mac, simulator or emulator | Free and up; a real phone needs Starter or higher |

## Give Each of Your Users a Device

---

Enterprise customers can give each of their users a device. This use case is priced by use, on any machine type, and is set by contract. For plan details, see [How do credits and plans work in TestMu Embody?](/support/docs/embody-credits-plans/)

| Use case | Machine | Example | Plan |
| --- | --- | --- | --- |
| Give each of your users a device | Any | Priced by use | Enterprise |
