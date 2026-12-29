---
id: embody-changelog
title: "TestMu Embody Changelog"
sidebar_label: "Changelog"
description: "Changes to the TestMu Embody service, its tools and these docs that users and agents notice. The server reports its version in serverInfo when a client connects."
keywords:
  - testmu embody
  - testmu embody changelog
  - ai agent sandbox
  - embody mcp server
url: https://www.testmuai.com/support/docs/embody-changelog/
site_name: TestMu AI
slug: embody-changelog/
canonical: https://www.testmuai.com/support/docs/embody-changelog/
---

# TestMu Embody Changelog

Changes to the TestMu Embody service, its tools and these docs that users and agents notice. The server reports its version in `serverInfo` when a client connects.

## Unreleased

---

- Use cases lead with cloud Chrome for web-only work: Chrome on Linux or macOS, through `browser_endpoint` or straight from a script, on every plan; a Chrome-on-macOS prompt and a Chrome-then-Safari prompt; live watching on the dashboard (a video still needs a lease).
- The free trial includes the free-tier real iPhones and Android phones (other models answer `NOT_IN_PLAN`); AGENTS.md, the trial guide, the README and the `embody` skill (1.5.1) now say so.
- AGENTS.md rewritten for customers: 301 lines to about 120. A First run section takes any agent from nothing to a running machine or browser (connected already, account keys, or the free trial, with a no-restart path through the SDK) and asks in two steps: real phone, virtual device, desktop (macOS or Ubuntu) or browser (Chrome on Linux or macOS). Links are full URLs, so they work when an agent reads the file from GitHub. The cloud and CI sign-in steps moved to [docs/sign-in.md](/support/docs/embody-sign-in/).
- Skill (`embody` 1.5) and AGENTS.md: `@testmuai/embody-sdk` for code and CI; `wait_for` text waits last at most 15 s and need a UI tree; `app_control` stop, reset and uninstall are not available yet (the `exec` command to use instead); iPhone re-signing removes push notifications, App Groups and associated domains; fold only when `capabilities.fold` is true; idle time is billed; purchases need a person's approval of the quoted price; a lease without data allowance left loses internet.
- TypeScript SDK, `@testmuai/embody-sdk` ([`sdk/`](/support/docs/embody-sdk/)): lease and drive any Embody machine from code or CI, with a fake backend for offline tests. Every change to `sdk/` on `main` publishes the next npm version (`release-sdk.yml`, tag `sdk-v<version>`).
- Use cases for machines and for cloud Chrome, each with a prompt to try: [docs/use-cases](https://github.com/LambdaTest/embody/blob/main/docs/use-cases/README.md).
- `@testmuai/embody` releases itself: every change to `cli/` or the skills on `main` publishes the next npm version (release workflow), and the MCP Registry entry points at the latest one. The bridge now names the real MCP client in its User-Agent.
- `npx @testmuai/embody` ([`cli/`](/support/docs/embody-setup-cli/)): adds the MCP server to Claude Code, Cursor, VS Code, Codex CLI and Gemini CLI and installs both skills; `npx @testmuai/embody mcp` is a local stdio bridge that signs in with `LT_USERNAME` / `LT_ACCESS_KEY` or starts the free trial. A manual publish workflow. The root `SKILL.md` is marked `internal`, so `npx skills add LambdaTest/embody` lists the `embody` and `embody-browser` skills.
- The [root skill](https://github.com/LambdaTest/embody/blob/main/SKILL.md) brings cloud Chrome and machine leases together in a single prompt.
- [Agent instructions](https://github.com/LambdaTest/embody/blob/main/AGENTS.md) now cover choosing a browser, a machine, or both. The [installation command](https://github.com/LambdaTest/embody/blob/main/README.md) installs both skills together.
- Browser skill (`embody-browser` 1.3): connect a CDP client such as Playwright to a cloud Chrome for web-only work, alongside the TestMu Embody skill for machines.
- Browser skill (`embody-browser` 1.5): the `browser_endpoint` tool is documented as the way to get a cloud Chrome's CDP WebSocket endpoint and headers to run a test against (`os` `ubuntu`, `macos-tahoe`, `macos-sequoia`). Auth is two paths — the OAuth bearer from `browser_endpoint` (used from the agent's own runtime, verified on prod for ubuntu and macOS), or `Basic` (`LT_USERNAME` / `LT_ACCESS_KEY`) for CI / non-MCP.
- Browser skill (`embody-browser` 1.6): after a 401 with the OAuth bearer, refresh or reauthenticate the MCP connection before calling `browser_endpoint` again (it returns the bearer the connection already holds). The Node and Python examples and `check.mjs` use the bearer in `EMBODY_TOKEN` over Basic when both are set, so a run never lands silently on another account's keys.

## 2026-12-21

---

- `dashboard_url` on every lease and a `dashboard` tool: the lease's page on the TestMu Embody dashboard, where the person watches it live (screen, activity, recording). Agents show it once the lease is ready.
- iPhone Duo folds, real or on the iOS Simulator (`capabilities.fold`): `device_control` `pose` sets `fold` (folded, book, unfolded) and `orientation` in one call, and `lease_create` takes `fold`.
- Credits are universal and top up a paid TestMu Embody plan: `buy_credits` answers `PLAN_REQUIRED` without one. An unclaimed trial is claimed when it subscribes to a plan with the person's email (`EMAIL_REQUIRED` without it).
- `look`: a `tree_error` with `next_step` says how to get the tree back (the iOS Simulator: boot it again).
- The server log keeps a failed call's error message, except when its arguments had a redacted value.
- Desktop guide: rendering with Blender's Cycles on a Mac's GPU. Choosing a machine: `browser_endpoint` for web-only work.
- Skill (`SKILL.md` 1.4), AGENTS.md and the guide pages updated for the above.

## 2026-12-15

---

- Free trial with no account, documented for agents: [docs/free-trial.md](/support/docs/embody-free-trial/), also in the skill as `references/free-trial.md`. The skill, AGENTS.md, README and llms.txt offer it before sign-up.
- `report_issue`: a pre-filled GitHub issue link for a bug or a feature request in this repo. It fills in the server version, the client, the time and the machine of a lease, and removes keys, tokens and emails. It files nothing; you review and submit it.
- Answers carry `warnings` when a lease reaches its maximum lifetime in under 2 minutes, when the credits left pay for under about 10 minutes of it, or when it is about to end idle.
- `lease_get` lists every phone model your plan includes (it showed only the first 15 per template).
- Skill (`SKILL.md` 1.3), AGENTS.md and the guide pages updated for the above, for phones that open apps in landscape, and for Safari's bottom address bar on iOS 26. `device_control` `alert` is documented as not available.

## 2026-12-14

---

- Public docs, agent skill (`SKILL.md` 1.2) and issue templates published here, documenting the service as of this date:

  - `device_logs` can start capture mid-lease, and reads the log kept after release.
  - `ttl_seconds` up to 21600 s (6 h); a free account's leases last at most 1800 s. `lease_extend` restarts the idle clock; `lease_get` shows `idle_seconds_left`.
  - `record` covers real phones; `logs` reads `app`, `system` and `crash` from a phone's or the emulator's device log.
