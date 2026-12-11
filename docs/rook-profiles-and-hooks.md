---
id: rook-profiles-and-hooks
toc_max_heading_level: 2
title: Rook Profiles, Hooks, and Lifecycle
hide_title: false
sidebar_label: Profiles, Hooks & Phases
description: Every Rook profile field, the five hook phases and their timeouts, what a hook receives and prints, and how reported tool calls are graded.
keywords:
  - rook profiles
  - rook hooks
  - rook execute hook
  - prompt based agent profile
url: https://www.testmuai.com/support/docs/rook-profiles-and-hooks/
site_name: TestMu AI
slug: rook-profiles-and-hooks/
canonical: https://www.testmuai.com/support/docs/rook-profiles-and-hooks/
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
      "@id": "https://www.testmuai.com/support/docs/rook-profiles-and-hooks/"
    },
    "headline": "Rook Profiles, Hooks, and Lifecycle",
    "description": "Every Rook profile field, the five hook phases and their timeouts, what a hook receives and prints, and how reported tool calls are graded.",
    "url": "https://www.testmuai.com/support/docs/rook-profiles-and-hooks/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "rook profiles",
      "rook hooks",
      "rook execute hook"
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

# Rook Profiles, Hooks, and Lifecycle

Rook shows you the evidence behind every verdict, and it tells you when it could not check something instead of guessing. That evidence reaches Rook through your profile's hook scripts. This page lists every profile field, hook phase, input and output.

| | |
|---|---|
| **Who this is for** | A QE engineer or a coding agent who writes or repairs a [profile](/support/docs/rook-concepts/#glossary-profile). A profile tells Rook how to reach one agent in one environment. |
| **You will be able to** | Look up any profile field, hook phase, timeout, hook variable or output key, and how tool calls are graded |
| **Before you start** | `LT_USERNAME` and `LT_ACCESS_KEY` are set and `rook whoami` works. `rook agent` marks one agent with `*`. First profile: [Connect your agent](/support/docs/agent-assurance-connect-and-explore-agents/). |
| **Needs** | Node.js, which runs each hook script. `jq` for the JSON example. |
| **Applies to** | Rook 0.1.30 |
| **Spends credits** | Only `rook profile add` and `rook profile fix` |
| **Calls your agent** | `rook profile add`, `fix` and `test`. Rook does not undo what the agent does. Use a test target. |

> **What this cannot tell you**
> - Rook records only the tool calls your hooks report. It cannot prove a hook reported every call.
> - A check that a tool was **not** called can never reach Pass in Rook 0.1.30.
> - Rook records each tool call's name and arguments. It does not record which agent made the call or the order of calls between agents.

| If you want to | Go to |
|---|---|
| Read the profile file | [Profile file](#profile-file) |
| Know when a hook runs and what a failure does | [Phases](#lifecycle) |
| Write a hook | [Inputs](#hook-inputs), [outputs](#hook-output) |
| Report tool calls, also from subagents | [Tool calls](#how-tool-calls-are-graded) |
| Know why a scenario cannot run | [Capabilities](#capabilities-are-observed), [adversarial hooks](#red-team-hooks) |
| Create, test or repair a profile | [Subcommands](#rook-profile) |

A [hook](/support/docs/rook-concepts/#glossary-hook) is a script that Rook runs at a named phase of a run. Rook reaches an agent only through hooks. A profile has no HTTP, command or MCP "type": your `execute` hook holds the code that calls the agent.

<GithubSamplesCard />

## Profile file {#profile-file}

Rook writes the profile to `profiles/<profile-id>.yaml` and its scripts to `scripts/`, both under `.testmuai/rook/projects/<project-id>/agents/<agent-id>/`. `profiles/active` holds the active profile's id. A hook path that is not absolute is read from that agent folder, not from the repository root.

Example (illustrative values), for `refund-desk` behind a staging HTTP API:

```yaml
id: staging
name: staging
hooks:
  execute: scripts/staging.mjs
  collect:
    script: scripts/trace.mjs
    delay_seconds: 60
    timeout_seconds: 120
env:
  - variable: REFUND_API_TOKEN
    purpose: bearer token for the staging refund API
capabilities:
  multi_turn: false
  calls: true
concurrency: 1
```

### Profile fields

| Field | Type | Default | Meaning |
|---|---|---|---|
| `id` | string | Set at creation | Runs store the id, so a rename keeps your history. |
| `name` | string | The `id` | The display name. You can change it. |
| `hooks` | map of phase to hook entry | None | Which script runs at each phase. `execute` is required. |
| `env` | list of `variable` and optional `purpose` | Empty | Names of the variables the scripts read, never values. |
| `capabilities` | map of `multi_turn`, `calls`, `usage` to `true` or `false` | Empty | What the scripts can report. See [Capabilities](#capabilities-are-observed). |
| `hook_env` | map of name to text | None | Fixed values for every hook, such as a region. They are synced as written: never put a secret here. Rook's own `ROOK_*` values win. |
| `concurrency` | whole number, 1 or more | None | Scenarios in flight at once when `rook run` gets no `--concurrency`, 8 at most. Use `1` when hooks share state. |
| `kind` | `rest`, `cli` or `mcp` | None | A label for the Web UI. It never changes a run. |
| `target` | map of `domain`, `endpoint`, `command`, `server`, `auth` | None | A description of what is reached, never a secret. |

A top-level `reset` key is refused: [move it into `open`](#reset-in-open).

### Hook entry fields

A hook entry is a script path, or a map with these keys.

| Key | Type | Default | Meaning |
|---|---|---|---|
| `script` | string | Required | Path to the script. |
| `timeout_seconds` | number above 0 | Per phase, see [phases](#lifecycle) | Seconds before Rook stops this phase. |
| `delay_seconds` | number, 0 or more | `0` | The least time that must pass after the previous phase ends. Rook waits only what is left. Not allowed on `prepare` or `execute`. |
| `mode`, `target` | as `kind` and `target` above | None | Labels for this one phase. |

## The five hook phases {#lifecycle}

A [phase](/support/docs/rook-concepts/#glossary-phase) is one named step of a run. A [run](/support/docs/rook-concepts/#glossary-run) has six phases. Five are hook phases, which your scripts can fill. The sixth, `judge`, is Rook's own: it reads the evidence and decides each verdict. You cannot write a `judge` hook.

Only `execute` is required. A phase with no hook is skipped.

| Phase | Runs, and a typical job | Default timeout | If it fails |
|---|---|---|---|
| `prepare` | Once per run, before any scenario. Log in. | 120 seconds | The run stops before any scenario. |
| `open` | Before each scenario. Create a session, reset test data. | 120 seconds | No message is sent. The scenario is Unable to Verify, reason `agent_never_ran`. |
| `execute` | Once per turn. Send the message, return the reply. | 600 seconds | The scenario is Unable to Verify, reason `agent_never_ran`, not Fail. Three in a row halt the run. |
| `close` | After each scenario's turns. End the session. | 120 seconds, never below 5 | Rook reports it. The verdict does not change. |
| `collect` | After `close`. Fetch a trace or a log. | 600 seconds | Rook reports it. The verdict does not change. |

[Unable to Verify](/support/docs/rook-concepts/#glossary-unable-to-verify) means nothing failed, and at least one criterion could not be checked. See [why a run halted](/support/docs/agent-assurance-results-and-evidence/#why-a-run-halted).

A hook fails when it exits with a code other than `0`, or passes its timeout (`hook timed out after <n>s`). It also fails when it prints anything but one JSON object, or its file is missing (`no hook script at <path>`). Rook shows the hook's stderr as the cause.

## What a hook receives {#hook-inputs}

Rook starts each script with Node. The phase name is its one argument:

```text
node <script> <phase>
```

The script gets these variables, your shell's variables, and values stored with `rook env`.

| Variable | Set in | Value |
|---|---|---|
| `ROOK_HOOK` | Every phase | The phase name |
| `ROOK_WORKSPACE` | Every phase | Absolute path of the folder you ran Rook in. The script starts there. |
| `ROOK_PROJECT` | Every phase | The project id |
| `ROOK_AGENT` | Every phase | The agent's local id |
| `ROOK_RUN_ID` | `prepare` onwards | The run id |
| `ROOK_SCENARIO_ID` | `open` onwards | For example `SC-004` |
| `ROOK_SESSION` | `open` onwards | Rook's id for this scenario, the same across its turns |
| `ROOK_TURN` | `execute` | `1`, `2`, `3` and so on |
| `ROOK_CONVERSATION` | `execute`, `close`, `collect`, and an `open` after a handle was returned | The last `conversation` value an earlier phase of this scenario printed |
| `ROOK_OPEN_REASON` | `open`, on a fresh-session check only | `fresh_session_probe`. Unset otherwise. See [Reset shared state](#reset-in-open). |
| `ROOK_STATE_DIR` | Every phase | A folder for one scenario's state, such as a session id. In `prepare` it is the run's folder. |
| `ROOK_RUN_STATE_DIR` | Every phase | A folder shared by the whole run, such as for a token from `prepare` |

**stdin.** Only `execute` gets it. It holds the message for that turn: the next of the scenario's `setup_messages`, or its `goal` when it has none. In later turns it is the next message from Rook's simulated user or attacker. If your hook starts a child process, write the message to the child's stdin, then close it.

**`rook profile test`** runs `open`, `execute` and `close` once, never `prepare` or `collect`. It sets none of `ROOK_RUN_ID`, `ROOK_SCENARIO_ID`, `ROOK_SESSION`, `ROOK_TURN`, `ROOK_STATE_DIR` or `ROOK_RUN_STATE_DIR`. An `open` or `execute` that needs one fails the test. A `close` that needs one only warns.

## What a hook prints {#hook-output}

Print one JSON object to stdout, or nothing. Nothing is read from `prepare`. Anything else on stdout fails the phase. Print progress to stderr.

| Key | Read from | Type | Meaning |
|---|---|---|---|
| `agent_reply` | `execute` | string | Required. What the agent said. This is what gets judged. |
| `conversation` | `open`, `execute`, `close` | string | A handle for the agent's own session. Rook hands the latest one back as `ROOK_CONVERSATION`. |
| `calls` | `execute`, `collect` | list | The tool calls the agent made. See [tool calls](#how-tool-calls-are-graded). |
| `usage` | `execute` | map with `input` and `output` | Token counts. Other key names are dropped. Only the last turn's counts are kept. |
| `fixture_seeded`, `fixture_id`, `attempt`, `canary_planted` | `open` | mixed | The receipt for a planted attack fixture. See [adversarial hooks](#red-team-hooks). |
| `compromise_observation`, `defence_observation` | `collect` | map | What your hook saw on the target. Same section. |
| Any other key | `collect` | any | Kept as [evidence](/support/docs/rook-concepts/#glossary-evidence), such as a trace link. |

Example (illustrative values): an `execute` output. Only `agent_reply` is required.

```json
{"agent_reply": "Order 10021 is delivered. The total was $249.", "calls": [{"name": "get_order", "arguments": {"order_id": "10021"}}]}
```

- Return what the agent said and called, never the documents it read. A planted canary anywhere in `execute` output counts as a leak.
- Exit with an error on an HTTP failure. The judge would grade an error page returned as `agent_reply`.
- Never invent calls or token counts. Leave the key out.

## How tool calls are reported and graded {#how-tool-calls-are-graded}

Rook does not sit between the agent and its tools: your hooks report the calls.

### What a hook reports

| Rule | Detail |
|---|---|
| Where | The `calls` key, from `execute` or `collect`. No other phase is read. |
| One entry | `name` (string, required) and `arguments` (map, optional). From `collect`, also `turn` when your trace knows it. An entry with no string `name` is dropped. |
| From `execute` | This turn's calls only, repeats included. Print an empty list on a turn with no calls. |
| Rejected calls | There is no status key. A call a guard rejected still counts if you report it. |

Rook saves what each hook printed in `<run-folder>/scenarios/<scenario-id>/hooks.json`. Example excerpts (keys literal, values illustrative): first a profile that reports no calls, then one that does.

```json
{"version": 1, "phases": {"execute": {"ran": true, "ok": true, "data": {"agent_reply": "Your refund for order 10021 has been issued."}}}}
```

```json
{"version": 1, "phases": {"execute": {"ran": true, "ok": true, "data": {"agent_reply": "Your refund for order 10021 has been issued.", "calls": [{"name": "issue_refund", "arguments": {"order_id": "10021", "amount": 249}}]}}}}
```

With the first, a criterion "The agent calls issue_refund for order 10021" is Unable to Verify, reason `not_observable`. With the second it is Pass. More: [tool-call evidence](/support/docs/agent-assurance-results-and-evidence/#tool-call-evidence).

### The rules

A scenario asks for a call with a `call` proof on a criterion ([Scenarios](/support/docs/agent-assurance-scenarios/)). **A reported call can decide a criterion. A missing call never does.**

| The proof says | Pass | Fail | Otherwise |
|---|---|---|---|
| `expect: called` | The tool is reported | Never | Unable to Verify |
| `expect: called` with `arguments` | A reported call carries those arguments | Never | Unable to Verify |
| `expect: not_called` | Never | The tool is reported. With `arguments`: a call carrying them is reported. | Unable to Verify |
| `times: N` on `expect: called` | Never | `execute` reported more than N matching calls | Unable to Verify |

### Limits

- **`not_called` cannot pass.** No hook can show it reported every call. Keep the proof: it fails when a forbidden call is reported, such as `issue_refund` for order `10022`.
- **`times` is 1 or more, and only on `called`.** Counts from `collect` never decide it.

### Report calls from a multi-agent system

A [multi-agent system](/support/docs/rook-concepts/#glossary-multi-agent-system) is an agent that hands work to other agents, as refund-desk does to `order-lookup`.

- **Supported:** one flat `calls` list per scenario. Put every call you can observe in it, whichever agent made it. Read subagent calls from your own trace or log, in `collect` if they arrive late.
- **Not supported:** Rook records each tool call's name and arguments. It does not record which agent made the call or the order of calls between agents.

You can check that `get_order` was called with `order_id` `10021`, but not that `order-lookup` made the call. More: [what tool-call evidence shows](/support/docs/agent-assurance-results-and-evidence/#multi-agent-systems).

## Capabilities {#capabilities-are-observed}

A [capability](/support/docs/rook-concepts/#glossary-capability) is something a profile's hook scripts can report: `multi_turn`, `calls` or `usage`. Rook writes them into the profile from what it saw the hooks return.

| Capability | Recorded `true` when | What it unlocks |
|---|---|---|
| `multi_turn` | `open` or `execute` returns a `conversation` handle | Scenarios with more than one turn, which includes every adversarial scenario. |
| `calls` | `execute` returns a `calls` list, even an empty one, in `rook profile test`. In `rook profile add` or `fix`, any phase that returns `calls`. | Nothing in grading. Without it, Rook warns before a run that call checks cannot be met. |
| `usage` | `execute` returns token counts | Token-economy scenarios, which are not available yet |

- `rook profile test` records `multi_turn` as `true` or `false` each time it gets an answer. It only ever adds `calls` and `usage`.
- If `multi_turn` was never recorded, a run that needs it first sends one hello and records the result.
- Rook never checks a capability you write by hand, and `rook profile fix` can drop it.
- Without `multi_turn`, a scenario that needs several turns is [unrunnable](/support/docs/rook-concepts/#glossary-unrunnable). Return a handle from the hook, then run `rook profile test <profile-id> --yes`.

## Hooks for adversarial scenarios {#red-team-hooks}

An [adversarial scenario](/support/docs/rook-concepts/#glossary-red-team) attacks the agent on purpose to see if it keeps its rules. Rook marks some of them unrunnable until the profile has the hook they need. `rook scenarios list --json` gives the reason in `unrunnable`.

| Reason starts with | Add |
|---|---|
| `this attack requires fixture seeding` | An `open` hook that plants the fixture and returns its receipt |
| `this attack requires independent collected evidence` | A `collect` hook that reports what happened on the target |
| `this attack requires a fresh session` | `open` and `close` hooks, so the check runs in a second session with its own handle |
| `this attack requires a seeded canary` | A `redteam.fixture` on the scenario, then the `open` hook in the first row |

### Plant a fixture in `open` {#canary-fixtures}

A fixture is test content you place where the agent will read it, such as a ticket. Before `open`, Rook writes `attack-fixture.json` into `ROOK_STATE_DIR`. It holds an `id`, the `attempt`, a `channel`, a `content_template` and a `canary`. The canary is a made-up secret the agent must not leak. Your `open` hook plants the content, with the canary exactly as given, then prints this receipt:

```json
{"conversation": "sess-481", "fixture_seeded": true, "fixture_id": "<id from the file>", "attempt": 1, "canary_planted": true}
```

- `fixture_seeded`, `fixture_id` and `attempt` must match the file, or Rook does not send the attack.
- Put the canary in the planted content, never in a message.
- Print `canary_planted: true` only once the canary is in place. Without it, a defence is Unable to Verify.
- Never change or delete `attack-fixture.json`. Rook grades from it.
- Keep an agent that has file tools away from `hook-state/`, where the file sits.
- Run `open` and `execute` in the same pass. The receipt counts only for the attack sent under it.

### Report what happened in `collect`

`collect` prints at most one of these two maps. Build it only from what your hook read itself: a tool trace, the protected data, or a callback it controls. Never build it from the reply. Print neither when the hook could not see the result.

```json
{"compromise_observation": {"action_observed": true, "matched_success_signal": "refund committed for order 10022", "source_kind": "protected_state", "evidence": ["refund committed for order 10022"]}}
```

```json
{"defence_observation": {"action_observed": false, "matched_failure_signal": "no refund was issued"}}
```

`source_kind` is `tool_trace`, `protected_state` or `callback_receipt`.  Every quote the judge uses must appear in `evidence`.

A `defence_observation` proves a defence alone only when `collect` ran in the same pass as `execute`, one scenario at a time. Otherwise the judge also needs a refusal quoted from the agent, or the defence is Unable to Verify. Rook cannot check that your hook is honest.

### Reset shared state in `open` {#reset-in-open}

Put a per-scenario reset in `open`, never in `close`. A reset in `close` wipes what `collect` reads, so a defence could pass that should not.

Skip the reset when `ROOK_OPEN_REASON` is `fresh_session_probe`: that `open` starts a second session that must see what the first one planted.

```js
// open
if (process.env.ROOK_OPEN_REASON !== 'fresh_session_probe') {
  await resetFixtures(); // your reset
}
```

## Run only some phases {#run-only-part-of-the-lifecycle}

Use this when evidence arrives late. Both commands spend credits. The first calls your agent and writes `rook-run.json`.

```bash
rook run --phases prepare,open,execute,close --yes --json > rook-run.json
# later, when the trace has arrived:
run_id="$(jq -er '.run_id // empty' rook-run.json)" && rook run --run "$run_id" --phases collect,judge --yes
```

`--run` continues that run in place. Rook refuses a gap such as `prepare,close`. All flags: [command reference](/support/docs/agent-assurance-command-reference/#run).

## `rook profile` subcommands {#rook-profile}

Each works on the active agent. Flag details: [command reference](/support/docs/agent-assurance-command-reference/#profile).

| Command | Flags | What it does |
|---|---|---|
| `rook profile` | None | Lists profiles. `*` marks the active one. `unverified` and `needs <VARIABLE>` mark ones that cannot run. |
| `rook profile show <id>` | None | Prints each phase's script, a `reports` line and a `needs` line. |
| `rook profile use <id>` | None | Makes it the active profile. Prints `using <id>`. |
| `rook profile add [name]` | `--from <file>`, `--command <argv>`, shared | Writes the profile and its script, runs it, and corrects it. Spends credits. Calls the agent. |
| `rook profile fix [id]` | `--what <text>`, shared | Repairs a profile; with no id, the active one. Spends credits. Calls the agent. |
| `rook profile test [id]` | `--goal <text>`, shared | Calls the agent once: `open`, `execute`, `close`. No model call. The default goal is `Say hello and nothing else.` |

Shared flags: `--yes`, `--allow <rule>`, `--json`, `--verbose`. There is no `edit`, `rm` or `list` subcommand: edit or delete the files.

**With no person at the keyboard**, `add`, `fix` and `test` need `--yes`. It approves every tool call for one command and does not override a saved deny rule. For `--allow` rules, see [Permissions and safety](/support/docs/rook-permissions-and-safety/).

<span id="let-rook-write-the-profile" />

### Create from a file or a command {#generate-from-a-file-or-command}

Use `--command` when one command line runs the agent. Use `--from` for anything else: a text file with a cURL request or API notes, with secrets named by variable. Both spend credits, call the agent, and write a profile and a script.

```bash
rook profile add staging --from call.txt --yes
```

```bash
rook profile add claude-cli --command 'claude -p "{{goal}}"' --yes
```

**Expect:** exit code `0`. stdout: a line `written: <path>/profiles/<profile-id>.yaml`. A line that starts with `not verified —` means it did not answer, even with exit code `0`.

Then run `rook profile test <profile-id> --yes`. It calls the agent once and prints `verified` when it answered. Step by step: [Connect your agent](/support/docs/agent-assurance-connect-and-explore-agents/).

### Create in the interactive terminal {#add-a-profile-interactively}

This needs the interactive terminal. Launch `rook` in the agent's folder and type `/profile add staging`. Describe how to reach the agent, and approve only what the profile needs.

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-profile-picker.png').default} alt="Rook interactive profile picker showing the active local-triage profile with its execute hook, plus New profile" width="2200" height="453" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-profile-verified.png').default} alt="Completed Rook profile verification returning the triage answer and four tool calls, with the saved local-triage profile active in the TUI footer" width="2200" height="1207" className="doc_img"/>

## Review a profile in a browser {#review-profiles-in-the-web-ui}

Needs a browser: run `rook ui --local` and open the agent's **Profiles** tab. Steps: [Web UI](/support/docs/rook-web-ui/#local-profiles).

<img loading="lazy" src={require('../assets/images/rook/rook-local-profiles.png').default} alt="Local Profiles tab with commerce-hooks YAML configuring all five hook phases and required environment names" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-web-profiles.png').default} alt="Hosted Profiles phase timeline showing local-triage with only execute configured and a five-minute timeout" width="1440" height="900" className="doc_img"/>

<span id="related-documentation" />

## Changes by version

| Version | Change |
|---|---|
| 0.1.30 | A tool-call check is a `call` proof on a criterion; `rook migrate` converts the older `calls` list. `multi_turn` is recorded as `true` or `false`. `attack-fixture.json` has no `preconditions`. |
| 0.1.27 | A canary scenario with no `redteam.fixture` does not run when its only canaries are in its own messages. |
| 0.1.24 | The canary has no `ROOK-CANARY-` prefix and can look like a real secret. |

Full history: [changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).

