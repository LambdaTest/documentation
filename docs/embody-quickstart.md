---
id: embody-quickstart
title: How to Start Your First TestMu Embody Session
sidebar_label: Quick Start
description: Connect your coding agent to the TestMu Embody MCP server, sign in, lease an Android emulator for your first task, open a cloud Chrome and pick the right machine.
keywords:
  - testmu embody quickstart
  - testmu embody
  - embody mcp server
  - connect agent to embody
  - claude code mcp
  - android emulator lease
  - real device for ai agents
  - ai agent machines
  - cloud chrome for ai agents
url: https://www.testmuai.com/support/docs/embody-quickstart/
site_name: TestMu AI
slug: embody-quickstart/
canonical: https://www.testmuai.com/support/docs/embody-quickstart/
---

# How to Start Your First TestMu Embody Session

To start a TestMu Embody session, add the remote MCP server `embody` to your coding agent, sign in through your browser, then ask the agent to lease a machine such as an Android emulator and release it when done.

This guide covers six steps: connecting your agent, running a first task on a machine, running a first web task in cloud Chrome, choosing the machine that fits your check, running GitHub Actions jobs on TestMu Embody Runners, and optionally installing the agent skill. For an introduction to the product, see [TestMu Embody overview](/support/docs/embody-overview/).

:::note
Credit rates, prices and limits on this page are not final and are subject to change.
:::

## Connect Your Agent

---

Connecting takes one command and a browser sign-in. No access key goes into the chat or into a config file. The [TestMu Embody GitHub repository](https://github.com/LambdaTest/embody) holds the documentation, the agent skill and the issue tracker.

### 1. Add the server

The server is a remote MCP server (Streamable HTTP) named `embody`.

```text
https://embody-mcp.lambdatest.com/mcp
```

In Claude Code:

```bash
claude mcp add --transport http embody https://embody-mcp.lambdatest.com/mcp
```

Cursor, VS Code, Codex and Claude Desktop take the same URL. See [How to connect your coding agent to TestMu Embody](/support/docs/embody-client-setup/) for each client, CI and headless sign-in.

:::note
This is not the TestMu AI MCP server for test data (`mcp.lambdatest.com`). To drive a machine, use the `embody` server.
:::

### 2. Sign in

Sign-in is OAuth with your TestMu AI account, in the browser. In Claude Code, run `/mcp`, pick `embody` and choose Authenticate. In Codex CLI, run `codex mcp login embody`. Other clients open the sign-in page on the first tool call. Sign in or [create an account](https://www.testmuai.com/register/?redirectTo=https://embody.lambdatest.com/). The agent never sees your password or an access key.

### 3. Check that it works

Ask your agent:

```text
List the TestMu Embody machines I can lease and my credit balance.
```

The agent calls `lease_get` with no arguments, which lists the templates and OS versions your account may lease and your active leases, and `credits_balance`.

- **An empty template list** means the account cannot lease yet. This is common for a few minutes on a new account: wait a minute and call again.
- **`Authentication required` (HTTP 401)** means sign-in is not done. Authenticate again (Claude Code: `/mcp`, `embody`, Authenticate).

:::note
**No card needed to start.** A new account starts on the Free plan with credits included. See [TestMu Embody credits and plans](/support/docs/embody-credits-plans/).
:::

## Run Your First Task

---

Lease an Android emulator, open an app, and release it. This takes a few minutes and a few credits.

### Ask in plain words

```text
Use TestMu Embody to start an Android emulator, open Settings,
tell me the Android version, then release the machine.
```

### What the agent does

```text
lease_create {template: "android-emulator", name: "first run"}
  -> lease_id, status: ready

look {lease_id}
  -> screenshot, screenshot_id, elements @e1 @e2 ...

act {lease_id, steps: [
  {action: "launch", app_id: "com.android.settings"}
]}

wait_for {lease_id, text: "About"}

act {lease_id, steps: [
  {action: "scroll", direction: "down"},
  {action: "tap", selector: "text=About emulated device"}
]}

look {lease_id}          # read the version from the screen
lease_release {lease_id} # the machine is wiped, the meter stops
```

### What to know

- **Creation waits up to 45 seconds.** If the result says `provisioning` or `queued`, the agent polls `lease_get {lease_id, wait_seconds: 30}` until it is `ready`.
- **The meter runs from ready to release.** Queue and boot time are free.
- **A lease ends by itself** after 30 minutes unless you set a longer time, or after 10 minutes with no machine call.
- **Watch it live.** When the lease answer has a `viewer_url`, open it: it is a view-only link to watch the session while the agent works.
- **Retry safely.** `lease_create` takes an `idempotency_key`. Reuse the same key on a retry so a lost answer never leases twice.

### See Your Sessions in the Dashboard

Every session your agent runs appears in the TestMu Embody dashboard in your TestMu AI account, under the name you pass in `lease_create`. The dashboard has three tabs: **LIVE**, **Sessions** and **Machines**.

The **LIVE** tab shows the sessions running now, the machines in use and the credits per minute you are spending. A session shows up here while the agent works and moves to **Sessions** when the lease ends.

<img loading="lazy" src={require('../assets/images/embody-quickstart/embody-live-sessions.png').default} alt="TestMu Embody dashboard LIVE tab showing the Sessions, Machines in use and Credits cards and an empty Live Sessions list with Go to Sessions and Copy Sample Task buttons" width="1189" height="797" className="doc_img"/>

The **Sessions** tab lists every session your agents ran, with its recording, actions, logs and credits used. Each row shows the session name, the machine, the credits used, when it started and how long it ran.

<img loading="lazy" src={require('../assets/images/embody-quickstart/embody-sessions-list.png').default} alt="TestMu Embody Sessions tab listing two completed sessions, one on an iPhone 15 running iOS 18 and one on Ubuntu, with the credits used, start time and duration for each" width="1184" height="790" className="doc_img"/>

Open a session to see its **Activity** tab. It lists every call the agent made on the machine, such as `screen`, `screenshot`, `ui/snapshot` and `input`, with the time each call took and when it ran. Use it to check what the agent did, or to find the step where a run went wrong.

<img loading="lazy" src={require('../assets/images/embody-quickstart/embody-session-activity.png').default} alt="Activity tab of a TestMu Embody session on an iPhone 15 showing the status Ended, the duration, the credits used and a list of screen, screenshot, ui/snapshot and input calls with their timings" width="1182" height="777" className="doc_img"/>

## Run Your First Web Task

---

A web task needs no lease. The agent asks for a cloud Chrome and connects Playwright or Puppeteer to it.

### Ask in plain words

```text
Use TestMu Embody cloud Chrome to open https://example.com,
tell me the page title, then close the browser.
```

### What the agent does

```text
browser_endpoint {}
  -> endpoint (a CDP WebSocket), headers

chromium.connectOverCDP(endpoint, { headers })   # a fresh Chrome on Linux
page.goto("https://example.com")
page.title()                                     # verify on the page
browser.close()                                  # the session and the meter stop
```

- **No lease.** The browser is already running, and each connection is a new, single-use Chrome.
- **Linux or macOS.** `browser_endpoint {os}` takes `ubuntu` (the default), `macos-tahoe` or `macos-sequoia`.
- **Without MCP.** A script or a CI job connects with your username and access key from the environment.
- **Always close.** A connected browser is charged by the minute, idle minutes included, and closes after 5 idle minutes by default.

For localhost through a tunnel, a country, parallel runs and the connection script, see [How to run browser tasks in cloud Chrome](/support/docs/embody-cloud-browser/).

## Pick Your Machine

---

Use the emulator or the Simulator unless the work needs real hardware. Move to a real phone for a specific device model, camera or sensors, cellular, or real performance.

| Machine | Template | Best for |
|---|---|---|
| Android emulator | `android-emulator` | Android apps with shell and files, fast iteration, repeated runs |
| iOS Simulator | `ios-simulator` | Running an iOS app quickly (a macOS VM with the Simulator already booted) |
| macOS VM with Xcode | `macos-...` | Building iOS and macOS apps, the Simulator inside it, Mac tools |
| Linux desktop | `ubuntu` | Scripts, CLI tools, a desktop browser you can watch and record |
| Real Android phone | `real-android` | Hardware, OEM behavior, real performance, exact models, Chrome on a real phone |
| Real iPhone | `real-ios` | Hardware, real performance, what the Simulator cannot show, Safari on a real iPhone |
| Cloud Chrome on Linux | None, no lease needed | Playwright or Puppeteer scripts and web tasks. `browser_endpoint {}` |
| Cloud Chrome on macOS | None, no lease needed | The same, in Chrome on macOS. `browser_endpoint {os: "macos-tahoe"}` or `"macos-sequoia"` |

The `ios-simulator` template is a macOS VM with the iOS Simulator already booted; its `os_version` is the iOS version and `device` the model. An .ipa needs `real-ios`. Run `lease_get` with no arguments to see the exact template names and OS versions your account can lease.

### What each machine can do

| Machine | Screen and input | Element list | Shell and files | App installs | Device logs | Recording |
|---|---|---|---|---|---|---|
| macOS VM | Yes | Yes | Yes | Yes, plus the iOS Simulator inside | No | Yes |
| iOS Simulator | Yes | Yes, with `target: "simulator"` | Yes | Yes, a zipped simulator .app | No | Yes |
| Linux desktop | Yes | No. Screenshots; target by position | Yes | No install tool. Install from the shell with `exec` | No | Yes |
| Android emulator | Yes | Yes | Yes | Yes | Yes (logcat) | Yes |
| Real Android phone | Yes | Yes | No | From an https URL | Yes (logcat) | Yes |
| Real iPhone | Yes | Per phone; check `capabilities` on the lease | No | From an https URL | Yes (syslog) | Yes |

Every lease reports its own `capabilities`, which are the truth for that machine. When `capabilities.tree` is not true, or `look` returns `tree_error`, the agent targets by x,y on the screenshot.

Cloud Chrome is not a lease, so this table does not apply to it. The agent drives it with Playwright or Puppeteer, not with `look` and `act`, and it has no shell and no recording. You can watch it live on the dashboard. To record a browser, open one on a Linux desktop or a Mac lease.

### Good to know about real phones

- They need a paid plan. The Free plan covers older Mac models, simulators, emulators and Linux.
- They come from a shared pool. When no phone of the model you asked for is free, the lease queues for up to 600 seconds. If it is not ready after one or two `lease_get` waits, release it and ask for another `device` and `os_version`, or tell the user.
- Ask for a model and OS version when it matters: `device: "iPhone 15"`, `os_version: "18"`. Leave them out to get the newest version with a free phone.
- There is no shell on a real phone. Device-level settings are blocked on purpose. See [TestMu Embody security and data](/support/docs/embody-security-data/).

## Run GitHub Actions Jobs on TestMu Embody Runners

---

TestMu Embody Runners are hosted Linux and macOS machines for GitHub Actions. Change `runs-on` for one job and it runs on a TestMu Embody machine. Every plan includes runners. The Free plan runs only `embody-2vcpu-ubuntu-2404` or `embody-2vcpu-ubuntu-2604`, for up to 30 minutes a job and 10 hours of runner time in total. See [How to run GitHub Actions jobs on TestMu Embody Runners](/support/docs/embody-runners/) for setup, runner rates and plan limits.

## Install the TestMu Embody Skill

---

The [TestMu Embody agent skill](https://github.com/LambdaTest/embody/tree/main/.claude/skills/embody) teaches your coding agent the whole loop: lease a machine, look at the screen, act, verify and release. It also carries the rules for each machine type, so the agent picks the right machine and does not retry a failed install in a loop. A `references` folder in the skill holds the guide topics for apps, desktops, simulators, real phones, errors, limits, security, credits and plans.

The skill is optional. The MCP server works without it.

### Claude Code

Install the skill in your project. Run this from the project root:

```bash
mkdir -p .claude/skills && cd .claude/skills
curl -fsSL https://codeload.github.com/LambdaTest/embody/tar.gz/main | tar -xz --strip-components=3 embody-main/.claude/skills/embody
```

To make it available in every project, run the same commands in `~/.claude/skills/`.

### Other Agents

Codex, Cursor, Gemini and GitHub Copilot use the copy in `.agents/skills/embody` in the same repository, installed the same way. Or point the agent at [AGENTS.md](https://github.com/LambdaTest/embody/blob/main/AGENTS.md), the full instructions for agents.

### Check That the Skill Loaded

Ask your agent:

```text
Use TestMu Embody to list the machines my account can lease.
```

The agent calls `lease_get` and lists the templates you can lease. If it does not, confirm the skill folder contains `SKILL.md` and that the `embody` MCP server is connected.

### Set Up Everything With One Prompt

To let your agent connect the server and read the skill for you, paste this prompt into it:

```text
Set me up for TestMu Embody
Add the MCP server, named embody: https://embody-mcp.lambdatest.com/mcp
Read the skill and the agent instructions:
      - Skill:  https://raw.githubusercontent.com/LambdaTest/embody/main/SKILL.md
Sign me in by FOLLOWING the AGENTS "Signing in" section for your environment, in THIS session — local Claude Code uses
/mcp -> embody -> Authenticate; a cloud/container agent drives the OAuth itself and takes the one-time code I paste back (do NOT use a localhost redirect, a connector, or a new session). First sign-in gives free credits. Tell me the exact step to approve, then wait until I confirm.
After credits are claimed, start one session: list what my account can lease, pick a real phone if offered else the emulator, 10 minutes max, share the watch link if there is one, show me a screenshot, then release it — even if a check fails.
```
