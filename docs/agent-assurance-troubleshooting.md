---
id: agent-assurance-troubleshooting
toc_max_heading_level: 2
title: Troubleshoot Agent Assurance
hide_title: false
sidebar_label: Troubleshooting
description: Find a Rook error by the text it prints or by its code, with the cause, the fix command and how to confirm the fix.
keywords:
  - rook troubleshooting
  - rook cli errors
  - rook agent unreachable
  - rook faq
url: https://www.testmuai.com/support/docs/agent-assurance-troubleshooting/
site_name: TestMu AI
slug: agent-assurance-troubleshooting/
canonical: https://www.testmuai.com/support/docs/agent-assurance-troubleshooting/
---

import GithubSamplesCard from '@site/src/component/GithubSamplesCard';

import BrandName, { BRAND_URL } from '@site/src/component/BrandName';
import VerifiedTag from '@site/src/component/verifiedTag';


<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/agent-assurance-troubleshooting/"
    },
    "headline": "Troubleshoot Agent Assurance",
    "description": "Find a Rook error by the text it prints or by its code, with the cause, the fix command and how to confirm the fix.",
    "url": "https://www.testmuai.com/support/docs/agent-assurance-troubleshooting/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "rook troubleshooting",
      "rook cli errors",
      "rook agent unreachable"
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
    "dateModified": "2026-12-08"
  }) }}
/>


# Troubleshoot Agent Assurance

Rook tells you when it could not do something, and why. This page lists each message with its cause, its fix and a way to confirm the fix.

| | |
|---|---|
| **Who this is for** | A tester or coding agent with an error message or a `code`. |
| **You will be able to** | Find the message, fix it, and prove the fix. |
| **Before you start** | `rook --version` exits `0`. If not, see [`rook: command not found`](#rook-command-not-found). |
| **Needs** | A shell. In PowerShell, use `rook.cmd`. |
| **Applies to** | The current Rook release. Check yours with `rook --version`. |
| **Spends credits** | The checks: No. A fix that reruns `rook run`, `rook generate` or `rook profile`: Yes. |
| **Calls your agent** | The checks: No. A rerun: Yes. Rook does not undo what the agent does. Use a test target. |

> **What this cannot tell you**
> - `rook doctor` does not call your agent, so it cannot prove a profile works.
> - Why a scenario is Fail or Unable to Verify. See [Triage a result](/support/docs/agent-assurance-results-and-evidence/#triage).
> - A network error does not mean your sign-in is invalid.

## How to read a Rook error

A service error prints up to four lines. The last holds the code.

```text
✗ Authentication required: session expired or invalid.
  Sign in again to continue.
  Next: rook login
  [not_signed_in]
```

| You have | Do this |
|---|---|
| The text | Search this page for the first line, without the `✗`. |
| `--json` output | Search this page for the value of `code`. |
| Only an exit code | `3` is sign-in, `4` is credits. `rook scan` has its own codes. See the [command reference](/support/docs/agent-assurance-command-reference/#exit-codes). |

With no browser, ignore `Next: rook login` and set the two sign-in variables instead. Other refusals print one sentence and have no `code`. With `--json`, the text is in `error` or `reason`. Example, from `rook scenarios list --json`:

```json
{
  "ok": false,
  "error": "2 scenario file(s) of agent <agent-id> are not in the rook.scenario.v1 format: SC-001.yaml, SC-002.yaml. Run `rook migrate` to convert them, then run this again."
}
```

| If you are stuck at | Go to |
|---|---|
| Install or update | [Install and update](#install-and-update) |
| Sign-in, plan or credits | [Sign-in and account](#sign-in-and-account) |
| Network, proxy or certificates | [Network and proxy](#network-and-proxy) |
| Project, agent or a busy folder | [Project and agent](#project-and-agent) |
| Explore | [Explore](#explore) |
| Profile, hooks or permissions | [Profile and hooks](#profile-and-hooks) |
| Generate, scenarios or migrate | [Generate and scenarios](#generate-and-scenarios) |
| Run | [Run](#run) |
| Results, reports or viewers | [Results](#results) |
| MCP servers | [MCP](#mcp) |
| A Fail result | [A scenario failed](/support/docs/agent-assurance-results-and-evidence/#a-scenario-failed) |
| An Unable to Verify result | [A scenario is Unable to Verify](/support/docs/agent-assurance-results-and-evidence/#a-scenario-is-unable-to-verify) |
| Anything else | [Still stuck](#support-report) |

<GithubSamplesCard />

## Install and update {#install-and-update}

### `rook: command not found` {#rook-command-not-found}

| | |
|---|---|
| **Code** | None. Your shell prints this, not Rook. |
| **Exit code** | `127` from the shell |
| **Cause** | Rook is not installed, or its folder is not on `PATH`. |
| **Fix** | Open a new terminal. If it still fails, reinstall with the command under this table. |
| **Confirm** | `rook --version` exits `0`. |

Reinstall on macOS or Linux with the public installer. See [Installation](/support/docs/rook-installation/).

```bash
curl -fsSL https://raw.githubusercontent.com/LambdaTest/rook/main/install.sh | bash
```

**Expect:** exit code `0`.

To pin a release, end the command with `| bash -s -- --version "<version>"`. Version numbers are in the [changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).

On native Windows, check the npm shim and its folder:

```powershell
Get-Command rook.cmd -ErrorAction SilentlyContinue
npm.cmd prefix -g
rook.cmd --version
```

**Expect:** exit code `0`. stdout: the path of `rook.cmd`, the npm folder and a version. If the shim is not found, add the npm folder to your user `PATH`.

For `rook.ps1 cannot be loaded`, use `rook.cmd`. See [Windows setup](/support/docs/rook-installation/#windows).

### `Unsupported CLI version.`

| | |
|---|---|
| **Code** | `client_outdated` or `upgrade_required` |
| **Exit code** | `1` |
| **Cause** | The Rook service refuses a CLI older than its minimum version. stderr has two lines: this one, then a sentence naming the installed and required versions. A script should match the first line. |
| **Fix** | `rook update`. It performs the update for Homebrew, global npm, and shell installs that have an install record. For any other install it prints the command and exits `1`. If your scenario files predate the `rook.scenario.v1` format, also run `rook migrate`. After the update, approve each profile with `rook profile approve`. |
| **Confirm** | `rook --version` prints the newer version. |

### Install problems with no Rook message

| Problem | Cause | Fix |
|---|---|---|
| npm reports a Node.js engine error. | The npm install needs Node.js 20 or newer. | Upgrade Node.js. |

## Sign-in and account {#sign-in-and-account}

### `Authentication required: session expired or invalid.`

| | |
|---|---|
| **Code** | `not_signed_in`, `unauthorized` or `tms_credentials_rejected` |
| **Exit code** | `3` |
| **Cause** | No valid sign-in. Exported `LT_USERNAME` and `LT_ACCESS_KEY` win over a stored browser login. |
| **Fix** | Set `LT_USERNAME` and `LT_ACCESS_KEY` as environment variables. Never put the access key on a command line. With a browser, `rook login` also works. See [Environment and secrets](/support/docs/rook-environment-and-secrets/). |
| **Confirm** | `rook whoami` exits `0`. |

### `Insufficient Agent Assurance credits.`

| | |
|---|---|
| **Code** | `insufficient_credits` |
| **Exit code** | `4` |
| **Cause** | The account cannot pay for the step. Finished work is saved. |
| **Fix** | Open the link on the `Next:` line to add [credits](/support/docs/rook-concepts/#glossary-credits), or ask your admin. On a [no-account trial](/support/docs/rook-coding-agents/#set-up-rook-from-one-prompt), claim the trial or sign in with your account instead. |
| **Confirm** | The same command starts. |

### `Not available on your Agent Assurance plan.` {#plan-refusals}

| | |
|---|---|
| **Code** | `plan_required` or `upgrade_plan` |
| **Exit code** | `1` |
| **Cause** | `plan_required`: no active plan, whatever the credit balance. `upgrade_plan`: the plan has no Rook cloud, so sync and recording runs on the Rook service are refused. Nothing was charged. |
| **Fix** | Open the link on the `Next:` line. For `upgrade_plan` you can keep working locally with `rook run --local`. |
| **Confirm** | The refused command runs. Do not retry before the plan changes. |

For a refused `rook sync`, stderr is this sentence and the code `upgrade_plan` is not on stderr. A script matches the sentence.

### More sign-in messages

| Message | Code | Exit code | Cause and fix | Confirm |
|---|---|---|---|---|
| `Permission denied.` | `forbidden` | `1` | Your account is not allowed to do this. **Fix:** Ask your organization admin. There is no command. | The same command runs. |
| `Rate limit exceeded.` | `rate_limited` | `1` | Too many requests. **Fix:** Wait, then run the command again. | The same command runs. |
| `ROOK_ENV="<value>" is not one of: local, stage, prod` | None | `1` | `ROOK_ENV` holds a value Rook does not know. Rook stops instead of guessing. **Fix:** `unset ROOK_ENV`, or `export ROOK_ENV=prod` for the public service. | `rook doctor` exits `0`. |

## Network and proxy {#network-and-proxy}

### `Connection failed: unable to reach Rook.`

| | |
|---|---|
| **Code** | `network_unreachable` |
| **Exit code** | `1` |
| **Cause** | The Rook service did not answer. Check the VPN, DNS and proxy. |
| **Fix** | `rook doctor` |
| **Confirm** | `rook doctor --json` shows `reachable` for the API and the controller. |

### More network messages

| Message | Code | Exit code | Cause and fix | Confirm |
|---|---|---|---|---|
| `Connection failed: SSL certificate not trusted.` | `tls_untrusted` | `1` | A proxy on your network uses its own certificate. **Fix:** `export NODE_EXTRA_CA_CERTS=/path/to/your-ca.pem`, with your organization's CA file. | `rook doctor --json` shows `reachable`. |
| `Service unavailable.` | `service_unavailable`, `internal`, `gateway_error`, `protocol_error`, or `HTTP` and a status | `1` | The Rook service failed or returned something the CLI could not use. **Fix:** Wait a few minutes and run the command again. | The command runs. If not, send the request ID to support. See [Still stuck](#support-report). |
| `the session could not be registered with rook-api — nothing ran and nothing was charged` | None | `1` | Rook could not register this session with its service before starting work. **Fix:** `rook doctor`, then fix the network or sign in again. | The same command starts. |
| `Session expired.` | `session_gone` | `1` | This session has ended on Rook's side. **Fix:** Run the command again. It starts a new session. In the TUI, restart `rook`. | The command runs. |

## Project and agent {#project-and-agent}

### `<folder> is in use by rook (pid <n>) — only one rook session can use a folder at a time.`

| | |
|---|---|
| **Code** | None |
| **Exit code** | `1` |
| **Cause** | Another Rook session holds this workspace. The message names the process and the lock file. |
| **Fix** | Close the other session. If no Rook runs there, delete the lock file the message names. |
| **Confirm** | The command starts. `rook doctor` works while the folder is busy. |

### More project messages

| Message | Code | Exit code | Cause and fix | Confirm |
|---|---|---|---|---|
| `No project selected.` | `no_project`. With `no_projects_in_org` the text is `No projects in this organization yet.` | `1` | No [project](/support/docs/rook-concepts/#glossary-project) is selected in this workspace, or the organization has none. **Fix:** `rook project use <name>` | `rook status` exits `0`. |
| `Project not found.` | `project_not_found`. Related: `project_name_ambiguous` prints `More than one project has that name.` | `1` | The name or ID matches no project you can open, or it matches several. **Fix:** `rook project` lists them. Then `rook project use <id>`. | `rook status` exits `0`. |
| `Access denied to the project.` | `project_access_denied` | `1` | You do not have access to this project, or it was removed. **Fix:** Ask your organization admin, or pick another project with `rook project`. | `rook status` exits `0`. |
| `No agent selected.` | `no_agent_selected`. Also `no_agent_registered` (`No agents registered.`) and `agent_gone` (`The selected agent was removed.`) | `1` | No [agent](/support/docs/rook-concepts/#glossary-agent) is active in this workspace. Some commands print `no active agent — rook agent use <id>` instead. **Fix:** `rook agent use <id>`. With none registered: `rook explore`, which spends credits. | `rook status` exits `0`. |

## Explore {#explore}

### Explore messages

| Message | Code | Exit code | Cause and fix | Confirm |
|---|---|---|---|---|
| `<agent-id>: <confidence> confidence — below the floor, not accepted` | None. The job ends as `no_agents_found` when nothing was registered. | `0` | [Explore](/support/docs/rook-concepts/#glossary-explore) was not confident enough to register this agent. **Fix:** Declare the agent in `.claude/agents/<name>.md`. `rook explore` then registers it without asking. See [Declare an agent](/support/docs/agent-assurance-connect-and-explore-agents/#declare-an-agent). | `rook agent` lists the agent. |

### Explore problems with no single message

| Problem | Cause | Fix |
|---|---|---|
| Rook finds no agent. | Rook started in a parent folder. | Start in the agent's folder. `rook explore . --force` spends credits. |

## Profile and hooks {#profile-and-hooks}

### Profile messages

| Message | Code | Exit code | Cause and fix | Confirm |
|---|---|---|---|---|
| `no rule covers <rule> and there is nobody to ask.` | `no_authority` | `1`. Inside a run, the run continues and the judge grades without that read | With no terminal, a tool call needs a [permission rule](/support/docs/rook-concepts/#glossary-permission-rule) and none matched. **Fix:** Pass `--yes`, or the `--allow` rule the message names. `--yes` approves every tool call for that one command. It does not override a saved deny rule. See [Permissions and safety](/support/docs/rook-permissions-and-safety/). | The message is gone from stderr. |
| `rook does not know how to invoke this agent` | `no_profile` | `1` | The agent has no working [profile](/support/docs/rook-concepts/#glossary-profile), which tells Rook how to reach one agent. **Fix:** `rook profile add`, then `rook profile test <id>`. This spends credits and calls your agent. See [Profiles and hooks](/support/docs/rook-profiles-and-hooks/). | `rook scenarios list` shows runnable scenarios. |
| `<n> environment variable(s) <profile> needs are not set` | `invalid_arguments` | `1` | The profile names variables that are not set. Rook lists each one and stops before any spend. **Fix:** Export them, or `rook env set --from /path/to/private.env`. Keep that file out of version control. | `rook env list` shows the names. |
| `<profile-id>: its hook scripts are not approved on this machine — read its profile …, then run: rook profile approve <profile-id>` | None. With `--json`, `rook run` prints `discarded: "refused"` and the text in `reason`. | `1` | Hook scripts run only after approval on each machine, and again after any change: the text then says `changed since you approved them`. `rook run`, `rook profile test` and `rook profile fix` stop before any hook runs. **Fix:** Read the profile and its scripts, then `rook profile approve <profile-id>`. In CI, run it after checkout. A script `outside the repository` cannot be approved: move it into the repository. | `rook profile show <profile-id>` ends with `approved on this machine`. |

### Profile problems with no single message

| Problem | Cause | Fix |
|---|---|---|
| The agent returns 401 or 403. | Wrong header, variable name or scope. The value must be for your agent, not for Rook. | Read the script with `rook profile show <id>`, then `rook profile fix <id>`. This spends credits. |
| TLS works in cURL but not in Rook. | Node.js does not trust a private certificate. | Give the hook's HTTP client your CA. |
| An async agent never completes. | The hook reads the wrong job handle, polls without credentials, or times out. | Check each in the hook. |
| The profile returns the wrong value. | The `execute` hook does not return the answer as `agent_reply`. | `rook profile fix <id>`. Never return a status or a request ID. |
| Multi-turn and adversarial scenarios are skipped. | The hook returns no `conversation` handle. | Fix the hook, as in the [`execute` hook example](/support/docs/rook-profiles-and-hooks/#execute-hook-example). Then `rook profile test <id>`, which calls your agent. |

## Generate and scenarios {#generate-and-scenarios}

### `<n> scenario file(s) of agent <agent-id> are not in the rook.scenario.v1 format` {#scenario-format}

| | |
|---|---|
| **Code** | None. With `--json` the text is in `error`. |
| **Exit code** | `2` from `rook scenarios list` |
| **Cause** | A scenario file is in the older format. Commands that read that agent's scenarios stop. Saved runs are fine. |
| **Fix** | At a terminal: `rook migrate`, answer yes, review the diff, commit. With no terminal: `rook migrate --json` previews and writes nothing. Then stop for a human, or run `rook migrate --yes` on a branch and have the diff reviewed before merge. See the [upgrade checklist](/support/docs/rook-installation/#upgrade-to-0-1-30). |
| **Confirm** | `rook scenarios list` exits `0`. |

`rook migrate` does not change a file that `says rook.scenario.v1 but is not a valid one`. Edit it as the message says. See [Scenarios](/support/docs/agent-assurance-scenarios/).

The same holds for a file that is not valid YAML, is empty, or holds a list or a single value: `<file> is not valid YAML (line N: …). Fix it by hand, then run this again.` Every command that reads the agent's scenarios stops on it, and `rook migrate` exits `1`. Earlier versions skipped such a file.

### `headless generate needs --total N` {#generate-needs-total}

| | |
|---|---|
| **Code** | `total_required` |
| **Exit code** | `2` |
| **Cause** | With nobody to approve the plan, `rook generate` needs a ceiling. Nothing was spent. |
| **Fix** | Add `--total <n>`. `--replace <ids>` alone, `--resume <plan-id>` and `--from-scan` need none. |
| **Confirm** | `rook generate --json` returns `ok: true`. For `generate`, exit `2` never means a scenario failed. |

### More generate messages

| Message | Code | Exit code | Cause and fix | Confirm |
|---|---|---|---|---|
| `nothing written — nobody to ask; rook migrate --yes writes them` | None | `0` | `rook migrate` ran with no terminal and no `--yes`, so nobody could approve the change. **Fix:** The same as for the old-format message above. `rook migrate --yes` writes without asking; do not use it in a pipeline, because it can change what a scenario tests. | `rook scenarios list` exits `0`. |
| `Request refused.` | `provider_refused` | `1` | The model provider refused text from a scenario or a feature. **Fix:** Reword that text, then run the command again. | The command finishes. |

## Run {#run}

### Run messages

| Message | Code | Exit code | Cause and fix | Confirm |
|---|---|---|---|---|
| `Sync required: this agent has never been synced to Rook.` | `agent_not_synced`. With `local_changes_not_synced` or `run_not_synced` the text is `Sync required: local agent differs from the version on Rook.` | `1` | The Rook service lacks this agent, or your files are newer. **Fix:** `rook sync`. To stay local, `rook run --local` records only totals. | `rook sync` exits `0`. It exits `1` when it reports agents `not returned`. Then run it again. |
| `nothing to run — every scenario was filtered out or cannot run against this profile` | None. With `--json`: `discarded: "refused"`, the text in `reason`, and an `unrunnable` list. | `1` | Your flags left no scenario, or the profile cannot run what is left. Scenarios of class `non_functional` are coming soon and are excluded from runs. **Fix:** `rook scenarios list` gives the reason for each scenario. Fix the first one. | `rook scenarios list` shows at least one runnable scenario. |
| `<n> flag value(s) match nothing — nothing ran` | None. With `--json`: `flag_problems`. | `1` | A value for a selection flag matches no scenario. Rook prints the valid values. **Fix:** Correct the value. Use commas between values. | The run starts. |
| `--run needs --phases: which part of that run to execute` | None | `1` | `--run <run-id>` continues a saved run and needs the phases to execute. `no run <run-id> in this workspace` means the ID is wrong. **Fix:** Add `--phases`, for example `--phases judge`. No command lists runs. Run folder names are the run IDs: `ls -d .testmuai/rook/projects/*"<project-id>"/agents/"<agent-id>"/runs/*`. | The run continues. See [Run tests](/support/docs/agent-assurance-run-tests/). |
| `judge needs execute, and this is a new run — nothing was executed here, so there is nothing to judge` | None. With `--json`: `discarded: "refused"` and the text in `reason`. | `1` | `--phases judge` without `--run` asks a new run to judge what it never executed. Rook refuses it before anything starts. **Fix:** Add `--run <run-id>` to judge an earlier run, or run every phase with `rook run`. | The run starts. |
| `rook: <why> — run halted, exit <n> (run <run-id>; rook report <run-id> for details)` | `reason` in `rook run --json` | `1`, `3` or `4` | The run stopped part-way. `3`: the sign-in was lost. `4`: credits ran out. `1`: any other reason. **Fix:** Read `reason`, then [Why a run halted](/support/docs/agent-assurance-results-and-evidence/#why-a-run-halted). Check the target's state before you resume. | `rook run --json` has `"halted": false`. |
| `Run data is invalid.` | `run_data_invalid` | `1` | A saved verdict or report for the run is damaged. **Fix:** Restore the file, or judge again: `rook run --run "<run-id>" --phases judge --no-rca --yes --json`. This spends credits and does not call your agent. | `rook report <run-id>` exits `0`. |
| `Invalid command.` | `invalid_flag` or `file_not_found` | `1` | A flag or a file path is wrong. The text after the colon says which. **Fix:** `rook help <command>`, or add `--help` to the command. Both work. | The command runs. |

### Run problems with no single message

| Problem | Cause | Fix |
|---|---|---|
| The run stopped early, with exit code `0` or `2`. | It was interrupted with Ctrl+C or SIGTERM: `reason` is `interrupted`. Any other halt exits `1`, `3` or `4` and prints `run halted` on stderr. | Read `reason` in `rook run --json`. See [Why a run halted](/support/docs/agent-assurance-results-and-evidence/#why-a-run-halted). Check the target's state before a retry. |
| Only two adversarial scenarios of a pattern ran. | A run selects at most two per attack pattern. | Name the others with `--only`. |

## Results {#results}

A Fail or an Unable to Verify result is not an error. Print the report with `rook report`, then use [Triage a result](/support/docs/agent-assurance-results-and-evidence/#triage).

### Report messages

| Message | Code | Exit code | Cause and fix | Confirm |
|---|---|---|---|---|
| `no run <run-id> here` | None. With `--json` the text is in `error`. | `1` | `rook report` found no such run in this workspace. `no runs yet — rook run` means there are none. **Fix:** No command lists runs. Run folder names are the run IDs: `ls -d .testmuai/rook/projects/*"<project-id>"/agents/"<agent-id>"/runs/*`. | `rook report <run-id>` exits `0`. |

### Result problems with no single message {#rca-troubleshooting}

| Problem | Cause | Fix |
|---|---|---|
| A report has no cause or remedy. | RCA did not run. | `rook report "<run-id>" --rca --yes` spends credits. See [RCA](/support/docs/agent-assurance-command-reference/#root-cause-analysis). |
| The local viewer does not open. | The browser launch failed. | `rook ui --local --no-open`, then open the printed `127.0.0.1` link. |
| A run is missing from the hosted Web UI. | It was not uploaded. A `--local` run stays local. | `rook runs sync` uploads it. See the [UI guide](/support/docs/rook-web-ui/#choose-your-ui). |

<span id="local-ui-example" />

<img loading="lazy" src={require('../assets/images/rook/rook-local-evidence.png').default} alt="Local Artefacts drawer used to inspect saved collect and judge evidence before retrying" width="1440" height="900" className="doc_img"/>

<span id="hosted-ui-example" />

<img loading="lazy" src={require('../assets/images/rook/rook-web-result-artefacts.png').default} alt="Hosted evidence drawer with Artefacts selected and judge-working.json available for inspection" width="1440" height="900" className="doc_img"/>

## MCP {#mcp}

An [MCP server](/support/docs/rook-concepts/#glossary-mcp-server) is a program that gives an AI agent tools. A problem shows as a state in `rook mcp list`.

| What you see | Cause | Fix |
|---|---|---|
| `unsupported-transport` | Rook connects to `stdio` and `http` servers. `sse` and `ws` definitions are listed but cannot start. | Use a `stdio` or `http` definition. |

Every other server state is on the [MCP page](/support/docs/agent-assurance-mcp/).

## Still stuck {#support-report}

Start with read-only checks.

```bash
rook doctor
```

**Expect:** exit code `0`. stdout: version, workspace, environment, service reachability, sign-in and active project.

```bash
rook doctor --json
```

**Expect:** exit code `0`. stdout: one JSON object.

When both services are reachable and the identity is authenticated, look elsewhere.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-reference-doctor.png').default} alt="Rook interactive doctor output showing version, log and session paths, reachable production services, and a signed-in session" width="2200" height="1644" className="doc_img"/>

Then make a bundle for support:

```bash
rook export logs --out ./rook-diagnostics.zip
```

**Expect:** exit code `0`. stdout: the file path, its size and a list of what is inside. File: `./rook-diagnostics.zip`.

| Fact | Detail |
|---|---|
| What it holds | Rook's logs, this session, `settings.json` (permission rules, no values) and `about.txt`. |
| What it leaves out | The stored environment file, the device ID and any credential Rook stores. |
| Upload | Export creates a local bundle; it does not upload it. |

**Check the bundle before you share it.** A transcript holds every prompt, tool call and answer. Masking of credentials is best effort.

Tell support the CLI version, the command with secrets removed, and the first error with its request ID.

For a coding assistant with the [Rook skill](/support/docs/rook-coding-agents/), use this prompt:

```text
Use the rook skill to diagnose this error from read-only CLI diagnostics and saved
evidence. Confirm the workspace, project, agent, CLI version, and relevant run ID.
Explain the first blocker and the smallest proposed fix. Do not change credentials,
update Rook, invoke the agent, rerun tests, or run paid RCA without my approval.
```

## Changes by version

| Version | Change |
|---|---|
| 0.3.4 | A 401, 403 or 429 from the agent is named in the result and does not halt the run. |
| 0.3.0 | `rook scan` has its own exit codes. `rook generate --from-scan` needs no `--total`. On a no-account trial with no credits left, Rook says to claim the trial or sign in, not to add credits. |
| 0.2.0 | A profile not approved on this machine stops `run`, `profile test` and `profile fix`. A scenario file that is not valid YAML stops every command that reads the scenarios. The minimum version is 0.2.0. |
| 0.1.31 | A halted run exits `1`, `3` or `4` and prints `run halted` on stderr. A new run with `--phases judge` and no `--run` is refused. |
| 0.1.30 | Old-format scenario files stop every command that reads them, until `rook migrate`. Headless `rook generate` needs `--total`. |

Older changes are in the [full changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
