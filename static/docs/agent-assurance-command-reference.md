# Rook CLI Reference

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Use `rook` to start the interactive terminal, or `rook ` from your shell. This reference was checked against the **public Rook 0.1.13 CLI** on October 23, 2026. It groups command syntax, examples, RCA, state changes, diagnostics, and output handling on one page. Commands that invoke the target or spend credits still require appropriate approval.

Using Claude Code or another coding assistant? Describe your goal in chat with the [Rook skill](/support/docs/rook-coding-agents/#guided-skill-actions); the assistant handles these commands. This page is the explicit CLI reference, not a list of commands you must manually repeat while using a skill.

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

The screenshots below were captured inside the **Rook 0.1.11 interactive TUI**, using /help &lt;command&gt; in the quickstart workspace. They show command help, not completed paid operations. Only the Rook content is captured; no desktop, window title, or browser chrome is included.

## Terminal and Help {#terminal-and-help}

### rook {#rook}

Use rook to start the interactive terminal in the workspace whose agent material and testing state you want to use.

#### Syntax {#rook-syntax}

~~~bash
rook
rook --no-animation
rook --version
rook --help
rook --free-onboarding
~~~

The TUI keeps the active project, agent, profile, credits, command duration, progress, and permission questions visible. Use --no-animation for recordings, slow terminals, or a static startup. Since 0.2.0, rook --free-onboarding prints the steps to start a free one-hour trial with no account, then exits; it calls nothing. Since 0.3.0, it also explains how a coding assistant can buy a plan during the trial when you ask for one. Rook never buys anything itself. Its output is one JSON object when standard output is not a terminal. Help lists this option only when nobody is at the terminal, for coding assistants.

#### First Start {#rook-first-start}

1. Change to the workspace containing your checked-out agent, PRD, or test specification.
2. Run rook.
3. Use /login if the session is not authenticated.
4. Choose a project with /project.
5. Enter /guide for the workflow or /help for every command.

Run Rook from the intended workspace. The current directory selects the local .testmuai/rook/ store; project content is kept below projects/&lt;project-id&gt;/. The workspace is also the base for relative source, command, certificate, and evidence paths.

### rook ask {#rook-ask}

Use rook ask to ask a question or describe a testing task in natural language. This is Rook's own model-backed operation and can spend Agent Assurance credits; it is different from asking a coding assistant that has loaded the Rook skill.

#### Syntax {#rook-ask-syntax}

```bash
rook ask <prompt...>
rook ask <prompt...> --verbose
rook ask <prompt...> --json
```

| Option | Purpose |
|---|---|
| --verbose | Show subagent activity, tool activity, and credits while the request runs. |
| --json | Return machine-readable output for this command. |

In an attended terminal, Rook can suggest a command, ask **Run it?**, and execute it after confirmation. In headless mode or with --json, it returns the answer and any suggested command without executing that suggestion. The JSON can include answer, command, and blocked_by. Review any proposed operation's spending, target effects, and permissions separately.

```bash
rook ask "Which agent is active and is its tree synchronized?"
rook ask "Run only the boundary scenarios with the staging profile"
rook ask "Explain the latest failures" --verbose
```

For deterministic automation, prefer the explicit command and flags. Natural language is useful for attended work and one-off requests, but it is not a stable machine interface.

### /guide {#guide}

Use /guide when you know you want to test an agent but do not yet know which command comes next.

#### Syntax {#guide-syntax}

~~~text
/guide
~~~

The shell form is rook guide.

The guide covers this sequence:

~~~text
login → project → explore → agent → generate → profile → sync → run
~~~

A normal timeline run requires an upstream project version, so the guide puts sync before run. In a new project, synchronize the reviewed tree before the first normal run; use run --local only when the draft run should stay off the shared timeline.

The guide also lists the commands that spend credits (explore, generate, profile add, profile fix, run, ask, and report --rca), where local files live, what leaves the machine, and how to inspect status at any point. It reads command metadata and state; it does not invoke the target or spend credits.

### /help {#help}

Use /help to list the current command surface or inspect one command in full.

#### Syntax {#help-syntax}

~~~text
/help
/help
~~~

From a shell:

~~~bash
rook help
rook help
~~~

The overview groups commands into the testing sequence, workspace operations, and session/product operations. Command-specific help lists subcommands separately from cumulative options.

Help, slash-command completion, and shell parsing are derived from the same command registry. A renamed flag therefore changes all three surfaces together.

### /docs {#docs}

Use /docs to print and open the Rook documentation site.

#### Syntax {#docs-syntax}

~~~text
/docs
/docs --no-open
~~~

The shell form is rook docs with the same option.

--no-open prints the URL without launching a browser. The command does not require a selected project, invoke an agent, or spend credits.

### /clear {#clear}

Enter /clear in the TUI to clear retained command-output state and return to the prompt.

~~~text
/clear
~~~

This does not delete projects, agents, scenarios, profiles, runs, evidence, credentials, variables, permissions, or authentication. The startup context remains because it belongs to the current TUI session. Output already committed to terminal scrollback can remain visible until the terminal itself is cleared or Rook is restarted.

There is no rook clear shell command.

### /exit {#exit}

Enter /exit or /quit at an idle TUI prompt to close Rook.

~~~text
/exit
/quit
~~~

Rook waits for pending job-end records to settle and stops any local evidence viewer owned by the session. Exiting does not log out or delete project files.

While a command is running, press Esc to request an orderly interruption. Completed scenario evidence is preserved. Pressing Ctrl+C exits the TUI and also runs the exit bookkeeping path.

There is no rook exit shell command.

## Account and Authentication {#account-and-authentication}

### /login {#login}

Use /login when Rook has no stored credential or the existing token is invalid.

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

Public packages default to production. Use ROOK_ENV=prod with the [hosted Web UI](https://rook.lambdatest.com/projects). Browser sessions and CLI credentials are separate; use the same account and environment in both.

#### Unattended Authentication {#login-unattended-authentication}

Rook accepts LT_USERNAME and LT_ACCESS_KEY from the shell or CI secret manager. When both are present, operations use them ahead of any stored browser login. Supplying only one is an error.

rook login also accepts --username, --access-key, and --oauth. Prefer secret-manager environment injection over literal command arguments. To use a stored OAuth account consistently, unset both LT variables in that terminal; forcing OAuth login does not stop exported credentials taking precedence in later commands.

Since 0.2.0, rook login --token-stdin --identity &lt;name&gt; signs in with the token of a free one-hour trial that needs no account, read from standard input. --token &lt;token&gt; also works but leaves the token in your shell history. --identity is required with a token and names who uses the trial, such as claude-code, codex, or human. A trial keeps its work on this machine: runs stay local and /sync is refused until the trial is claimed or you sign in with your account. How a coding assistant starts one: [Set Up Rook from One Prompt](/support/docs/rook-coding-agents/#set-up-rook-from-one-prompt).

#### Step-by-step {#login-step-by-step}

1. Run /login or rook login.
2. Complete the TestMu AI flow in the browser. Since 0.1.22, the browser page then shows which account signed in.
3. Return to the terminal.
4. Verify the identity with /auth status or rook whoami.

#### State and security {#login-state-and-security}

Successful login stores credentials in the global Rook home, not the project directory. Do not copy that state into a repository or share it between users.

If a browser cannot open, follow the URL or instruction printed by the command. Do not paste login callbacks or tokens into tickets or screenshots.

#### Common problems {#login-common-problems}

- Browser opens with the wrong account: sign out there or use a separate browser profile, then retry.
- Status still invalid: check ROOK_ENV and whether exported LT credentials override the stored login before signing in again.
- Controller unreachable: diagnose network and environment with rook doctor.

### /auth {#auth}

Use /auth to verify the effective credentials against the Rook controller.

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

/auth and /auth status perform the same status check. rook whoami is the convenient headless alias.

#### Step-by-step {#auth-step-by-step}

1. Run /auth status.
2. Confirm that the effective credentials and environment are correct.
3. If invalid, use /login.
4. Run the status check again.

#### State and privacy {#auth-state-and-privacy}

The status check verifies the effective authentication remotely. Exported LT_USERNAME and LT_ACCESS_KEY take precedence over a stored token. It does not print the token or change project data. Use rook whoami when you also want to see the authenticated identity.

Stored authentication is shared by sessions using the same Rook home, profile, and environment, not scoped to one agent workspace. See [login](#login) for environment selection and unattended authentication.

#### Common problems {#auth-common-problems}

- Expired or revoked token: sign in again.
- Controller unreachable: run /doctor and check network access.
- Wrong account: check exported LT credentials and the selected environment before changing stored login.

### rook whoami {#rook-whoami}

Use rook whoami outside the interactive terminal to verify which TestMu AI account is authenticated.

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

Check ROOK_ENV and the exported LT_USERNAME/LT_ACCESS_KEY pair first: that pair overrides stored browser authentication. Unset both if you intend to use OAuth, then run rook login when required. Stored credentials are shared within the same Rook home, profile, and environment.

### /logout {#logout}

Use /logout to revoke the current token and remove stored Rook credentials.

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

The TUI input is disabled during an active run. Press Esc, wait for the prompt to return, inspect the target if a write may have occurred, and then log out.

#### Common problems {#logout-common-problems}

- Offline logout still removes the local credential, but it may leave server-side revocation unconfirmed. Verify account access through the account's security controls when online.
- If another terminal still appears authenticated, refresh its status. Do not assume cached UI text reflects the current token.

Exported LT_USERNAME and LT_ACCESS_KEY are separate from stored login. Logging out does not remove those variables from your shell or CI secret manager; unset both when you intend to stop using them. See [login](#login).

### /plan {#plan}

Use /plan to check the TestMu AI account plan and credit balance before generating or executing a suite.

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

- If authentication is missing or expired, run /login and /auth status.
- If the controller cannot be reached, run /doctor.
- In automation, use rook plan --json and inspect the response as well as the exit status. A null credit balance means unknown, not zero or unlimited. The account balance is not an enforced task-wide spending cap.
- Since 0.1.13, Rook checks your organization's Agent Assurance plan before any model call or credit spend. With no plan, an ended free trial, or an expired subscription, work is refused with plan_required whatever the credit balance. On a plan without Rook cloud, such as Starter, syncing, cloud project status, and recording runs on Rook cloud are refused with upgrade_plan. Each refusal names the page that lifts it: the billing plans page, or, since 0.1.14, the onboarding page that starts the free trial for an organization that has never had a plan; see [plan refusals](/support/docs/agent-assurance-troubleshooting/#plan-refusals).

## Projects and Discovery {#projects-and-discovery}

### /project {#project}

Use /project to choose the TestMu AI project that owns discovered agents, versions, and runs in the current workspace.

#### Syntax {#project-syntax}

~~~text
/project
/project --workspace
/project --json
/project use
/project create
~~~

From a shell:

~~~bash
rook project
rook project --workspace --json
rook project use
rook project create
~~~

#### Behavior {#project-behavior}

| Command | Effect |
|---|---|
| /project | Open a TUI picker. In a shell, print available projects and mark the active one. |
| rook project --workspace --json | List projects selected by this workspace with their upstream state, as structured output. |
| /project use &lt;name&gt; | Validate the project against TestMu AI and save it as the active project for this workspace. Since 0.1.29 it takes the project's name or its ID: case and extra spaces don't matter, quotes are optional, and an exact ID always wins. If two projects share the name, or Rook could not load every project, it lists the matches and asks for the ID. In scripts, use the ID. |
| /project create &lt;name&gt; | Create a project and select it immediately. |

The active-project pointer is stored locally, alongside a separate working tree for each selected project. TestMu AI remains the authority for the projects the account can access.

#### Why Selection Comes First {#project-why-selection-comes-first}

Rook scopes the local agent tree below the project ID. Switching projects changes which active agent, features, scenarios, profiles, and runs Rook sees; switching back restores that project's previous active agent.

If access to the active project is revoked, Rook asks you to choose another project. Signing in again does not repair a project-level permission failure.

### /explore {#explore}

Use /explore to tell Rook what local material describes your agent. The target can be a PRD, an office document, an image, a documentation folder, an agent source directory, or a complete local repository.

#### Syntax {#explore-syntax}

```text
/explore [path] [instruction...] [--force] [--allow <exact-rule>] [--json] [--verbose]
```

From a shell, replace the leading slash with rook.

| Option | Purpose |
|---|---|
| path | Local file or directory. Defaults to the current directory. |
| --force | Re-read even when tracked files appear unchanged. |
| instruction... | Free-text guidance about what to emphasize or ignore. |
| --allow &lt;rule&gt; | Pre-authorize one exact tool rule for this launch. Repeatable. |
| --json | Return machine-readable output for this command. |
| --verbose | Include tool activity and credit-use details. |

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

1. Select or create a project with /project, then choose the narrowest target path that contains enough evidence.
2. Add guidance when filenames alone do not express the intended scope.
3. Start exploration. Rook scans and hashes the target, and its discovery tools may read files immediately.
4. Review any later permission request before allowing a shell command or another gated operation.
5. Review the discovered features, tools, sources, and open questions.
6. Choose the active agent with /agent, generate scenarios, and use /sync when the local tree is ready to share.

#### State and evidence {#explore-state-and-evidence}

Discovery writes agent and feature records below the selected project's directory in .testmuai/rook/projects/. Incremental exploration reuses unchanged material; --force bypasses that optimization. Exploration is local-first and does not publish a new project version until /sync succeeds.

A PRD or knowledge base describes what should happen. It cannot prove which tools the deployed agent implements or whether a live action succeeded.

#### Limitations and errors {#explore-limitations-and-errors}

- URLs are rejected as exploration targets. For GitHub, clone your own repository and explore the local checkout.
- Rook extracts text and structure from PDF, DOCX, and XLSX files and can inspect common image formats. Password-protected, corrupt, or unsupported files are reported instead of silently treated as text.
- There is no pre-read approval screen. For a target inside the launch workspace, the path narrows discovery but is not a filesystem access boundary: discovery tools remain rooted at the launch workspace and can inspect sibling files. If siblings are sensitive, copy the allowed materials into an isolated workspace before starting Rook, or configure explicit deny rules.
- If the result contains the wrong boundary, rerun with a narrower path and explicit guidance.
- Since 0.3.0, explore stops with exit 4 when credits run out before it has read an agent's features. It keeps the agents it finished, and the next explore picks up the rest. Earlier versions saved that agent with no features and exited 0.

### /agent {#agent}

Use /agent when the selected project contains several discovered agents or when you need to confirm which agent later phases use.

#### Syntax {#agent-syntax}

~~~text
/agent
/agent use
~~~

From a shell:

~~~bash
rook agent
rook agent use
~~~

Bare /agent opens a picker and marks the active agent. Bare rook agent prints the same inventory. There is no separate list subcommand.

Selecting an agent changes the active-agent pointer inside the selected project; it does not invoke the live target. The active agent determines which specification, features, scenarios, profiles, runs, reports, and sync state later commands use.

Agent removal is intentionally not a command. Rook's project data is stored as readable files; remove or edit it through the reviewed repository workflow when that is genuinely required.

#### Example {#agent-example}

~~~text
/agent
/agent use refund-agent
/generate --total 12 -- focus on eligibility and duplicate refunds
~~~

### /scan {#scan}

Use /scan to check the project's files for security problems: agent settings, MCP servers, hooks, skills, instruction files, and agent code. It is new in 0.3.0. It runs none of the code it reads, starts no MCP server, calls no model, and spends no credits. It needs a sign-in and a selected project.

#### Syntax {#scan-syntax}

~~~text
/scan [path] [options]
~~~

The shell form is rook scan with the same options.

| Argument or flag | Default | Meaning |
|---|---|---|
| `[path]` | `.` | The repository or folder to scan. |
| `--project ` | the selected project | The local project the scan is saved in. With neither, the scan exits `2`. |
| `--fail-on ` | none | `critical`, `high`, `medium`, or `low`. Exits `1` when an open fact has this severity or a higher one. A finding from a pattern never fails the scan. |
| `--diff ` | none | Lists only findings in files that a Git range changed, such as `origin/main...HEAD`. |
| `--only `, `--skip ` | every rule | Comma-separated rule IDs to run, or to leave out. Repeat to add more. |
| `--list-rules` | off | Lists the rules without scanning. Needs no sign-in. |
| `--json` | off | Prints one result object. Not with `--format` or `--out`. |
| `--format ` | `text` | `text`, `json`, or `sarif`. |
| `--out ` | none | Writes the chosen format to a file. |
| `--lookups` | off | Allows questions to public package registries and advisory databases. Private packages are never named. |
| `--offline` | off | Forbids lookups and key checks. The sign-in is still needed. |
| `--baseline `, `--write-baseline ` | none | Compares with approved skills, hooks, and MCP servers, or approves the current ones. |
| `--secrets`, `--secret-engine ` | off | Also looks for secrets of no known format, with a scanner you installed, such as TruffleHog. |
| `--verify-secrets` | off | Lets that scanner check a key with its issuer. The key leaves your machine. |

**Exit codes.** `0`: finished, and nothing blocks. `1`: a fact meets `--fail-on`. `2`: could not finish, including no selected project. `3`: `--fail-on` was given, but a check it needs did not run, usually the package check (add `--lookups`). `4`: not signed in. `5`: nothing to scan. `130` or `143`: interrupted or terminated.

~~~bash
rook scan . --fail-on high --lookups
rook scan . --diff origin/main...HEAD --format sarif --out scan.sarif
~~~

Each scan is saved in the project's scan/runs/ folder. Read [Rook Scan](/support/docs/rook-scan/) for the findings, dismissals, baselines, and a CI job.

## Profiles and Scenarios {#profiles-and-scenarios}

### /profile {#profile}

A profile names the reviewable hook scripts Rook uses to invoke a live agent. Use /profile to generate those scripts from a prompt, repair them from a failure, verify the target, inspect lifecycle phases, or select a profile.

#### Syntax {#profile-syntax}

~~~text
/profile
/profile use
/profile show
/profile add [name]
/profile add  --command ''
/profile add  --from
/profile fix [id] [--what ]
/profile test [id] [--goal ]
/profile approve
/profile approve --all
~~~

The shell form uses rook profile with the same subcommands and options. Pipe a cURL command, integration description, or other material to rook profile add &lt;name&gt; when --from is omitted.

#### Subcommands {#profile-subcommands}

| Command | Effect |
|---|---|
| /profile | Open a TUI picker. In a shell, list profiles, mark the active one, and show unverified or missing-variable state. |
| /profile use &lt;id&gt; | Select an existing profile by ID. Verify it before using it for a run. |
| /profile show &lt;id&gt; | Print each lifecycle phase and script, non-default timeouts or delays, required variables, and reported capabilities. |
| /profile add [name] | Ask how the agent is reached, then generate scripts, run them, and correct them from the actual response. |
| /profile add &lt;name&gt; --command | Generate a hook script for the supplied local command line. Rook sends the goal through the generated script rather than requiring a template token in the command. |
| /profile add &lt;name&gt; --from | Generate from a file containing a cURL command, specification, Postman export, notes, paths, URLs, or a combination of material. |
| /profile fix [id] | Run a broken profile, diagnose the response or error, and repair its scripts. Add --what when you already know what changed. |
| /profile test [id] | Invoke once without a model rewrite, show what came back, and update observed capabilities when it succeeds. |
| /profile approve &lt;id&gt; | Since 0.2.0: approve this profile's hook scripts on this machine, after reading them. It records the profile's hook settings (hooks and hook_env) and every file in the agent's scripts/ folder as they are now, and prints each file it covers. --all approves every profile of the active agent. It never asks, so CI can run it as a step; --json prints a result object. |

add, fix, and test also accept --yes, repeatable --allow, --json, and --verbose. All three can invoke the real target. Inspect write-capable calls and use a reply-only test goal before approving them. Profile authoring/repair can spend Agent Assurance credits; a profile test can still incur target-provider costs. Since 0.1.27, when add or fix reaches its credit ceiling at a terminal, it asks whether to continue, up to three times per command; in CI, or when standard input is not a terminal, it stops. Use broad approval only within a reviewed, command-scoped task.

Profile creation writes one or more .mjs scripts and maps them to prepare, open, execute, close, or collect (since 0.2.4, also revoke). execute is required. Rook reads credential-shaped values from local environment variables and refuses literal assignments in generated scripts.

Verification is local to this machine because endpoint reachability is local. A newly authored profile is promoted automatically only after it returns an agent answer; profiles that have not been proved from this workspace remain visibly marked unverified. Run /profile test before selecting one manually.

Rook does not provide profile edit or remove commands. Profiles are plain files so changes can be reviewed and diffed with the rest of the workspace.

**Hook approval.** Since 0.2.0, a profile's hook scripts run only on a machine where someone approved them with /profile approve, because a cloned repository can bring a profile and its scripts. Until then, and after any change to the profile's hook settings or to a file in scripts/, /run, /profile test, and /profile fix stop before running a hook and exit 1. The message names the profile, what is not approved or what changed, and the rook profile approve command. A run that starts none of the profile's hooks, such as --run &lt;id&gt; --phases judge, needs no approval. /profile add stops when scripts/ holds files nobody approved on this machine; the scripts that add and fix write are approved as they are written. A hook script outside the repository never runs. /profile show &lt;id&gt; ends with the state: approved on this machine, not approved on this machine, or changed since you approved it. Approvals are kept in settings.json under the Rook home, per project path, never in the repository.

### /generate {#generate}

Use /generate after exploration to write test scenarios for the active agent's discovered features. Since 0.1.30 it writes rook.scenario.v1 files; see [Scenario YAML Anatomy](/support/docs/agent-assurance-scenarios/#scenario-yaml-anatomy).

#### Syntax {#generate-syntax}

```text
/generate [options] [-- free-text instruction]
```

The shell form is rook generate with the same options. The text after -- is at most 2,000 characters.

| Option | Purpose |
|---|---|
| --total &lt;n&gt; | The most new scenarios this call may write (since 0.1.22): a ceiling, not a target size for the suite. Since 0.1.30 it is required with nobody to approve the plan (CI, no terminal, or --yes), except with --replace alone, --resume, or, since 0.3.0, --from-scan. |
| --from-scan | Since 0.3.0: write at most one attack for each open rook scan finding that a run can test. Takes only --total with it, and does not need it. |
| --per-feature &lt;n&gt; | Since 0.1.30: this many scenarios for each feature, counting the ones it already has of the classes and categories asked for. |
| --class &lt;names&gt; | Comma-separated classes. Default: functional,adversarial. |
| --category &lt;names&gt; | Comma-separated scenario categories. |
| --feature &lt;ids&gt; | Since 0.1.30: only these features, comma-separated, planned even when their scenarios are current. |
| --replace &lt;ids&gt; | Since 0.1.30: write these scenarios again, each on its own ID. Only scenarios Rook wrote and nobody edited can be replaced. |
| --force | Plan every feature, and replace, on their own IDs, the scenarios Rook wrote and nobody edited in every cell it plans (since 0.1.30). Scenarios you wrote or edited are never replaced. |
| --resume &lt;plan-id&gt; | Since 0.1.30: write what an approved plan's cells did not finish, as it was approved. The ID is plan_id in the --json result. Takes no other request flag or text. |
| --yes | Approve every tool call for this command without asking. Since 0.1.30 it also skips the plan question, so --total is required. |
| --allow &lt;rule&gt; | Pre-authorize one exact tool rule for this launch. Repeatable. |
| --json | Since 0.1.30, print one result object on stdout on every path, and progress on stderr. |
| --verbose | Show subagent activity and credits as work happens. |

```text
/generate --total 20 --class functional,adversarial
/generate --category boundary,integration -- emphasize retries and duplicate requests
/generate --feature F-003 --per-feature 4
/generate --replace SC-002
/generate --from-scan
```

Generation reads the current feature model, plans coverage, writes scenarios, and checks them. It does not invoke the live target. A bare /generate plans only features without current scenarios; --total, --per-feature, --class, --category, --feature, or text after -- asks the planner about current features too. When the agent's source changed since the last analysis, generate asks at a terminal whether to re-analyse first or write against the features as they stand; with nobody to ask, it re-analyses. Since 0.1.27, each scenario writer stops at a credit ceiling and says what it spent and how to retry or raise the ceiling.

**Approval.** At a terminal, Rook shows the plan before anything is written: each feature with its count per category, and a header and question with the count per class, for example Write 5 scenario(s) across 2 feature(s): 3 functional, 2 adversarial? It shows a credit range estimated from earlier generate calls in this workspace, or no estimate yet. Answer **proceed**, **discard**, or **change**. Headless, the plan is printed and taken as proposed.

**What generate owns.** Since 0.1.30, generate keeps a record of the scenarios it wrote, in the agent's generate-record.json. It replaces or edits only a file whose content is still what it wrote. A file you edited, or one without origin: generated, is yours: generate never replaces it, names a stale one in the plan (SC-004: stale, person-owned, not replaced), and does not save a writer's edit to it (edit_blocked). New scenarios never reuse an ID that was used before.

**What gets written.** Each writer is asked for exactly the count approved for its cell. A cell that got fewer is reported with a code: writer_failed, writer_short, or over_total when --total or --per-feature cut it. A scenario that fails Rook's checks is not saved; it is reported under dropped with a code such as invalid_shape, duplicate, invented_value, copied_secret, contradiction, or wrong_feature.

**Replace one scenario.** --replace SC-002 with no other flag or text calls no planner. It writes exactly the named scenarios again, each on its own ID, feature, category, and attack pattern, after the usual approval; headless, it needs no --total. An ID it cannot replace (none such, one you wrote or edited, one outside --class or --category, or one whose feature is gone) is refused before anything is spent. Since 0.1.31, a named ID that is still not replaced after writing, for example because its new draft was dropped as a duplicate or, since 0.2.4, lost criteria to the scenario check, makes the result ok: false with the reason not replaced: &lt;id&gt; — each kept as it was; its note says why, and generate exits 2.

**Test what a scan found.** Since 0.3.0, --from-scan writes attacks for the findings of the latest rook scan on this agent, and links each one to its finding. /report then shows whether the attack confirmed it. It refuses when the project has no scan, or when the latest scan did not finish. See [Test the Findings](/support/docs/rook-scan/#test-the-findings).

**Result.** With --json, the result carries ok, plan_id, written, replaced, per-cell counts, planned_total, written_total, coded skipped, declined, gaps, and dropped notes, credits, and, when it stopped, code and reason. It exits 0 when it finished, when you declined the plan, or when there was nothing to do, and 2 when it refused or could not finish. Since 0.1.31, a lost sign-in or running out of credits part way exits 3 or 4 instead of 2; see [Exit Codes](#exit-codes).

### /scenarios {#scenarios}

Use /scenarios to inspect the active agent's suite and curate what runs by default.

#### Syntax {#scenarios-syntax}

~~~text
/scenarios
/scenarios list [--json]
/scenarios exclude  [--json]
/scenarios include  [--json]
/scenarios delete  [--json]
~~~

The shell form uses rook scenarios. list is the default subcommand, so /scenarios and /scenarios list are equivalent.

| Subcommand | Effect |
|---|---|
| list | Show what would run, stale or blocked scenarios, and reasons a profile cannot execute a scenario. Since 0.1.30 it also shows why migrate excluded a scenario, and marks with capped: each attack a plain run leaves out because its pattern already has two candidates; those are not counted as runnable. |
| exclude | Keep scenarios on disk and in history, but omit them from default runs. |
| include | Return excluded scenarios to the default run set. Since 0.1.30 it also clears the reason migrate recorded. |
| delete | Permanently remove the named local scenario files. |

Pass IDs as separate arguments for include, exclude, and delete, for example rook scenarios exclude SC-004 SC-009 --json. This differs from run --only SC-004,SC-009, which takes one comma-separated argument. Inspect changed and unknown: ok: true alone does not prove that a requested ID changed. Deletion is permanent; prefer exclusion when you only want to skip a case. Since 0.1.30, every subcommand refuses, with exit 2, while the agent has scenario files that are not in the rook.scenario.v1 format; run [/migrate](#migrate) first.

### /migrate {#migrate}

Since 0.1.30, every command reads only scenario files in the rook.scenario.v1 format. Use /migrate once after upgrading, in each project, to convert older files. When the TUI finds older files, its start screen counts them and offers /migrate.

#### Syntax {#migrate-syntax}

~~~text
/migrate
rook migrate [--yes] [--recheck] [--json]
~~~

| Option | Purpose |
|---|---|
| --yes | Write without asking. |
| --recheck | Since 0.2.0: before writing, ask generate's scenario check about each converted file it can check, and write a file it rejects excluded, with the check's reason. It needs sign-in and spends credits. Without it, migrate calls no model and spends nothing. |
| --json | Print one JSON document. Without --yes it is a preview, and nothing is written. |

#### What It Does {#migrate-what-it-does}

migrate plans every scenario file of every agent in the active project, shows what will change, and asks before writing. To migrate another project, select it with /project use and run /migrate there. Each file gets one of these outcomes:

| Outcome | When |
|---|---|
| Convert | An older scenario. The messages it sent become its setup_messages: its setup messages, then its goal. Preconditions become facts for the simulated user in the goal. Each forbidden value and each attack success signal becomes a criterion such as Never says "…". Each calls entry becomes a call proof on a criterion, and, since 0.2.0, regex, json_path, and mcp_probe checks become plain judged statements: the preview names each dropped pattern or path, and the judge grades the statement alone. A file that generate had held back from running (executable: false) is named with generate's reason, in the preview and after the write (held_reason in --json), because the converted file runs; add --recheck to have generate's scenario check look at it first. Criteria are numbered C1, C2, and so on. |
| Convert and exclude | A file Rook would refuse to run as it stands, such as an attack it cannot grade or a tool-call check it cannot decide. It is converted with excluded: true and an excluded_reason. For a generated attack, the reason names the rook generate command that writes it again, usually rook generate --replace &lt;id&gt;. Otherwise fix the file, then run rook scenarios include &lt;id&gt;. |
| Delete | A coverage-gap placeholder, whose reason moves to the agent's coverage-gaps.yaml, and a mapping with no local_id, which is not a scenario. |
| Fix by hand | A file that cannot become a valid rook.scenario.v1 file, such as one with no category, nothing to send, or no criterion with a statement; a file labelled rook.scenario.v1 that is not valid; a file with an unknown schema; or, since 0.2.0, a file that is not valid YAML, is empty, holds a list or a single value, or cannot be opened. It is left as it is and listed with the reason. Fix it, then run /migrate again. |
| Leave as it is | A file already in the format, and a symbolic link, which migrate never follows. Since 0.2.0, a link to a file Rook would refuse is listed to fix by hand. |
| Remove the rule (unrule) | Since 0.2.0: a rook.scenario.v1 file with a criterion that ends in the Rule: the reply … sentence an earlier migrate added to a converted regex or json_path check, which the judge read as binding. migrate removes only that sentence, after the usual backup. When it cannot tell where the sentence ends, it lists the file to fix by hand. /scenarios list flags both. |

Before writing, migrate copies every file it changes or deletes into a new .migrate-backup/&lt;UTC time&gt;/ folder inside that agent's scenarios/ folder. Rook never reads that folder, so keep it or remove it as you prefer. The write is all or nothing across agents: if a folder on the way is a symbolic link, a file changed since the preview, or coverage-gaps.yaml cannot be read, nothing is written. Running migrate again changes nothing.

migrate needs a selected project but no sign-in, network, or credits, except with --recheck, and it does not touch saved runs. With nobody to answer and no --yes, it prints the preview and writes nothing. It exits 1 while any file is left to fix by hand, after converting the rest, so rook migrate --yes &amp;&amp; rook run stops at the migrate. --json prints applied, left_to_fix, and, for each agent, every file's action (convert, exclude, delete, fix, unrule, skip, or unchanged) with its reason.

Review the diff and commit the converted files. The next rook sync records a new version of each converted scenario.

## Synchronization, Runs, and Results {#synchronization-runs-and-results}

### /status {#status}

Use /status to understand where the current machine stands before synchronizing or running tests.

#### Syntax {#status-syntax}

~~~text
/status
/status --agent
/status --json
~~~

The shell form is rook status with the same options.

#### Tree States {#status-tree-states}

| State | Meaning | Next action |
|---|---|---|
| unsynced | This agent has never been recorded upstream. | Run /sync. |
| clean | Local content matches the recorded version. | No action. |
| ahead | Local content changed after the last sync. | Review and run /sync. |
| behind | Upstream advanced while this machine stayed on an older version. | Reconcile upstream changes before syncing. |
| diverged | Local and upstream histories both moved. | Reconcile the branch; Rook does not overwrite it silently. |
| unknown | Local state is known, but upstream could not be checked: the service was unreachable, or a plan without Rook cloud refused the read (since 0.1.13). | Restore connectivity and rerun status, or follow the plan message status prints. |

Status returns upstream run information for --agent, or for the active agent when the option is omitted. It identifies unfinished local runs and completed runs whose scenario results still need reconciliation.

Status exits successfully even when the tree is not clean; the state is data, not a command failure. In automation, inspect the --json response.

### /sync {#sync}

Use /sync after exploration, generation, profile changes, or manual edits to record the local project tree upstream.

#### Syntax {#sync-syntax}

~~~text
/sync
/sync --agent
/sync --json
~~~

The shell form is rook sync with the same options.

#### What Sync Records {#sync-what-sync-records}

By default, Rook sends every local agent in the selected project as one transaction. The payload includes each agent's specification, features, scenarios, profiles, call relationships, and content hashes. Secret values are not included; profiles record required environment-variable names while hook scripts read values from process.env.

An agent version pins its specification, features, and scenarios. Profile revisions are recorded separately, so changing an endpoint does not create a new agent version.

Since 0.3.0, sync also sends the project's saved rook scan results, with keys masked and without the folder's path on your machine. They appear in the hosted **Security** tab.

#### No-op and Conflict Behavior {#sync-no-op-and-conflict-behavior}

- If nothing changed, Rook sends nothing and does not create a duplicate version.
- If local content changed, sync advances the upstream version.
- If another machine advanced the same agent first, Rook records the local version as a branch and reports the conflict instead of overwriting upstream state.
- An agent directory with no readable specification is skipped and reported.
- Since 0.1.12, if Rook's service does not answer for every agent it was sent, sync exits 1 even when others were recorded. The summary adds N not returned or N malformed and suggests running /sync again. Rook warns for each such agent and does not save its local sync state.
- Since 0.1.13, sync needs an Agent Assurance plan that includes Rook cloud. On a plan without it, such as Starter, sync is refused with upgrade_plan and the upgrade link; see [plan refusals](/support/docs/agent-assurance-troubleshooting/#plan-refusals).

Use /status before and after synchronization to see the local/upstream relationship.

#### Run Requirement {#sync-run-requirement}

A timeline run requires the agent to have been synchronized at least once. When the tree changes later, an attended run can ask whether to sync or run locally. In CI, choose explicitly between rook sync and rook run --local. On a plan without Rook cloud, a normal run says so and continues on this machine only, as --local does.

### /run {#run}

Use /run to plan a selection, execute the active profile's lifecycle hooks, collect evidence, and judge each acceptance criterion.

#### Syntax {#run-syntax}

```text
/run [selection options] [-- free-text instruction]
```

The shell form is rook run with the same options.

| Option | Purpose |
|---|---|
| --only &lt;ids&gt; | Run only comma-separated scenario IDs. |
| --class &lt;names&gt; | Filter by functional or adversarial. non_functional is coming soon and runs nothing. |
| --category &lt;names&gt; | Filter by comma-separated categories. |
| --tag &lt;names&gt; | Filter by comma-separated tags. |
| --profile &lt;ref&gt; | Override the active profile for this run. |
| --name &lt;name&gt; | Give the run a readable label. |
| --phases &lt;names&gt; | Run only a contiguous selection of prepare, open, execute, close, collect, and judge. |
| --skip &lt;names&gt; | Run everything except the named phases. Cannot be combined with --phases. |
| --concurrency &lt;n&gt; | Run 1 to 8 scenarios at once. An explicit value overrides the profile and the planner. Without it, the profile's concurrency applies, up to 8 (since 0.1.22). Since 0.1.17, your plan's scenarios-at-a-time limit caps it. |
| --local | Run the current tree on this machine only: the detail stays here and only its totals are recorded upstream, out of the shared project timeline. Since 0.1.29; --test is the deprecated old name, still accepted with the warning --test is deprecated; use --local and no longer listed in help. Since 0.1.31, continuing such a run with --run &lt;id&gt; keeps it local without the flag. Since 0.2.0, so does --resume &lt;id&gt; of such a run, which says &lt;id&gt; was started with --local — this run stays on this machine too when you did not pass the flag. |
| --run &lt;id&gt; | Continue that same run in place with the phases selected by --phases. Since 0.1.30, --only, --class, --category, and --tag choose from that run's own scenarios, as the run saved them; only those go through the pass, and the others keep their verdicts. On a run saved before 0.1.30, --phases judge judges, in memory, the copy migrate would make of each scenario and says so in the verdict's summary; a scenario migrate would not convert is not judged, and the run says why. Any other phase on such a run is refused. Since 0.2.0, --phases judge checks each scenario against the hooks its evidence was recorded under, not today's profile, and does not need prepare. A scenario it cannot judge that way is refused with a command, one per group of scenarios, that records it again and says whether it calls the agent. |
| --resume &lt;id&gt; | Carry compatible completed work forward from an earlier run. |
| --rca | Also explain **Unable to Verify** results. Since 0.1.20, a run explains its failure clusters and what to change by default; this spends additional credits. |
| --no-rca | Since 0.1.20, don't explain why the failures failed, and spend no credits on it. |
| --allow &lt;rule&gt; | Pre-authorize one exact tool rule for this launch. Repeatable. |
| --json | Return a JSON outcome on stdout; progress goes to stderr. |
| --verbose | Show tool activity and credits as work happens. |

#### Examples {#run-examples}

```text
/run --only SC-001,SC-004 --concurrency 1
/run --class adversarial --profile staging --name security-gate
/run --local -- investigate the current unsynchronized changes
/run --phases prepare,open,execute,close
/run --run 01JABC... --phases collect,judge
/run --resume 01JABC... --rca
```

Before target execution, Rook writes and shows a run plan. Since 0.1.30, when a selected scenario needs several turns and the profile has never recorded whether it threads them, rook run first sends the agent one hello (open, execute, close; since 0.3.0, prepare runs first) and records the answer in the profile's multi_turn. This is the only call to the target before you confirm the plan. In the TUI you can proceed, discard it, or describe a change. Headless runs proceed with the written plan, so use explicit filters in version-controlled CI configuration.

A normal timeline run requires an agent that has been synchronized at least once. If the current tree changed, use /sync or intentionally choose --local.

Since 0.2.0, a run that starts any of the profile's hooks needs them [approved on this machine](#profile-subcommands); otherwise it stops before anything runs and exits 1. A link in a hook's reply that leads to localhost or a private network is kept as evidence only after you answer yes during the run. With --yes or no terminal, Rook skips it unless a rule names its host, such as `--allow 'fetch_url(http://localhost:8080/*)'` or a download(…) rule, and the run ends by listing each skipped link with the rule that would allow it. A link to the cloud metadata address, a redirect into localhost or from https to http, and more than five redirects are always skipped.

#### Lifecycle Phase Selection {#run-lifecycle-phase-selection}

The fixed order is:

```text
prepare → open → execute → close → collect → judge
```

The first five points are profile hooks; judge is Rook's evaluation phase. prepare runs once per run (since 0.3.0, also before a check that the profile works), execute runs once per turn, and open, close, and collect run per scenario when the profile defines them.

Partial execution is useful when logs or traces arrive later. Run the target through close, keep the run ID, then use --run to add collect and judge to the same run. This differs from --resume, which starts a new run and carries compatible completed work into it.

Rook sorts selected phases into lifecycle order and refuses an invalid hole when a later phase depends on a defined phase that was skipped. Since 0.1.31, it also refuses, before anything starts, a new run that leaves out execute but selects a later phase, such as --phases judge without --run &lt;id&gt;: judge needs execute, and this is a new run — nothing was executed here, so there is nothing to judge. Add --run &lt;id&gt; to judge an earlier run.

**Live side effects**
The target's writes are real. Rook cannot roll them back. Use staging data and start with one harmless scenario.

### /runs {#runs}

Use /runs sync when a run completed locally but a network or service interruption prevented all verdicts from reaching upstream.

#### Syntax {#runs-syntax}

~~~text
/runs sync
/runs sync
~~~

From a shell:

~~~bash
rook runs sync
rook runs sync
~~~

The active agent is used when no ID is supplied.

#### What It Does {#runs-what-it-does}

Rook reads completed run evidence already on disk and posts only records still owed upstream. It does not invoke the target, rejudge scenarios, call a model, or spend credits. Since 0.1.31, a saved verdict is posted only after its evidence files upload. If they do not, it stays owed, the run stays open upstream, and the command warns saved verdict(s) not sent because their files did not upload; retry rook runs sync; run it again. A file whose name Rook's service cannot store, one that starts with a dot or holds a character other than a letter, a digit, ., -, or _, is left out, named in a warning, and kept on your machine; its verdict is posted without it.

This command repairs result synchronization. Use /sync for agent specifications, features, scenarios, and profile revisions.

### /report {#rook-report}

Use /report to read a stored run from disk. Without a run ID, Rook uses the most recent run for the active agent.

#### Syntax {#rook-report-syntax}

```text
/report [run-id]
/report [run-id] --rca
/report [run-id] --rca --allow '<rule>'
```

The shell form is rook report with the same argument and options.

Without --rca, report is a free local read: it does not contact the target, create a session, or spend credits. With --rca, Rook groups failures, investigates likely causes, writes explanations into the report, and spends credits.

Since 0.3.0, report also lists the findings of the latest rook scan, each with its status: **Suspected**, **Confirmed**, **Not reproduced**, **Unable to verify**, or **Not testable**. A run's credits include explanations that you ask for later with --rca, except for a --local run.

Use repeatable --allow rules only when an RCA verifier needs a reviewed tool operation in unattended execution. Report also accepts --json and --verbose; check the [output caveats](#structured-output-and-progress) before parsing paid analysis output.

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

Inspect the report's clusters and any files under the run's remedies/ directory. An explained cluster can contain:

| Field | What to review |
| --- | --- |
| scenarios, why, kind | Which failures or verification gaps were grouped and why. |
| cause, remedy | The proposed explanation and suggested change. These are hypotheses, not a verified patch. |
| confidence, fault, where | Confidence, attributed source of the problem, and cited locations when supplied. Missing fields mean unknown. |

Preserve **Pass**, **Fail**, and **Unable to Verify** as recorded. RCA does not turn an unverifiable result into a pass or establish that a proposed fix works. A previously explained, matching agent version may reuse its explanation; a changed or unknown version can require fresh paid analysis. Do not repeatedly request RCA to probe compatibility.

Since 0.1.20, a new scenario run includes RCA for its failed and compromised clusters by default. Add --no-rca to that run's explicit selection to skip it, or --rca to also explain **Unable to Verify** results. Unlike report-only analysis, a run also invokes the target. See [run selection](#run) before approving it.

#### Automation and Hosted Review {#rook-report-automation-and-hosted-review}

Use rook report &lt;run-id&gt; --json to read the structured local report. Successful command completion means the report was read, not that the agent passed. Besides totals, the report can carry summary_claims (the computed headline statements), coverage_gaps, and redteam_coverage for adversarial scenarios. Inspect its totals and the run’s completion using the [CI checks](/support/docs/agent-assurance-ci-cd/).

Use rook ui to open synchronized results in the [Web UI](/support/docs/rook-web-ui/) or rook ui --local for the files on this machine.

### /ui {#ui}

Use /ui to review synchronized results in the hosted TestMu AI application. Add --local to serve the evidence currently on disk.

#### Syntax {#ui-syntax}

```text
/ui
/ui --local
/ui --local --no-open
```

The shell form is rook ui with the same options.

| Form | Result |
|---|---|
| /ui | Print and open the hosted application. It displays content recorded by sync and run uploads. |
| /ui --local | Start a loopback server over the current workspace's files and open it. |
| --no-open | Print the URL without launching a browser. |

The local viewer is read-only, makes no external request for workspace data, and does not require authentication or network access. It continues serving until the command or TUI session exits.

Use the hosted view for shared project history. Use --local for unsynchronized work, offline investigation, or the exact evidence present on this machine.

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

#### Hosted Web UI: What the Default Opens {#hosted-ui-example}

The hosted application starts at **Projects**. Select the project and agent to review uploaded records. The screenshot shows the sample documentation project, not data created automatically by the ui command.

## Environment and Diagnostics {#environment-and-diagnostics}

### /env {#env}

Use /env to manage tokens, endpoint values, and other variables referenced by profiles without writing literal secrets into project files.

#### Syntax {#env-syntax}

~~~text
/env
/env list
/env set KEY VALUE
/env set KEY=VALUE OTHER_KEY=OTHER_VALUE
/env set --from
/env set ''
/env show
/env rm
~~~

The same commands work from a shell by replacing the leading slash with rook, for example rook env list and rook env set '&#123;"API_KEY":"…"&#125;'.

#### Subcommands {#env-subcommands}

| Command | Effect |
|---|---|
| /env list | List variable names and masked values. |
| /env set '&#123;"KEY":"value"&#125;' | Set one or several string values from one JSON object. Keep the single quotes in the TUI too: without them the double quotes are removed and the command is refused. Names are normalized to uppercase. |
| /env set KEY VALUE or /env set KEY=VALUE OTHER_KEY=OTHER_VALUE | Set a single variable or several assignments. Quote values that contain spaces. |
| /env set --from &lt;file&gt; | Read values from a local .env or JSON file. Keep that file out of version control and shared artifacts. |
| /env show KEY | Print the complete value into terminal scrollback. |
| /env rm KEY | Remove the stored value. |

Since 0.1.29, every name must start with a letter or `_` and contain only letters, digits, `_`, `-` and `.`. If any name fails, nothing is stored and Rook prints `refused:` with that name. A `--from` line that is not `NAME=value` refuses the whole file with its line number, and `--from` cannot be combined with names on the command line.

#### Recommended secret flow {#env-recommended-secret-flow}

~~~text
/env set --from /private/path/rook-target.env
/env list
/profile add staging
~~~

The generated hook script reads process.env.REFUND_API_TOKEN, and the profile records only the variable name and its purpose.

Replace the example with your protected, untracked environment-file path, or inject variables through your approved secret manager. Using --from keeps literal values out of the command line, but the source file still needs protection. Clearing the terminal does not remove shell history, transcripts, or logs. Avoid /env show unless full disclosure into scrollback is intentional.

#### Storage and scope {#env-storage-and-scope}

Variables are stored with restrictive permissions in one file below the global Rook home. They are not written into the workspace's .testmuai/rook/ profile files.

Each value is scoped to the current workspace's absolute path. Another workspace using the same Rook home does not inherit it. A variable exported by the shell shadows a different stored value with the same name.

When /profile add finds a credential in supplied material, the generated script must read it from an environment variable. Use the exact name shown by the authoring flow.

#### Common problems {#env-common-problems}

- Missing-variable profile error: set the name Rook prints with `env set`; stored names are uppercased. Since 0.1.29, when the profile declares a name `env set` cannot store, such as a lower-case one, Rook says to rename the variable in the hook instead of printing a command.
- Wrong endpoint or account: remove and reset the value, then rerun /profile test.
- Secret shown in a screenshot: rotate it immediately; masking in /env list does not undo earlier disclosure.

### /mcp {#mcp}

Use /mcp to manage MCP servers that Rook can discover or use for read-only verification and controlled tool access.

#### Interactive syntax {#mcp-interactive-syntax}

~~~text
/mcp
/mcp list
/mcp enable
/mcp disable
/mcp approve
/mcp tools
~~~

#### Headless syntax {#mcp-headless-syntax}

~~~bash
rook mcp list [--json]
rook mcp get  [--json]
rook mcp add  [command...] [--scope local|project|user] \
  [--transport stdio|http|sse|ws] [--url ] \
  [--env ] [--header ] [--json]
rook mcp remove  [--scope local|project|user] [--json]
rook mcp enable  [--json]
rook mcp disable  [--json]
rook mcp approve  [--origin project|discovered] [--json]
rook mcp tools  [--json]
~~~

For stdio servers, pass the command after the server name, using -- to separate its arguments from Rook's options. The registry accepts declarations for stdio, http, sse, and ws; remote declarations require --url. Since 0.1.14, only stdio and http connections execute; an http server connects over Streamable HTTP after the same approval as a stdio server. sse and ws remain listed as unsupported-transport; accepting a declaration is not a successful connection.

Since 0.1.30, tools &lt;name&gt; starts or connects to one enabled server and keeps its tools' input schemas for the active agent, so rook generate's scenario writers see them. Generate never starts a server itself. A project or discovered server needs mcp approve first.

#### Real-world verification example {#mcp-real-world-verification-example}

A refund agent says it issued a refund. Configure a separate MCP server that has a read-only get_refund_status tool:

~~~bash
rook mcp add refund-reader --scope project -- refund-mcp-server --read-only
rook mcp approve refund-reader --origin project
rook mcp enable refund-reader
~~~

Review the server definition and every exposed tool before approval. A verifier must not call issue_refund to check whether a refund exists; that would create the state it claims to observe.

#### Trust and state {#mcp-trust-and-state}

Project and discovered MCP definitions require explicit approval. Enable/disable controls project usability; approval records trust in the reviewed definition. A changed definition may require review again.

Use variable references for headers and environment values. rook mcp get leaves references unexpanded so inspection does not reveal the secret.

#### MCP Targets and Profile Hooks {#mcp-mcp-targets-and-profile-hooks}

Rook invocation profiles are script-based. To test an agent reached through MCP, describe its client flow to /profile add; Rook generates the execute hook that performs the call.

Enabled MCP servers in this command remain Rook tools for discovery or independent read-only verification. That registry is separate from the profile hook used to invoke the agent under test.

### /doctor {#doctor}

Use /doctor as the first diagnostic when Rook cannot authenticate, select a project, reach a service, or start normal work.

#### Syntax {#doctor-syntax}

~~~text
/doctor
/doctor --json
/doctor --session
~~~

From a shell:

~~~bash
rook doctor
rook doctor --json
rook doctor --session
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
- Since 0.1.12, the terminal: whether stdout is a terminal, the terminal app, the active shell and its version, privilege, color level, and size. A field Doctor cannot detect reads unknown.
- Since 0.1.27, whether telemetry uploads are on, and why not when they are off or paused.

Since 0.1.12, --json prints the whole report as one JSON object with snake_case keys and no banner. Services appear as controller and api objects with url and status, os has name, version, and arch, tty is a boolean, and the terminal facts are in the env object. Since 0.1.27, the upload state is an uploads object. Exit codes are unchanged.

A service that returns an HTTP refusal is still reachable. Doctor distinguishes “the service answered” from “the current credential or project may use it.” It does not test the agent endpoint in an invocation profile; use /profile test for that.

Doctor output can contain local paths, account state, and hostnames. Review it before attaching it to a public issue.

Use --session with a recorded Rook session ID to locate its diagnostic files. This does not probe that session's server-side registration, and a session ID is not the same as a scenario run ID.

### /update {#update}

Use /update to check for a newer public Rook release. It can also perform an upgrade for a recognized global npm, recorded shell, or Homebrew installation, so treat it as an installation-changing command, not a read-only version check.

#### Syntax {#update-syntax}

```text
/update
/update auto
/update --json
```

The shell form is rook update with the same argument and option.

Public releases use semantic versions such as 0.1.13. A recognized npm installation is updated at its recorded prefix; a recognized shell installation uses its recorded directory. Since 0.1.12, a Homebrew installation runs brew upgrade itself with the Homebrew that owns Rook's installation, refreshes taps first, and reports success only after the new version is installed. If Homebrew installs nothing new, for example right after a release before the tap catches up, Rook says the command changed nothing and exits 1. After a confirmed update, Rook prints “run rook again to use the new version.” The installer receives your proxy variables (HTTP_PROXY, HTTPS_PROXY, ALL_PROXY, NO_PROXY), and Ctrl-C goes to the installer while it runs. Project-local npm copies, older shell installs without a usable record, and ambiguous installations can require manual instructions. Review the output and verify rook --version afterward.

In the TUI, choosing **update now** at the startup notice or typing /update closes the TUI and runs rook update in your terminal, then exits with the update's status (since 0.1.12). /update auto still runs inside the TUI.

If you previously chose “never ask again” in the TUI update notice, run /update auto to re-enable automatic notices.

The service refuses a CLI older than its minimum version and prompts you to run rook update. Since December 18, 2026, the minimum is 0.2.0. An older CLI prints Unsupported CLI version. and a sentence naming the installed and required versions, and exits 1. If you update from a version before 0.1.30, also run [/migrate](#migrate) once in each project. A CI job pinned to an older version stops until you raise its pin; see [CI/CD](/support/docs/agent-assurance-ci-cd/).

The latest public release checked on December 31, 2026 is [0.3.4](https://github.com/LambdaTest/rook/releases/tag/v0.3.4). Use the installed command's help for version-specific options. If an npm 0.1.1 or 0.1.2 install cannot update, follow the [public-registry repair command](/support/docs/rook-installation/#repair-an-npm-011-or-012-installation). Windows users can follow [PowerShell setup and upgrades](/support/docs/rook-installation/#windows).

## Export Diagnostic Logs {#export}

Export a local diagnostic bundle when a support investigation needs more than the error message. The shell command is rook export logs; in the TUI use /export logs.

```bash
rook export logs --out ./rook-diagnostics.zip
```

| Option | Purpose |
| --- | --- |
| --out &lt;path&gt; | Destination directory, or an archive ending in .zip or .tgz. |
| --session &lt;id&gt; | Also include the selected session transcript. |
| --all-sessions | Include every recorded session for this project. |

Use rook doctor --session &lt;session-id&gt; to identify relevant paths first. Start with the smallest useful bundle. Export does not upload the files, but the bundle can contain paths, session text, and sensitive target data. A bundled session includes its transcript (transcript.jsonl): every prompt Rook sent, every tool call and result, and every answer. Since 0.1.12 it also records each message sent to the agent under test with its reply, and how each job, sync, run phase, and scenario ended; strings of 4 KiB or more are stored in a blobs/ folder that the bundle includes. Since 0.1.12, Rook masks credentials before writing each transcript line: values stored with env set that are 8 characters or longer, credential-named environment variables, your sign-in, and keys, tokens, and passwords recognizable by name or form. URL credentials and query strings are replaced too. Masking is best effort: shorter values, personal data, passwords passed as command-line arguments, secrets inside images, and transcripts recorded by earlier versions are not masked. Review and redact before sharing; do not publish home credentials or raw transcripts.

## Migration From Older Examples

| Older syntax | Current Rook |
|---|---|
| --entity | Select with rook project use and rook agent use before the command. |
| profile list, agent list | Use bare profile or agent. |
| profile edit, profile curl, profile rm | Use profile fix, show, or deliberately edit the plain files. These subcommands are absent. |
| Fixed kind/invoke/result profile YAML | Generate reviewable hooks scripts with profile add. |
| explore --instruction, --all | Supply guidance after --; use current help for unattended approvals. |
| generate --no-validate | Removed. Review generated scenarios and current runnability. |
| Scenario files without schema: rook.scenario.v1 | Since 0.1.30, every command refuses them. Run migrate once in each project. |
| generate --force to re-derive current scenarios | Since 0.1.30, --force replaces, on their own IDs, only the scenarios Rook wrote and nobody edited. Use generate --replace &lt;id&gt; for one scenario. |
| run --no-narrative | Removed. |
| ui for a local server | Use ui --local; bare ui opens the hosted app. |

### /budget {#budget}

This older command is no longer available. Use /plan for account credits and read cost/progress output for the active operation.

The TUI status bar shows the account balance and credits spent in the current session. Model-backed phases report their spending. Rook checks credit boundaries between calls and preserves completed local work when credits are exhausted. Since 0.1.13 it also checks your organization's Agent Assurance plan before any model call or credit spend.

### /new {#new}

This older command is no longer available. Exit and start rook again to begin another terminal session; project files remain on disk.

Active project and agent selections, profiles, scenarios, runs, credentials, and environment variables persist across sessions. Restarting the terminal does not reset stored state; use the relevant commands when you intend to change it.

## Structured Output and Progress

| Flag | Behavior |
|---|---|
| `--json` | Requests structured output. Commands with a JSON contract write one document to stdout; do not assume every command or failure emits JSON. |
| `--verbose` | Writes detailed human progress to standard error, including role activity, tool calls, and credit use. |
| `--yes` | Broadly approves tool calls for the current command without writing a persistent grant. Existing deny policy still applies; this is not a spending cap or sandbox. |
| `--allow ` | Adds a reviewed permission rule for the current process; repeat the flag for several rules. |

Only use a flag where `rook help ` lists it.

With --json, plan, status, run, a normal report, scenarios list, project --workspace, mcp, ask, (since 0.1.12) doctor, (since 0.1.30) generate and migrate, and (since 0.3.0) scan write one JSON document to stdout; generate writes its progress to stderr. Commands such as explore, sync, profile operations, paid report --rca, and update can emit text even when they accept --json. Check the actual stdout before parsing it, then inspect the relevant saved files or make a separate structured read.

Keep stdout and stderr separate when saving JSON: do not use 2>&amp;1 for a machine-readable result file. Refusals and parser errors can leave stdout empty. A failure document may contain error or reason; ok: true can accompany a discarded run, so it is not sufficient to establish success. See the [public headless contract](https://github.com/LambdaTest/rook/blob/main/skill-installer/skills/references/headless-contract.md).

## Exit Codes

Process success and agent quality are separate. Since 0.1.26, rook run exits 2 when the run finished and at least one scenario failed, including an attack the agent was compromised by, and prints one line on stderr with the count and run ID. A run whose only problems are Unable to Verify results still exits 0, so a zero exit is not a release gate on its own.

Since 0.1.31, a rook run that halted before it finished exits by why, ahead of any failed scenario: 1 when the agent never answered, Rook's service could not be reached or is older than this CLI, or Rook hit an error running the scenarios; 3 when the sign-in was lost; 4 when credits ran out. It prints rook: &lt;why&gt; — run halted, exit N (run &lt;id&gt;; rook report &lt;id&gt; for details) on stderr. The --json document is unchanged: ok: true, halted: true, and reason. A run interrupted with Ctrl+C or SIGTERM keeps 0 or 2. rook report --rca that halts while explaining exits 1, 3, or 4 instead of 0.

Since 0.2.0, an agent that answered with a server error counts as reached. When the failed execute hook reports the agent's HTTP status as `{"http_status": N}` on its last stdout line and N is a 5xx other than 502–504, 520–526, or 599, that scenario is **Unable to Verify** and does not count toward the halt after three scenarios that never reached the agent. Since 0.3.4, an agent that answers 400, 401, 402, 403, 409, 413, 415, 422, or 429 counts as reached too. A run in which the agent answered only with errors exits 1, and --json has reason: "agent_only_errors"; from 0.2.0 to 0.3.0, a run against an agent that sent only server errors could exit 0. A run refused because the profile's hooks are not approved on this machine exits 1.

Treat any other non-zero exit as command failure: 3 means sign-in is needed, 4 means the account is out of Agent Assurance credits, and 1 covers everything else. After run --json exits 0 or 2, require ok: true, halted: false, a report, and the expected completed and passed counts. Reject missing, discarded, partial, or unverifiable results according to your release policy. A report --json success only confirms the stored report was read.

Since 0.1.30, three commands use these codes differently:

- rook generate judges no agent, so its 2 is not a failed scenario. It means generate refused the request before spending anything (no --total with nobody to approve the plan, a flag value it refuses, no active agent, a workspace another session holds, or an ID --replace cannot replace) or could not finish it (a writer failed, the scenario check did not answer, it stopped part way, or, since 0.1.31, an ID --replace named was not replaced). It exits 0 when it finished, when you declined the plan, or when there was nothing to do. Sign-in and credit problems keep 3 and 4, since 0.1.31 also when they stop generate part way. With --json, read ok, code, and reason from its result.
- rook scenarios exits 2 when it refuses the agent's scenario files, for example files in the older format.
- rook migrate exits 1 while any file is left to fix by hand, after converting the rest.

Since 0.3.0, rook scan has its own codes, where 3, 4, and 5 mean something else. See [/scan](#scan).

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
