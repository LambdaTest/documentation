---
id: rook-installation
toc_max_heading_level: 2
title: Install Rook
hide_title: false
sidebar_label: Install
description: Install the public Rook CLI on macOS, Linux, or Windows with Homebrew, npm, or the checksum-verifying shell installer.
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
    "description": "Install the public Rook CLI on macOS, Linux, or Windows with Homebrew, npm, or the checksum-verifying shell installer.",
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

Rook is publicly available from the [LambdaTest/rook repository](https://github.com/LambdaTest/rook). Install it with Homebrew, the shell installer, or npm. Use one method per machine so an older executable from another method does not take precedence on `PATH`.

Installation commands run in your normal terminal. After installation, launch `rook` (or `rook.cmd` in PowerShell) **without a subcommand** to open the interactive terminal UI (TUI). Stay in that session for sign-in, project selection, exploration, generation, and testing; you do not need CI/headless mode for the walkthrough.

The latest public release checked on December 28, 2026 is [v0.3.0](https://github.com/LambdaTest/rook/releases/tag/v0.3.0). The public npm package and Homebrew formula also publish 0.3.0. Historical walkthroughs and CI examples can name an older, tested version; do not change a pipeline pin without checking its commands and result handling.

Since 0.1.30, Rook reads only scenario files in the `rook.scenario.v1` format. After upgrading, open each project and run `/migrate` (or `rook migrate`) once. Until you do, any command that reads an older file, such as `rook run`, `rook sync`, or `rook scenarios list`, stops with a message that names the files and says to run `rook migrate`; the TUI's start screen counts those files and offers `/migrate`. Commit the converted files before a CI job uses 0.1.30 or later. In scripts, `rook generate` now also needs `--total` when nobody can approve its plan. See [/migrate](/support/docs/agent-assurance-command-reference/#migrate).

Since December 18, 2026, the Rook service accepts only Rook 0.2.0 or later: an older CLI is refused with `Unsupported CLI version.` and exits 1 until you update. Coming from a version before 0.1.30, update, then run `rook migrate` as above. Since 0.2.0, Rook also runs a profile's hook scripts only after someone approves them on that machine. After updating, read the active agent's profiles and scripts, then run `rook profile approve <profile-id>`, or `rook profile approve --all` for every profile of the active agent. Every CI job needs the same step; see [Approve Hook Scripts](/support/docs/rook-profiles-and-hooks/#approve-hook-scripts).

| Your environment | Start here |
|---|---|
| macOS or Linux, arm64 or x64 | [Homebrew](#install-with-homebrew), [shell installer](#install-with-the-shell-installer), or [npm](#install-with-npm) |
| Windows x64 with PowerShell | [Native Windows setup](#windows) using npm |
| Windows with a Linux-based toolchain | [WSL setup](#windows-wsl) using the Linux installer |

<GithubSamplesCard />

## Prerequisites

| Requirement | Why |
|---|---|
| A supported platform above | The shell installer supports macOS/Linux; the npm package also supplies a Windows x64 executable. No Windows ARM64 package is published. |
| TestMu AI account with an Agent Assurance plan or free trial | Supplies authentication, the plan, and credits. A new organization can start a 7-day free trial with 1,000 shared credits from the Start Trial button in the Rook web app; Starter, Pro, and Enterprise plans are on the [pricing page](https://www.testmuai.com/pricing/?product=agent-assurance). Since 0.1.13, Rook checks the plan before any model call or credit spend. On a plan without Rook cloud, such as Starter, Rook runs locally; syncing and recording runs on Rook cloud need a plan that includes it. See [plan refusals](/support/docs/agent-assurance-troubleshooting/#plan-refusals). You can sign in after installation. No account yet? Since 0.2.0, a coding agent can try Rook CLI for one hour without one, separate from the 7-day free trial: `rook --free-onboarding` prints the steps, and the runs stay on your machine until you claim the work. |
| Your agent's dependencies | Rook invokes the target agent as you would. A local command, service, or supporting tool must already be available. |

Rook is a standalone executable, so the Homebrew and shell installations need no Node.js. You do not need Docker, a cluster, the Rook source code, or your own model API key. If you choose npm, `npm` must already be available to run the install command.

## Install With Homebrew

The public formula is maintained in [LambdaTest/homebrew-rook](https://github.com/LambdaTest/homebrew-rook/blob/main/Formula/rook.rb). Homebrew adds this tap automatically on a fresh installation:

<VerifiedTag value="Verified" />

```bash
brew install lambdatest/rook/rook
```

Use the fully qualified `lambdatest/rook/rook` formula name. Homebrew requires a third-party tap formula to be explicitly trusted; `brew install rook` can be rejected as an untrusted formula even after adding the tap.

To upgrade a Homebrew installation:

<VerifiedTag value="Verified" />

```bash
brew update
brew upgrade lambdatest/rook/rook
```

:::note Previously added the old tap?
If you previously ran `brew tap LambdaTest/rook https://github.com/LambdaTest/rook.git`, your tap points at the repository that no longer contains the formula. Follow the public repository's [one-time tap migration](https://github.com/LambdaTest/rook#install) before upgrading. Review and preserve any local tap changes before its reset step. Do not force-untap or uninstall Rook to migrate the tap.
:::

## Install With the Shell Installer

The [public `install.sh` script](https://github.com/LambdaTest/rook/blob/main/install.sh) downloads and verifies the correct release for the current platform.

<VerifiedTag value="Verified" />

```bash
curl -fsSL https://raw.githubusercontent.com/LambdaTest/rook/main/install.sh | bash
```

The public installer:

1. Detects macOS or Linux and the arm64 or x64 architecture.
2. Finds the latest public [GitHub release](https://github.com/LambdaTest/rook/releases/latest).
3. Downloads the matching archive and its SHA-256 sidecar.
4. Verifies the archive before extracting it.
5. Installs the release under `~/.testmuai/rook-VERSION/`, where `VERSION` is the selected semantic release.
6. Links `rook` into `~/.local/bin` by default.

If `~/.local/bin` is not on `PATH`, the installer prints the exact export command to add. Run it and open a new terminal.

### Pin a release or change the binary directory

Pass installer options after `bash -s --`:

<VerifiedTag value="Verified" />

```bash
# Pin a specific public release.
curl -fsSL https://raw.githubusercontent.com/LambdaTest/rook/main/install.sh \
  | bash -s -- --version 0.3.0

# Link the executable into another writable directory.
curl -fsSL https://raw.githubusercontent.com/LambdaTest/rook/main/install.sh \
  | bash -s -- --dir "$HOME/bin"
```

Run the installer with `--help` to list its supported options:

<VerifiedTag value="Verified" />

```bash
curl -fsSL https://raw.githubusercontent.com/LambdaTest/rook/main/install.sh \
  | bash -s -- --help
```

The public installer uses `--version` and `--dir` flags and does not require GitHub authentication. It is a Bash installer for macOS and Linux, not a PowerShell installer; on Windows use [npm or WSL](#windows).

## Install With npm

The [`@testmuai/rook` package](https://www.npmjs.com/package/@testmuai/rook) is public on npm.

<VerifiedTag value="Verified" />

```bash
npm install -g @testmuai/rook@latest
```

To upgrade an npm installation:

<VerifiedTag value="Verified" />

```bash
npm install -g @testmuai/rook@latest
```

The npm package installs the `rook` command and, as an optional dependency, the executable for your platform, such as `@testmuai/rook-linux-x64`. If your registry mirror or allowlist limits packages, allow the `@testmuai/rook-*` packages too. If npm reports an engine error, update the Node.js version used to run npm to Node.js 20 or newer (since Rook 0.1.7; 0.1.6 and earlier need 22).

### Repair an npm 0.1.1 or 0.1.2 installation

The 0.1.3 release fixes the npm update path. If an older install cannot update normally, use the public registry explicitly:

```bash
npm install -g @testmuai/rook@0.3.0 \
  --registry=https://registry.npmjs.org \
  --@testmuai:registry=https://registry.npmjs.org
```

Then run <code>command -v rook</code> and <code>rook --version</code> to make sure another installation is not shadowing it.

## Install on Windows with PowerShell {#windows}

Use **64-bit Windows and x64 Node.js 20 or newer**. Install Node.js with npm from the [official Node.js download page](https://nodejs.org/en/download), then open a new PowerShell terminal. The public Rook npm package includes the Windows x64 executable; Node.js is still needed to run npm and start its command shim. Since 0.1.26, that executable, `rook.exe`, is signed by LambdaTest, Inc., so Smart App Control lets it start; if Windows still blocks it, `rook` says so instead of printing a stack trace.

Use Rook 0.2.0 or newer on Windows (since December 18, 2026, 0.2.0 is the oldest version the service accepts; 0.1.13 added the Windows handling below). It launches commands, hooks, and shims through `cmd.exe`, handles drive roots, case-insensitive folders, short names, and junctions, retries brief file-lock errors, and no longer fails `rook run` with EPERM while writing the scenario inventory.

### Install and verify

```powershell
node --version
node -p "process.platform + ' ' + process.arch"
npm.cmd --version
npm.cmd install -g @testmuai/rook@0.3.0
Get-Command rook.cmd
rook.cmd --version
```

The platform check should print `win32 x64`, and the pinned install should report `0.3.0`. Use `rook.cmd` in PowerShell throughout this guide. Calling the `.cmd` shim also avoids the “running scripts is disabled” error that can affect npm's `.ps1` shim; you do not need to weaken PowerShell's execution policy.

### Sign in and open your workspace

```powershell
# Replace this with the repository containing your target agent.
Set-Location 'C:\work\my-agent'
$env:ROOK_ENV = 'prod'
rook.cmd
```

Inside Rook's TUI, use the same slash commands as on macOS and Linux: `/login`, `/doctor`, then `/project`. The [interactive startup walkthrough](#start-the-interactive-tui) below explains the screen and keyboard controls. Follow the [quickstart](/support/docs/agent-assurance-quickstart/) for exploration through results. Discovery, profile authoring, generation, and runs can spend credits or invoke your target; installation alone does neither.

If sign-in does not open a browser, open the URL printed by Rook on the same machine and keep the command running. To review saved evidence from another terminal in the same workspace:

```powershell
rook.cmd ui --local --no-open
```

Open the printed loopback URL and leave that process running. For synchronized team results, use `rook.cmd ui` or [Rook Projects](https://rook.lambdatest.com/projects). Browser sign-in is separate from CLI sign-in.

### PATH, upgrades, and shell differences

If `rook.cmd` is not found, locate npm's global command directory:

```powershell
$rookNpmPrefix = (npm.cmd prefix -g).Trim()
Test-Path (Join-Path $rookNpmPrefix 'rook.cmd')
$env:Path = "$rookNpmPrefix;$env:Path"
Get-Command rook.cmd
rook.cmd --version
```

If `Test-Path` returns `False`, resolve the npm installation error first. The PATH change above applies only to this terminal. For future terminals, add that directory to your **user Path** through Windows Environment Variables and reopen PowerShell. npm places global executables directly in its prefix on Windows, not in a `bin` subdirectory; see [npm's executable locations](https://docs.npmjs.com/cli/v11/configuring-npm/folders/#executables).

Upgrade an npm installation with:

```powershell
npm.cmd install -g @testmuai/rook@latest
rook.cmd --version
```

PowerShell uses `$env:NAME = 'value'`, not Bash's `export NAME=value`. Use `Get-Command rook.cmd -All` to identify conflicting installations. Native Windows stores Rook's home state under your user home at `.testmuai\rook`; workspace records remain inside the repository at `.testmuai\rook`. See [Environment and Secrets](/support/docs/rook-environment-and-secrets/#powershell) for scoped variables and credentials.

:::note Windows archive is not a native installer
Each release includes a `win-x64.tar.gz` archive, but its `bin/rook` launcher is a POSIX shell script, not `rook.exe` or `rook.cmd`. There is no public `install.ps1`. Use the npm installation above for native Windows instead of running `install.sh` in PowerShell or Git Bash.
:::

### Use WSL for a Linux-based agent {#windows-wsl}

If your target depends on Bash, Linux commands, or Linux-only packages, use a Linux distribution in [Windows Subsystem for Linux](https://learn.microsoft.com/en-us/windows/wsl/install). In its Linux terminal, follow the [shell installer](#install-with-the-shell-installer) and run your agent, Rook, and profile hooks in that same environment.

WSL is optional for the native npm setup. Windows and WSL installations have separate runtimes, home directories, credentials, and paths; do not assume signing in or installing dependencies in one configures the other. The CI examples in these docs use Bash/Linux, not native PowerShell.

## Verify the Installation

<VerifiedTag value="Verified" />

```bash
command -v rook
rook --version
```

On Windows, use `Get-Command rook.cmd` and `rook.cmd --version` instead. These shell checks confirm that the installed executable is on your path; they do not start a test.

## Start the Interactive TUI {#start-the-interactive-tui}

Enter an agent repository and start Rook without a subcommand. Replace `your-project` with your actual folder:

<VerifiedTag value="Verified" />

```bash
cd your-project
export ROOK_ENV=prod
rook
```

On Windows PowerShell:

```powershell
Set-Location 'C:\work\my-agent'
$env:ROOK_ENV = 'prod'
rook.cmd
```

You should see the Rook banner and an interactive prompt or a project chooser, not a command that prints output and exits. This capture shows a signed-in session in a new workspace, before an agent has been explored:

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-get-started.png').default} alt="Rook 0.1.11 interactive startup in color with the mascot banner, Explore, Generate, Run and Report, Get Started commands, the project chooser, and no agent selected" width="2200" height="1287" className="doc_img"/>

1. If prompted to sign in, enter `/login` and complete the browser flow. Return to this same terminal when Rook reports that you are signed in. Browser UI sign-in and CLI sign-in are separate.
2. At **Projects**, use the arrow keys and Enter to list existing projects or create a new test project. Esc goes back; you can reopen the chooser with `/project`.
3. Enter `/doctor` to check this interactive session's authentication, services, workspace, and TTY state. Enter `/plan` to check credits before paid work.
4. Continue with the [first-agent walkthrough](/support/docs/agent-assurance-quickstart/#test-your-first-agent): explore the sample, select its agent, create a profile, generate a small suite, and run one reviewed scenario.

Type `/` to see commands, use Tab for completion, and use `/exit` when finished. Do not paste `rook explore` at the TUI prompt; enter `/explore` there. Shell commands remain useful for scripts, but this first-use workflow stays interactive.

If the TUI looks monochrome, check whether your terminal has `NO_COLOR` set or `FORCE_COLOR=0`. Those settings intentionally disable colors. For this session only, launch with `env -u NO_COLOR -u FORCE_COLOR rook` on macOS/Linux; in PowerShell, remove those two environment variables from the current session before starting `rook.cmd`. Rook's normal theme uses amber and muted text; not every output line is colored.

## Public Releases and Checksums

Published versions and platform archives are available on the [Rook releases page](https://github.com/LambdaTest/rook/releases). Release assets follow this pattern:

<VerifiedTag value="Verified" />

```text
rook-<version>-darwin-arm64.tar.gz
rook-<version>-darwin-x64.tar.gz
rook-<version>-linux-arm64.tar.gz
rook-<version>-linux-x64.tar.gz
rook-<version>-win-x64.tar.gz
```

Each archive has a matching `.sha256` file. Do not bypass a checksum mismatch; delete both downloads and fetch them again from the public release.

## Troubleshoot Installation

| Symptom | What to do |
|---|---|
| `rook: command not found` | Add the installer directory to `PATH`, open a new terminal, and run `command -v rook`. |
| Homebrew refuses to load an untrusted formula | Install the fully qualified `lambdatest/rook/rook` formula. |
| Unsupported OS or architecture | Use macOS/Linux arm64 or x64, or [Windows x64 with npm](#windows). For a Linux-based Windows workflow, use WSL. |
| Windows says `rook.ps1` or `npm.ps1` cannot run | Use `rook.cmd` or `npm.cmd`; do not disable execution-policy protections. |
| `rook.cmd` is not recognized | Check `npm.cmd prefix -g`, the installed shim, and your user Path as described in [Windows setup](#windows). |
| Smart App Control blocks `rook.exe` | Use 0.1.26 or newer; its `rook.exe` is signed by LambdaTest, Inc. If Windows still blocks it, `rook` says so. |
| Release download is reset | Allow GitHub and `release-assets.githubusercontent.com` through the VPN or proxy, then retry. |
| Checksum verification fails | Delete the archive and checksum file. Download them again; never install an unverified archive. |
| npm reports an engine mismatch | Run npm with Node.js 20 or newer, then retry the global install. |

If a public install path still fails, [open a Rook issue](https://github.com/LambdaTest/rook/issues/new/choose) with the OS, architecture, install method, and full error output.

## Open the Local or Hosted UI {#select-the-web-ui-environment}

The public CLI includes the local viewer: inside the TUI, enter `/ui --local`. No separate frontend installation or browser login is needed. Open the printed loopback URL and keep the TUI session running. It reads existing workspace files; follow the quickstart first if you have not created any test data. From a separate shell, the equivalent command is `rook ui --local`.

For shared review, open [rook.lambdatest.com/projects](https://rook.lambdatest.com/projects), or enter `/ui` in the TUI. Public packages default to <code>ROOK_ENV=prod</code>. You do not need a private package or a source-repository installation. If an older CLI opens a different address, use the Projects link above and update to the current public release.

See [local versus hosted review](/support/docs/rook-web-ui/#choose-your-ui) for the data, sign-in, and sharing differences.

### Local UI: What You Can Open After Setup {#local-ui-example}

The local viewer starts at **Agents**. This screenshot shows saved CommerceCare demo records; installing Rook alone does not create an agent or test run. If your workspace is empty, complete discovery before expecting this inventory. The screenshot uses the redesigned viewer; see the [rollout note and earlier layout](/support/docs/rook-web-ui/#earlier-local-ui) if your public CLI looks different.

<img loading="lazy" src={require('../assets/images/rook/rook-local-agents.png').default} alt="Local Rook Agents page showing the saved CommerceCare demo workspace" width="1440" height="900" className="doc_img"/>

### Hosted Web UI: Your Recorded Projects {#hosted-ui-example}

The hosted UI opens at **Projects** after browser sign-in. The example project already contains synchronized test data. An empty organization shows onboarding instead; no separate Web UI package needs to be installed.

<img loading="lazy" src={require('../assets/images/rook/rook-web-projects.png').default} alt="Hosted Projects entry for an existing synchronized documentation project" width="1158" height="75" className="doc_img"/>

## Next Step

If you use a coding assistant, [choose its Rook skill setup guide](/support/docs/rook-coding-agents/) after installing the CLI. Claude Code, Codex, Gemini CLI, Copilot CLI, OpenCode, Cursor CLI, Antigravity CLI, VS Code, Windsurf, and Antigravity IDE each have their own instructions. Installing the skill does not install or authenticate the CLI.

Continue with [How to Get Started With Agent Assurance](/support/docs/agent-assurance-quickstart/).
