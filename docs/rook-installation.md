---
id: rook-installation
toc_max_heading_level: 2
title: Install Rook
hide_title: false
sidebar_label: Install
description: Install a pinned Rook CLI on macOS, Linux or Windows, check it, update it, and learn when the service refuses an old version.
keywords:
  - install rook cli
  - rook homebrew
  - rook npm
  - rook install script
  - rook release archive
url: https://www.testmuai.com/support/docs/rook-installation/
site_name: TestMu AI
slug: rook-installation/
canonical: https://www.testmuai.com/support/docs/rook-installation/
---

import GithubSamplesCard from '@site/src/component/GithubSamplesCard';
import VerifiedTag from '@site/src/component/verifiedTag';
import { BRAND_URL } from '@site/src/component/BrandName';
import ThemedImage from '@theme/ThemedImage';


<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/rook-installation/"
    },
    "headline": "Install Rook",
    "description": "Install a pinned Rook CLI on macOS, Linux or Windows, check it, update it, and learn when the service refuses an old version.",
    "url": "https://www.testmuai.com/support/docs/rook-installation/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "install rook cli",
      "rook homebrew",
      "rook npm"
    ],
    "proficiencyLevel": "Beginner",
    "author": {
      "@type": "Organization",
      "@id": "https://www.testmuai.com/#organization",
      "name": "TestMu AI",
      "url": "https://www.testmuai.com/"
    },
    "publisher": {
      "@type": "Organization",
      "@id": "https://www.testmuai.com/#organization",
      "name": "TestMu AI",
      "alternateName": [
        "TestMuAI",
        "TestMu",
        "LambdaTest"
      ],
      "url": "https://www.testmuai.com/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.testmuai.com/logo.png"
      },
      "sameAs": [
        "https://www.linkedin.com/company/testmu-ai/",
        "https://x.com/testmuai",
        "https://www.youtube.com/@TestMuAI"
      ]
    },
    "dateModified": "2026-10-23"
  }) }}
/>

# Install Rook

<ThemedImage sources={{light: require('../assets/images/rook/rook-mascot-light.gif').default, dark: require('../assets/images/rook/rook-mascot-dark.gif').default}} alt="Rook, the chess-piece mascot" width="160" height="160" className="no-zoom" style={{float: 'right', margin: '0 0 1rem 1.5rem'}} />

Rook shows you the evidence behind every verdict, and it tells you when it could not check something instead of guessing. This page gets you a `rook` command that runs and that the Rook service accepts, before you test an agent such as refund-desk.

| | |
|---|---|
| **Who this is for** | A QE engineer or a coding agent installing Rook on a laptop or a CI runner |
| **You will be able to** | Install a pinned Rook, check it, update it, and know when the service will refuse an old one |
| **Before you start** | macOS or Linux on arm64 or x64, or Windows x64. No Windows ARM64 package is published. |
| **Needs** | One of: Homebrew; `curl` and `bash`; or `npm` with Node.js 20 or newer. No Docker, cluster, Rook source code or model API key. No interactive terminal or browser. |
| **Applies to** | Rook 0.1.30 |
| **Spends credits** | No. Installing, checking and updating spend nothing. |
| **Calls your agent** | No |

> **What this cannot tell you**
> - `rook --version` proves the command runs. It does not prove you are signed in or have a plan.
> - A version that installs today can be refused later: the service sets a minimum version.

| If you want to | Go to |
|---|---|
| Install on Windows | [Windows PowerShell](#windows) |
| Update Rook | [Update](#update-rook) |
| Know why an old Rook is refused | [Minimum version](#minimum-version) |

To run tests you also need a TestMu AI account with an Agent Assurance plan or free trial. A new organization can start a 7-day trial with 10,000 [credits](/support/docs/rook-concepts/#glossary-credits) from the Start Trial button in the Rook web app. Plans are on the [pricing page](https://www.testmuai.com/pricing/?product=agent-assurance). Rook checks the plan before any model call. A price plan without hosted storage, such as Starter, runs on your machine only ([plan refusals](/support/docs/agent-assurance-troubleshooting/#plan-refusals)).

<GithubSamplesCard />

## Which install method? {#which-install-method}

Use one method per machine. A second copy can come first on `PATH`.

| Your machine | Use | Why |
|---|---|---|
| macOS or Linux, and you use Homebrew | [Homebrew](#install-with-homebrew) | One command. It installs the current release, not a pinned one. |
| macOS or Linux, CI, or no Node.js | [Shell installer](#install-with-the-shell-installer) | Pins a version, checks the download's checksum, needs no Node.js |
| You manage CLIs with npm | [npm](#install-with-npm) | Pins a version. Needs Node.js 20 or newer. |
| Windows x64 | [npm in PowerShell](#windows) | The only native Windows method |
| Windows, and your agent needs Linux tools | [WSL](#windows-wsl) | Runs the Linux shell installer |

Rook calls your agent the way you would, so the agent's own tools must already work here.

## Steps

### 1. Install with one method

#### Homebrew {#install-with-homebrew}

```bash
brew install lambdatest/rook/rook
```

**Expect:** exit code `0`. Then `rook --version` prints a version on stdout.

Type the full name: Homebrew can refuse the short name `rook` as an untrusted formula. The formula lives in [LambdaTest/homebrew-rook](https://github.com/LambdaTest/homebrew-rook/blob/main/Formula/rook.rb), and Homebrew adds that tap for you.

If you once tapped `LambdaTest/rook` from the main repository, follow the [one-time tap migration](https://github.com/LambdaTest/rook#install) before you upgrade. Do not force-untap or uninstall Rook to migrate.

#### Shell installer {#install-with-the-shell-installer}

```bash
curl -fsSL https://raw.githubusercontent.com/LambdaTest/rook/main/install.sh | bash -s -- --version 0.1.30
```

**Expect:** exit code `0`. Files: the release under `~/.testmuai/rook-0.1.30/` and a link at `~/.local/bin/rook`.

The [installer](https://github.com/LambdaTest/rook/blob/main/install.sh) downloads the archive for your platform and its SHA-256 file, and checks the archive before unpacking it. It needs no GitHub sign-in. If `~/.local/bin` is not on `PATH`, it prints the `export` line to add.

| Option | Value | Default | Meaning |
|---|---|---|---|
| `--version` | `X.Y.Z` | The latest release | Install that release |
| `--dir` | A writable folder | `~/.local/bin` | Where the `rook` link goes |
| `--help` | None | None | Print the usage line |

Options go after `bash -s --`. The installer refuses Windows shells such as Git Bash.

#### npm {#install-with-npm}

```bash
npm install -g @testmuai/rook@0.1.30
```

**Expect:** exit code `0`. Then `rook --version` prints `0.1.30` on stdout.

The [`@testmuai/rook` package](https://www.npmjs.com/package/@testmuai/rook) pulls the executable for your platform as an optional dependency, such as `@testmuai/rook-linux-x64`. If a registry mirror or allowlist filters packages, allow `@testmuai/rook-*` too.

#### Windows PowerShell {#windows}

Use 64-bit Windows and x64 Node.js 20 or newer from the [Node.js download page](https://nodejs.org/en/download). Open a new PowerShell window first.

```powershell
node -p "process.platform + ' ' + process.arch"
npm.cmd install -g @testmuai/rook@0.1.30
Get-Command rook.cmd
rook.cmd --version
```

**Expect:** stdout: `win32 x64` from the first line and `0.1.30` from the last.

Type `rook.cmd` and `npm.cmd` everywhere in PowerShell, as in `rook.cmd ui --local --no-open`. The `.cmd` form avoids the "running scripts is disabled" error, so leave the execution policy alone. `rook.exe` is signed by LambdaTest, Inc.

If `rook.cmd` is not found, add npm's global folder to `PATH` for this window:

```powershell
$rookNpmPrefix = (npm.cmd prefix -g).Trim()
Test-Path (Join-Path $rookNpmPrefix 'rook.cmd')
$env:Path = "$rookNpmPrefix;$env:Path"
Get-Command rook.cmd
```

**Expect:** stdout: `True`, then the path of `rook.cmd`. `False` means the npm install failed. To keep the change, add the folder to your user Path in Windows settings. See also [variables in PowerShell](/support/docs/rook-environment-and-secrets/#powershell).

There is no public `install.ps1`. Each release has a `win-x64.tar.gz` archive, but its `bin/rook` launcher is a POSIX shell script, not `rook.exe` or `rook.cmd`. Do not run `install.sh` in PowerShell or Git Bash.

#### WSL {#windows-wsl}

If your agent needs Bash or Linux-only packages, install a Linux distribution in [Windows Subsystem for Linux](https://learn.microsoft.com/en-us/windows/wsl/install). In its terminal, use the [shell installer](#install-with-the-shell-installer), and run your agent and Rook there. Windows and WSL keep separate installs, home folders and sign-ins.

### 2. Check the install {#verify-the-installation}

```bash
command -v rook
rook --version
```

**Expect:** exit code `0`. stdout: the path of `rook`, then `0.1.30`.

In PowerShell, use `Get-Command rook.cmd` and `rook.cmd --version`.

### 3. Start Rook {#start-the-interactive-tui}

Pick by who is at the keyboard.

| You are | Do this |
|---|---|
| A script or a coding agent | Follow the [quickstart](/support/docs/agent-assurance-quickstart/). Every step there is a shell command. |
| A person at a terminal | Run `rook` alone in your agent's folder. It opens the [TUI](/support/docs/rook-concepts/#glossary-tui), Rook's interactive terminal. |

In the TUI, type `/login` to sign in through a browser. At **Projects**, pick one with the arrow keys and Enter. Type `/exit` to leave. The picture shows that first screen.

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-get-started.png').default} alt="Rook interactive startup with the mascot banner, Explore, Generate, Run and Report, Get Started commands, the project chooser, and no agent selected" width="2200" height="1287" className="doc_img"/>

A TUI without color usually means `NO_COLOR` is set. See [Environment and secrets](/support/docs/rook-environment-and-secrets/).

## Update Rook {#update-rook}

`rook update` changes the installed program. It is not a read-only check. It looks for a newer public release and prints the command for this install. For a Homebrew, shell-installer or global npm install it can identify, it then runs that command and confirms the new version. Otherwise it only prints the command and exits `1`.

```bash
rook update
```

**Expect:** exit code `0`. stdout: `already on the latest version (0.1.30).`, or `updated: <old> → <new>.` followed by `run rook again to use the new version.`

| Installed with | What `rook update` runs | Do it by hand |
|---|---|---|
| Homebrew | `brew upgrade lambdatest/rook/rook` | `brew update`, then the same command |
| Shell installer | That release's `install.sh`, with the new version and the recorded folder | Run the installer again with a new `--version` |
| npm | `npm install -g` of the new version into the same npm prefix | `npm install -g @testmuai/rook@<version>` |

Exit code `1` means nothing was updated. stdout says why:

| stdout starts with | Meaning |
|---|---|
| `could not check for an update:` | The check failed. Nothing ran. |
| `could not determine how this copy was installed` | Rook lists the three commands. Run the one that matches. |
| `this is a curl install that predates the install record` | Run the printed installer command once. Later updates then work. |
| `this is the npm package, but` | Not a global install Rook can confirm, such as an `npx` copy. Run the printed `npm install -g` command. |

Rook shows a notice when a newer release exists. If you chose never to be asked again, this turns it back on:

```bash
rook update auto
```

**Expect:** exit code `0`. stdout: `update notice re-enabled — you'll be asked again when one is available`.

After moving from 0.1.29 or older, run `rook migrate` once in each project and commit the converted files. Rook 0.1.30 reads only scenario files in the `rook.scenario.v1` format ([migrate](/support/docs/agent-assurance-command-reference/#migrate)).

## The minimum version rule {#minimum-version}

The Rook service holds a minimum CLI version and can raise it. On December 9, 2026 the oldest accepted version was 0.1.22.

| Fact | Value |
|---|---|
| What an old Rook prints, on stderr | `rook <installed> is no longer supported — <minimum> or newer is required (breaking changes: <release link>)` |
| Exit code | `1` |
| With `--json`, on stdout | An object with `"ok": false` and `"remedy": "update"` |
| In the TUI | The session stays open, the next command is refused, and `/update` still works |
| Fix | `rook update`, or install a newer pinned version |

A pinned CI install will fail this way one day. Do not let the job update itself. Raise the pin in the pipeline file, read the release link, and re-check the commands the job uses. See [CI/CD](/support/docs/agent-assurance-ci-cd/).

## Check it worked

```bash
rook --version
```

**Expect:** exit code `0`. stdout: `0.1.30`.

## If it goes wrong

| Symptom | Fix |
|---|---|
| `rook: command not found` | Add the install folder to `PATH`, open a new terminal, run `command -v rook` |
| Homebrew refuses an untrusted formula | Install `lambdatest/rook/rook` by its full name |
| The installer reports an unsupported OS or architecture | Use macOS or Linux on arm64 or x64, or [Windows x64 with npm](#windows) |
| Windows says `rook.ps1` or `npm.ps1` cannot run | Use `rook.cmd` and `npm.cmd`. Leave the execution policy alone. |
| Smart App Control blocks `rook.exe` | Use 0.1.26 or newer, which is signed |
| The release download is reset | Allow GitHub and `release-assets.githubusercontent.com` through the VPN or proxy |
| Checksum verification fails | Delete the archive and its `.sha256` file and download both again. Never install an unverified archive. |
| npm reports an engine mismatch | Run npm with Node.js 20 or newer |

Release archives are on the [releases page](https://github.com/LambdaTest/rook/releases), named `rook-<version>-<platform>.tar.gz` with a matching `.sha256` file. The platforms are `darwin-arm64`, `darwin-x64`, `linux-arm64`, `linux-x64` and `win-x64`.

### Repair an npm install that cannot update {#repair-an-npm-011-or-012-installation}

An npm install of 0.1.1 or 0.1.2 cannot update itself. Name the public registry:

```bash
npm install -g @testmuai/rook@0.1.30 --registry=https://registry.npmjs.org --@testmuai:registry=https://registry.npmjs.org
```

**Expect:** exit code `0`. Then `rook --version` prints `0.1.30` on stdout.

If an install still fails, [open a Rook issue](https://github.com/LambdaTest/rook/issues/new/choose) with the OS, method and full error.

## Next

Open the [quickstart](/support/docs/agent-assurance-quickstart/) to sign in and get a first verdict. A coding assistant also needs [its Rook skill](/support/docs/rook-coding-agents/), which does not install the CLI.

## Changes by version

| Version | Change |
|---|---|
| 0.1.30 | Rook reads only `rook.scenario.v1` scenario files: run `rook migrate` after upgrading. `rook generate` with nobody to ask needs `--total`. |
| 0.1.26 | The Windows `rook.exe` is signed by LambdaTest, Inc. |
| 0.1.24 | Every method installs a standalone executable. npm delivers it as an optional `@testmuai/rook-<platform>` package. |

Full history: [changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).

## The whole thing as one script

For macOS or Linux. It writes under `~/.testmuai/` and `~/.local/bin`.

```bash
#!/usr/bin/env bash
set -euo pipefail
# 1. Install a pinned release with the shell installer.
curl -fsSL https://raw.githubusercontent.com/LambdaTest/rook/main/install.sh | bash -s -- --version 0.1.30
export PATH="$HOME/.local/bin:$PATH"
# 2. Check it.
command -v rook
test "$(rook --version)" = "0.1.30"
```
