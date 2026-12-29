---
id: rook-environment-and-secrets
toc_max_heading_level: 2
title: Rook Environment and Secrets
hide_title: false
sidebar_label: Environment & Secrets
description: Every environment variable you may set for Rook, how a profile uses a secret without storing it, where sign-in is kept, and how to turn telemetry off.
keywords:
  - rook environment variables
  - rook secrets
  - rook home
url: https://www.testmuai.com/support/docs/rook-environment-and-secrets/
site_name: TestMu AI
slug: rook-environment-and-secrets/
canonical: https://www.testmuai.com/support/docs/rook-environment-and-secrets/
---

import GithubSamplesCard from '@site/src/component/GithubSamplesCard';
import VerifiedTag from '@site/src/component/verifiedTag';
import { BRAND_URL } from '@site/src/component/BrandName';


<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/rook-environment-and-secrets/"
    },
    "headline": "Rook Environment and Secrets",
    "description": "Every environment variable you may set for Rook, how a profile uses a secret without storing it, where sign-in is kept, and how to turn telemetry off.",
    "url": "https://www.testmuai.com/support/docs/rook-environment-and-secrets/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "rook environment variables",
      "rook secrets",
      "rook home"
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

# Rook Environment and Secrets

Rook shows you the evidence behind every verdict, and it tells you when it could not check something instead of guessing. This page lists every environment variable you may set. It also shows how a profile uses a secret, such as a refund-desk billing token, without storing its value.

| | |
|---|---|
| **Who this is for** | A QE engineer or a coding agent that sets up Rook on a laptop or a CI runner |
| **You will be able to** | Set the right variable, store a profile value, and know what stays on this machine |
| **Before you start** | `rook --version` prints a version number ([Install Rook](/support/docs/rook-installation/)). Run the `rook env` commands from your agent's folder: stored values are kept per folder. |
| **Applies to** | The current Rook release. Check yours with `rook --version`. |
| **Spends credits** | No. Nothing on this page spends credits. |
| **Calls your agent** | No |

> **What this cannot tell you**
> - Rook does not know what a secret can do. A token that can move money looks the same as a read-only one.
> - `rook env list` hides the middle of a value. The prefix and suffix stay visible.
> - Rook does not scan a profile or hook script for secrets before `rook sync` uploads it.

| If you want to | Go to |
|---|---|
| Look up a variable | [Variables you can set](#variables-you-can-set) |
| Give a profile a secret | [Profile values](#profile-values) |
| Know where things are stored | [Where Rook keeps things](#where-rook-keeps-things) |
| Sign in with no browser | [Sign-in](#sign-in) |
| Turn telemetry off | [Telemetry](#telemetry) |

<GithubSamplesCard />

## Variables you can set {#variables-you-can-set}

Set these in the shell before you run `rook`. All are optional.

| Variable | Values | Default | What it does |
|---|---|---|---|
| `LT_USERNAME` | Your TestMu AI username | Unset | With `LT_ACCESS_KEY`, signs every command in. Nothing is stored. The pair wins over a stored sign-in. |
| `LT_ACCESS_KEY` | Your access key | Unset | The other half of the pair. Both must be set. |
| `ROOK_HOME` | A folder path | `~/.testmuai/rook` | Where Rook keeps sign-in, stored values, logs and settings |
| `ROOK_ENV` | `prod`, `stage`, `local` | `prod` in public packages | Which Rook service to use. Any other value stops Rook with `is not one of: local, stage, prod`. It does not change the address your agent is called at. |
| `ROOK_TELEMETRY` | `off`, `0`, `false` | On | Keeps [telemetry](#telemetry) on this machine |
| `ROOK_LOG_LEVEL` | `info`, `debug` | `info` | `debug` writes more diagnostic detail to the local log. Any other value prints a warning and uses `info`. |
| `NO_COLOR` | Any value | Unset | Turns color off |
| `FORCE_COLOR` | `0` | Unset | `0` turns color off |
| `CI`, `GITHUB_ACTIONS`, `GITLAB_CI`, `BUILDKITE`, `JENKINS_URL` | Any non-empty value | Unset | Any one makes Rook treat the shell as unattended, even `CI=false`. Rook then never prompts. See [Permissions and safety](/support/docs/rook-permissions-and-safety/). |
| `HTTP_PROXY`, `HTTPS_PROXY`, `NO_PROXY` | Proxy addresses | Unset | Rook applies them by itself only to the update check and `rook update`. For its other traffic, also set `NODE_USE_ENV_PROXY`. |
| `NODE_USE_ENV_PROXY` | `1` | Unset | Tells Rook's Node.js runtime to use the proxy variables for every request |
| `NODE_EXTRA_CA_CERTS` | Path to a CA certificate file | Unset | Rook does not read it; its runtime does. Set it when Rook prints `Connection failed: SSL certificate not trusted.` |
| `ROOK_API_URL`, `ROOK_CONTROLLER_URL` | A URL | From `ROOK_ENV` | Replace the address of one Rook service. Most users never set these. |
| `ROOK_AUTH_BASE_URL`, `ROOK_USER_AUTH_URL` | A URL | From `ROOK_ENV` | Replace a sign-in address. `AUTH_URL` and `USER_AUTH_URL` are read when these are unset. |
| `ROOK_SCAN_PRIVATE`, `ROOK_SCAN_TRUSTED_REGISTRIES`, `ROOK_SCAN_REGISTRY_MIRRORS`, `ROOK_SCAN_TRUSTED_HOSTS` | A comma-separated list | Unset | Tell `rook scan` which packages, registries, mirrors and hosts are your own. What goes in each: [Security scan](/support/docs/rook-scan/#lookups). |

Rook is also unattended when standard input is not a terminal. No variable is needed for that.

In CI, a missing or wrong sign-in pair ends a command with exit code `3` and `Authentication required: session expired or invalid.` on stderr. Without a sign-in, `rook scan` exits `4`. A missing profile variable stops a run before the agent is called ([Profile values](#profile-values)).

## Variables Rook sets for hooks {#hook-variables}

A [hook](/support/docs/rook-concepts/#glossary-hook) is a script that Rook runs at a named phase of a run. Rook sets these for it, and replaces any value you set yourself:

`ROOK_HOOK`, `ROOK_WORKSPACE`, `ROOK_PROJECT`, `ROOK_AGENT`, `ROOK_RUN_ID`, `ROOK_SCENARIO_ID`, `ROOK_SESSION`, `ROOK_TURN`, `ROOK_CONVERSATION`, `ROOK_OPEN_REASON`, `ROOK_STATE_DIR`, `ROOK_RUN_STATE_DIR`, `ROOK_ARTIFACTS_DIR`.

A variable with no value is left unset, not set to an empty string. What each one holds, and in which phase, is in [Profiles and hooks](/support/docs/rook-profiles-and-hooks/), their home.

## Profile values {#profile-values}

A [profile](/support/docs/rook-concepts/#glossary-profile) tells Rook how to reach one agent in one environment. It names the variables its hooks read and why. It never holds their values.

Example, a profile for refund-desk:

```yaml
env:
  - variable: BILLING_TOKEN
    purpose: read-only token for the staging billing API
  - variable: BASE_URL
    purpose: environment to test
```

Write `purpose` to say what the value is allowed to do. A name alone does not tell a reviewer whether the token can only read status or can issue a refund.

Give Rook the value in one of two ways. The shell wins when both exist.

| Way | How | Where the value lives |
|---|---|---|
| Shell | `export BILLING_TOKEN=...` before `rook` | Only in that shell |
| Stored | `rook env set` | `env.json` in the Rook home, readable by your user only, kept per workspace |

### `rook env` commands

| Command | What it does | stdout |
|---|---|---|
| `rook env` or `rook env list` | Lists stored names with the middle of each value hidden | One row per name. `(your shell defines this — it wins)` marks a shadowed one. |
| `rook env set <NAME> <value>` | Stores one value | `stored: <NAME> — rook env to list` |
| `rook env set <NAME>=<value> <NAME2>=<value2>` | Stores several | The same line, with every name |
| `rook env set --from <file>` | Stores every pair in a `.env` or `.json` file | The same line |
| `rook env set '<json object>'` | Stores every key of a JSON object | The same line |
| `rook env show <NAME>` | Prints one value in full | `key` and `value` lines |
| `rook env rm <NAME>` | Removes one stored value | `<NAME> removed` |

Rules:

- A name starts with a letter or `_`. It holds only letters, digits, `_`, `-` and `.`. Rook stores it in capitals.
- If one name is bad, nothing is stored and the exit code is `1`.
- Keep the single quotes around a JSON object. Without them the command is refused.
- `rook env show` prints the whole secret. Do not run it in a shared terminal or a CI log.

A safe first try, with a value that is not a secret:

```bash
rook env set DEMO_LABEL documentation-only
```

**Expect:** exit code `0`. stdout: `stored: DEMO_LABEL — rook env to list`.

```bash
rook env rm DEMO_LABEL
```

**Expect:** exit code `0`. stdout: `DEMO_LABEL removed`.

In the interactive terminal the same commands are `/env set` and `/env list`. `rook env list` prints `DEMO_LABEL` with its middle hidden and its prefix and suffix visible.

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-env-values.png').default} alt="Rook interactive environment commands storing the non-secret DEMO_LABEL value and listing it with its middle masked" width="2200" height="810" className="doc_img"/>

Before a run or a profile test, Rook checks that every variable the profile names has a value. If one is missing, it stops before calling the agent and prints `not set on this machine`.

## Where Rook keeps things {#where-rook-keeps-things}

| Place | Holds | Leaves this machine? |
|---|---|---|
| The Rook home, `~/.testmuai/rook/` unless `ROOK_HOME` is set | Sign-in, stored values, terminal history, logs, settings | No. Sign-in and value files are readable by your user only. On Windows the folder is `.testmuai\rook` under your user home, with Windows file permissions. |
| The Rook folder, `.testmuai/rook/` inside your workspace (the folder you run Rook in, usually your repository root) | Projects, agents, features, scenarios, profiles, hook scripts, runs, evidence and saved `rook scan` results | Yes, when you run `rook sync` or commit it. [Workspace files](/support/docs/rook-workspace-files/) lists every file. |

Three paths can still carry a secret off the machine:

- `rook sync` uploads profiles and hook scripts as written. A token typed into a profile, into `hook_env` or into a hook script is uploaded with it.
- `rook profile add` and `rook profile fix` show the model what you paste and what the hook prints. A pasted curl with a live token, or a hook that prints its credentials, sends that value too.
- `rook scan --verify-secrets` lets the secret scanner you named check a key with its issuer. The key then leaves the machine.

Requests, replies and saved files in the evidence can also hold sensitive data from your agent. Review evidence before you share it. Never expose the local viewer as a public report ([Web UI](/support/docs/rook-web-ui/)).

### Secret checklist

- Keep values out of profile YAML, `hook_env`, hook scripts and source control.
- Paste requests into `rook profile add` with placeholders, and keep hooks from printing credentials.
- Give a profile the least powerful credential its scenarios need.
- Keep the `.gitignore` entries in `.testmuai/rook/` that cover machine-only files.
- Review MCP commands and headers before you approve them.
- Use a separate `ROOK_HOME` for unattended automation.

## Sign-in {#sign-in}

| You are | Use | Stored? |
|---|---|---|
| A script, CI job or coding agent | `LT_USERNAME` and `LT_ACCESS_KEY` from your secret manager | No |
| A person at a terminal | `rook login`, which opens a browser | Yes, in the Rook home |

Check either with one command:

```bash
rook whoami
```

**Expect:** exit code `0`. stdout: a line that starts with `signed in as`.

A stored sign-in is shared by every process that uses the same Rook home and `ROOK_ENV`:

- Several terminals share one sign-in.
- `rook logout` in one terminal signs the others out. `rook login` signs them all back in.
- Token renewal runs one at a time, so terminals end on the same token.
- An interrupted run is saved where it stopped. Signing in does not resume it.

A different `ROOK_HOME` does not hide `LT_USERNAME` and `LT_ACCESS_KEY` that the shell already exports. Signing in to the hosted Web UI in a browser is separate from the CLI.

### Isolate Rook state

Set `ROOK_HOME` when a process must not share sign-in or stored values. Examples are a CI job with its own account and separate staging and production identities.

```bash
export ROOK_HOME="${RUNNER_TEMP:-/tmp}/rook-home"
rook whoami
```

**Expect:** exit code `1` and stderr `not signed in`, unless the sign-in pair is exported.

## Windows PowerShell {#powershell}

PowerShell sets a variable with `$env:`, not `export`. It lasts for that window and the programs it starts. Type `rook.cmd` ([Windows install](/support/docs/rook-installation/#windows)).

```powershell
$env:ROOK_HOME = Join-Path $env:TEMP 'rook-isolated'
rook.cmd whoami
```

**Expect:** exit code `1` and stderr `not signed in`, unless the sign-in pair is set.

To use browser sign-in instead of the pair, remove both first:

```powershell
Remove-Item Env:LT_USERNAME, Env:LT_ACCESS_KEY -ErrorAction SilentlyContinue
rook.cmd login
```

This step needs the interactive terminal and a browser. `Remove-Item Env:ROOK_HOME` returns to the default home and does not delete the other folder. Do not type a real access key into a command: it stays in PowerShell history.

## Telemetry {#telemetry}

Rook records operational events and the error messages of failed commands. It sends them to TestMu AI, attributed to your organization, to find failures.

| Question | Answer |
|---|---|
| What is never in an event | Prompts, code and command arguments |
| What Rook removes from error text | The credentials it recognises. It shows your home folder as `~`. Other paths and quoted text can remain. |
| When uploads start in a terminal | The first session prints a one-time notice. Uploads start with the next session. |
| When uploads start with no terminal (CI, scripts, IDE and coding-agent tools) | From the first run. The notice goes to stderr. |
| When nothing is uploaded | In signed-out and local-mode sessions |
| How to see the state | `rook doctor` |

Registering a session also sends a small terminal report. It holds a known terminal name, whether stdout is a terminal, its columns and rows, and the color level. On macOS and Linux it also says user or root. It never holds raw values such as `TERM_PROGRAM`, `SHELL`, the user name or the host name. It does not wait for the one-time notice.

A failed evidence upload during a run is also reported, once uploads are allowed. That report holds only the failing stage, the HTTP status, the error code, the kind of evidence and the run id.

Turn it all off, the terminal report included:

| Scope | How |
|---|---|
| One process | `ROOK_TELEMETRY=off` in its environment. Set it before the first `rook` command of an unattended run. |
| Every run | `"telemetry": false` in `config.json` in the Rook home |

Example `config.json` (literal content):

```json
{
  "telemetry": false
}
```

```bash
ROOK_TELEMETRY=off rook doctor --json | jq -e '.uploads.reason == "env"'
```

**Expect:** exit code `0`. stdout: `true`.

## Changes by version

| Version | Change |
|---|---|
| 0.3.0 | The Rook folder also holds `rook scan` results, and `rook sync` sends them with keys masked. The `ROOK_SCAN_*` variables are new. |
| 0.2.0 | Rook sets `ROOK_ARTIFACTS_DIR` for hooks. |
| 0.1.29 | `rook env set` refuses a JSON object without single quotes and stores nothing. Before, part of it could be stored under a broken name. Names must follow the rule on this page. |
| 0.1.27 | A run with no terminal prints the telemetry notice on stderr and uploads from that first run. |
| 0.1.22 | Rook sets `ROOK_OPEN_REASON` on a probe's `open`. |

Full history: [changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
