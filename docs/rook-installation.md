---
id: rook-installation
toc_max_heading_level: 2
title: Install Rook
hide_title: false
sidebar_label: Install
description: Install the Rook CLI on macOS, Linux or Windows, check it, update it, and learn when the service refuses an old version.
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
    "description": "Install the Rook CLI on macOS, Linux or Windows, check it, update it, and learn when the service refuses an old version.",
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
| **You will be able to** | Install Rook, pin a version, update it, and know when the service will refuse an old one |
| **Before you start** | macOS or Linux on arm64 or x64, or Windows x64. No Windows ARM64 package is published. To run tests later you need a TestMu AI account with an Agent Assurance plan or free trial. |
| **Needs** | One of: Homebrew; `curl` and `bash`; or `npm` with Node.js 20 or newer. No Docker, cluster, Rook source code or model API key. No interactive terminal or browser. |
| **Applies to** | The current Rook release. Check yours with `rook --version`. |
| **Spends credits** | No. Installing, checking and updating spend nothing. |
| **Calls your agent** | No |

> **What this cannot tell you**
> - `rook --version` proves the command runs. It does not prove you are signed in or have a plan.
> - A version that installs today can be refused later: the service sets a minimum version.

| If you want to | Go to |
|---|---|
| Install on Windows | [Windows PowerShell](#windows) |
| Update Rook | [Update](#update-rook) |
| Convert older scenario files | [Upgrade checklist](#upgrade-to-0-1-30) |
| Know why an old Rook is refused | [Minimum version](#minimum-version) |

A new organization can start a 7-day trial with 1,000 [credits](/support/docs/rook-concepts/#glossary-credits), shared with KaneAI, Kane CLI and Agent Testing, from the Start Trial button in the hosted Web UI. What that buys in runs is not published; `credits` in `rook run --json` shows what each run spent. Plans are on the [pricing page](https://www.testmuai.com/pricing/?product=agent-assurance). A price plan without hosted storage, such as Starter, runs on your machine only ([plan refusals](/support/docs/agent-assurance-troubleshooting/#plan-refusals)).

<GithubSamplesCard />

## Which install method? {#which-install-method}

Use one method per machine.

| Your machine | Use | Why |
|---|---|---|
| macOS or Linux, and you use Homebrew | [Homebrew](#install-with-homebrew) | One command. It installs the current release, not a pinned one. |
| macOS or Linux, CI, or no Node.js | [Shell installer](#install-with-the-shell-installer) | Can pin a version, checks the download's checksum, needs no Node.js |
| You manage CLIs with npm | [npm](#install-with-npm) | Can pin a version. Needs Node.js 20 or newer. |
| Windows x64 | [npm in PowerShell](#windows) | The only native Windows method |
| Windows, and your agent needs Linux tools | [WSL](#windows-wsl) | Runs the Linux shell installer |

The installed executable includes its own Node.js runtime, so Homebrew and shell installs need no Node.js on the machine. Rook calls your agent the way you would, so the agent's own tools must already work here.

## Steps

Each command below installs the current release. A team pins a version so that a release cannot change a job nobody reviewed. Version numbers are in the [changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).

### 1. Install with one method

#### Homebrew {#install-with-homebrew}

```bash
brew install lambdatest/rook/rook
```

**Expect:** exit code `0`.

Type the full name: Homebrew can refuse the short `rook` as untrusted. The formula lives in [LambdaTest/homebrew-rook](https://github.com/LambdaTest/homebrew-rook/blob/main/Formula/rook.rb). Homebrew adds that tap, a third-party formula source, for you.

If you once tapped `LambdaTest/rook` from the main repository, follow the [one-time tap migration](https://github.com/LambdaTest/rook#install) first. Do not force-untap or uninstall Rook to migrate.

#### Shell installer {#install-with-the-shell-installer}

```bash
curl -fsSL https://raw.githubusercontent.com/LambdaTest/rook/main/install.sh | bash
```

**Expect:** exit code `0`. Files: the release under `~/.testmuai/rook-<version>/` and a link at `~/.local/bin/rook`.

To pin a release:

```bash
curl -fsSL https://raw.githubusercontent.com/LambdaTest/rook/main/install.sh | bash -s -- --version "<version>"
```

The [installer](https://github.com/LambdaTest/rook/blob/main/install.sh) downloads the archive for your platform and its SHA-256 file, and checks the archive before unpacking it. If `~/.local/bin` is not on `PATH`, it prints the `export` line to add.

| Option | Value | Default | Meaning |
|---|---|---|---|
| `--version` | A release number | The latest release | Install that release |
| `--dir` | A writable folder | `~/.local/bin` | Where the `rook` link goes |


#### npm {#install-with-npm}

```bash
npm install -g @testmuai/rook
```

**Expect:** exit code `0`.

To pin a release, name it: `npm install -g "@testmuai/rook@<version>"`.

The [`@testmuai/rook` package](https://www.npmjs.com/package/@testmuai/rook) pulls the executable for your platform as a second package that npm adds by itself, such as `@testmuai/rook-linux-x64`. If a registry mirror or allowlist filters packages, allow `@testmuai/rook-*` too.

#### Windows PowerShell {#windows}

Use 64-bit Windows and x64 Node.js 20 or newer ([download](https://nodejs.org/en/download)). Open a new PowerShell window first.

```powershell
node -p "process.platform + ' ' + process.arch"
npm.cmd install -g @testmuai/rook
Get-Command rook.cmd
rook.cmd --version
```

**Expect:** stdout: `win32 x64` from the first line and a version number from the last. To pin a release, use `npm.cmd install -g "@testmuai/rook@<version>"`.

Type `rook.cmd` and `npm.cmd` everywhere in PowerShell, as in `rook.cmd ui --local --no-open`. The `.cmd` form avoids the "running scripts is disabled" error, so leave the execution policy alone. 

If `rook.cmd` is not found, add npm's global folder to `PATH` for this window:

```powershell
$rookNpmPrefix = (npm.cmd prefix -g).Trim()
Test-Path (Join-Path $rookNpmPrefix 'rook.cmd')
$env:Path = "$rookNpmPrefix;$env:Path"
Get-Command rook.cmd
```

**Expect:** stdout: `True`, then the path of `rook.cmd`. `False` means the npm install failed. To keep the change, add the folder to your user Path ([variables in PowerShell](/support/docs/rook-environment-and-secrets/#powershell)).

There is no public `install.ps1`. Each release has a `win-x64.tar.gz` archive, but its `bin/rook` launcher is a POSIX shell script, not `rook.exe` or `rook.cmd`. Do not run `install.sh` in PowerShell.

#### WSL {#windows-wsl}

If your agent needs Bash or Linux-only packages, install Linux in [Windows Subsystem for Linux](https://learn.microsoft.com/en-us/windows/wsl/install). In its terminal, use the [shell installer](#install-with-the-shell-installer), and run your agent and Rook there. Windows and WSL keep separate installs, home folders and sign-ins.

### 2. Check the install {#verify-the-installation}

```bash
command -v rook
```

**Expect:** exit code `0`. stdout: the path of the `rook` you installed.

In PowerShell, use `Get-Command rook.cmd`. Then sign in and test an agent with the [quickstart](/support/docs/agent-assurance-quickstart/). Every step there is a shell command.

## Update Rook {#update-rook}

`rook update` changes the installed program. It is not a read-only check. It looks for a newer public release and prints the command for this install. For a Homebrew, shell-installer or global npm install it can identify, it runs that command and confirms the new version. Otherwise it only prints it and exits `1`.

```bash
rook update
```

**Expect:** exit code `0`. stdout: `already on the latest version (<version>).`, or `updated: <old> → <new>.` followed by `run rook again to use the new version.`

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

To turn the update notice back on after "never ask again":

```bash
rook update auto
```

**Expect:** exit code `0`. stdout: `update notice re-enabled — you'll be asked again when one is available`.

If the workspace has scenario files from an older release, follow the [upgrade checklist](#upgrade-to-0-1-30).

## Upgrade a workspace that has older scenario files {#upgrade-to-0-1-30}

Rook reads only scenario files in the `rook.scenario.v1` format, which release 0.1.30 introduced. It stops on an older file. Do these steps on your own machine, in the workspace.

1. Install the release you chose, pinned. This is the shell-installer form; for npm or Windows use the pinned form in [Steps](#install-with-npm).

   ```bash
   curl -fsSL https://raw.githubusercontent.com/LambdaTest/rook/main/install.sh | bash -s -- --version "<version>"
   export PATH="$HOME/.local/bin:$PATH"
   rook --version
   ```

   **Expect:** exit code `0`. stdout ends with the version you chose.

2. Convert the scenario files. Run `rook migrate` on your own machine, review the diff, commit. `rook migrate --yes` writes without asking; do not use it in a pipeline, because it can change what a scenario tests.

   At a terminal:

   ```bash
   rook migrate
   ```

   **Expect:** Rook asks `Migrate them?`. Answer `yes`. Exit code `0`.

   With no terminal, a bare `rook migrate` writes nothing and still exits `0`. Preview instead:

   ```bash
   rook migrate --json
   ```

   **Expect:** stdout: a JSON preview. Nothing is written. Then stop for a human to review. The other route is to run `rook migrate --yes --json` on a branch and have the diff reviewed before merge.

   In both forms, exit code `1` means Rook left some files unchanged. The text form says `left to fix by hand`; `--json` has `left_to_fix` and, for each such file, `action: "fix"` with a `reason`. Edit the file until that reason is gone, then run the command again ([Upgrade old files](/support/docs/agent-assurance-scenarios/#upgrade-old-files)).

3. Review and commit.

   ```bash
   git diff --stat .testmuai/rook
   git add .testmuai/rook
   git commit -m "Convert scenarios to rook.scenario.v1"
   ```

   **Expect:** exit code `0`. The diff lists only scenario files.

4. Add `--total` to every `rook generate` that runs with nobody to ask, such as `rook generate --total 5 --yes`. Without it, generate exits `2`.

5. Replace `--test` with `--local` on every `rook run`. `--test` still works and prints `--test is deprecated; use --local`. In profiles, move a top-level `reset` command into the `open` hook: Rook no longer runs it.

6. Approve each profile's hook scripts on this machine, after reading them. Rook runs them only after approval:

   ```bash
   rook profile approve --all
   ```

   **Expect:** exit code `0`. stdout: an `approved <profile-id> on this machine` line for each profile of the active agent, with the files it covers. Repeat after `rook agent use <agent-id>` for each other agent. Each machine and each CI job needs this step.

7. Check the result.

   ```bash
   rook scenarios list --json | jq -e '.runnable >= 1'
   ```

   **Expect:** exit code `0`. stdout: `true`.

Pipeline points: [CI/CD](/support/docs/agent-assurance-ci-cd/#upgrade-to-0-1-30).

## The minimum version rule {#minimum-version}

The Rook service holds a minimum CLI version and can raise it.

| Fact | Value |
|---|---|
| stderr, line 1 | `Unsupported CLI version.` |
| stderr, line 2 | A sentence that names the installed version and the required one |
| Exit code | `1` |
| With `--json`, on stdout | An object with `"ok": false` and `"remedy": "update"` |
| In the TUI | The session stays open, the next command is refused, and `/update` still works |
| Fix | `rook update`, or install a newer pinned version |

A script should match the first stderr line. Rook gives no warning before the minimum rises.

Do not let a pinned CI job update itself. Raise the pin in the pipeline file and re-check the commands the job uses ([CI/CD](/support/docs/agent-assurance-ci-cd/)).

## Check it worked

```bash
rook --version
```

**Expect:** exit code `0`. stdout: a version number.

## If it goes wrong

| Symptom | Fix |
|---|---|
| `rook: command not found` | Add the install folder to `PATH`, open a new terminal, run `command -v rook` |
| Windows says `rook.ps1` or `npm.ps1` cannot run | Use `rook.cmd` and `npm.cmd`. Leave the execution policy alone. |
| Smart App Control blocks `rook.exe` | Update Rook. Its `rook.exe` is signed. |
| The release download is reset | Allow GitHub and `release-assets.githubusercontent.com` through the VPN or proxy |
| Checksum verification fails | Delete the archive and its `.sha256` file and download both again. Never install an unverified archive. |

Release archives are on the [releases page](https://github.com/LambdaTest/rook/releases), named `rook-<version>-<platform>.tar.gz`, each with a `.sha256` file.

Still failing? [Open a Rook issue](https://github.com/LambdaTest/rook/issues/new/choose).

## Next

Open the [quickstart](/support/docs/agent-assurance-quickstart/) to sign in and get a first verdict. A coding assistant also needs [its Rook skill](/support/docs/rook-coding-agents/), which does not install the CLI.

## Changes by version

| Version | Change |
|---|---|
| 0.2.0 | The minimum version is 0.2.0. Each machine approves its profiles' hook scripts with `rook profile approve` (step 6 of the [upgrade checklist](#upgrade-to-0-1-30)). |
| 0.1.31 | A halted `rook run` exits `1`, `3` or `4` instead of `0`, so a pipeline that stayed green on such a run now fails. |
| 0.1.30 | Rook reads only `rook.scenario.v1` scenario files. `rook generate` with nobody to ask needs `--total`. See the [upgrade checklist](#upgrade-to-0-1-30). |
| 0.1.26 | The Windows `rook.exe` is signed by LambdaTest, Inc. |
| 0.1.24 | Every method installs a standalone executable. npm delivers it as an optional `@testmuai/rook-<platform>` package. |

Full history: [changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).

## Interactive terminal {#start-the-interactive-tui}

For a person at a terminal: run `rook` alone in your agent's folder. It opens the [TUI](/support/docs/rook-concepts/#glossary-tui), Rook's interactive terminal: a banner, a list of starting commands, and a prompt.

Type `/login` to sign in through a browser. At **Projects**, pick one with the arrow keys and Enter. Type `/exit` to leave. A TUI without color usually means `NO_COLOR` is set ([Environment and secrets](/support/docs/rook-environment-and-secrets/)).

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-get-started.png').default} alt="Rook interactive startup with the mascot banner, Explore, Generate, Run and Report, Get Started commands, the project chooser, and no agent selected" width="2200" height="1287" className="doc_img"/>

## The whole thing as one script

For macOS or Linux. It writes under `~/.testmuai/` and `~/.local/bin`.

```bash
#!/usr/bin/env bash
set -euo pipefail
# 1. Install the current release. To pin, add: -s -- --version "<version>"
curl -fsSL https://raw.githubusercontent.com/LambdaTest/rook/main/install.sh | bash
export PATH="$HOME/.local/bin:$PATH"
# 2. Check it.
command -v rook
rook --version
```
