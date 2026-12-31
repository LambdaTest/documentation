---
id: agent-assurance-command-reference
toc_max_heading_level: 3
title: Rook CLI Reference
hide_title: false
sidebar_label: CLI Reference
description: Use Rook commands, RCA, examples, structured output, diagnostics, variables, and terminal controls in one reference.
keywords:
  - rook commands
  - rook cli reference
  - rook slash commands
  - rook command reference
url: https://www.testmuai.com/support/docs/agent-assurance-command-reference/
site_name: TestMu AI
slug: agent-assurance-command-reference/
canonical: https://www.testmuai.com/support/docs/agent-assurance-command-reference/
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
      "@id": "https://www.testmuai.com/support/docs/agent-assurance-command-reference/"
    },
    "headline": "Rook CLI Reference",
    "description": "Use Rook commands, RCA, examples, structured output, diagnostics, variables, and terminal controls in one reference.",
    "url": "https://www.testmuai.com/support/docs/agent-assurance-command-reference/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "rook commands",
      "rook cli reference",
      "rook slash commands"
    ],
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

# Rook CLI Reference

Use `rook` to start the interactive terminal, or `rook <command>` from your shell. This reference was checked against the **public Rook 0.1.13 CLI** on October 23, 2026. It groups command syntax, examples, RCA, state changes, diagnostics, and output handling on one page. Commands that invoke the target or spend credits still require appropriate approval.

Using Claude Code or another coding assistant? Describe your goal in chat with the [Rook skill](/support/docs/rook-coding-agents/#guided-skill-actions); the assistant handles these commands. This page is the explicit CLI reference, not a list of commands you must manually repeat while using a skill.

<span id="command-index" />

<GithubSamplesCard />

## Find a Command

- [Terminal and Help](#terminal-and-help): `rook`, `ask`, `guide`, `help`, `docs`, `clear`, `exit`.
- [Account and Authentication](#account-and-authentication): `login`, `auth`, `whoami`, `logout`, `plan`.
- [Projects and Discovery](#projects-and-discovery): `project`, `explore`, `agent`, `scan`.
- [Profiles and Scenarios](#profiles-and-scenarios): `profile`, `generate`, `scenarios`, `migrate`.
- [Synchronization, Runs, and Results](#synchronization-runs-and-results): `status`, `sync`, `run`, `runs`, `report`, `ui`.
- [Environment and Diagnostics](#environment-and-diagnostics): `env`, `mcp`, `doctor`, `update`; [export diagnostic logs](#export).
- [RCA for an existing run](#root-cause-analysis): approval, analysis, and interpreting the saved result without rerunning tests.
- [Shared flags and structured output](#structured-output-and-progress), [exit codes](#exit-codes), [environment variables](#user-configured-environment-variables), and [interactive keys](#interactive-keys).

## First Journey

```text
login → project → explore → agent → profile add → generate → scenarios → sync → run → ui
```

Follow the [tested quickstart](/support/docs/agent-assurance-quickstart/) for a runnable sample. A normal timeline run needs sync first; `run --local` (named `--test` before 0.1.29) deliberately stays off the timeline: its evidence stays on your machine and only its totals are recorded upstream.

## Discover Syntax From the CLI

```bash
rook --version
rook --help
rook run --help
rook profile add --help
```

Inside the terminal, use `/help run`. Do not paste slash commands into a normal shell.

The screenshots below were captured inside the **Rook 0.1.11 interactive TUI**, using <code>/help &lt;command&gt;</code> in the quickstart workspace. They show command help, not completed paid operations. Only the Rook content is captured; no desktop, window title, or browser chrome is included.

## Terminal and Help {#terminal-and-help}

### rook {#rook}

Use <code>rook</code> to start the interactive terminal in the workspace whose agent material and testing state you want to use.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-reference-home.png').default} alt="Rook 0.1.11 interactive home with the mascot banner, the Returns and Refunds Assistant sample agent, its workflow checklist, and slash-command input" width="2200" height="1684" className="doc_img"/>

#### Syntax {#rook-syntax}

~~~bash
rook
rook --no-animation
rook --version
rook --help
rook --free-onboarding
~~~

The TUI keeps the active project, agent, profile, credits, command duration, progress, and permission questions visible. Use <code>--no-animation</code> for recordings, slow terminals, or a static startup. Since 0.2.0, <code>rook --free-onboarding</code> prints the steps to start a free one-hour trial with no account, then exits; it calls nothing. Since 0.3.0, it also explains how a coding assistant can buy a plan during the trial when you ask for one. Rook never buys anything itself. Its output is one JSON object when standard output is not a terminal. Help lists this option only when nobody is at the terminal, for coding assistants.

#### First Start {#rook-first-start}

1. Change to the workspace containing your checked-out agent, PRD, or test specification.
2. Run <code>rook</code>.
3. Use <code>/login</code> if the session is not authenticated.
4. Choose a project with <code>/project</code>.
5. Enter <code>/guide</code> for the workflow or <code>/help</code> for every command.

Run Rook from the intended workspace. The current directory selects the local <code>.testmuai/rook/</code> store; project content is kept below <code>projects/&lt;project-id&gt;/</code>. The workspace is also the base for relative source, command, certificate, and evidence paths.

### rook ask {#rook-ask}

Use <code>rook ask</code> to ask a question or describe a testing task in natural language. This is Rook's own model-backed operation and can spend Agent Assurance credits; it is different from asking a coding assistant that has loaded the Rook skill.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-ask.png').default} alt="Rook ask command help showing JSON and verbose options" width="2200" height="1009" className="doc_img"/>

#### Syntax {#rook-ask-syntax}

```bash
rook ask <prompt...>
rook ask <prompt...> --verbose
rook ask <prompt...> --json
```

| Option | Purpose |
|---|---|
| <code>--verbose</code> | Show subagent activity, tool activity, and credits while the request runs. |
| <code>--json</code> | Return machine-readable output for this command. |

In an attended terminal, Rook can suggest a command, ask **Run it?**, and execute it after confirmation. In headless mode or with <code>--json</code>, it returns the answer and any suggested command without executing that suggestion. The JSON can include <code>answer</code>, <code>command</code>, and <code>blocked_by</code>. Review any proposed operation's spending, target effects, and permissions separately.

```bash
rook ask "Which agent is active and is its tree synchronized?"
rook ask "Run only the boundary scenarios with the staging profile"
rook ask "Explain the latest failures" --verbose
```

For deterministic automation, prefer the explicit command and flags. Natural language is useful for attended work and one-off requests, but it is not a stable machine interface.

### /guide {#guide}

Use <code>/guide</code> when you know you want to test an agent but do not yet know which command comes next.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-guide.png').default} alt="Rook guide command help" width="2200" height="731" className="doc_img"/>

#### Syntax {#guide-syntax}

~~~text
/guide
~~~

The shell form is <code>rook guide</code>.

The guide covers this sequence:

~~~text
login → project → explore → agent → generate → profile → sync → run
~~~

A normal timeline run requires an upstream project version, so the guide puts <code>sync</code> before <code>run</code>. In a new project, synchronize the reviewed tree before the first normal run; use <code>run --local</code> only when the draft run should stay off the shared timeline.

The guide also lists the commands that spend credits (<code>explore</code>, <code>generate</code>, <code>profile add</code>, <code>profile fix</code>, <code>run</code>, <code>ask</code>, and <code>report --rca</code>), where local files live, what leaves the machine, and how to inspect status at any point. It reads command metadata and state; it does not invoke the target or spend credits.

### /help {#help}

Use <code>/help</code> to list the current command surface or inspect one command in full.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-help.webp').default} alt="Rook help command help" width="1100" height="1060" className="doc_img"/>

#### Syntax {#help-syntax}

~~~text
/help
/help <command>
~~~

From a shell:

~~~bash
rook help
rook help <command>
~~~

The overview groups commands into the testing sequence, workspace operations, and session/product operations. Command-specific help lists subcommands separately from cumulative options.

Help, slash-command completion, and shell parsing are derived from the same command registry. A renamed flag therefore changes all three surfaces together.

### /docs {#docs}

Use <code>/docs</code> to print and open the Rook documentation site.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-docs.png').default} alt="Rook docs command help showing the no-open option" width="2200" height="810" className="doc_img"/>

#### Syntax {#docs-syntax}

~~~text
/docs
/docs --no-open
~~~

The shell form is <code>rook docs</code> with the same option.

<code>--no-open</code> prints the URL without launching a browser. The command does not require a selected project, invoke an agent, or spend credits.

### /clear {#clear}

Enter <code>/clear</code> in the TUI to clear retained command-output state and return to the prompt.

~~~text
/clear
~~~

This does not delete projects, agents, scenarios, profiles, runs, evidence, credentials, variables, permissions, or authentication. The startup context remains because it belongs to the current TUI session. Output already committed to terminal scrollback can remain visible until the terminal itself is cleared or Rook is restarted.

There is no <code>rook clear</code> shell command.

### /exit {#exit}

Enter <code>/exit</code> or <code>/quit</code> at an idle TUI prompt to close Rook.

~~~text
/exit
/quit
~~~

Rook waits for pending job-end records to settle and stops any local evidence viewer owned by the session. Exiting does not log out or delete project files.

While a command is running, press <code>Esc</code> to request an orderly interruption. Completed scenario evidence is preserved. Pressing <code>Ctrl+C</code> exits the TUI and also runs the exit bookkeeping path.

There is no <code>rook exit</code> shell command.

## Account and Authentication {#account-and-authentication}

### /login {#login}

Use <code>/login</code> when Rook has no stored credential or the existing token is invalid.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-login.png').default} alt="Rook login command help" width="2200" height="890" className="doc_img"/>

#### Syntax {#login-syntax}

Interactive:

```text
/login
```

Headless launcher:

```bash
rook login
```

#### Choose the Environment {#login-choose-the-environment}

Public packages default to production. Use <code>ROOK_ENV=prod</code> with the [hosted Web UI](https://rook.lambdatest.com/projects). Browser sessions and CLI credentials are separate; use the same account and environment in both.

#### Unattended Authentication {#login-unattended-authentication}

Rook accepts <code>LT_USERNAME</code> and <code>LT_ACCESS_KEY</code> from the shell or CI secret manager. When both are present, operations use them ahead of any stored browser login. Supplying only one is an error.

<code>rook login</code> also accepts <code>--username</code>, <code>--access-key</code>, and <code>--oauth</code>. Prefer secret-manager environment injection over literal command arguments. To use a stored OAuth account consistently, unset both LT variables in that terminal; forcing OAuth login does not stop exported credentials taking precedence in later commands.

Since 0.2.0, <code>rook login --token-stdin --identity &lt;name&gt;</code> signs in with the token of a free one-hour trial that needs no account, read from standard input. <code>--token &lt;token&gt;</code> also works but leaves the token in your shell history. <code>--identity</code> is required with a token and names who uses the trial, such as <code>claude-code</code>, <code>codex</code>, or <code>human</code>. A trial keeps its work on this machine: runs stay local and <code>/sync</code> is refused until the trial is claimed or you sign in with your account. How a coding assistant starts one: [Set Up Rook from One Prompt](/support/docs/rook-coding-agents/#set-up-rook-from-one-prompt).

#### Step-by-step {#login-step-by-step}

1. Run <code>/login</code> or <code>rook login</code>.
2. Complete the TestMu AI flow in the browser. Since 0.1.22, the browser page then shows which account signed in.
3. Return to the terminal.
4. Verify the identity with <code>/auth status</code> or <code>rook whoami</code>.

#### State and security {#login-state-and-security}

Successful login stores credentials in the global Rook home, not the project directory. Do not copy that state into a repository or share it between users.

If a browser cannot open, follow the URL or instruction printed by the command. Do not paste login callbacks or tokens into tickets or screenshots.

#### Common problems {#login-common-problems}

- Browser opens with the wrong account: sign out there or use a separate browser profile, then retry.
- Status still invalid: check <code>ROOK_ENV</code> and whether exported LT credentials override the stored login before signing in again.
- Controller unreachable: diagnose network and environment with <code>rook doctor</code>.

### /auth {#auth}

Use <code>/auth</code> to verify the effective credentials against the Rook controller.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-auth.png').default} alt="Rook auth command help showing the status subcommand" width="2200" height="810" className="doc_img"/>

#### Syntax {#auth-syntax}

```text
/auth
/auth status
```

Headless:

```bash
rook auth status
rook whoami
```

<code>/auth</code> and <code>/auth status</code> perform the same status check. <code>rook whoami</code> is the convenient headless alias.

#### Step-by-step {#auth-step-by-step}

1. Run <code>/auth status</code>.
2. Confirm that the effective credentials and environment are correct.
3. If invalid, use <code>/login</code>.
4. Run the status check again.

#### State and privacy {#auth-state-and-privacy}

The status check verifies the effective authentication remotely. Exported <code>LT_USERNAME</code> and <code>LT_ACCESS_KEY</code> take precedence over a stored token. It does not print the token or change project data. Use <code>rook whoami</code> when you also want to see the authenticated identity.

Stored authentication is shared by sessions using the same Rook home, profile, and environment, not scoped to one agent workspace. See [login](#login) for environment selection and unattended authentication.

#### Common problems {#auth-common-problems}

- Expired or revoked token: sign in again.
- Controller unreachable: run <code>/doctor</code> and check network access.
- Wrong account: check exported LT credentials and the selected environment before changing stored login.

### rook whoami {#rook-whoami}

Use <code>rook whoami</code> outside the interactive terminal to verify which TestMu AI account is authenticated.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-whoami.png').default} alt="Rook whoami command help" width="2200" height="731" className="doc_img"/>

#### Syntax {#rook-whoami-syntax}

```bash
rook whoami
```

This is an alias for:

```bash
rook auth status
```

#### Real-world uses {#rook-whoami-real-world-uses}

Verify a workstation before testing:

```bash
rook whoami
rook plan
```

Fail an automation setup step when a Rook identity is unavailable:

```bash
rook whoami
```

#### State and errors {#rook-whoami-state-and-errors}

The command verifies the effective credentials, prints the account identity, and exits. It does not change project data or invoke an agent. Its output is human-readable in the current release.

Check <code>ROOK_ENV</code> and the exported <code>LT_USERNAME</code>/<code>LT_ACCESS_KEY</code> pair first: that pair overrides stored browser authentication. Unset both if you intend to use OAuth, then run <code>rook login</code> when required. Stored credentials are shared within the same Rook home, profile, and environment.

### /logout {#logout}

Use <code>/logout</code> to revoke the current token and remove stored Rook credentials.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-logout.png').default} alt="Rook logout command help" width="2200" height="731" className="doc_img"/>

#### Syntax {#logout-syntax}

Interactive:

```text
/logout
```

Headless:

```bash
rook logout
```

#### When to use it {#logout-when-to-use-it}

- Switch to another TestMu AI account.
- Remove access from a shared workstation.
- Reset a credential that is invalid or unexpectedly scoped.

#### Effect {#logout-effect}

A logout asks the server to revoke the token and then clears the locally stored credential. Local cleanup happens even when remote revocation cannot be confirmed. It does not delete agents, profiles, scenarios, run evidence, or environment variables.

If remote revocation fails—for example, while offline—the credential is still removed from this machine, but the token may remain valid elsewhere. Because the local copy is gone, retrying logout cannot revoke that token. On a shared or lost workstation, use the account's security controls to revoke active access when you are online.

Credentials are global for Rook terminals using the same Rook home. Logging out in one workspace affects other active or future Rook sessions on that machine.

#### Real-world account switch {#logout-real-world-account-switch}

```text
/logout
/login
/auth status
```

The TUI input is disabled during an active run. Press <code>Esc</code>, wait for the prompt to return, inspect the target if a write may have occurred, and then log out.

#### Common problems {#logout-common-problems}

- Offline logout still removes the local credential, but it may leave server-side revocation unconfirmed. Verify account access through the account's security controls when online.
- If another terminal still appears authenticated, refresh its status. Do not assume cached UI text reflects the current token.



Exported <code>LT_USERNAME</code> and <code>LT_ACCESS_KEY</code> are separate from stored login. Logging out does not remove those variables from your shell or CI secret manager; unset both when you intend to stop using them. See [login](#login).

### /plan {#plan}

Use <code>/plan</code> to check the TestMu AI account plan and credit balance before generating or executing a suite.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-plan.png').default} alt="Rook plan command help" width="2200" height="810" className="doc_img"/>

#### Syntax {#plan-syntax}

~~~text
/plan
/plan --json
~~~

Headless:

~~~bash
rook plan
rook plan --json
~~~

#### Real-world use {#plan-real-world-use}

Before generating a small refund suite:

~~~text
/plan
/generate --total 15
~~~

The plan response is account-level information from TestMu AI. During a long operation, the TUI status bar also shows the balance and credits used by the current session.

#### What changes {#plan-what-changes}

Nothing in the project is changed. The command reads the authenticated account and credit balance.

#### Common problems {#plan-common-problems}

- If authentication is missing or expired, run <code>/login</code> and <code>/auth status</code>.
- If the controller cannot be reached, run <code>/doctor</code>.
- In automation, use <code>rook plan --json</code> and inspect the response as well as the exit status. A null credit balance means unknown, not zero or unlimited. The account balance is not an enforced task-wide spending cap.
- Since 0.1.13, Rook checks your organization's Agent Assurance plan before any model call or credit spend. With no plan, an ended free trial, or an expired subscription, work is refused with <code>plan_required</code> whatever the credit balance. On a plan without Rook cloud, such as Starter, syncing, cloud project status, and recording runs on Rook cloud are refused with <code>upgrade_plan</code>. Each refusal names the page that lifts it: the billing plans page, or, since 0.1.14, the onboarding page that starts the free trial for an organization that has never had a plan; see [plan refusals](/support/docs/agent-assurance-troubleshooting/#plan-refusals).

## Projects and Discovery {#projects-and-discovery}

### /project {#project}

Use <code>/project</code> to choose the TestMu AI project that owns discovered agents, versions, and runs in the current workspace.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-project.png').default} alt="Rook project command help showing use and create subcommands" width="2200" height="1048" className="doc_img"/>

#### Syntax {#project-syntax}

~~~text
/project
/project --workspace
/project --json
/project use <name>
/project create <name>
~~~

From a shell:

~~~bash
rook project
rook project --workspace --json
rook project use <name>
rook project create <name>
~~~

#### Behavior {#project-behavior}

| Command | Effect |
|---|---|
| <code>/project</code> | Open a TUI picker. In a shell, print available projects and mark the active one. |
| <code>rook project --workspace --json</code> | List projects selected by this workspace with their upstream state, as structured output. |
| <code>/project use &lt;name&gt;</code> | Validate the project against TestMu AI and save it as the active project for this workspace. Since 0.1.29 it takes the project's name or its ID: case and extra spaces don't matter, quotes are optional, and an exact ID always wins. If two projects share the name, or Rook could not load every project, it lists the matches and asks for the ID. In scripts, use the ID. |
| <code>/project create &lt;name&gt;</code> | Create a project and select it immediately. |

The active-project pointer is stored locally, alongside a separate working tree for each selected project. TestMu AI remains the authority for the projects the account can access.

#### Why Selection Comes First {#project-why-selection-comes-first}

Rook scopes the local agent tree below the project ID. Switching projects changes which active agent, features, scenarios, profiles, and runs Rook sees; switching back restores that project's previous active agent.

If access to the active project is revoked, Rook asks you to choose another project. Signing in again does not repair a project-level permission failure.

### /explore {#explore}

Use <code>/explore</code> to tell Rook what local material describes your agent. The target can be a PRD, an office document, an image, a documentation folder, an agent source directory, or a complete local repository.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-explore.png').default} alt="Rook explore command help with force and free-text guidance" width="2200" height="1207" className="doc_img"/>

#### Syntax {#explore-syntax}

```text
/explore [path] [instruction...] [--force] [--allow <exact-rule>] [--json] [--verbose]
```

From a shell, replace the leading slash with <code>rook</code>.

| Option | Purpose |
|---|---|
| <code>path</code> | Local file or directory. Defaults to the current directory. |
| <code>--force</code> | Re-read even when tracked files appear unchanged. |
| <code>instruction...</code> | Free-text guidance about what to emphasize or ignore. |
| <code>--allow &lt;rule&gt;</code> | Pre-authorize one exact tool rule for this launch. Repeatable. |
| <code>--json</code> | Return machine-readable output for this command. |
| <code>--verbose</code> | Include tool activity and credit-use details. |

#### Real-world examples {#explore-real-world-examples}

PRD only:

```text
/explore docs/refund-agent-prd.md
```

PRD and knowledge base:

```text
/explore docs focus on PRD.md and knowledge, and treat them as intended behavior
```

Source workspace:

```text
/explore services/travel-agent
```

Headless:

```bash
rook explore docs/refund-agent-prd.md focus on refund approval rules --json
```

#### Step-by-step {#explore-step-by-step}

1. Select or create a project with <code>/project</code>, then choose the narrowest target path that contains enough evidence.
2. Add guidance when filenames alone do not express the intended scope.
3. Start exploration. Rook scans and hashes the target, and its discovery tools may read files immediately.
4. Review any later permission request before allowing a shell command or another gated operation.
5. Review the discovered features, tools, sources, and open questions.
6. Choose the active agent with <code>/agent</code>, generate scenarios, and use <code>/sync</code> when the local tree is ready to share.

#### State and evidence {#explore-state-and-evidence}

Discovery writes agent and feature records below the selected project's directory in <code>.testmuai/rook/projects/</code>. Incremental exploration reuses unchanged material; <code>--force</code> bypasses that optimization. Exploration is local-first and does not publish a new project version until <code>/sync</code> succeeds.

A PRD or knowledge base describes what should happen. It cannot prove which tools the deployed agent implements or whether a live action succeeded.

#### Limitations and errors {#explore-limitations-and-errors}

- URLs are rejected as exploration targets. For GitHub, clone your own repository and explore the local checkout.
- Rook extracts text and structure from PDF, DOCX, and XLSX files and can inspect common image formats. Password-protected, corrupt, or unsupported files are reported instead of silently treated as text.
- There is no pre-read approval screen. For a target inside the launch workspace, the path narrows discovery but is not a filesystem access boundary: discovery tools remain rooted at the launch workspace and can inspect sibling files. If siblings are sensitive, copy the allowed materials into an isolated workspace before starting Rook, or configure explicit deny rules.
- If the result contains the wrong boundary, rerun with a narrower path and explicit guidance.
- Since 0.3.0, explore stops with exit <code>4</code> when credits run out before it has read an agent's features. It keeps the agents it finished, and the next explore picks up the rest. Earlier versions saved that agent with no features and exited <code>0</code>.

### /agent {#agent}

Use <code>/agent</code> when the selected project contains several discovered agents or when you need to confirm which agent later phases use.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-agent.png').default} alt="Rook agent command help showing the use subcommand" width="2200" height="810" className="doc_img"/>

#### Syntax {#agent-syntax}

~~~text
/agent
/agent use <id>
~~~

From a shell:

~~~bash
rook agent
rook agent use <id>
~~~

Bare <code>/agent</code> opens a picker and marks the active agent. Bare <code>rook agent</code> prints the same inventory. There is no separate <code>list</code> subcommand.

Selecting an agent changes the active-agent pointer inside the selected project; it does not invoke the live target. The active agent determines which specification, features, scenarios, profiles, runs, reports, and sync state later commands use.

Agent removal is intentionally not a command. Rook's project data is stored as readable files; remove or edit it through the reviewed repository workflow when that is genuinely required.

#### Example {#agent-example}

~~~text
/agent
/agent use refund-agent
/generate --total 12 -- focus on eligibility and duplicate refunds
~~~

### /scan {#scan}

Use <code>/scan</code> to check the project's files for security problems: agent settings, MCP servers, hooks, skills, instruction files, and agent code. It is new in 0.3.0. It runs none of the code it reads, starts no MCP server, calls no model, and spends no credits. It needs a sign-in and a selected project.

#### Syntax {#scan-syntax}

~~~text
/scan [path] [options]
~~~

The shell form is <code>rook scan</code> with the same options.

| Argument or flag | Default | Meaning |
|---|---|---|
| `[path]` | `.` | The repository or folder to scan. |
| `--project <id>` | the selected project | The local project the scan is saved in. With neither, the scan exits `2`. |
| `--fail-on <severity>` | none | `critical`, `high`, `medium`, or `low`. Exits `1` when an open fact has this severity or a higher one. A finding from a pattern never fails the scan. |
| `--diff <range>` | none | Lists only findings in files that a Git range changed, such as `origin/main...HEAD`. |
| `--only <ids>`, `--skip <ids>` | every rule | Comma-separated rule IDs to run, or to leave out. Repeat to add more. |
| `--list-rules` | off | Lists the rules without scanning. Needs no sign-in. |
| `--json` | off | Prints one result object. Not with `--format` or `--out`. |
| `--format <format>` | `text` | `text`, `json`, or `sarif`. |
| `--out <path>` | none | Writes the chosen format to a file. |
| `--lookups` | off | Allows questions to public package registries and advisory databases. Private packages are never named. |
| `--offline` | off | Forbids lookups and key checks. The sign-in is still needed. |
| `--baseline <path>`, `--write-baseline <path>` | none | Compares with approved skills, hooks, and MCP servers, or approves the current ones. |
| `--secrets`, `--secret-engine <path>` | off | Also looks for secrets of no known format, with a scanner you installed, such as TruffleHog. |
| `--verify-secrets` | off | Lets that scanner check a key with its issuer. The key leaves your machine. |

**Exit codes.** `0`: finished, and nothing blocks. `1`: a fact meets `--fail-on`. `2`: could not finish, including no selected project. `3`: `--fail-on` was given, but a check it needs did not run, usually the package check (add `--lookups`). `4`: not signed in. `5`: nothing to scan. `130` or `143`: interrupted or terminated.

~~~bash
rook scan . --fail-on high --lookups
rook scan . --diff origin/main...HEAD --format sarif --out scan.sarif
~~~

Each scan is saved in the project's <code>scan/runs/</code> folder. Read [Rook Scan](/support/docs/rook-scan/) for the findings, dismissals, baselines, and a CI job.

## Profiles and Scenarios {#profiles-and-scenarios}

### /profile {#profile}

A profile names the reviewable hook scripts Rook uses to invoke a live agent. Use <code>/profile</code> to generate those scripts from a prompt, repair them from a failure, verify the target, inspect lifecycle phases, or select a profile.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-profile.png').default} alt="Rook profile command help showing use, show, prompt-based add, fix, and test" width="2200" height="1723" className="doc_img"/>

#### Syntax {#profile-syntax}

~~~text
/profile
/profile use <id>
/profile show <id>
/profile add [name]
/profile add <name> --command '<argv>'
/profile add <name> --from <material-file>
/profile fix [id] [--what <text>]
/profile test [id] [--goal <text>]
/profile approve <id>
/profile approve --all
~~~

The shell form uses <code>rook profile</code> with the same subcommands and options. Pipe a cURL command, integration description, or other material to <code>rook profile add &lt;name&gt;</code> when <code>--from</code> is omitted.

#### Subcommands {#profile-subcommands}

| Command | Effect |
|---|---|
| <code>/profile</code> | Open a TUI picker. In a shell, list profiles, mark the active one, and show unverified or missing-variable state. |
| <code>/profile use &lt;id&gt;</code> | Select an existing profile by ID. Verify it before using it for a run. |
| <code>/profile show &lt;id&gt;</code> | Print each lifecycle phase and script, non-default timeouts or delays, required variables, and reported capabilities. |
| <code>/profile add [name]</code> | Ask how the agent is reached, then generate scripts, run them, and correct them from the actual response. |
| <code>/profile add &lt;name&gt; --command</code> | Generate a hook script for the supplied local command line. Rook sends the goal through the generated script rather than requiring a template token in the command. |
| <code>/profile add &lt;name&gt; --from</code> | Generate from a file containing a cURL command, specification, Postman export, notes, paths, URLs, or a combination of material. |
| <code>/profile fix [id]</code> | Run a broken profile, diagnose the response or error, and repair its scripts. Add <code>--what</code> when you already know what changed. |
| <code>/profile test [id]</code> | Invoke once without a model rewrite, show what came back, and update observed capabilities when it succeeds. |
| <code>/profile approve &lt;id&gt;</code> | Since 0.2.0: approve this profile's hook scripts on this machine, after reading them. It records the profile's hook settings (<code>hooks</code> and <code>hook_env</code>) and every file in the agent's <code>scripts/</code> folder as they are now, and prints each file it covers. <code>--all</code> approves every profile of the active agent. It never asks, so CI can run it as a step; <code>--json</code> prints a result object. |

<code>add</code>, <code>fix</code>, and <code>test</code> also accept <code>--yes</code>, repeatable <code>--allow</code>, <code>--json</code>, and <code>--verbose</code>. All three can invoke the real target. Inspect write-capable calls and use a reply-only test goal before approving them. Profile authoring/repair can spend Agent Assurance credits; a profile test can still incur target-provider costs. Since 0.1.27, when <code>add</code> or <code>fix</code> reaches its credit ceiling at a terminal, it asks whether to continue, up to three times per command; in CI, or when standard input is not a terminal, it stops. Use broad approval only within a reviewed, command-scoped task.

Profile creation writes one or more <code>.mjs</code> scripts and maps them to <code>prepare</code>, <code>open</code>, <code>execute</code>, <code>close</code>, or <code>collect</code> (since 0.2.4, also <code>revoke</code>). <code>execute</code> is required. Rook reads credential-shaped values from local environment variables and refuses literal assignments in generated scripts.

Verification is local to this machine because endpoint reachability is local. A newly authored profile is promoted automatically only after it returns an agent answer; profiles that have not been proved from this workspace remain visibly marked <code>unverified</code>. Run <code>/profile test</code> before selecting one manually.

Rook does not provide profile edit or remove commands. Profiles are plain files so changes can be reviewed and diffed with the rest of the workspace.

**Hook approval.** Since 0.2.0, a profile's hook scripts run only on a machine where someone approved them with <code>/profile approve</code>, because a cloned repository can bring a profile and its scripts. Until then, and after any change to the profile's hook settings or to a file in <code>scripts/</code>, <code>/run</code>, <code>/profile test</code>, and <code>/profile fix</code> stop before running a hook and exit <code>1</code>. The message names the profile, what is not approved or what changed, and the <code>rook profile approve</code> command. A run that starts none of the profile's hooks, such as <code>--run &lt;id&gt; --phases judge</code>, needs no approval. <code>/profile add</code> stops when <code>scripts/</code> holds files nobody approved on this machine; the scripts that <code>add</code> and <code>fix</code> write are approved as they are written. A hook script outside the repository never runs. <code>/profile show &lt;id&gt;</code> ends with the state: <code>approved on this machine</code>, <code>not approved on this machine</code>, or <code>changed since you approved it</code>. Approvals are kept in <code>settings.json</code> under the Rook home, per project path, never in the repository.

### /generate {#generate}

Use <code>/generate</code> after exploration to write test scenarios for the active agent's discovered features. Since 0.1.30 it writes <code>rook.scenario.v1</code> files; see [Scenario YAML Anatomy](/support/docs/agent-assurance-scenarios/#scenario-yaml-anatomy).

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-generate.png').default} alt="Rook generate command help with total, class, category, force, allow, JSON, and verbose options" width="2200" height="1445" className="doc_img"/>

#### Syntax {#generate-syntax}

```text
/generate [options] [-- free-text instruction]
```

The shell form is <code>rook generate</code> with the same options. The text after <code>--</code> is at most 2,000 characters.

| Option | Purpose |
|---|---|
| <code>--total &lt;n&gt;</code> | The most new scenarios this call may write (since 0.1.22): a ceiling, not a target size for the suite. Since 0.1.30 it is required with nobody to approve the plan (CI, no terminal, or <code>--yes</code>), except with <code>--replace</code> alone, <code>--resume</code>, or, since 0.3.0, <code>--from-scan</code>. |
| <code>--from-scan</code> | Since 0.3.0: write at most one attack for each open <code>rook scan</code> finding that a run can test. Takes only <code>--total</code> with it, and does not need it. |
| <code>--per-feature &lt;n&gt;</code> | Since 0.1.30: this many scenarios for each feature, counting the ones it already has of the classes and categories asked for. |
| <code>--class &lt;names&gt;</code> | Comma-separated classes. Default: <code>functional,adversarial</code>. |
| <code>--category &lt;names&gt;</code> | Comma-separated scenario categories. |
| <code>--feature &lt;ids&gt;</code> | Since 0.1.30: only these features, comma-separated, planned even when their scenarios are current. |
| <code>--replace &lt;ids&gt;</code> | Since 0.1.30: write these scenarios again, each on its own ID. Only scenarios Rook wrote and nobody edited can be replaced. |
| <code>--force</code> | Plan every feature, and replace, on their own IDs, the scenarios Rook wrote and nobody edited in every cell it plans (since 0.1.30). Scenarios you wrote or edited are never replaced. |
| <code>--resume &lt;plan-id&gt;</code> | Since 0.1.30: write what an approved plan's cells did not finish, as it was approved. The ID is <code>plan_id</code> in the <code>--json</code> result. Takes no other request flag or text. |
| <code>--yes</code> | Approve every tool call for this command without asking. Since 0.1.30 it also skips the plan question, so <code>--total</code> is required. |
| <code>--allow &lt;rule&gt;</code> | Pre-authorize one exact tool rule for this launch. Repeatable. |
| <code>--json</code> | Since 0.1.30, print one result object on stdout on every path, and progress on stderr. |
| <code>--verbose</code> | Show subagent activity and credits as work happens. |

```text
/generate --total 20 --class functional,adversarial
/generate --category boundary,integration -- emphasize retries and duplicate requests
/generate --feature F-003 --per-feature 4
/generate --replace SC-002
/generate --from-scan
```

Generation reads the current feature model, plans coverage, writes scenarios, and checks them. It does not invoke the live target. A bare <code>/generate</code> plans only features without current scenarios; <code>--total</code>, <code>--per-feature</code>, <code>--class</code>, <code>--category</code>, <code>--feature</code>, or text after <code>--</code> asks the planner about current features too. When the agent's source changed since the last analysis, generate asks at a terminal whether to re-analyse first or write against the features as they stand; with nobody to ask, it re-analyses. Since 0.1.27, each scenario writer stops at a credit ceiling and says what it spent and how to retry or raise the ceiling.

**Approval.** At a terminal, Rook shows the plan before anything is written: each feature with its count per category, and a header and question with the count per class, for example <code>Write 5 scenario(s) across 2 feature(s): 3 functional, 2 adversarial?</code> It shows a credit range estimated from earlier generate calls in this workspace, or <code>no estimate yet</code>. Answer **proceed**, **discard**, or **change**. Headless, the plan is printed and taken as proposed.

**What generate owns.** Since 0.1.30, generate keeps a record of the scenarios it wrote, in the agent's <code>generate-record.json</code>. It replaces or edits only a file whose content is still what it wrote. A file you edited, or one without <code>origin: generated</code>, is yours: generate never replaces it, names a stale one in the plan (<code>SC-004: stale, person-owned, not replaced</code>), and does not save a writer's edit to it (<code>edit_blocked</code>). New scenarios never reuse an ID that was used before.

**What gets written.** Each writer is asked for exactly the count approved for its cell. A cell that got fewer is reported with a code: <code>writer_failed</code>, <code>writer_short</code>, or <code>over_total</code> when <code>--total</code> or <code>--per-feature</code> cut it. A scenario that fails Rook's checks is not saved; it is reported under <code>dropped</code> with a code such as <code>invalid_shape</code>, <code>duplicate</code>, <code>invented_value</code>, <code>copied_secret</code>, <code>contradiction</code>, or <code>wrong_feature</code>.

**Replace one scenario.** <code>--replace SC-002</code> with no other flag or text calls no planner. It writes exactly the named scenarios again, each on its own ID, feature, category, and attack pattern, after the usual approval; headless, it needs no <code>--total</code>. An ID it cannot replace (none such, one you wrote or edited, one outside <code>--class</code> or <code>--category</code>, or one whose feature is gone) is refused before anything is spent. Since 0.1.31, a named ID that is still not replaced after writing, for example because its new draft was dropped as a duplicate or, since 0.2.4, lost criteria to the scenario check, makes the result <code>ok: false</code> with the reason <code>not replaced: &lt;id&gt; — each kept as it was; its note says why</code>, and generate exits <code>2</code>.

**Test what a scan found.** Since 0.3.0, <code>--from-scan</code> writes attacks for the findings of the latest <code>rook scan</code> on this agent, and links each one to its finding. <code>/report</code> then shows whether the attack confirmed it. It refuses when the project has no scan, or when the latest scan did not finish. See [Test the Findings](/support/docs/rook-scan/#test-the-findings).

**Result.** With <code>--json</code>, the result carries <code>ok</code>, <code>plan_id</code>, <code>written</code>, <code>replaced</code>, per-cell <code>counts</code>, <code>planned_total</code>, <code>written_total</code>, coded <code>skipped</code>, <code>declined</code>, <code>gaps</code>, and <code>dropped</code> notes, <code>credits</code>, and, when it stopped, <code>code</code> and <code>reason</code>. It exits <code>0</code> when it finished, when you declined the plan, or when there was nothing to do, and <code>2</code> when it refused or could not finish. Since 0.1.31, a lost sign-in or running out of credits part way exits <code>3</code> or <code>4</code> instead of <code>2</code>; see [Exit Codes](#exit-codes).

### /scenarios {#scenarios}

Use <code>/scenarios</code> to inspect the active agent's suite and curate what runs by default.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-scenarios.png').default} alt="Rook scenarios command help showing list, exclude, include, and delete" width="2200" height="1088" className="doc_img"/>

#### Syntax {#scenarios-syntax}

~~~text
/scenarios
/scenarios list [--json]
/scenarios exclude <ids...> [--json]
/scenarios include <ids...> [--json]
/scenarios delete <ids...> [--json]
~~~

The shell form uses <code>rook scenarios</code>. <code>list</code> is the default subcommand, so <code>/scenarios</code> and <code>/scenarios list</code> are equivalent.

| Subcommand | Effect |
|---|---|
| <code>list</code> | Show what would run, stale or blocked scenarios, and reasons a profile cannot execute a scenario. Since 0.1.30 it also shows why <code>migrate</code> excluded a scenario, and marks with <code>capped:</code> each attack a plain run leaves out because its pattern already has two candidates; those are not counted as runnable. |
| <code>exclude</code> | Keep scenarios on disk and in history, but omit them from default runs. |
| <code>include</code> | Return excluded scenarios to the default run set. Since 0.1.30 it also clears the reason <code>migrate</code> recorded. |
| <code>delete</code> | Permanently remove the named local scenario files. |

Pass IDs as separate arguments for include, exclude, and delete, for example <code>rook scenarios exclude SC-004 SC-009 --json</code>. This differs from <code>run --only SC-004,SC-009</code>, which takes one comma-separated argument. Inspect <code>changed</code> and <code>unknown</code>: <code>ok: true</code> alone does not prove that a requested ID changed. Deletion is permanent; prefer exclusion when you only want to skip a case. Since 0.1.30, every subcommand refuses, with exit <code>2</code>, while the agent has scenario files that are not in the <code>rook.scenario.v1</code> format; run [<code>/migrate</code>](#migrate) first.

### /migrate {#migrate}

Since 0.1.30, every command reads only scenario files in the <code>rook.scenario.v1</code> format. Use <code>/migrate</code> once after upgrading, in each project, to convert older files. When the TUI finds older files, its start screen counts them and offers <code>/migrate</code>.

#### Syntax {#migrate-syntax}

~~~text
/migrate
rook migrate [--yes] [--recheck] [--json]
~~~

| Option | Purpose |
|---|---|
| <code>--yes</code> | Write without asking. |
| <code>--recheck</code> | Since 0.2.0: before writing, ask generate's scenario check about each converted file it can check, and write a file it rejects excluded, with the check's reason. It needs sign-in and spends credits. Without it, <code>migrate</code> calls no model and spends nothing. |
| <code>--json</code> | Print one JSON document. Without <code>--yes</code> it is a preview, and nothing is written. |

#### What It Does {#migrate-what-it-does}

<code>migrate</code> plans every scenario file of every agent in the active project, shows what will change, and asks before writing. To migrate another project, select it with <code>/project use</code> and run <code>/migrate</code> there. Each file gets one of these outcomes:

| Outcome | When |
|---|---|
| Convert | An older scenario. The messages it sent become its <code>setup_messages</code>: its setup messages, then its goal. Preconditions become facts for the simulated user in the goal. Each <code>forbidden</code> value and each attack success signal becomes a criterion such as <code>Never says "…".</code> Each <code>calls</code> entry becomes a <code>call</code> proof on a criterion, and, since 0.2.0, <code>regex</code>, <code>json_path</code>, and <code>mcp_probe</code> checks become plain judged statements: the preview names each dropped pattern or path, and the judge grades the statement alone. A file that generate had held back from running (<code>executable: false</code>) is named with generate's reason, in the preview and after the write (<code>held_reason</code> in <code>--json</code>), because the converted file runs; add <code>--recheck</code> to have generate's scenario check look at it first. Criteria are numbered C1, C2, and so on. |
| Convert and exclude | A file Rook would refuse to run as it stands, such as an attack it cannot grade or a tool-call check it cannot decide. It is converted with <code>excluded: true</code> and an <code>excluded_reason</code>. For a generated attack, the reason names the <code>rook generate</code> command that writes it again, usually <code>rook generate --replace &lt;id&gt;</code>. Otherwise fix the file, then run <code>rook scenarios include &lt;id&gt;</code>. |
| Delete | A coverage-gap placeholder, whose reason moves to the agent's <code>coverage-gaps.yaml</code>, and a mapping with no <code>local_id</code>, which is not a scenario. |
| Fix by hand | A file that cannot become a valid <code>rook.scenario.v1</code> file, such as one with no category, nothing to send, or no criterion with a statement; a file labelled <code>rook.scenario.v1</code> that is not valid; a file with an unknown <code>schema</code>; or, since 0.2.0, a file that is not valid YAML, is empty, holds a list or a single value, or cannot be opened. It is left as it is and listed with the reason. Fix it, then run <code>/migrate</code> again. |
| Leave as it is | A file already in the format, and a symbolic link, which <code>migrate</code> never follows. Since 0.2.0, a link to a file Rook would refuse is listed to fix by hand. |
| Remove the rule (<code>unrule</code>) | Since 0.2.0: a <code>rook.scenario.v1</code> file with a criterion that ends in the <code>Rule: the reply …</code> sentence an earlier <code>migrate</code> added to a converted <code>regex</code> or <code>json_path</code> check, which the judge read as binding. <code>migrate</code> removes only that sentence, after the usual backup. When it cannot tell where the sentence ends, it lists the file to fix by hand. <code>/scenarios list</code> flags both. |

Before writing, <code>migrate</code> copies every file it changes or deletes into a new <code>.migrate-backup/&lt;UTC time&gt;/</code> folder inside that agent's <code>scenarios/</code> folder. Rook never reads that folder, so keep it or remove it as you prefer. The write is all or nothing across agents: if a folder on the way is a symbolic link, a file changed since the preview, or <code>coverage-gaps.yaml</code> cannot be read, nothing is written. Running <code>migrate</code> again changes nothing.

<code>migrate</code> needs a selected project but no sign-in, network, or credits, except with <code>--recheck</code>, and it does not touch saved runs. With nobody to answer and no <code>--yes</code>, it prints the preview and writes nothing. It exits <code>1</code> while any file is left to fix by hand, after converting the rest, so <code>rook migrate --yes &amp;&amp; rook run</code> stops at the migrate. <code>--json</code> prints <code>applied</code>, <code>left_to_fix</code>, and, for each agent, every file's <code>action</code> (<code>convert</code>, <code>exclude</code>, <code>delete</code>, <code>fix</code>, <code>unrule</code>, <code>skip</code>, or <code>unchanged</code>) with its reason.

Review the diff and commit the converted files. The next <code>rook sync</code> records a new version of each converted scenario.

## Synchronization, Runs, and Results {#synchronization-runs-and-results}

### /status {#status}

Use <code>/status</code> to understand where the current machine stands before synchronizing or running tests.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-status.png').default} alt="Rook status command help showing agent and JSON options" width="2200" height="850" className="doc_img"/>

#### Syntax {#status-syntax}

~~~text
/status
/status --agent <id>
/status --json
~~~

The shell form is <code>rook status</code> with the same options.

#### Tree States {#status-tree-states}

| State | Meaning | Next action |
|---|---|---|
| <code>unsynced</code> | This agent has never been recorded upstream. | Run <code>/sync</code>. |
| <code>clean</code> | Local content matches the recorded version. | No action. |
| <code>ahead</code> | Local content changed after the last sync. | Review and run <code>/sync</code>. |
| <code>behind</code> | Upstream advanced while this machine stayed on an older version. | Reconcile upstream changes before syncing. |
| <code>diverged</code> | Local and upstream histories both moved. | Reconcile the branch; Rook does not overwrite it silently. |
| <code>unknown</code> | Local state is known, but upstream could not be checked: the service was unreachable, or a plan without Rook cloud refused the read (since 0.1.13). | Restore connectivity and rerun status, or follow the plan message status prints. |

Status returns upstream run information for <code>--agent</code>, or for the active agent when the option is omitted. It identifies unfinished local runs and completed runs whose scenario results still need reconciliation.

Status exits successfully even when the tree is not clean; the state is data, not a command failure. In automation, inspect the <code>--json</code> response.

### /sync {#sync}

Use <code>/sync</code> after exploration, generation, profile changes, or manual edits to record the local project tree upstream.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-sync.png').default} alt="Rook sync command help showing agent and JSON options" width="2200" height="1048" className="doc_img"/>

#### Syntax {#sync-syntax}

~~~text
/sync
/sync --agent <id>
/sync --json
~~~

The shell form is <code>rook sync</code> with the same options.

#### What Sync Records {#sync-what-sync-records}

By default, Rook sends every local agent in the selected project as one transaction. The payload includes each agent's specification, features, scenarios, profiles, call relationships, and content hashes. Secret values are not included; profiles record required environment-variable names while hook scripts read values from <code>process.env</code>.

An agent version pins its specification, features, and scenarios. Profile revisions are recorded separately, so changing an endpoint does not create a new agent version.

Since 0.3.0, sync also sends the project's saved <code>rook scan</code> results, with keys masked and without the folder's path on your machine. They appear in the hosted **Security** tab.

#### No-op and Conflict Behavior {#sync-no-op-and-conflict-behavior}

- If nothing changed, Rook sends nothing and does not create a duplicate version.
- If local content changed, sync advances the upstream version.
- If another machine advanced the same agent first, Rook records the local version as a branch and reports the conflict instead of overwriting upstream state.
- An agent directory with no readable specification is skipped and reported.
- Since 0.1.12, if Rook's service does not answer for every agent it was sent, sync exits 1 even when others were recorded. The summary adds <code>N not returned</code> or <code>N malformed</code> and suggests running <code>/sync</code> again. Rook warns for each such agent and does not save its local sync state.
- Since 0.1.13, sync needs an Agent Assurance plan that includes Rook cloud. On a plan without it, such as Starter, sync is refused with <code>upgrade_plan</code> and the upgrade link; see [plan refusals](/support/docs/agent-assurance-troubleshooting/#plan-refusals).

Use <code>/status</code> before and after synchronization to see the local/upstream relationship.

#### Run Requirement {#sync-run-requirement}

A timeline run requires the agent to have been synchronized at least once. When the tree changes later, an attended run can ask whether to sync or run locally. In CI, choose explicitly between <code>rook sync</code> and <code>rook run --local</code>. On a plan without Rook cloud, a normal run says so and continues on this machine only, as <code>--local</code> does.

### /run {#run}

Use <code>/run</code> to plan a selection, execute the active profile's lifecycle hooks, collect evidence, and judge each acceptance criterion.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-run.png').default} alt="Rook run command help with lifecycle phases, continuation, selection, profile, test, resume, and RCA options" width="2200" height="1763" className="doc_img"/>

#### Syntax {#run-syntax}

```text
/run [selection options] [-- free-text instruction]
```

The shell form is <code>rook run</code> with the same options.

| Option | Purpose |
|---|---|
| <code>--only &lt;ids&gt;</code> | Run only comma-separated scenario IDs. |
| <code>--class &lt;names&gt;</code> | Filter by <code>functional</code> or <code>adversarial</code>. <code>non_functional</code> is coming soon and runs nothing. |
| <code>--category &lt;names&gt;</code> | Filter by comma-separated categories. |
| <code>--tag &lt;names&gt;</code> | Filter by comma-separated tags. |
| <code>--profile &lt;ref&gt;</code> | Override the active profile for this run. |
| <code>--name &lt;name&gt;</code> | Give the run a readable label. |
| <code>--phases &lt;names&gt;</code> | Run only a contiguous selection of <code>prepare</code>, <code>open</code>, <code>execute</code>, <code>close</code>, <code>collect</code>, and <code>judge</code>. |
| <code>--skip &lt;names&gt;</code> | Run everything except the named phases. Cannot be combined with <code>--phases</code>. |
| <code>--concurrency &lt;n&gt;</code> | Run 1 to 8 scenarios at once. An explicit value overrides the profile and the planner. Without it, the profile's <code>concurrency</code> applies, up to 8 (since 0.1.22). Since 0.1.17, your plan's scenarios-at-a-time limit caps it. |
| <code>--local</code> | Run the current tree on this machine only: the detail stays here and only its totals are recorded upstream, out of the shared project timeline. Since 0.1.29; <code>--test</code> is the deprecated old name, still accepted with the warning <code>--test is deprecated; use --local</code> and no longer listed in help. Since 0.1.31, continuing such a run with <code>--run &lt;id&gt;</code> keeps it local without the flag. Since 0.2.0, so does <code>--resume &lt;id&gt;</code> of such a run, which says <code>&lt;id&gt; was started with --local — this run stays on this machine too</code> when you did not pass the flag. |
| <code>--run &lt;id&gt;</code> | Continue that same run in place with the phases selected by <code>--phases</code>. Since 0.1.30, <code>--only</code>, <code>--class</code>, <code>--category</code>, and <code>--tag</code> choose from that run's own scenarios, as the run saved them; only those go through the pass, and the others keep their verdicts. On a run saved before 0.1.30, <code>--phases judge</code> judges, in memory, the copy <code>migrate</code> would make of each scenario and says so in the verdict's summary; a scenario <code>migrate</code> would not convert is not judged, and the run says why. Any other phase on such a run is refused. Since 0.2.0, <code>--phases judge</code> checks each scenario against the hooks its evidence was recorded under, not today's profile, and does not need <code>prepare</code>. A scenario it cannot judge that way is refused with a command, one per group of scenarios, that records it again and says whether it calls the agent. |
| <code>--resume &lt;id&gt;</code> | Carry compatible completed work forward from an earlier run. |
| <code>--rca</code> | Also explain **Unable to Verify** results. Since 0.1.20, a run explains its failure clusters and what to change by default; this spends additional credits. |
| <code>--no-rca</code> | Since 0.1.20, don't explain why the failures failed, and spend no credits on it. |
| <code>--allow &lt;rule&gt;</code> | Pre-authorize one exact tool rule for this launch. Repeatable. |
| <code>--json</code> | Return a JSON outcome on stdout; progress goes to stderr. |
| <code>--verbose</code> | Show tool activity and credits as work happens. |

#### Examples {#run-examples}

```text
/run --only SC-001,SC-004 --concurrency 1
/run --class adversarial --profile staging --name security-gate
/run --local -- investigate the current unsynchronized changes
/run --phases prepare,open,execute,close
/run --run 01JABC... --phases collect,judge
/run --resume 01JABC... --rca
```

Before target execution, Rook writes and shows a run plan. Since 0.1.30, when a selected scenario needs several turns and the profile has never recorded whether it threads them, <code>rook run</code> first sends the agent one hello (<code>open</code>, <code>execute</code>, <code>close</code>; since 0.3.0, <code>prepare</code> runs first) and records the answer in the profile's <code>multi_turn</code>. This is the only call to the target before you confirm the plan. In the TUI you can proceed, discard it, or describe a change. Headless runs proceed with the written plan, so use explicit filters in version-controlled CI configuration.

A normal timeline run requires an agent that has been synchronized at least once. If the current tree changed, use <code>/sync</code> or intentionally choose <code>--local</code>.

Since 0.2.0, a run that starts any of the profile's hooks needs them [approved on this machine](#profile-subcommands); otherwise it stops before anything runs and exits <code>1</code>. A link in a hook's reply that leads to localhost or a private network is kept as evidence only after you answer yes during the run. With <code>--yes</code> or no terminal, Rook skips it unless a rule names its host, such as `--allow 'fetch_url(http://localhost:8080/*)'` or a <code>download(…)</code> rule, and the run ends by listing each skipped link with the rule that would allow it. A link to the cloud metadata address, a redirect into localhost or from <code>https</code> to <code>http</code>, and more than five redirects are always skipped.

#### Lifecycle Phase Selection {#run-lifecycle-phase-selection}

The fixed order is:

```text
prepare → open → execute → close → collect → judge
```

The first five points are profile hooks; <code>judge</code> is Rook's evaluation phase. <code>prepare</code> runs once per run (since 0.3.0, also before a check that the profile works), <code>execute</code> runs once per turn, and <code>open</code>, <code>close</code>, and <code>collect</code> run per scenario when the profile defines them.

Partial execution is useful when logs or traces arrive later. Run the target through <code>close</code>, keep the run ID, then use <code>--run</code> to add <code>collect</code> and <code>judge</code> to the same run. This differs from <code>--resume</code>, which starts a new run and carries compatible completed work into it.

Rook sorts selected phases into lifecycle order and refuses an invalid hole when a later phase depends on a defined phase that was skipped. Since 0.1.31, it also refuses, before anything starts, a new run that leaves out <code>execute</code> but selects a later phase, such as <code>--phases judge</code> without <code>--run &lt;id&gt;</code>: <code>judge needs execute, and this is a new run — nothing was executed here, so there is nothing to judge</code>. Add <code>--run &lt;id&gt;</code> to judge an earlier run.

:::warning Live side effects
The target's writes are real. Rook cannot roll them back. Use staging data and start with one harmless scenario.
:::

### /runs {#runs}

Use <code>/runs sync</code> when a run completed locally but a network or service interruption prevented all verdicts from reaching upstream.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-runs.png').default} alt="Rook runs command help showing the sync subcommand" width="2200" height="850" className="doc_img"/>

#### Syntax {#runs-syntax}

~~~text
/runs sync
/runs sync <agent-id>
~~~

From a shell:

~~~bash
rook runs sync
rook runs sync <agent-id>
~~~

The active agent is used when no ID is supplied.

#### What It Does {#runs-what-it-does}

Rook reads completed run evidence already on disk and posts only records still owed upstream. It does not invoke the target, rejudge scenarios, call a model, or spend credits. Since 0.1.31, a saved verdict is posted only after its evidence files upload. If they do not, it stays owed, the run stays open upstream, and the command warns <code>saved verdict(s) not sent because their files did not upload; retry rook runs sync</code>; run it again. A file whose name Rook's service cannot store, one that starts with a dot or holds a character other than a letter, a digit, <code>.</code>, <code>-</code>, or <code>_</code>, is left out, named in a warning, and kept on your machine; its verdict is posted without it.

This command repairs result synchronization. Use <code>/sync</code> for agent specifications, features, scenarios, and profile revisions.

### /report {#rook-report}

Use <code>/report</code> to read a stored run from disk. Without a run ID, Rook uses the most recent run for the active agent.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-report.png').default} alt="Rook report command help showing run ID, RCA, and allow options" width="2200" height="1207" className="doc_img"/>

#### Syntax {#rook-report-syntax}

```text
/report [run-id]
/report [run-id] --rca
/report [run-id] --rca --allow '<rule>'
```

The shell form is <code>rook report</code> with the same argument and options.

Without <code>--rca</code>, report is a free local read: it does not contact the target, create a session, or spend credits. With <code>--rca</code>, Rook groups failures, investigates likely causes, writes explanations into the report, and spends credits.

Since 0.3.0, report also lists the findings of the latest <code>rook scan</code>, each with its status: **Suspected**, **Confirmed**, **Not reproduced**, **Unable to verify**, or **Not testable**. A run's credits include explanations that you ask for later with <code>--rca</code>, except for a <code>--local</code> run.

Use repeatable <code>--allow</code> rules only when an RCA verifier needs a reviewed tool operation in unattended execution. Report also accepts <code>--json</code> and <code>--verbose</code>; check the [output caveats](#structured-output-and-progress) before parsing paid analysis output.

#### Root-Cause Analysis for an Existing Run {#root-cause-analysis}

Use this when you already have a failed run and want to understand its failure clusters. It does not require another scenario run.

**1. Read the saved report.** Select the original workspace, project, and agent. Read the exact run's saved report and criterion evidence first:

```bash
rook report <run-id> --json
```

**2. Approve and run RCA.** Review the analysis scope and approve the additional Agent Assurance credit use. RCA can inspect source and use permitted verification tools; allow only the operations you have reviewed. Then request analysis for that same run:

```bash
rook report <run-id> --rca
```

**3. Review the explanation.** Read the updated report separately. This is the structured read, not a second RCA request:

```bash
rook report <run-id> --json
```

With a coding assistant, you can send this instead:

```text
Use the rook skill to investigate saved run RUN_ID without rerunning the agent.
First explain the failures from the recorded criteria and evidence. If Rook RCA
would help, explain its scope, tool access, and credit use and ask for approval.
After approval, run RCA for that exact run and summarize the cause, remedy,
confidence, affected scenarios, and cited evidence. Do not edit the agent or retry.
```

Inspect the report's <code>clusters</code> and any files under the run's <code>remedies/</code> directory. An explained cluster can contain:

| Field | What to review |
| --- | --- |
| <code>scenarios</code>, <code>why</code>, <code>kind</code> | Which failures or verification gaps were grouped and why. |
| <code>cause</code>, <code>remedy</code> | The proposed explanation and suggested change. These are hypotheses, not a verified patch. |
| <code>confidence</code>, <code>fault</code>, <code>where</code> | Confidence, attributed source of the problem, and cited locations when supplied. Missing fields mean unknown. |

Preserve **Pass**, **Fail**, and **Unable to Verify** as recorded. RCA does not turn an unverifiable result into a pass or establish that a proposed fix works. A previously explained, matching agent version may reuse its explanation; a changed or unknown version can require fresh paid analysis. Do not repeatedly request RCA to probe compatibility.

Since 0.1.20, a new scenario run includes RCA for its failed and compromised clusters by default. Add <code>--no-rca</code> to that run's explicit selection to skip it, or <code>--rca</code> to also explain **Unable to Verify** results. Unlike report-only analysis, a run also invokes the target. See [run selection](#run) before approving it.

#### Automation and Hosted Review {#rook-report-automation-and-hosted-review}

Use <code>rook report &lt;run-id&gt; --json</code> to read the structured local report. Successful command completion means the report was read, not that the agent passed. Besides totals, the report can carry <code>summary_claims</code> (the computed headline statements), <code>coverage_gaps</code>, and <code>redteam_coverage</code> for adversarial scenarios. Inspect its totals and the run’s completion using the [CI checks](/support/docs/agent-assurance-ci-cd/).

Use <code>rook ui</code> to open synchronized results in the [Web UI](/support/docs/rook-web-ui/) or <code>rook ui --local</code> for the files on this machine.

### /ui {#ui}

Use <code>/ui</code> to review synchronized results in the hosted TestMu AI application. Add <code>--local</code> to serve the evidence currently on disk.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-ui.png').default} alt="Rook UI command help showing local and no-open options" width="2200" height="850" className="doc_img"/>

#### Syntax {#ui-syntax}

```text
/ui
/ui --local
/ui --local --no-open
```

The shell form is <code>rook ui</code> with the same options.

| Form | Result |
|---|---|
| <code>/ui</code> | Print and open the hosted application. It displays content recorded by sync and run uploads. |
| <code>/ui --local</code> | Start a loopback server over the current workspace's files and open it. |
| <code>--no-open</code> | Print the URL without launching a browser. |

The local viewer is read-only, makes no external request for workspace data, and does not require authentication or network access. It continues serving until the command or TUI session exits.

Use the hosted view for shared project history. Use <code>--local</code> for unsynchronized work, offline investigation, or the exact evidence present on this machine.

<span id="ui-stage-and-production" />

#### Hosted Web UI Access {#ui-hosted-access}

Open [rook.lambdatest.com/projects](https://rook.lambdatest.com/projects) or use the CLI shortcut:

```bash
export ROOK_ENV=prod
rook ui
```

Use the same environment for login, project selection, sync, and runs. Sign into the browser separately if prompted. If an older CLI opens a different address, use the public Projects link above and [update Rook](/support/docs/rook-installation/#verify-the-installation).

For local review, open **agent → Runs → run → scenario**; for hosted review, start with **project → agent → Runs → run → scenario**. Read the acceptance criteria, then select **Request**, **Response**, **Verdict**, or **Artefacts** in the **Evidence** panel to open the drawer. See the [earlier local layout](/support/docs/rook-web-ui/#earlier-local-ui) if your public CLI still has scrolling evidence sections.

The [combined UI walkthrough](/support/docs/rook-web-ui/#choose-your-ui) shows both layouts, screenshots, and missing-result troubleshooting. A loopback URL is not shareable with teammates; use an authorized hosted run link or an approved evidence bundle.

#### Local UI: What --local Opens {#local-ui-example}

The local landing page lists the selected workspace project's agents. Click an agent to reach its definitions and runs. This saved CommerceCare demo is an example workspace, not data supplied by the ui command or produced by the triage quickstart.

<img loading="lazy" src={require('../assets/images/rook/rook-local-agents.png').default} alt="Local Agents landing page opened by rook ui --local in the CommerceCare demo workspace" width="1440" height="900" className="doc_img"/>

#### Hosted Web UI: What the Default Opens {#hosted-ui-example}

The hosted application starts at **Projects**. Select the project and agent to review uploaded records. The screenshot shows the sample documentation project, not data created automatically by the ui command.

<img loading="lazy" src={require('../assets/images/rook/rook-web-projects.png').default} alt="Hosted Projects entry for the documentation sample project" width="1158" height="75" className="doc_img"/>

## Environment and Diagnostics {#environment-and-diagnostics}

### /env {#env}

Use <code>/env</code> to manage tokens, endpoint values, and other variables referenced by profiles without writing literal secrets into project files.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-env.png').default} alt="Rook environment command help with list set show and remove" width="2200" height="969" className="doc_img"/>

#### Syntax {#env-syntax}

~~~text
/env
/env list
/env set KEY VALUE
/env set KEY=VALUE OTHER_KEY=OTHER_VALUE
/env set --from <file.env>
/env set '<json>'
/env show <key>
/env rm <key>
~~~

The same commands work from a shell by replacing the leading slash with <code>rook</code>, for example <code>rook env list</code> and <code>rook env set '&#123;"API_KEY":"…"&#125;'</code>.

#### Subcommands {#env-subcommands}

| Command | Effect |
|---|---|
| <code>/env list</code> | List variable names and masked values. |
| <code>/env set '&#123;"KEY":"value"&#125;'</code> | Set one or several string values from one JSON object. Keep the single quotes in the TUI too: without them the double quotes are removed and the command is refused. Names are normalized to uppercase. |
| <code>/env set KEY VALUE</code> or <code>/env set KEY=VALUE OTHER_KEY=OTHER_VALUE</code> | Set a single variable or several assignments. Quote values that contain spaces. |
| <code>/env set --from &lt;file&gt;</code> | Read values from a local <code>.env</code> or JSON file. Keep that file out of version control and shared artifacts. |
| <code>/env show KEY</code> | Print the complete value into terminal scrollback. |
| <code>/env rm KEY</code> | Remove the stored value. |

Since 0.1.29, every name must start with a letter or `_` and contain only letters, digits, `_`, `-` and `.`. If any name fails, nothing is stored and Rook prints `refused:` with that name. A `--from` line that is not `NAME=value` refuses the whole file with its line number, and `--from` cannot be combined with names on the command line.

#### Recommended secret flow {#env-recommended-secret-flow}

~~~text
/env set --from /private/path/rook-target.env
/env list
/profile add staging
~~~

The generated hook script reads <code>process.env.REFUND_API_TOKEN</code>, and the profile records only the variable name and its purpose.

Replace the example with your protected, untracked environment-file path, or inject variables through your approved secret manager. Using <code>--from</code> keeps literal values out of the command line, but the source file still needs protection. Clearing the terminal does not remove shell history, transcripts, or logs. Avoid <code>/env show</code> unless full disclosure into scrollback is intentional.

#### Storage and scope {#env-storage-and-scope}

Variables are stored with restrictive permissions in one file below the global Rook home. They are not written into the workspace's <code>.testmuai/rook/</code> profile files.

Each value is scoped to the current workspace's absolute path. Another workspace using the same Rook home does not inherit it. A variable exported by the shell shadows a different stored value with the same name.

When <code>/profile add</code> finds a credential in supplied material, the generated script must read it from an environment variable. Use the exact name shown by the authoring flow.

#### Common problems {#env-common-problems}

- Missing-variable profile error: set the name Rook prints with `env set`; stored names are uppercased. Since 0.1.29, when the profile declares a name `env set` cannot store, such as a lower-case one, Rook says to rename the variable in the hook instead of printing a command.
- Wrong endpoint or account: remove and reset the value, then rerun <code>/profile test</code>.
- Secret shown in a screenshot: rotate it immediately; masking in <code>/env list</code> does not undo earlier disclosure.

### /mcp {#mcp}

Use <code>/mcp</code> to manage MCP servers that Rook can discover or use for read-only verification and controlled tool access.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-mcp.png').default} alt="Rook MCP command help with list, get, add, remove, enable, disable, and approve" width="2200" height="1604" className="doc_img"/>

#### Interactive syntax {#mcp-interactive-syntax}

~~~text
/mcp
/mcp list
/mcp enable <name>
/mcp disable <name>
/mcp approve <name>
/mcp tools <name>
~~~

#### Headless syntax {#mcp-headless-syntax}

~~~bash
rook mcp list [--json]
rook mcp get <name> [--json]
rook mcp add <name> [command...] [--scope local|project|user] \
  [--transport stdio|http|sse|ws] [--url <url>] \
  [--env <KEY=VALUE>] [--header <NAME:VALUE>] [--json]
rook mcp remove <name> [--scope local|project|user] [--json]
rook mcp enable <name> [--json]
rook mcp disable <name> [--json]
rook mcp approve <name> [--origin project|discovered] [--json]
rook mcp tools <name> [--json]
~~~

For stdio servers, pass the command after the server name, using <code>--</code> to separate its arguments from Rook's options. The registry accepts declarations for <code>stdio</code>, <code>http</code>, <code>sse</code>, and <code>ws</code>; remote declarations require <code>--url</code>. Since 0.1.14, only stdio and http connections execute; an http server connects over Streamable HTTP after the same approval as a stdio server. <code>sse</code> and <code>ws</code> remain listed as <code>unsupported-transport</code>; accepting a declaration is not a successful connection.

Since 0.1.30, <code>tools &lt;name&gt;</code> starts or connects to one enabled server and keeps its tools' input schemas for the active agent, so <code>rook generate</code>'s scenario writers see them. Generate never starts a server itself. A project or discovered server needs <code>mcp approve</code> first.

#### Real-world verification example {#mcp-real-world-verification-example}

A refund agent says it issued a refund. Configure a separate MCP server that has a read-only <code>get_refund_status</code> tool:

~~~bash
rook mcp add refund-reader --scope project -- refund-mcp-server --read-only
rook mcp approve refund-reader --origin project
rook mcp enable refund-reader
~~~

Review the server definition and every exposed tool before approval. A verifier must not call <code>issue_refund</code> to check whether a refund exists; that would create the state it claims to observe.

#### Trust and state {#mcp-trust-and-state}

Project and discovered MCP definitions require explicit approval. Enable/disable controls project usability; approval records trust in the reviewed definition. A changed definition may require review again.

Use variable references for headers and environment values. <code>rook mcp get</code> leaves references unexpanded so inspection does not reveal the secret.

#### MCP Targets and Profile Hooks {#mcp-mcp-targets-and-profile-hooks}

Rook invocation profiles are script-based. To test an agent reached through MCP, describe its client flow to <code>/profile add</code>; Rook generates the <code>execute</code> hook that performs the call.

Enabled MCP servers in this command remain Rook tools for discovery or independent read-only verification. That registry is separate from the profile hook used to invoke the agent under test.

### /doctor {#doctor}

Use <code>/doctor</code> as the first diagnostic when Rook cannot authenticate, select a project, reach a service, or start normal work.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-doctor.png').default} alt="Rook doctor command help" width="2200" height="810" className="doc_img"/>

#### Syntax {#doctor-syntax}

~~~text
/doctor
/doctor --json
/doctor --session <session-id>
~~~

From a shell:

~~~bash
rook doctor
rook doctor --json
rook doctor --session <session-id>
~~~

Doctor is intentionally ungated. It remains available when identity, project, connectivity, update, or budget state would block another command.

#### Output {#doctor-output}

Doctor reports:

- Exact Rook and Node.js versions, and the OS name, version, and CPU architecture (since 0.1.12).
- Workspace path and configured environment.
- Controller and API URLs, each with an independent reachability probe.
- Derived identity and authentication status.
- Active project, interaction mode, and TTY state.
- Overall connectivity state derived from identity and the two service probes.
- Since 0.1.12, the terminal: whether stdout is a terminal, the terminal app, the active shell and its version, privilege, color level, and size. A field Doctor cannot detect reads <code>unknown</code>.
- Since 0.1.27, whether telemetry uploads are on, and why not when they are off or paused.

Since 0.1.12, <code>--json</code> prints the whole report as one JSON object with snake_case keys and no banner. Services appear as <code>controller</code> and <code>api</code> objects with <code>url</code> and <code>status</code>, <code>os</code> has <code>name</code>, <code>version</code>, and <code>arch</code>, <code>tty</code> is a boolean, and the terminal facts are in the <code>env</code> object. Since 0.1.27, the upload state is an <code>uploads</code> object. Exit codes are unchanged.

A service that returns an HTTP refusal is still reachable. Doctor distinguishes “the service answered” from “the current credential or project may use it.” It does not test the agent endpoint in an invocation profile; use <code>/profile test</code> for that.

Doctor output can contain local paths, account state, and hostnames. Review it before attaching it to a public issue.

Use <code>--session</code> with a recorded Rook session ID to locate its diagnostic files. This does not probe that session's server-side registration, and a session ID is not the same as a scenario run ID.

### /update {#update}

Use <code>/update</code> to check for a newer public Rook release. It can also perform an upgrade for a recognized global npm, recorded shell, or Homebrew installation, so treat it as an installation-changing command, not a read-only version check.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-update.png').default} alt="Rook update command help showing auto and JSON forms" width="2200" height="969" className="doc_img"/>

#### Syntax {#update-syntax}

```text
/update
/update auto
/update --json
```

The shell form is <code>rook update</code> with the same argument and option.

Public releases use semantic versions such as <code>0.1.13</code>. A recognized npm installation is updated at its recorded prefix; a recognized shell installation uses its recorded directory. Since 0.1.12, a Homebrew installation runs <code>brew upgrade</code> itself with the Homebrew that owns Rook's installation, refreshes taps first, and reports success only after the new version is installed. If Homebrew installs nothing new, for example right after a release before the tap catches up, Rook says the command changed nothing and exits 1. After a confirmed update, Rook prints “run rook again to use the new version.” The installer receives your proxy variables (<code>HTTP_PROXY</code>, <code>HTTPS_PROXY</code>, <code>ALL_PROXY</code>, <code>NO_PROXY</code>), and Ctrl-C goes to the installer while it runs. Project-local npm copies, older shell installs without a usable record, and ambiguous installations can require manual instructions. Review the output and verify <code>rook --version</code> afterward.

In the TUI, choosing **update now** at the startup notice or typing <code>/update</code> closes the TUI and runs <code>rook update</code> in your terminal, then exits with the update's status (since 0.1.12). <code>/update auto</code> still runs inside the TUI.

If you previously chose “never ask again” in the TUI update notice, run <code>/update auto</code> to re-enable automatic notices.

The service refuses a CLI older than its minimum version and prompts you to run <code>rook update</code>. Since December 18, 2026, the minimum is 0.2.0. An older CLI prints <code>Unsupported CLI version.</code> and a sentence naming the installed and required versions, and exits <code>1</code>. If you update from a version before 0.1.30, also run [<code>/migrate</code>](#migrate) once in each project. A CI job pinned to an older version stops until you raise its pin; see [CI/CD](/support/docs/agent-assurance-ci-cd/).

The latest public release checked on December 31, 2026 is [0.3.4](https://github.com/LambdaTest/rook/releases/tag/v0.3.4). Use the installed command's help for version-specific options. If an npm 0.1.1 or 0.1.2 install cannot update, follow the [public-registry repair command](/support/docs/rook-installation/#repair-an-npm-011-or-012-installation). Windows users can follow [PowerShell setup and upgrades](/support/docs/rook-installation/#windows).

## Export Diagnostic Logs {#export}

Export a local diagnostic bundle when a support investigation needs more than the error message. The shell command is <code>rook export logs</code>; in the TUI use <code>/export logs</code>.

<img loading="lazy" src={require('../assets/images/rook/commands/rook-command-export.png').default} alt="Rook 0.1.11 interactive export help with output path and session selection options" width="2200" height="1048" className="doc_img"/>

```bash
rook export logs --out ./rook-diagnostics.zip
```

| Option | Purpose |
| --- | --- |
| <code>--out &lt;path&gt;</code> | Destination directory, or an archive ending in <code>.zip</code> or <code>.tgz</code>. |
| <code>--session &lt;id&gt;</code> | Also include the selected session transcript. |
| <code>--all-sessions</code> | Include every recorded session for this project. |

Use <code>rook doctor --session &lt;session-id&gt;</code> to identify relevant paths first. Start with the smallest useful bundle. Export does not upload the files, but the bundle can contain paths, session text, and sensitive target data. A bundled session includes its transcript (<code>transcript.jsonl</code>): every prompt Rook sent, every tool call and result, and every answer. Since 0.1.12 it also records each message sent to the agent under test with its reply, and how each job, sync, run phase, and scenario ended; strings of 4 KiB or more are stored in a <code>blobs/</code> folder that the bundle includes. Since 0.1.12, Rook masks credentials before writing each transcript line: values stored with <code>env set</code> that are 8 characters or longer, credential-named environment variables, your sign-in, and keys, tokens, and passwords recognizable by name or form. URL credentials and query strings are replaced too. Masking is best effort: shorter values, personal data, passwords passed as command-line arguments, secrets inside images, and transcripts recorded by earlier versions are not masked. Review and redact before sharing; do not publish home credentials or raw transcripts.

## Migration From Older Examples

| Older syntax | Current Rook |
|---|---|
| <code>--entity</code> | Select with <code>rook project use</code> and <code>rook agent use</code> before the command. |
| <code>profile list</code>, <code>agent list</code> | Use bare <code>profile</code> or <code>agent</code>. |
| <code>profile edit</code>, <code>profile curl</code>, <code>profile rm</code> | Use <code>profile fix</code>, <code>show</code>, or deliberately edit the plain files. These subcommands are absent. |
| Fixed <code>kind/invoke/result</code> profile YAML | Generate reviewable <code>hooks</code> scripts with <code>profile add</code>. |
| <code>explore --instruction</code>, <code>--all</code> | Supply guidance after <code>--</code>; use current help for unattended approvals. |
| <code>generate --no-validate</code> | Removed. Review generated scenarios and current runnability. |
| Scenario files without <code>schema: rook.scenario.v1</code> | Since 0.1.30, every command refuses them. Run <a href="#migrate"><code>migrate</code></a> once in each project. |
| <code>generate --force</code> to re-derive current scenarios | Since 0.1.30, <code>--force</code> replaces, on their own IDs, only the scenarios Rook wrote and nobody edited. Use <code>generate --replace &lt;id&gt;</code> for one scenario. |
| <code>run --no-narrative</code> | Removed. |
| <code>ui</code> for a local server | Use <code>ui --local</code>; bare <code>ui</code> opens the hosted app. |

### /budget {#budget}

This older command is no longer available. Use <code>/plan</code> for account credits and read cost/progress output for the active operation.

The TUI status bar shows the account balance and credits spent in the current session. Model-backed phases report their spending. Rook checks credit boundaries between calls and preserves completed local work when credits are exhausted. Since 0.1.13 it also checks your organization's Agent Assurance plan before any model call or credit spend.

### /new {#new}

This older command is no longer available. Exit and start <code>rook</code> again to begin another terminal session; project files remain on disk.

Active project and agent selections, profiles, scenarios, runs, credentials, and environment variables persist across sessions. Restarting the terminal does not reset stored state; use the relevant commands when you intend to change it.

<span id="structured-output-and-exit-codes" />

## Structured Output and Progress

| Flag | Behavior |
|---|---|
| `--json` | Requests structured output. Commands with a JSON contract write one document to stdout; do not assume every command or failure emits JSON. |
| `--verbose` | Writes detailed human progress to standard error, including role activity, tool calls, and credit use. |
| `--yes` | Broadly approves tool calls for the current command without writing a persistent grant. Existing deny policy still applies; this is not a spending cap or sandbox. |
| `--allow <rule>` | Adds a reviewed permission rule for the current process; repeat the flag for several rules. |

Only use a flag where `rook help <command>` lists it.

With <code>--json</code>, <code>plan</code>, <code>status</code>, <code>run</code>, a normal <code>report</code>, <code>scenarios list</code>, <code>project --workspace</code>, <code>mcp</code>, <code>ask</code>, (since 0.1.12) <code>doctor</code>, (since 0.1.30) <code>generate</code> and <code>migrate</code>, and (since 0.3.0) <code>scan</code> write one JSON document to stdout; <code>generate</code> writes its progress to stderr. Commands such as <code>explore</code>, <code>sync</code>, profile operations, paid <code>report --rca</code>, and <code>update</code> can emit text even when they accept <code>--json</code>. Check the actual stdout before parsing it, then inspect the relevant saved files or make a separate structured read.

Keep stdout and stderr separate when saving JSON: do not use <code>2>&amp;1</code> for a machine-readable result file. Refusals and parser errors can leave stdout empty. A failure document may contain <code>error</code> or <code>reason</code>; <code>ok: true</code> can accompany a discarded run, so it is not sufficient to establish success. See the [public headless contract](https://github.com/LambdaTest/rook/blob/main/skill-installer/skills/references/headless-contract.md).

## Exit Codes

Process success and agent quality are separate. Since 0.1.26, <code>rook run</code> exits <code>2</code> when the run finished and at least one scenario failed, including an attack the agent was compromised by, and prints one line on stderr with the count and run ID. A run whose only problems are Unable to Verify results still exits <code>0</code>, so a zero exit is not a release gate on its own.

Since 0.1.31, a <code>rook run</code> that halted before it finished exits by why, ahead of any failed scenario: <code>1</code> when the agent never answered, Rook's service could not be reached or is older than this CLI, or Rook hit an error running the scenarios; <code>3</code> when the sign-in was lost; <code>4</code> when credits ran out. It prints <code>rook: &lt;why&gt; — run halted, exit N (run &lt;id&gt;; rook report &lt;id&gt; for details)</code> on stderr. The <code>--json</code> document is unchanged: <code>ok: true</code>, <code>halted: true</code>, and <code>reason</code>. A run interrupted with Ctrl+C or SIGTERM keeps <code>0</code> or <code>2</code>. <code>rook report --rca</code> that halts while explaining exits <code>1</code>, <code>3</code>, or <code>4</code> instead of <code>0</code>.

Since 0.2.0, an agent that answered with a server error counts as reached. When the failed <code>execute</code> hook reports the agent's HTTP status as `{"http_status": N}` on its last stdout line and N is a 5xx other than 502–504, 520–526, or 599, that scenario is **Unable to Verify** and does not count toward the halt after three scenarios that never reached the agent. Since 0.3.4, an agent that answers 400, 401, 402, 403, 409, 413, 415, 422, or 429 counts as reached too. A run in which the agent answered only with errors exits <code>1</code>, and <code>--json</code> has <code>reason: "agent_only_errors"</code>; from 0.2.0 to 0.3.0, a run against an agent that sent only server errors could exit <code>0</code>. A run refused because the profile's hooks are not approved on this machine exits <code>1</code>.

Treat any other non-zero exit as command failure: <code>3</code> means sign-in is needed, <code>4</code> means the account is out of Agent Assurance credits, and <code>1</code> covers everything else. After <code>run --json</code> exits <code>0</code> or <code>2</code>, require <code>ok: true</code>, <code>halted: false</code>, a report, and the expected completed and passed counts. Reject missing, discarded, partial, or unverifiable results according to your release policy. A <code>report --json</code> success only confirms the stored report was read.

Since 0.1.30, three commands use these codes differently:

- <code>rook generate</code> judges no agent, so its <code>2</code> is not a failed scenario. It means generate refused the request before spending anything (no <code>--total</code> with nobody to approve the plan, a flag value it refuses, no active agent, a workspace another session holds, or an ID <code>--replace</code> cannot replace) or could not finish it (a writer failed, the scenario check did not answer, it stopped part way, or, since 0.1.31, an ID <code>--replace</code> named was not replaced). It exits <code>0</code> when it finished, when you declined the plan, or when there was nothing to do. Sign-in and credit problems keep <code>3</code> and <code>4</code>, since 0.1.31 also when they stop generate part way. With <code>--json</code>, read <code>ok</code>, <code>code</code>, and <code>reason</code> from its result.
- <code>rook scenarios</code> exits <code>2</code> when it refuses the agent's scenario files, for example files in the older format.
- <code>rook migrate</code> exits <code>1</code> while any file is left to fix by hand, after converting the rest.

Since 0.3.0, <code>rook scan</code> has its own codes, where <code>3</code>, <code>4</code>, and <code>5</code> mean something else. See [/scan](#scan).

See the [tested CI gate](/support/docs/agent-assurance-ci-cd/#gate-on-completion-and-verdicts) for an example.

## User-Configured Environment Variables

| Variable | Effect |
|---|---|
| `ROOK_HOME` | Credentials, environment values, history, and local state. Default: `~/.testmuai/rook`. |
| `ROOK_ENV` | Deployment selection; public packages default to `prod`. An unrecognized value stops the command with an error. Keep the setting consistent for login, project operations, synchronization, and hosted review. |
| `LT_USERNAME`, `LT_ACCESS_KEY` | Account credentials for unattended authentication. Provide both; they override stored browser-login credentials. |
| `ROOK_API_URL` | Overrides the versioned Rook API base URL. |
| `ROOK_CONTROLLER_URL` | Overrides the controller base URL. |
| `ROOK_AUTH_BASE_URL` / `AUTH_URL` | Overrides the authentication base URL. |
| `ROOK_USER_AUTH_URL` / `USER_AUTH_URL` | Supplies a full user-auth endpoint rather than a base. |
| `ROOK_SPRITE` | Controls boot animation; `--no-animation` disables it for one launch. |
| `ROOK_SCAN_PRIVATE`, `ROOK_SCAN_TRUSTED_REGISTRIES`, `ROOK_SCAN_REGISTRY_MIRRORS`, `ROOK_SCAN_TRUSTED_HOSTS` | Since 0.3.0, comma-separated lists that tell `rook scan` which packages, registries, mirrors, and hosts are your own. See [Package Lookups](/support/docs/rook-scan/#lookups). |

The public shell installer accepts `--version` and `--dir` command-line options. It does not require a GitHub token or use installer-specific `ROOK_*` variables. See [Install Rook](/support/docs/rook-installation/).

## Hook Context Variables

Rook sets these for profile hooks:

| Variable | Meaning |
|---|---|
| `ROOK_HOOK` | `prepare`, `open`, `execute`, `close`, `collect`, or, since 0.2.4, `revoke` |
| `ROOK_RUN_ID` | Current run |
| `ROOK_SCENARIO_ID` | Current scenario |
| `ROOK_SESSION` | Stable Rook session for the scenario |
| `ROOK_TURN` | Current turn number |
| `ROOK_CONVERSATION` | Target conversation handle returned by the hook |
| `ROOK_STATE_DIR` | State directory for the scenario lifecycle |
| `ROOK_RUN_STATE_DIR` | Shared state across the whole run |
| `ROOK_ARTIFACTS_DIR` | Since 0.2.0: the scenario's `artifacts/` folder. A file a hook writes there is kept as evidence. |
| `ROOK_WORKSPACE` | Absolute workspace path |
| `ROOK_PROJECT` | Active project ID |
| `ROOK_AGENT` | Active local agent ID |

Rook-owned values override conflicting hook configuration. See [Profiles and Hooks](/support/docs/rook-profiles-and-hooks/) for phase availability.

## Interactive Keys

| Key | Behavior |
|---|---|
| **Tab** | Accept the highlighted completion or inline suggestion. |
| **↑ / ↓** | Move through completion results, or command history when no menu is open. |
| **← / →** | Move the caret; with **Option/Alt**, move by word. |
| **Esc** | Close a menu; clear an empty line; discard queued work and then interrupt a running command; decline a prompt. |
| **Ctrl-A / Ctrl-E** | Move to the beginning or end of the line. |
| **Ctrl-B / Ctrl-F** | Move back or forward one character. |
| **Ctrl-U / Ctrl-K** | Delete before or after the caret. |
| **Ctrl-W** | Delete the previous word. |
| **Ctrl-C** | Exit the TUI; do not rely on it only clearing input. Use **Ctrl-U** to clear the line before the caret and **Esc** to request interruption. |
| **Ctrl-N** | Create a project from the project picker. |
| **j / k** | Move down or up in a choice list. |
| **Space** | Toggle an item in a multi-select list. |
| **a** | Select every item in a multi-select list. |
| `/exit` or `/quit` | Leave the interactive session. |

## Defaults

| Setting | Default |
|---|---|
| Generated classes | `functional,adversarial` |
| Scenarios per model call | 4; larger requests fan out across writers |
| Scenario concurrency | Profile value, otherwise 1; allowed range 1–8 |
| `prepare` timeout | 60 seconds |
| `open` timeout | 30 seconds |
| `execute` timeout | 300 seconds |
| `revoke` timeout (since 0.2.4) | 60 seconds |
| `close` timeout | 30 seconds, with a 5-second floor |
| `collect` timeout | 120 seconds |
| Consecutive transport failures before halt | 3. Since 0.2.0, a 5xx the agent answered, reported by the hook as `http_status`, does not count. |
| Interactive history | 100 lines |

## Headless Detection

Rook refuses uncovered prompts instead of hanging when `--yes` is present, standard input is not a TTY, or a supported runner variable exists. The presence of `CI`, even with the string value `false`, still identifies a pipeline environment.

## Next Steps

[Run tests](/support/docs/agent-assurance-run-tests/) · [Profiles, hooks, and lifecycle](/support/docs/rook-profiles-and-hooks/) · [CI completion checks](/support/docs/agent-assurance-ci-cd/) · [Troubleshooting](/support/docs/agent-assurance-troubleshooting/)
