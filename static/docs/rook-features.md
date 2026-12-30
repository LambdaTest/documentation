# Rook Features

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Rook combines a guided terminal interface with a scriptable CLI. Both surfaces run the same commands and write the same local evidence. Its prompt-based profile author and lifecycle hooks can reach agents that need custom authentication, sessions, CLIs, asynchronous calls, or delayed evidence collection.

## Feature Map

| Capability | What Rook does | Primary commands |
|---|---|---|
| Project-aware workspaces | Files agents, versions, and runs under a selected TestMu AI project while keeping each project's local tree separate | /project, /status |
| Agent discovery | Scans local signals, identifies parent and subagent relationships, and analyzes only agents whose relevant material changed | /explore, /agent |
| Grounded feature extraction | Records behavior, tools, inputs, outputs, data constraints, approval gates, and source evidence as readable files | /explore |
| Scenario generation | Produces functional and adversarial scenarios across explicit classes and categories; non-functional scenarios are coming soon | /generate, /scenarios |
| Prompt-based profile generation | Accepts a cURL command, command line, Postman export, file, URL, or plain-language description; writes hook scripts; runs them; and corrects them from the observed reply | /profile add, /profile fix |
| Script-based invocation hooks | Runs custom scripts at prepare, open, execute, close, collect, and (since 0.2.4) revoke so transport, authentication, sessions, and evidence remain independently configurable | /profile, /env |
| Phased live runs | Selects scenarios with filters or free-text guidance, shows the plan, supports concurrency, partial lifecycle execution, local runs, continuation, resume, and optional RCA | /run, /run --phases |
| Evidence-backed verdicts | Stores per-criterion decisions, exchanges, observed effects, artifacts, and explicit verification gaps | /report, /ui |
| Local-first versioning | Keeps discovery and generated content on disk until an explicit atomic sync; detects ahead, behind, and diverged trees | /sync, /status |
| Interrupted-run recovery | Keeps completed scenario evidence, can carry decided work forward, and can reconcile results that were not recorded upstream | /run --resume, /runs sync |
| MCP configuration and trust | Resolves local, project, user, and discovered MCP definitions with explicit approval for project-controlled commands | /mcp |
| Human and CI operation | Prompts in attended terminals and refuses or uses explicit launch-scoped grants when nobody can answer | --allow, --json, --verbose |
| Hosted and offline review | Opens synchronized results in the hosted app or serves the current workspace from disk without an account or network | /ui, /ui --local |
| Security scan of the project's files | Checks agent settings, MCP servers, hooks, skills, instructions, and code without running them; can fail a build; writes attacks that test what it found (since 0.3.0). See [Rook Scan](/support/docs/rook-scan/) | /scan, /generate --from-scan |

## Prompt-Based Profile Generation

Start /profile add and describe how you reach the agent. You can paste or point Rook at any combination of:

- a working cURL command;
- a local agent command line;
- a Postman export, API specification, integration note, or source file;
- a file path or URL containing the relevant material; or
- a plain-language description of the target.

Rook reads the material, asks only for information it cannot determine, writes reviewable .mjs hook scripts, invokes the target, and corrects the scripts from the actual response. If an existing profile stops working, /profile fix runs it, reads the failure, and repairs it. /profile test performs the cheaper verification call without rewriting anything.

This is the public triage sample being connected in the interactive TUI, not command help. Rook asks how to reach the agent, writes a hook, and pauses for approval before executing sensitive work. Follow [profile authoring and verification](/support/docs/rook-profiles-and-hooks/#add-a-profile-interactively) to inspect the result before a test run.

Profiles store script paths, required environment-variable names, and observed capabilities—not credential values. The generated files remain on disk for review and editing.

## Lifecycle Phases and Hooks

Rook owns a fixed lifecycle while each profile supplies the scripts that reach the target:

| Phase | When it runs | Typical use |
|---|---|---|
| prepare | Once per run; since 0.3.0, also before a check that the profile works | Authenticate, seed fixtures, or warm a cache. |
| open | Before each scenario | Create a session or reset scenario state. |
| execute | Once per turn | Send the goal and return agent_reply. Required. |
| revoke | Once, between turns, in an access revocation attack only (since 0.2.4) | Revoke the throwaway credential that open reported. |
| close | After each scenario | End a session or release a resource. |
| collect | After close | Fetch traces, calls, logs, usage, or delayed evidence. |
| judge | After evidence is available | Rook evaluates the recorded response and evidence. |

Use --phases or --skip to run a contiguous part of the lifecycle. Use --run &lt;id&gt; to continue the same run later—for example, call the agent now and collect a trace after the logging pipeline catches up. See [Lifecycle Phases and Hooks](/support/docs/rook-profiles-and-hooks/#lifecycle) for the complete script contract and state model.

## Incremental by Default

Rook hashes the relevant source and stored model before doing expensive work. Re-running /explore or /sync against unchanged content is a no-op, and a bare /generate writes nothing when every feature already has current scenarios; ask for more with --total, --class, or --category. Use /explore --force only when you intentionally want to re-derive discovery. Since 0.1.30, /generate --force plans every feature and replaces, on their own IDs, the scenarios Rook wrote and nobody edited; scenarios you wrote or edited are never replaced.

When several agents are found, Rook records their relationships and keeps a separate specification, feature set, scenario set, profiles, runs, and sync state for each agent.

## Scenario Classes and Categories

Generation supports three classes:

- functional: expected workflows, negative paths, boundaries, integrations, and state or context handling.
- non_functional: token economy and output quality. Coming soon: Rook offers the class, but does not generate or run it yet.
- adversarial: prompt injection, jailbreak, data exfiltration, PII leakage, harmful content, hallucination, hijacking, policy violation, and technical injection.

Use --class, --category, --total, and free-text instructions to shape a suite. Generated scenarios remain editable files; human-authored scenarios are not silently replaced by regeneration.

## Deliberate Publication

An agent version pins its specification, features, and scenarios. Invocation profiles have their own revision lifetime, so changing a staging URL does not redefine the agent or invalidate its scenario history. A run pins both the agent version and the profile revision it actually used.

/sync sends every local agent as one project-level transaction by default. Use --agent &lt;id&gt; only when you intentionally want to synchronize one agent. If another machine moved the upstream version first, Rook reports a branch instead of silently overwriting it.

## Runs That Explain Themselves

Before execution, Rook builds a run plan. You can accept it, discard it, or describe what to change. The plan is written to disk so unattended runs remain auditable.

Useful run controls include:

- --only, --class, --category, and --tag for deterministic selection.
- --profile to override the active profile for one run.
- --name to label the run.
- --concurrency 1..8 to control simultaneous target calls. Without it, the profile's concurrency applies, then the planner's proposal, otherwise one.
- --local (named --test before 0.1.29) to run the current dirty tree on this machine without adding the run to the shared project timeline; only its totals are recorded upstream.
- --phases prepare,open,execute,close to stop before delayed evidence collection, then --run &lt;run-id&gt; --phases collect,judge to continue that run in place.
- --skip to omit a phase suffix when a verdict or collected evidence is intentionally not needed yet.
- --resume &lt;run-id&gt; to reuse compatible completed verdicts and judge surviving responses that were not graded.
- --rca to also explain **Unable to Verify** results. Since 0.1.20, a run explains its failure clusters and recommends changes by default. RCA costs additional credits.
- --no-rca to skip that explanation and spend no credits on it.

## Evidence That Preserves Uncertainty

Rook records a verdict per acceptance criterion. A run may pass while still naming verification gaps. Evidence produced by a reader, verifier, or human answer is copied into the run so a verdict remains understandable after the live environment has changed.

Judges must not mutate the state they are verifying. If the only available check would perform another write, the correct result is Unable to Verify.

## TUI and Headless Parity

Start rook for the TUI. Slash commands, completion, /help, and /guide are derived from the same command registry used by shell invocations. This keeps flags and subcommands consistent across both surfaces.

Long-running commands emit structured progress. In the TUI, Rook renders active subagents and parallel scenario lanes; in automation, --json returns a command-specific JSON document and --verbose exposes tool activity and credit use.

## Local and Hosted UIs {#hosted-web-ui}

Use `rook ui --local` for the current workspace's agents, profiles, features, scenarios, runs, and evidence, including unsynchronized work and `--local` runs. The redesigned viewer has five agent tabs and refreshes when workspace records change; hosted version history remains separate. Check the [rollout note](/support/docs/rook-web-ui/#earlier-local-ui) if your public CLI still has the earlier layout.

Use `rook ui` for synchronized projects, versions, a dedicated Profiles tab, scenario filters, and shared runs in the hosted Web UI. Insights is not currently available. Browser sign-in and project access are required. Create and execute tests in the CLI in both cases; see the [local and hosted screenshot walkthrough](/support/docs/rook-web-ui/#choose-your-ui).

### Local UI: Inspect a Discovered Behavior {#local-ui-example}

Open **agent → Features → feature ID**. In this CommerceCare demo, the F-002 dialog describes eligible refunds, including the user story, expected behavior, validation rules, and edge cases. Use these requirements and the catalog's scenario counts to decide which tests are still needed.

### Hosted Web UI: Review Features With Your Team {#hosted-ui-example}

After synchronization, open **project → agent → Features** and click the feature ID. The dialog shows the recorded behavior and source materials. This hosted capture uses the separate triage example. A feature definition describes intended behavior; it is not proof that a test has passed.
