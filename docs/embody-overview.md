---
id: embody-overview
title: What Is TestMu Embody?
sidebar_label: Overview
description: TestMu Embody gives an AI agent its own machine, from a real iPhone to a Linux desktop, and a cloud Chrome for web tasks, through one account and one hosted MCP server.
keywords:
  - testmu embody
  - what is testmu embody
  - embody overview
  - agent sandbox
  - ai agent sandbox
  - embody mcp server
  - real device for ai agents
  - cloud browser for ai agents
  - browser infrastructure for ai agents
url: https://www.testmuai.com/support/docs/embody-overview/
site_name: TestMu AI
slug: embody-overview/
canonical: https://www.testmuai.com/support/docs/embody-overview/
---

# What Is TestMu Embody?

[TestMu Embody](https://www.testmuai.com/embody/) gives an AI agent its own machine to see, tap, type, run and install on: a real iPhone, a real Android phone, an Android emulator, an iOS Simulator, a Mac or a Linux desktop. For web tasks, it also gives the agent a cloud Chrome on Linux or macOS that Playwright or Puppeteer connects to over CDP, with no machine to lease. The agent connects over one hosted MCP server, then releases the machine and it is wiped for the next user.

One account covers the browser and the device. The same agent can check a page in cloud Chrome, open it in Safari on a real iPhone, and test the mobile app behind it, on one balance of credits.

:::note
If you are an AI agent, follow the lease, work and release flow in [How it works](#how-it-works) below. Lease a machine only when you need it, and release it as soon as the work is done so you do not spend credits on an idle machine. For a full walk-through, see [Quick Start](/support/docs/embody-quickstart/).
:::

TestMu Embody is a hosted Model Context Protocol (MCP) server. It works with Claude Code, Cursor, VS Code and GitHub Copilot, Codex, Claude Desktop and any MCP client that speaks Streamable HTTP. Your agent signs in through the browser with your TestMu AI account and leases a machine by the minute. When the work is done the agent releases the machine and it is wiped for the next user. There is nothing to build or install on your computer.

:::note
This is not the TestMu AI MCP server for test data (`mcp.lambdatest.com`). To drive a machine, connect the `embody` server at `https://embody-mcp.lambdatest.com/mcp`.
:::

```bash
# 1. Connect (Claude Code)
claude mcp add --transport http embody https://embody-mcp.lambdatest.com/mcp

# 2. Ask your agent for something that needs a device
"Open our signup screen on a real iPhone and check the layout."

# 3. The agent leases, works and releases
lease_create {template: "real-ios"}
look  ->  act  ->  wait_for
lease_release

# Web only? No lease: connect Playwright or Puppeteer to a cloud Chrome
browser_endpoint {}  ->  endpoint, headers
```

To have your agent set itself up, paste this prompt into it:

```text
Set me up for TestMu Embody.
1. Add the TestMu Embody MCP server, named embody: https://embody-mcp.lambdatest.com/mcp
2. Install the embody skill from https://github.com/LambdaTest/embody/tree/main/.claude/skills/embody
3. Sign me in: tell me the step to authenticate in this client, then wait until I say it is done.
4. List what my account can lease, start a session on an Android emulator, take a screenshot, and release it.
```

## What You Can Do With TestMu Embody

---

- **Build and see it run.** Compile on a Mac, open the app in the iOS Simulator, fix what looks wrong.
- **Check on real hardware.** Install a build on a real phone and walk the changed screen.
- **Debug with device logs.** Reproduce a crash and read logcat or iOS syslog from the same moment.
- **Explore.** Walk an app or a flow as a user would, and report what you find with screenshots.
- **Do a task.** Set up an environment, run a script, use an app: anything that needs a device or desktop.
- **Test.** Run a flow, verify the result and keep evidence.
- **Work on the web.** Run your Playwright or Puppeteer scripts, check a preview or a localhost build, see a site from another country, or extract data, in a cloud Chrome.
- **Cross the web and the device.** Place an order in the mobile app on a real phone, then confirm it in the web admin in Chrome.

See more examples in [TestMu Embody use cases](/support/docs/embody-use-cases/).

## How It Works

---

1. **Lease.** `lease_create` picks a machine template and, if you want, an OS version, a device model and a session name. It waits up to 45 seconds. When the answer includes a `viewer_url`, open it to watch the session live (view only).
2. **Look.** `look` returns a screenshot and, where the machine has one, a numbered list of what is on screen (`@e1`, `@e2`, ...).
3. **Act.** `act` sends up to 20 steps: tap, type, swipe, scroll, press a key, launch an app.
4. **Wait.** `wait_for` waits for text to appear, an element to go, or the screen to settle. Verify every action: never assume it worked.
5. **Release.** `lease_release` ends the lease, also after a failure. The machine is wiped for the next user and the session record stays in your account.

## Machine Templates

---

| Template | Machine | Best for |
| --- | --- | --- |
| `android-emulator` | Android emulator, with shell and files | Android apps, fast iteration |
| `ios-simulator` | macOS VM with the iOS Simulator already booted | Running an iOS app quickly |
| `macos-...` | macOS VM with Xcode; the Simulator runs inside it | Building iOS and macOS apps, Mac tools |
| `ubuntu` | Linux desktop VM | Scripts, CLI tools, browsers on Linux |
| `real-android` | A real Android phone | Hardware, OEM behavior, real performance |
| `real-ios` | A real iPhone | Hardware, real performance, what the Simulator cannot show |

Use the emulator or the Simulator unless the work needs real hardware. Real phones come from a shared pool and can queue until one is free. Run `lease_get` with no arguments to list the templates your account may lease. A cloud Chrome session needs no template and no lease: see [Browsers](#browsers). TestMu Embody bills per minute in TestMu AI credits; see [TestMu Embody credits and plans](/support/docs/embody-credits-plans/) and the [TestMu AI pricing page](https://www.testmuai.com/pricing/).

:::note
Credit rates and plan limits are subject to change.
:::

## Browsers

---

TestMu Embody gives an agent a browser in two ways. Pick by what the task needs.

| | Cloud Chrome | A browser on a leased machine |
| --- | --- | --- |
| What it is | A cloud Chrome on Linux or macOS, already running | Safari on a real iPhone or the iOS Simulator, Chrome on a real Android phone, or a desktop browser on a Mac or Linux desktop |
| How the agent drives it | Playwright, Puppeteer or any CDP client | `look`, `act` and `wait_for`, like a person |
| Lease | None. `browser_endpoint` returns the endpoint, or a script connects on its own | `lease_create`, then `lease_release` |
| Best for | Existing scripts, web checks, localhost through a tunnel, another country, parallel runs, data extraction | Real mobile browsers, a browser next to a shell or an app, recording a video |
| Watch live | On the dashboard | On the dashboard |
| Starts | Fresh on every connection | Fresh on every lease |

### Cloud Chrome

Your Playwright or Puppeteer script connects straight to a cloud Chrome over one WebSocket. With the MCP server connected, the agent calls `browser_endpoint {os}` for the endpoint and headers, where `os` is `ubuntu` (the default), `macos-tahoe` or `macos-sequoia`. A script or a CI job connects without MCP. Cloud Chrome can reach your localhost through a tunnel, show a site from a chosen country and run many sessions in parallel. It is on every plan and uses the same credits and parallel sessions as a lease. See [How to run browser tasks in cloud Chrome](/support/docs/embody-cloud-browser/).

### A browser on a leased machine

On a leased machine, a browser is one more app, so your agent opens it, then uses `look`, `act` and `wait_for` to see the page and interact with it. How the agent opens a URL depends on the machine:

| Machine | How the agent opens a browser or a URL |
| --- | --- |
| Linux desktop (`ubuntu`) | Run `exec` with `xdg-open '<url>'`. `open_url` is not available. There is no app install tool on Linux, so install anything extra from the shell with `exec`. |
| macOS VM (`macos-...`) | Start the app with `exec` and `open -a <App>`, then check that the menu bar names the app before typing. |
| iOS Simulator | Use `simulator {action: "open_url", url}`. |
| Real iPhone (`real-ios`) | Run `act` with `launch` on `com.apple.mobilesafari`, tap the address bar, type the URL and press `enter`. |
| Real Android phone (`real-android`) | Run `act` with `launch` on `com.android.chrome`, tap the address bar, type the URL and press `enter`. |

On real phones, Safari on iOS 26 and later has its address bar at the bottom of the screen.

Each lease has an internet quota set by your plan. When the quota is used up, pages stop loading, so lease a new machine to get a fresh one. The quota and the related errors are in [TestMu Embody errors and limits](/support/docs/embody-errors-limits/).

## Next Step

---

Connect your agent and run your first task with the [Quick Start](/support/docs/embody-quickstart/). For web tasks, see [How to run browser tasks in cloud Chrome](/support/docs/embody-cloud-browser/).
