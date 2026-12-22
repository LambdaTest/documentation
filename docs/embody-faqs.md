---
id: embody-faqs
title: TestMu Embody FAQs and Product Comparison
sidebar_label: FAQs and Product Comparison
description: Get answers to common TestMu Embody questions and see when to use TestMu Embody, Kane CLI, Rook CLI, App Automation with HyperExecute or Real Device Cloud.
keywords:
  - testmu embody faq
  - testmu embody questions
  - embody mcp clients
  - embody lease release_reason
  - embody vs kane cli
  - embody vs real device cloud
  - embody vs app automation
  - when to use embody
url: https://www.testmuai.com/support/docs/embody-faqs/
site_name: TestMu AI
slug: embody-faqs/
canonical: https://www.testmuai.com/support/docs/embody-faqs/
---

# TestMu Embody FAQs and Product Comparison

TestMu Embody is a hosted MCP server that gives your agent a real phone, an emulator, a Mac or a Linux desktop to work on. This page answers common questions and shows when to use TestMu Embody or another TestMu AI product.

For an introduction to the product, see [TestMu Embody overview](/support/docs/embody-overview/). To run your first session, see [How to start your first TestMu Embody session](/support/docs/embody-quickstart/).

## Questions

---

### Do I need to install anything?

No. The MCP server is hosted at `https://embody-mcp.lambdatest.com/mcp`. You add that URL to your agent, name the server `embody`, and sign in through the browser. See [Client setup](/support/docs/embody-client-setup/) for your agent. To teach the agent the loop, you can also install the [TestMu Embody agent skill](https://github.com/LambdaTest/embody/tree/main/.claude/skills/embody).

### Is this the TestMu AI MCP server for test data?

No. TestMu Embody is a different server. `mcp.lambdatest.com` is the TestMu AI MCP server for test data. To drive a machine (a phone, a Mac or a Linux desktop), use the TestMu Embody server, `https://embody-mcp.lambdatest.com/mcp`.

### Do I need a card to start?

A free plan is available when you [sign up](https://www.testmuai.com/register/?redirectTo=https://embody.lambdatest.com/). A free account's leases last at most 30 minutes (1,800 seconds), and a paid plan may set its own maximum. Credits and plans are covered in [Credits and plans](/support/docs/embody-credits-plans/).

### How do credits work?

A lease is charged in credits for each minute from ready to its end, and the charge is taken every 5 minutes. Setup is free, but idle time is charged, so release when done. At 0 credits `lease_create` fails with `INSUFFICIENT_CREDITS`, and a running lease ends with `credits_exhausted`. A cloud browser session is charged by the minute too, from the same balance. `credits_balance` shows what is left and `guide {topic: "credits"}` has the rates. See [Credits and plans](/support/docs/embody-credits-plans/).

### Which agents work with it?

Any MCP client that supports Streamable HTTP, including Claude Code, Cursor, Codex, VS Code with GitHub Copilot, Claude Desktop and Claude.ai. Clients without remote HTTP support can use the `mcp-remote` fallback.

### How do I sign in from CI or a headless agent?

Browser sign-in uses OAuth with your TestMu AI account. In CI, send `Authorization: Basic base64(username:access_key)`, built in the CI environment from secrets. Reference an environment variable in the config and never write the key or the Basic value into a file. See [Client setup](/support/docs/embody-client-setup/).

### Is it only for testing?

No. Agents use it to build and see an app run, debug with device logs, explore a flow, check behavior on real hardware, or do any task that needs a device or desktop. See [Use cases](/support/docs/embody-use-cases/).

### Why did my lease end?

It reached its time limit (`ttl_seconds`, default 30 minutes), no machine call arrived for the idle timeout (default 10 minutes), the credits ran out, or a real phone was lost. `lease_get {lease_id}` shows the `release_reason`, such as `expired`, `idle`, `credits_exhausted` or `device_lost`. See [Leases and controls](/support/docs/embody-leases-controls/) and [Errors and limits](/support/docs/embody-errors-limits/).

### Can I watch what the agent is doing?

Yes. When a lease answer has a `viewer_url`, it is a view-only link to watch the session live, valid for 1 hour. `logs` with `source: actions` shows what agents did on the lease, and the name you set at `lease_create` identifies the session on the dashboard.

### Can my agent spend money without me?

No. A person approves sign-in and every purchase. An agent buys credits or a plan only when you asked it to, within the limit you set. See [Security and data](/support/docs/embody-security-data/).

### Why is a real phone taking a while to start?

Real phones come from a shared pool. When all phones of that model are busy the lease queues, for up to 600 seconds. Credits are charged from ready, not while queued. If a real phone is not ready after one or two `lease_get` waits, ask for another `device` and `os_version`, or use an emulator or simulator when the check does not need real hardware.

### Can I install an app from my computer?

The hosted server cannot read files on your computer. Give an https URL to the build, or an `lt://` app ID from TestMu AI app storage. Real phones take no uploads of local builds. See `guide {topic: "apps"}` for the exact call for each machine.

### How do I report a bug or ask for a feature?

[Open an issue](https://github.com/LambdaTest/embody/issues) in the TestMu Embody repository on GitHub. Include the lease ID, the template and OS version, your MCP client, and the error code with its `Next:` line. Never paste access keys, tokens or screenshots with private data. You can also reach support through [Contact us](https://www.testmuai.com/contact-us/).

## When to Use Which Product

---

TestMu Embody is the machine. Other TestMu AI products do the testing, the checking and the large test runs.

| You want to | Use | Why |
| --- | --- | --- |
| Give an agent a phone, a Mac or a Linux desktop to work on | **TestMu Embody** | Any task, by the minute, driven step by step by your own agent |
| Run Playwright or Puppeteer, or check a web page, in Chrome only | **TestMu Embody** cloud browser (`browser_endpoint`) | A cloud Chrome on Linux or macOS over CDP, with no lease, on the same credits and parallel sessions as machines |
| Describe a test in plain words and have it run and saved | [Kane CLI](https://www.testmuai.com/docs/kane-cli-introduction) | An agent that authors and runs tests, with results in Test Manager |
| Verify what an agent did, not what it says it did | Rook CLI | Agent assurance: independent checks of an agent's work |
| Run an existing Appium, Espresso or XCUITest suite on many devices | [App Automation with HyperExecute](/support/docs/hyperexecute-appium-testing/) | Built for long suites, parallel runs and reports |
| Test an app by hand on a real device | [Real Device Cloud](/support/docs/real-device-app-testing/) | A manual session with network, location and sensor controls |

They work together. An agent can build and check a change on TestMu Embody, then you can keep the flow as a Kane test and run the full suite on App Automation.

## Related Pages

---

- [TestMu Embody overview](/support/docs/embody-overview/)
- [How to start your first TestMu Embody session](/support/docs/embody-quickstart/)
- [Client setup](/support/docs/embody-client-setup/)
- [Agent instructions](/support/docs/embody-agent-instructions/)
- [Tools](/support/docs/embody-tools/)

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.testmuai.com/support/docs/embody-faqs/#faq",
    "mainEntity": [
      {"@type": "Question", "name": "Do I need to install anything?", "acceptedAnswer": {"@type": "Answer", "text": "No. The MCP server is hosted at https://embody-mcp.lambdatest.com/mcp. You add that URL to your agent, name the server embody, and sign in through the browser."}},
      {"@type": "Question", "name": "Is this the TestMu AI MCP server for test data?", "acceptedAnswer": {"@type": "Answer", "text": "No. mcp.lambdatest.com is the TestMu AI MCP server for test data. To drive a machine, use the TestMu Embody server at https://embody-mcp.lambdatest.com/mcp."}},
      {"@type": "Question", "name": "Do I need a card to start?", "acceptedAnswer": {"@type": "Answer", "text": "A free plan is available when you sign up. A free account's leases last at most 30 minutes (1,800 seconds), and a paid plan may set its own maximum."}},
      {"@type": "Question", "name": "How do credits work?", "acceptedAnswer": {"@type": "Answer", "text": "A lease is charged in credits for each minute from ready to its end, and the charge is taken every 5 minutes. Setup is free, but idle time is charged, so release when done. At 0 credits lease_create fails with INSUFFICIENT_CREDITS, and a running lease ends with credits_exhausted. A cloud browser session is charged by the minute too, from the same balance."}},
      {"@type": "Question", "name": "Which agents work with it?", "acceptedAnswer": {"@type": "Answer", "text": "Any MCP client that supports Streamable HTTP, including Claude Code, Cursor, Codex, VS Code with GitHub Copilot, Claude Desktop and Claude.ai. Clients without remote HTTP support can use the mcp-remote fallback."}},
      {"@type": "Question", "name": "How do I sign in from CI or a headless agent?", "acceptedAnswer": {"@type": "Answer", "text": "In CI, send an Authorization: Basic header with base64(username:access_key), built in the CI environment from secrets. Reference an environment variable in the config and never write the key or the Basic value into a file."}},
      {"@type": "Question", "name": "Is it only for testing?", "acceptedAnswer": {"@type": "Answer", "text": "No. Agents use it to build and see an app run, debug with device logs, explore a flow, check behavior on real hardware, or do any task that needs a device or desktop."}},
      {"@type": "Question", "name": "Why did my lease end?", "acceptedAnswer": {"@type": "Answer", "text": "It reached its time limit (ttl_seconds, default 30 minutes), no machine call arrived for the idle timeout (default 10 minutes), the credits ran out, or a real phone was lost. lease_get {lease_id} shows the release_reason."}},
      {"@type": "Question", "name": "Can I watch what the agent is doing?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. When a lease answer has a viewer_url, it is a view-only link to watch the session live, valid for 1 hour. logs with source actions shows what agents did on the lease."}},
      {"@type": "Question", "name": "Can my agent spend money without me?", "acceptedAnswer": {"@type": "Answer", "text": "No. A person approves sign-in and every purchase. An agent buys credits or a plan only when you asked it to, within the limit you set."}},
      {"@type": "Question", "name": "Why is a real phone taking a while to start?", "acceptedAnswer": {"@type": "Answer", "text": "Real phones come from a shared pool. When all phones of that model are busy the lease queues, for up to 600 seconds. Credits are charged from ready, not while queued. Ask for another device and OS version, or use an emulator or simulator when the check does not need real hardware."}},
      {"@type": "Question", "name": "Can I install an app from my computer?", "acceptedAnswer": {"@type": "Answer", "text": "The hosted server cannot read files on your computer. Give an https URL to the build, or an lt:// app ID from TestMu AI app storage. Real phones take no uploads of local builds."}},
      {"@type": "Question", "name": "How do I report a bug or ask for a feature?", "acceptedAnswer": {"@type": "Answer", "text": "Open an issue in the TestMu Embody repository on GitHub. Include the lease ID, the template and OS version, your MCP client, and the error code with its Next line. Never paste access keys, tokens or screenshots with private data."}}
    ]
  }) }}
/>
