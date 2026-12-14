---
id: embody-many-devices
title: How to Test Many Devices at Once With TestMu Embody
sidebar_label: Test Many Devices
description: Run the same flow on several real phones in parallel with TestMu Embody and get a report of which devices fail.
keywords:
  - testmu embody parallel devices
  - test many devices at once
  - run flow on multiple phones
  - parallel real device testing
  - ai agent multiple leases
  - lease_create idempotency_key
  - AMBIGUOUS_LEASE
  - testmu embody use cases
url: https://www.testmuai.com/support/docs/embody-many-devices/
site_name: TestMu AI
slug: embody-many-devices/
canonical: https://www.testmuai.com/support/docs/embody-many-devices/
---

# How to Test Many Devices at Once With TestMu Embody

To test many devices at once with TestMu Embody, ask your agent to run the same flow on several phones in parallel. It leases one machine per device, runs the flow on each lease and reports where it breaks.

This guide shows the prompt to give, the tool calls the agent makes, the cost arithmetic and the tips for holding several leases. For more scenarios, see the [TestMu Embody use cases](/support/docs/embody-use-cases/).

| Detail | Value |
|---|---|
| Machine | Real phones, emulators or both |
| Example cost | A 6-minute flow on 4 tiered phones = 240 credits |
| Plan | Builder and up for 4 at a time |

:::note
Plan limits (parallel sessions: 1, 2, 5 or 20 by plan) and credit rates are subject to change. See [TestMu Embody credits and plans](/support/docs/embody-credits-plans/) for the current figures.
:::

## Ask

---

Give your agent one prompt that names every device:

```text
Run the login flow on a Pixel 8, a Galaxy S24, an iPhone 15 and an iPhone SE
at the same time and tell me which ones fail.
```

## What the Agent Does

---

The agent creates one lease per device, then looks at, acts on and waits for each machine, and releases each lease when it is done. For how leases work, see [leases and controls](/support/docs/embody-leases-controls/).

```text
lease_create {template: "real-android", device: "Pixel 8",    idempotency_key: "run42-pixel8",  name: "login / Pixel 8"}
lease_create {template: "real-android", device: "Galaxy S24", idempotency_key: "run42-s24",     name: "login / S24"}
lease_create {template: "real-ios",     device: "iPhone 15",  idempotency_key: "run42-ip15",    name: "login / iPhone 15"}
lease_create {template: "real-ios",     device: "iPhone SE",  idempotency_key: "run42-ipse",    name: "login / iPhone SE"}

# a lease still provisioning or queued: poll it
lease_get {lease_id, wait_seconds: 30}

# then, for each lease_id:
look {lease_id} -> act {lease_id, ...} -> wait_for {lease_id, ...}
lease_release {lease_id}
```

When a lease answer includes a `viewer_url`, the agent can share it so you can watch that phone live. The link is view-only and valid for 1 hour.

## What It Costs

---

The example runs 4 phones for 6 minutes each. If all four are tiered models at 10 credits a minute, the cost is 4 phones x 6 minutes x 10 credits = 240 credits, which is $2.40 at 100 credits for $1. Non-tiered models cost 7 credits a minute, so the same run on 4 non-tiered phones costs 4 x 6 x 7 = 168 credits. Tiered models need the Builder plan or higher. The meter starts when each phone is ready, so queue time is free.

For a flow on 5 phones, the same arithmetic gives 5 x 6 x 10 = 300 credits, which uses all 5 parallel sessions of the Builder plan.

## Tips

---

- **Always pass `lease_id`** on every call when you hold more than one lease. Without it, a call acts on the only active lease, or fails with `AMBIGUOUS_LEASE` and lists the candidates.
- **Use an idempotency key** on each create and reuse it on a retry, so a lost response never leases twice. A transient failure returns `status: provisioning` with the `lease_id` and `idempotency_key`: retry with the same key.
- **Label each lease.** Give each lease a `name` and `labels`. `reuse_if_exists: true` returns your active lease with the same template and labels instead of a new one.
- **Real phones can queue.** They come from a shared pool. If a lease is not ready after one or two `lease_get {lease_id, wait_seconds: 30}` waits, release it and ask for another `device` and `os_version` from `lease_get {}`, or stop and tell the user.
- **If an install fails, report the error and stop.** Do not retry in a loop or lease more phones to get around it.
- **Each lease is limited by your plan's session length:** a Free lease lasts at most 30 minutes, Builder 4 hours and Team 6 hours.
- **Parallel sessions depend on your plan:** 1 on Free, 2 on Starter, 5 on Builder, 20 on Team. The 4-phone example fits Builder and Team. See [credits and plans](/support/docs/embody-credits-plans/).
- **Keep every lease busy or release it.** A lease with no machine call for 10 minutes ends by itself.

## Next Steps

---

- If you have not connected your agent yet, follow the [quick start](/support/docs/embody-quickstart/).
- For an introduction to the product, see the [TestMu Embody overview](/support/docs/embody-overview/).
- To learn how sessions and data are protected, see [security and data](/support/docs/embody-security-data/).
