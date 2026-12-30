---
id: embody-runner-labels
title: "TestMu Embody Runner Labels and Sizes"
sidebar_label: "Labels and Sizes"
description: "The runs-on label picks the machine for a job. Copy a label from the tables below."
keywords:
  - testmu embody
  - testmu embody labels and sizes
  - github actions runners
  - runs-on label
url: https://www.testmuai.com/support/docs/embody-runner-labels/
site_name: TestMu AI
slug: embody-runner-labels/
canonical: https://www.testmuai.com/support/docs/embody-runner-labels/
---

# TestMu Embody Runner Labels and Sizes

The `runs-on` label picks the machine for a job. Copy a label from the tables below.

## Label Rules

---

```text
embody-<size>vcpu-ubuntu-<2404|2604>[-arm]
embody-macos-<latest|sequoia|goldengate>
```

- **Use the label alone.** `runs-on: [self-hosted, linux, x64, embody-2vcpu-ubuntu-2404]` never starts. GitHub gives a job only to a runner that has every label listed, and our runners carry one label.
- **Use lower case.** Write the label exactly as shown.
- **One label per job.** Two of our labels in one `runs-on` never match a machine.
- **Runner groups work.** `runs-on: {group: Default, labels: [embody-2vcpu-ubuntu-2404]}` starts as normal.

## Ubuntu

---

| vCPU | x64 label | ARM label | x64 credits a minute | ARM credits a minute |
| --- | --- | --- | --- | --- |
| 2 | `embody-2vcpu-ubuntu-2404` | `embody-2vcpu-ubuntu-2404-arm` | 0.2 | 0.125 |
| 4 | `embody-4vcpu-ubuntu-2404` | `embody-4vcpu-ubuntu-2404-arm` | 0.4 | 0.25 |
| 8 | `embody-8vcpu-ubuntu-2404` | `embody-8vcpu-ubuntu-2404-arm` | 0.8 | 0.5 |
| 16 | `embody-16vcpu-ubuntu-2404` | `embody-16vcpu-ubuntu-2404-arm` | 1.6 | 1 |
| 32 | `embody-32vcpu-ubuntu-2404` | `embody-32vcpu-ubuntu-2404-arm` | 3.2 | 2 |

For Ubuntu 26.04, replace `2404` with `2604`. The price is the same.

**Free plan:** only `embody-2vcpu-ubuntu-2404` or `embody-2vcpu-ubuntu-2604` is available. Every other label on this page needs a paid plan.

## macOS

---

| Label | macOS | Xcode | Replaces |
| --- | --- | --- | --- |
| `embody-macos-latest` | 26.4 | 26.2 | `macos-latest`, `macos-26` |
| `embody-macos-sequoia` | 15.5 | 16.3 | `macos-15` |
| `embody-macos-goldengate` | 27 | 26.5 | `macos-27` |

A macOS runner uses 4 credits a minute on M4 with 6 vCPU. An M6 runner has 10 vCPU and uses 6.7 credits a minute.

## Examples

---

**One job**

```yaml
jobs:
  test:
    runs-on: embody-4vcpu-ubuntu-2404
    steps:
      - uses: actions/checkout@v5
      - run: npm ci && npm test
```

**Matrix across architectures**

```yaml
jobs:
  build:
    strategy:
      matrix:
        runner: [embody-4vcpu-ubuntu-2404, embody-4vcpu-ubuntu-2404-arm]
    runs-on: ${{ matrix.runner }}
    steps:
      - uses: actions/checkout@v5
      - run: make build
```

**Mixed with GitHub runners**

```yaml
jobs:
  linux:
    runs-on: embody-8vcpu-ubuntu-2404
  ios:
    runs-on: embody-macos-latest
  windows:
    runs-on: windows-latest   # stays on GitHub
```

## Related Pages

---

- [Billing and Limits](/support/docs/embody-runner-billing/)
- [Migrate and Roll Back](/support/docs/embody-runner-migrate/)
- [Troubleshooting](/support/docs/embody-runner-troubleshooting/)
