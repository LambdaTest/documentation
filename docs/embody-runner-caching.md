---
id: embody-runner-caching
title: "How to Cache Data Between Jobs on TestMu Embody Runners"
sidebar_label: "Caching and Disks"
description: "TestMu Embody runners keep data between jobs in three ways: the Actions cache you already use, sticky disks and Docker layer caching. Storage above the free amount spends credits."
keywords:
  - testmu embody
  - testmu embody caching and disks
  - github actions runners
  - runs-on label
url: https://www.testmuai.com/support/docs/embody-runner-caching/
site_name: TestMu AI
slug: embody-runner-caching/
canonical: https://www.testmuai.com/support/docs/embody-runner-caching/
---

# How to Cache Data Between Jobs on TestMu Embody Runners

TestMu Embody runners keep data between jobs in three ways: the Actions cache you already use, sticky disks and Docker layer caching. Storage above the free amount spends credits.

|   | Actions cache | Sticky disks | Docker layer caching |
| --- | --- | --- | --- |
| Best for | Dependencies restored by key | Large folders that change a little each run | Image builds |
| Workflow change | None | One step | One step |
| Price | Free up to your plan's amount, then 3.5 credits a GB a month on paid plans | 25 credits a GB a month | 25 credits a GB a month |
| Runners | Ubuntu and macOS | Ubuntu and macOS, paid plans | Ubuntu and macOS, paid plans |
| Status | Available | Available | Image reuse on Ubuntu. The build cache step is coming soon |

## Actions Cache

---

`actions/cache` and the `actions/setup-*` actions work as they are. The cache is stored next to the runners, so restores are fast.

```yaml
- uses: actions/cache@v5
  with:
    path: ~/.npm
    key: npm-${{ hashFiles('package-lock.json') }}
```

| Plan | Free cache a week |
| --- | --- |
| Free | 1 GB in total, shared across the organization |
| Starter | 10 GB for each repository |
| Builder, Team | 25 GB for each repository |

Above that amount, paid plans use 3.5 credits a GB a month, half of GitHub's price of $0.07. x64 and ARM jobs never share a cache.

## Sticky Disks

---

A sticky disk is a disk that is attached to your job and saved when the job ends. The next job with the same key gets it back in seconds, with no download or unpack.

- Up to 5 sticky disks in one job.
- A disk not used for 7 days is deleted.
- Each organization's disks are stored apart from every other organization's.
- The dashboard lists your disks with size and last use under **Runners, Disks**. *Coming soon.*
- That list shows every disk you are charged for, with a type for each: sticky disk or Docker layer disk. You can filter by type and repository, and delete any disk to stop its charge. The totals on the page are the sum of the rows. *Coming soon.*
- The Actions cache is not in that list. It has a free weekly amount and its own rate, so it has its own section. *Coming soon.*

The workflow step will be shown here when the action is released.

## Docker Layer Caching

---

Image layers stay between builds, so unchanged layers are not rebuilt.

- On Ubuntu runners, image reuse is already on with no workflow change. Each job starts with the Docker images from the repository's last run.
- A build cache for `docker/build-push-action`. It needs our own builder setup step, which is not released. *Coming soon.*

## How Storage Is Billed

---

- Storage is read every hour and charged for that hour on the GB stored, about 0.034 credits a GB.
- There is no bill after the fact. If the balance runs out, it can go below zero by at most one hourly reading, then charging stops.

## Related Pages

---

- [Billing and Limits](/support/docs/embody-runner-billing/)
- [Jobs, Logs and Metrics](/support/docs/embody-runner-jobs/)
