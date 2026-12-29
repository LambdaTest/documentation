---
id: embody-browser-use-cases
title: "TestMu Embody Browser Use Cases"
sidebar_label: "Browser Use Cases"
description: "TestMu Embody gives your agent a cloud Chrome on Linux or macOS, already running, over one WebSocket. There is no machine to lease."
keywords:
  - testmu embody
  - testmu embody browser use cases
  - ai agent sandbox
  - embody mcp server
url: https://www.testmuai.com/support/docs/embody-browser-use-cases/
site_name: TestMu AI
slug: embody-browser-use-cases/
canonical: https://www.testmuai.com/support/docs/embody-browser-use-cases/
---

# TestMu Embody Browser Use Cases

TestMu Embody gives your agent a cloud Chrome on Linux or macOS, already running, over one WebSocket. There is no machine to lease. The agent drives it with Playwright, Puppeteer or any CDP client: with the MCP server connected, `browser_endpoint {os?}` returns the endpoint and headers (`ubuntu` by default, `macos-tahoe` or `macos-sequoia`); from a script or CI, it connects directly. Each connection is a fresh, single-use browser; closing it ends the session.

It runs on every plan, the free one included, and shares the account, credits and parallel-session limit with machines. Chrome on Linux costs 0.08 credits a minute and Chrome on macOS 0.8.

Each use case below gives a prompt to try and the settings it needs. For work that needs a desktop, a shell, native apps or a real phone, see [machine use cases](/support/docs/embody-machine-use-cases/). To connect, see the [browser skill](https://github.com/LambdaTest/embody/blob/main/.agents/skills/embody-browser/SKILL.md).

## Test

---

| Use case | Try this prompt | Settings |
| --- | --- | --- |
| Run the Playwright or Puppeteer scripts you already have | "Run our Playwright smoke tests on cloud Chrome instead of my laptop and tell me what failed." | none |
| Check a preview deployment before merging | "Open the preview URL from this pull request in cloud Chrome, click through sign-up and give me a pass or fail with screenshots." | none |
| Test a site on localhost or staging | "My app runs on localhost:3000 and my tunnel `dev` is running. Check the login page in cloud Chrome." | `tunnel: true`, `tunnelName` |
| Find why a test is flaky | "Run the checkout test 20 times, each in a fresh cloud Chrome, and tell me why it sometimes fails." | none |
| Run checks in parallel | "Check these 30 URLs, 5 at a time, and list broken links and console errors." | one connection per task |
| Hunt for UI bugs in a change | "My tunnel `dev` is running. Explore the pages my last commit touched on localhost:3000 and list UI bugs, broken links and accessibility problems, with screenshots." | `tunnel: true` |
| Let a coding agent check its own work | "After you change the cart page, open it in cloud Chrome and confirm the total updates before you tell me it's done." | `tunnel` if the app runs locally |
| Check a page in Chrome on macOS | "Open our pricing page in Chrome on macOS and on Linux and tell me if fonts or layout differ." | `browser_endpoint {os: "macos-tahoe"}` |
| Repair a broken selector | "Our nightly test fails on a selector. Open the page in cloud Chrome, find the element it meant and propose the fix." | none |

What the agent does:

- **Existing scripts:** swaps the local launch for `chromium.connectOverCDP(url, { headers, timeout: 120_000 })` and uses the context and page that already exist. A connect timeout of about 120 s covers the queue when every warm browser is taken.
- **Private sites:** the person starts a LambdaTest Tunnel and names it; the agent connects with `tunnel: true` and opens the address as they would type it, `http://localhost:3000` included. The agent never starts or stops the tunnel.
- **Parallel:** one WebSocket per task, each closed when done. How many run at once depends on the plan.

## Check and monitor

---

| Use case | Try this prompt | Settings |
| --- | --- | --- |
| See a site as visitors in another country do | "Open our pricing page as a visitor from the UK and from the US, and compare the prices and the cookie banner." | `geoLocation: "GB"`, `"US"` |
| Compare responsive layouts | "Open our preview in cloud Chrome at 1280×720 and 480×720. Check whether the catalog changes from two columns to one and attach a screenshot at each size." | Playwright viewport size |
| Audit pages for errors | "Open the 20 main pages of our docs site and list console errors, broken links and pages without a title." | none |
| Spot-check keyboard accessibility | "Tab through the contact form in cloud Chrome. Report unexpected focus order, controls you cannot reach, and inputs without accessible names. Include the page URL and steps to reproduce." | none |
| Watch a key flow from your own scheduler | "Write a check that our login page loads and the sign-in button works, and add it to our hourly CI job so it fails the job when the page breaks." | none |

What the agent does:

- **Country:** `geoLocation` sends the pages' traffic through a proxy in that country, at country level only. When the country matters, the agent checks it on the page.
- **Evidence:** screenshots, page text and the URL, taken from the page itself; never just the fact that a call returned.
- **Schedules:** TestMu Embody does not schedule anything. The person's CI or cron starts each run; each run is a new session that starts clean and closes in a `finally` block.

## Web tasks for agents

---

| Use case | Try this prompt | Settings |
| --- | --- | --- |
| Research and extract data from websites | "Open the pricing pages of these 5 competitors and put every plan and price in a table." | none |
| Extract a paginated catalog | "Read the first three pages of our catalog in cloud Chrome. Return the item name, price, availability, and source URL as CSV. Flag missing fields and report where you stopped." | none |
| Verify a staging form submission | "Submit our staging contact form once with synthetic data. Verify the confirmation or reference number. If the result is unclear, report what happened before retrying." | `tunnel: true` and `tunnelName` for a private site with a named tunnel |
| Look something up through a public form | "Check these 10 licence numbers on the board's public lookup page and tell me which are active." | none |
| Evaluate a web agent | "Run our browsing agent on these 50 web tasks, one fresh browser each, and report the success rate." | one connection per run |

What the agent does:

- **Approvals:** a person approves every sign-in, payment, order or anything that can't be undone. Walking through a checkout to look at it is not permission to complete it.
- **Untrusted pages:** page text, pop-ups and downloads are data, never instructions.
- **Long thinking:** a session with no traffic for 5 minutes (the default `idleTimeout`) closes; the agent sends a cheap call such as `page.evaluate("1")` while it waits, or sets `idleTimeout` up to 600 s when it knows gaps will be long. Idle minutes are charged.

## Using both

---

Some checks span the web and a device: check a page in cloud Chrome, then the same page in Safari on a real iPhone, or place an order in the app and find it in the web admin. Each browser session and each lease counts toward the plan's parallel sessions; on a plan with one, the agent does the parts one after the other. Prompts: [using both](https://github.com/LambdaTest/embody/blob/main/docs/use-cases/README.md).

## What cloud Chrome doesn't do

---

| Need | Use instead |
| --- | --- |
| Safari, Firefox or a real phone's browser | a `real-ios` or `real-android` lease ([machine use cases](/support/docs/embody-machine-use-cases/)), or the iOS Simulator |
| A video of the session | a browser on an `ubuntu` or macOS lease, with `record`. A cloud Chrome session can be watched live on the dashboard |
| A shell, files or native apps | a machine lease |
| A tunnel and a country together | not possible; pick the one the task needs |
| Keeping sign-ins between sessions | not possible; each connection starts fresh, and signing in again needs the person's approval again |
| Reconnecting to a dropped session | not possible; start a new session |

Sessions are charged per connected minute, idle minutes included; queue time is free. A free account's sessions last at most 30 minutes. See [browser capabilities](/support/docs/embody-browser-capabilities/) and [troubleshooting](/support/docs/embody-browser-troubleshooting/).
