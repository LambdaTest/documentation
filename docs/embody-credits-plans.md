---
id: embody-credits-plans
title: How Do Credits and Plans Work in TestMu Embody?
sidebar_label: Credits and Plans
description: Learn how TestMu Embody bills credits per minute, how an agent buys credits and plans, and what the Free, Starter, Builder, Team and Enterprise plans include.
keywords:
  - testmu embody pricing
  - testmu embody credits
  - testmu embody plans
  - embody credits per minute
  - embody free plan
  - embody top-ups
  - embody buy_credits
  - embody subscribe_plan
  - real device cost per minute
  - android emulator cost
  - ai agent machine pricing
  - cloud chrome cost per minute
  - cloud browser pricing for ai agents
url: https://www.testmuai.com/support/docs/embody-credits-plans/
site_name: TestMu AI
slug: embody-credits-plans/
canonical: https://www.testmuai.com/support/docs/embody-credits-plans/
---

# How Do Credits and Plans Work in TestMu Embody?

TestMu Embody is paid in credits for every minute a machine is held, from ready to release, a cloud Chrome session is connected, or a GitHub Actions runner job runs. One balance pays for every machine type, for cloud Chrome and for runners, and your plan sets your monthly credits, parallel sessions and longest session.

For an introduction to the product, see [TestMu Embody overview](/support/docs/embody-overview/). To run your first session, see [How to start your first TestMu Embody session](/support/docs/embody-quickstart/).

:::note
Plans, prices and limits on this page are not final and are subject to change. The pricing page is the source of truth. An agent can read the current figures with `guide {topic: "credits"}` and `guide {topic: "plans"}`.
:::

## How Billing Works

---

TestMu Embody bills per minute in TestMu AI credits. Each machine type has its own rate, and 100 credits cost $1.

### What a minute costs

| Machine | Credits a minute | Price a minute | Price an hour |
| --- | --- | --- | --- |
| Real phone | 8 | $0.08 | $4.80 |
| Mac | 1 | $0.01 | $0.60 |
| iOS Simulator | 1 | $0.01 | $0.60 |
| Android emulator | 1 | $0.01 | $0.60 |
| Linux desktop, 2 vCPUs and 4 GB | 0.2 | $0.002 | $0.12 |
| Cloud Chrome on macOS | 0.8 | $0.008 | $0.48 |
| Cloud Chrome on Linux | 0.08 | $0.0008 | $0.048 |

These are the rates on the [TestMu Embody rate card](https://www.testmuai.com/embody/#rates), which is the source of truth if this table and the rate card differ. Network data is not billed, but each lease has an internet quota set by your plan: see [errors and limits](/support/docs/embody-errors-limits/).

The meter starts when the machine is ready and stops when the lease ends. The charge is taken every 5 minutes. Setup is free: queue and boot time are not charged, and neither is the time a real phone spends recovering. Idle time is charged, so release the lease when you are done.

A cloud Chrome session is billed at its own rate, for each minute the browser is connected, idle minutes included. Queue time is free. It is for Playwright or Puppeteer scripts that connect straight to a hosted Chrome without leasing a machine. Each connection is a separate session, and closing the browser ends it. A browser you open on a leased Mac or Linux desktop is charged at that machine's rate, not the cloud Chrome rate. See [How to run browser tasks in cloud Chrome](/support/docs/embody-cloud-browser/).

### What a runner minute costs

A runner is a machine for a GitHub Actions job. It uses credits only while the job runs, and queue time is free. The same credit balance pays for runners, sandboxes and cloud Chrome.

| Runner | Credits a minute | Price a minute |
| --- | --- | --- |
| Ubuntu x64, 2 vCPUs | 0.2 | $0.002 |
| Ubuntu x64, 4 vCPUs | 0.4 | $0.004 |
| Ubuntu x64, 8 vCPUs | 0.8 | $0.008 |
| Ubuntu x64, 16 vCPUs | 1.6 | $0.016 |
| Ubuntu x64, 32 vCPUs | 3.2 | $0.032 |
| Ubuntu ARM, 2 vCPUs | 0.125 | $0.00125 |
| Ubuntu ARM, 4 vCPUs | 0.25 | $0.0025 |
| Ubuntu ARM, 8 vCPUs | 0.5 | $0.005 |
| Ubuntu ARM, 16 vCPUs | 1 | $0.010 |
| Ubuntu ARM, 32 vCPUs | 2 | $0.020 |
| macOS M4, 6 vCPUs | 4 | $0.040 |
| macOS M6, 8 vCPUs | 6 | $0.060 |

A Mac has two rates. A Mac sandbox is 1 credit a minute, and a macOS runner is 4 credits a minute on M4 and 6 on M6. Windows runners and static IPs are not offered.

### Storage and caching for runners

| Item | Credits | Price |
| --- | --- | --- |
| Sticky disks, per GB a month | 25 | $0.25 |
| Docker layer caching, per GB a month | 25 | $0.25 |
| GitHub Actions cache, free per repo a week | 0 | 5 GB on Free, 10 GB on Starter, 25 GB on Builder and Team |
| GitHub Actions cache above the free quota, per GB a month | 3.5 | $0.035 |

Sticky disks and Docker layer caching work on Ubuntu and macOS runners, on paid plans. Each is removed after 7 days unused. Storage is read every hour and charged for that hour, about 0.034 credits per GB. Cache above the free quota is charged on paid plans only.

## Plans

---

| | Free | Starter | Builder | Team | Enterprise |
| --- | --- | --- | --- | --- | --- |
| Price a month | $0 | $9 | $49 | $149 | Custom |
| Credits | 500 once | 1,000 a month | 5,500 a month | 20,000 a month | By contract |
| Parallel sessions | 1 | 2 | 5 | 20 | Custom |
| Parallel runner jobs | 1 | 5 | 30 | 100 | More than 100 |
| Longest session | 30 minutes | 2 hours | 4 hours | 6 hours | Custom |
| Real devices | Limited devices | Standard devices | All, latest included | All, latest included | All, plus private |
| Macs | Older models | All, latest included | All, latest included | All, latest included | All, plus private |
| Simulator, emulator, Linux | Yes | Yes | Yes | Yes | Yes |
| Cloud Chrome on Linux or macOS | Yes | Yes | Yes | Yes | Yes |
| Top-ups | No | Yes | Yes | Yes | Yes |
| Payment | No card | Card | Card | Card | Invoice |

A new account starts on the Free plan with credits included, and no card is needed to start.

An account holds one TestMu Embody plan at a time. Top-ups cost $1 for 100 credits. Plan credits are used before top-up credits.

A cloud Chrome session counts toward your parallel sessions, the same as a leased machine. Over the limit, a new lease fails with `CONCURRENCY_LIMIT_REACHED` and a new cloud Chrome connection gets HTTP 429. A cloud Chrome session also cannot outlive your plan's longest session.

The longest session depends on the account. A Free account's lease lasts at most 30 minutes from ready, and that includes the default time to live. Builder allows 4 hours and Team allows 6 hours. A `ttl_seconds` above the account's maximum fails with `INVALID_ARGUMENT`, and `lease_extend` stops at the maximum. For the lease limits, see [What errors and limits does TestMu Embody have?](/support/docs/embody-errors-limits/)

## When Credits Run Out

---

- `lease_create` and `lease_extend` fail with `INSUFFICIENT_CREDITS` at 0 credits or fewer.
- A new cloud Chrome connection is refused (HTTP 402), and a running cloud Chrome session is ended.
- When credits run out during a lease, the lease ends at once with the release reason `credits_exhausted`. Machine calls on it, such as `look`, `act` and `exec`, then fail with `INSUFFICIENT_CREDITS`.
- Add credits, then call `lease_create` again with a new `idempotency_key` (or none).
- `BILLING_UNAVAILABLE` means billing could not be reached. Retry in a few seconds. A lease that ends with `billing_unavailable` ended before it was ready and was not charged. Lease again in a few seconds. If it ends that way again, try another template or tell the person.

## How an Agent Buys Credits

---

`credits_balance` returns the credits left and `can_buy`. `buy_credits {quantity}` buys credits for the signed-in account with real money. The agent buys only what the job needs, only when you asked, and within the limit you gave the wallet. A person approves every purchase.

TestMu Embody uses the Machine Payments Protocol, so nothing is charged until a person approves the exact price.

1. The first `buy_credits` call returns a JSON-RPC error `-32042` ("payment required") with the price, the currency and an expiry of 30 minutes, which is the time a wallet gives its owner to approve. Nothing has been charged.
2. A payment-capable MCP client asks the wallet to approve exactly that price and repeats the same call with the approval attached. A client that cannot do this shows the error as text. Then the person approves a one-time `shared_payment_token` for the `network_id` and amount the message names, and the agent calls `buy_credits` with the token.
3. The answer carries `credited`, a `payment_id` and a receipt. Call `lease_create` again if a machine was taken back.

```json
{
  "quantity": 1000,
  "shared_payment_token": "<one-time token from the person>",
  "amount": "<amount from the quote>",
  "currency": "<currency from the quote>"
}
```

- The price and the allowed quantities come from billing, never from the request. A refused quantity says why.
- An approval pays once, for that price only. Sending the same approval again returns the purchase already made with `already_paid: true` and adds nothing.
- `PAYMENT_REFUSED` means the payment credential was refused (expired, wrong amount or not issued here). If you sent it before, call `credits_balance` first. Otherwise call `buy_credits` again for a fresh price.
- `CLAIM_REQUIRED` means an unclaimed trial account cannot buy. Show the person the claim link from when the trial started. After they sign up, connect signed in as them and buy.
- `CREDITS_NOT_ALLOWED` means this user may not buy for the account. Ask an account admin, or use the billing page.
- `UNAVAILABLE` from a credit tool: read the message. "Not known whether the payment went through" means call `credits_balance`. If the credits did not arrive, send the same approval again, which never charges twice, and do not pay with a new one. Otherwise nothing was charged.
- Never put a card number, wallet key or payment credential in a tool argument or on a leased machine. The one exception is the recurring payment token that `subscribe_plan` takes, which is never logged.

## How an Agent Manages Plans

---

A TestMu Embody plan (Starter, Builder or Team) gives monthly credits and a set number of parallel sessions. It is paid with a recurring payment token the person approves in their wallet, and it spends real money each period, so the agent subscribes only when the person asked.

1. `subscribe_plan {}` lists the plans with their price and credits a month.
2. `subscribe_plan {price_id}` returns the first invoice total and the approval to ask for: a `shared_payment_token` for the given `network_id`, recurring on the plan's interval, with a limit above the total so a tax or price change on a renewal still fits. Nothing is charged.
3. `subscribe_plan` with `price_id`, `shared_payment_token`, `amount` and `currency` (the last two from the quote) subscribes and pays the first month. The same call again returns the subscription already made (`already_paid: true`) and charges nothing. A plan is bought one at a time (`quantity` 1, the default).

```json
{
  "price_id": "<price_id from the plan list>",
  "shared_payment_token": "<recurring token from the person>",
  "amount": "<amount from the quote>",
  "currency": "<currency from the quote>"
}
```

- `plan_status {}` shows the plan, its status and the next charge. Call it at least once each period. When it reports an unpaid renewal (`renewal_needed`), ask the person for a new recurring approval for the same plan and send it with `subscribe_plan`, which pays the open renewal. A warning means the stored token will not pay the next renewal, so get the new approval ready.
- `cancel_plan {}` ends the plan at the end of the paid period. The plan and its credits stay until then. `cancel_plan {subscription_id}` picks one where an account still holds two from before.
- `PLANS_NOT_ALLOWED` means the account cannot buy a plan this way. Causes are a TestMu Embody plan already held, a card plan on the same interval, a sales plan, an overdue payment, a sub-org, or an account billed in INR. `PLAN_MOVED_TO_CARD` is handled the same way. A person manages plans on the TestMu AI billing page.
- `NO_PLAN` means the account has no plan to act on.

### Billing details

`BILLING_DETAILS_REQUIRED` means a new account's payment token carries no address. Ask the person for the account's billing name, email and address, call `set_billing_details` with them, then ask for a fresh price, because tax may now apply, and pay. Never invent details. `set_billing_details` only fills missing details. Otherwise it returns `BILLING_DETAILS_SET`, and a person changes them on the billing page.

## What an Agent Can and Cannot Spend

---

Your agent can read your balance, but it cannot spend money on its own.

- `credits_balance` and `plan_status` are read-only. An agent can call them at any time.
- `buy_credits`, `subscribe_plan`, `cancel_plan` and `set_billing_details` act only when you asked, and within the limit you set. A person approves every purchase.

For how leases work, see [TestMu Embody leases and controls](/support/docs/embody-leases-controls/). For how TestMu Embody protects your work, see [TestMu Embody security and data](/support/docs/embody-security-data/).

## Runners and Storage

---

Runners use the same credits. There is no separate runner plan and no separate bill.

### What a runner minute costs

| Runner | Credits a minute | Dollars a minute | GitHub, a minute |
| --- | --- | --- | --- |
| Ubuntu x64, 2 vCPU | 0.2 | $0.002 | $0.006 |
| Ubuntu x64, 4 vCPU | 0.4 | $0.004 | $0.012 |
| Ubuntu x64, 8 vCPU | 0.8 | $0.008 | $0.022 |
| Ubuntu x64, 16 vCPU | 1.6 | $0.016 | $0.042 |
| Ubuntu x64, 32 vCPU | 3.2 | $0.032 | $0.082 |
| Ubuntu ARM, 2 vCPU | 0.125 | $0.00125 | $0.005 |
| Ubuntu ARM, 4 vCPU | 0.25 | $0.0025 | $0.008 |
| Ubuntu ARM, 8 vCPU | 0.5 | $0.005 | $0.014 |
| Ubuntu ARM, 16 vCPU | 1 | $0.010 | $0.026 |
| Ubuntu ARM, 32 vCPU | 2 | $0.020 | $0.050 |
| macOS M4, 6 vCPU | 4 | $0.040 | No M4 runner listed |
| macOS M6, 10 vCPU | 6.7 | $0.067 | No M6 runner listed |

100 credits cost $1. GitHub list prices checked on 25 December 2026. Rates are not final until launch.

- A job is charged while it runs. Time waiting in the queue is free.
- A Linux runner's rate grows with its size: 4 vCPU costs twice the 2 vCPU rate, and so on.
- A Mac has two rates. A Mac sandbox is 1 credit a minute. A macOS runner is 4 credits a minute on M4 and 6.7 on M6.
- Paid plans can use every runner in this table.
- The Free plan can use `embody-2vcpu-ubuntu-2404` only, for up to 10 hours of runner time. Each job on the Free plan runs for at most 30 minutes. The Free plan's 500 credits are given once.

### Jobs at the same time

| Plan | Runner jobs at once | Sandbox sessions at once |
| --- | --- | --- |
| Free | 1 | 1 |
| Starter | 5 | 2 |
| Builder | 30 | 5 |
| Team | 100 | 20 |
| Enterprise | More than 100 | Custom |

#### Runners on the Free plan

| Limit | Free plan |
| --- | --- |
| Credits | 500, given once |
| Runner | `embody-2vcpu-ubuntu-2404` only. Other sizes, ARM and macOS need a paid plan |
| Runner time | 10 hours in total. That is 600 minutes, or 120 of the 500 credits at 0.2 credits a minute |
| Longest job | 30 minutes |
| Jobs at once | 1 |

The two limits are separate. A runner job over the limit waits in the queue and starts when another job ends. A sandbox session over its limit does not start.

### When runner credits run out

- New runner jobs do not start until you add credits. Paid plans can top up at any time.
- A running job is stopped once it has run a short time past zero. The allowance is the same for every size.
- In job history, a job that could not start says why: no credits, the job limit, an unknown label or missing access. *Coming soon.*

### Storage

| Item | Free | Starter | Builder | Team |
| --- | --- | --- | --- | --- |
| Actions cache, free for each repository a week | 5 GB | 10 GB | 25 GB | 25 GB |
| Sticky disks and Docker layer caching | Not included | 25 credits a GB a month, read every hour |   |   |
| Actions cache above the free amount | — | 3.5 credits a GB a month |   |   |

See [Caching and Disks](/support/docs/embody-runner-caching/).
