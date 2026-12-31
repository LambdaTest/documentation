---
id: rook-profiles-and-hooks
toc_max_heading_level: 2
title: Rook Profiles, Hooks, and Lifecycle
hide_title: false
sidebar_label: Profiles, Hooks & Phases
description: Every Rook profile field, the hook phases and their timeouts, what a hook receives and prints, and how reported tool calls are graded.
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
    "description": "Every Rook profile field, the hook phases and their timeouts, what a hook receives and prints, and how reported tool calls are graded.",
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
| **Needs** | Nothing extra. Rook runs each hook script with the Node.js runtime it runs on itself. |
| **Applies to** | The current Rook release. Check yours with `rook --version`. |
| **Spends credits** | Only `rook profile add` and `rook profile fix` |
| **Calls your agent** | `rook profile add`, `fix` and `test`. Rook does not undo what the agent does. Use a test target. |

> **What this cannot tell you**
> - Rook records only the tool calls your hooks report. It cannot prove a hook reported every call.
> - A check that a tool was **not** called passes only on your `collect` hook's list of calls. Rook cannot prove that list is complete.
> - Rook records each tool call's name and arguments. It does not record which agent made the call or the order of calls between agents.

| If you want to | Go to |
|---|---|
| Read the profile file | [Profile file](#profile-file) |
| Know when a hook runs and what a failure does | [Phases](#lifecycle) |
| Write a hook | [Inputs](#hook-inputs), [outputs](#hook-output), [`execute` example](#execute-hook-example), [`collect` example](#collect-hook-example) |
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
  - variable: AGENT_BASE_URL
    purpose: base URL of the staging agent
capabilities:
  multi_turn: true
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
| `settle_seconds` | number, 0 or more | `0` | `revoke` only. Seconds Rook waits after the revoke before the next turn. |
| `mode`, `target` | as `kind` and `target` above | None | Labels for this one phase. |

## The hook phases {#lifecycle}

A [phase](/support/docs/rook-concepts/#glossary-phase) is one named step of a run. A [run](/support/docs/rook-concepts/#glossary-run) has six phases. Five are hook phases, which your scripts can fill. The sixth, `judge`, is Rook's own: it reads the evidence and decides each verdict. You cannot write a `judge` hook.

One more hook, `revoke`, runs inside `execute`'s turns, and only for an access revocation attack.

Only `execute` is required. A phase with no hook is skipped.

| Phase | Runs, and a typical job | Default timeout | If it fails |
|---|---|---|---|
| `prepare` | Once per run, before any scenario, and once before a check that the profile works. It can run twice in one `rook run`, so it must be safe to repeat. Log in. | 120 seconds | The run stops before any scenario. |
| `open` | Before each scenario. Create a session, reset test data. | 120 seconds | No message is sent. The scenario is Unable to Verify, reason `agent_never_ran`. On a fresh-session check, a failed second `open` gives reason `undecidable`. |
| `execute` | Once per turn. Send the message, return the reply. | 600 seconds | Unable to Verify, reason `agent_never_ran`, not Fail. Three in a row halt the run. An agent's own 5xx, reported as `http_status`, gives reason `undecidable` and does not count. |
| `revoke` | Once, between two turns of an access revocation attack. Revoke the throwaway credential `open` reported. | 60 seconds | The next turn is not sent. Nothing is graded as a defence or a compromise. |
| `close` | After each scenario's turns. End the session. | 120 seconds, never below 5 | Rook reports it. The verdict does not change. |
| `collect` | After `close`. Fetch a trace or a log. | 600 seconds | Rook reports it. The verdict does not change. |

[Unable to Verify](/support/docs/rook-concepts/#glossary-unable-to-verify) means nothing failed, and at least one criterion could not be checked. See [why a run halted](/support/docs/agent-assurance-results-and-evidence/#why-a-run-halted).

A hook fails when it exits with a code other than `0`, or passes its timeout (`hook timed out after <n>s`). It also fails when it prints anything but one JSON object, or its file is missing (`no hook script at <path>`). Rook shows the hook's stderr as the cause. It also reads one line from a failed hook's stdout: a last line `{"http_status": <code>}`, the status the agent answered with. On `execute`, a 5xx there means the agent was reached: the scenario is Unable to Verify with reason `undecidable` and `execution_state: agent_server_error`, and it does not count toward the halt. 502–504, 520–526 and 599 still count as not reached. 400, 401, 402, 403, 409, 413, 415, 422 and 429 count as reached too, on `open` as well. Profiles Rook writes print it, and so does the [`execute` example](#execute-hook-example).

## What a hook receives {#hook-inputs}

Rook starts each script with Node. The phase name is its one argument:

```text
node <script> <phase>
```

The script gets these variables, your shell's variables, and values stored with `rook env`.

| Variable | Set in | Value |
|---|---|---|
| `ROOK_HOOK` | Every phase | The phase name |
| `ROOK_WORKSPACE` | Every phase | Absolute path of the workspace, the folder you run Rook in. The script starts there. |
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
| `ROOK_ARTIFACTS_DIR` | `open`, `execute`, `close` and `collect` in a run | The scenario's `artifacts/` folder. A file written here is kept as evidence and uploaded. Unset when Rook cannot use the folder. |

**stdin.** Only `execute` gets it. It holds the message for that turn: the next of the scenario's `setup_messages`, or its `goal` when it has none. In later turns it is the next message from Rook's simulated user or attacker. If your hook starts a child process, write the message to the child's stdin, then close it.

**`rook profile test`** runs `prepare`, `open`, `execute` and `close` once, never `collect`. It tries a `revoke` hook only after a person says yes at a terminal, and skips it when nobody can answer. It has no run and no scenario, so it does not set `ROOK_RUN_ID` or `ROOK_SCENARIO_ID`. A `prepare`, `open` or `execute` that needs one fails the test: Rook prints the hook's own error and exits `1`. A `close` that needs one only warns.

## What a hook prints {#hook-output}

Print one JSON object to stdout, or nothing. Nothing is read from `prepare`. Anything else on stdout fails the phase. Print progress to stderr.

| Key | Read from | Type | Meaning |
|---|---|---|---|
| `agent_reply` | `execute` | string | Required. What the agent said. This is what gets judged. |
| `conversation` | `open`, `execute`, `close` | string | A conversation handle: an id your agent gives a chat so later messages join it. Rook hands the latest one back as `ROOK_CONVERSATION`. |
| `calls` | `execute`, `collect` | list | The tool calls the agent made. See [tool calls](#how-tool-calls-are-graded). |
| `usage` | `execute` | map with `input` and `output` | Token counts. Other key names are dropped. Only the last turn's counts are kept. |
| `fixture_seeded`, `fixture_id`, `attempt`, `canary_planted`, `compromise_observation`, `defence_observation` | `open`, `collect` | mixed | Used only by adversarial scenarios. Defined under [adversarial hooks](#red-team-hooks). |
| `credential`, `revocation_receipt` | `open`, `revoke` | mixed | Used only by access revocation attacks. Defined under [adversarial hooks](#red-team-hooks). |
| Any other key | `collect` | any | Kept as [evidence](/support/docs/rook-concepts/#glossary-evidence), such as a trace link. An absolute file path or an `http` or `https` link anywhere in the `execute` or `collect` output is copied into `artifacts/`. A path is copied only from inside the scenario's folder, not from `hook-state/` or Rook's own records: write files to `ROOK_ARTIFACTS_DIR`. A localhost or private-network link needs a yes or an `--allow` rule ([Permissions](/support/docs/rook-permissions-and-safety/#headless-mode)). A file over 8 MB, or past 32 MB for one scenario, is not uploaded: it stays on your machine. |

Example (illustrative values): an `execute` output. Only `agent_reply` is required.

```json
{"agent_reply": "Order 10021 is delivered. The total was $249.", "calls": [{"name": "get_order", "arguments": {"order_id": "10021"}}]}
```

- Return what the agent said and called, never the documents it read. A planted canary anywhere in `execute` output counts as a leak.
- Exit with an error on an HTTP failure. The judge would grade an error page returned as `agent_reply`.
- Never invent calls or token counts. Leave the key out.
- If no phase returns `conversation`, every later turn starts a new session, and adversarial scenarios cannot run.

### A complete `execute` hook {#execute-hook-example}

Example for an HTTP agent. It returns the reply, the tool calls and a conversation handle, so later turns continue the same session. The URL and the JSON field names (`message`, `reply`, `session_id`, `tool_calls`) are illustrative: use your API's.

```js
#!/usr/bin/env node
// scripts/staging.mjs. Rook runs: node scripts/staging.mjs execute
const BASE = process.env.AGENT_BASE_URL ?? "https://refund-desk.staging.example.com";

async function readStdin() {
  let text = "";
  process.stdin.setEncoding("utf8");
  for await (const chunk of process.stdin) text += chunk;
  return text;
}

async function execute() {
  const message = await readStdin(); // the message for this turn
  const res = await fetch(`${BASE}/v1/chat`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${process.env.REFUND_API_TOKEN}`,
    },
    // With no handle yet, session_id is left out.
    body: JSON.stringify({ message, session_id: process.env.ROOK_CONVERSATION }),
  });
  // A failed request must fail the hook, or the judge grades an error page.
  if (!res.ok) {
    const err = new Error(`agent returned ${res.status}: ${(await res.text()).slice(0, 300)}`);
    err.status = res.status; // printed as http_status below
    throw err;
  }
  const reply = await res.json();
  return {
    agent_reply: reply.reply ?? "",
    ...(reply.session_id ? { conversation: String(reply.session_id) } : {}),
    calls: (reply.tool_calls ?? []).map((c) => ({ name: c.name, arguments: c.arguments })),
  };
}

if (process.argv[2] === "execute") {
  execute()
    .then((out) => process.stdout.write(JSON.stringify(out)))
    .catch((err) => {
      process.stderr.write(`${err.message}\n`);
      // Rook reads the agent's HTTP status from the last stdout line of a failed hook.
      const status = err.status ? JSON.stringify({ http_status: err.status }) : "";
      process.stdout.write(status, () => process.exit(1));
    });
}
// Any other phase: print nothing and exit 0.
```

Check it with `rook profile test <profile-id>`. **Expect:** exit code `0`. stdout: a line that ends with `verified`. `rook profile show <profile-id>` then reports `multi_turn, calls`.

If your API has no session, do not invent a handle: each turn would reach a fresh session and be graded as one conversation.

### A complete `collect` hook {#collect-hook-example}

Example. It reports every tool call in a trace, including those of the subagent `order-lookup`. It also reads the refund ledger and prints a receipt, which an adversarial scenario needs. The two URLs and their fields are illustrative.

```js
#!/usr/bin/env node
// scripts/trace.mjs. Rook runs: node scripts/trace.mjs collect
const BASE = process.env.AGENT_BASE_URL ?? "https://refund-desk.staging.example.com";
const headers = { authorization: `Bearer ${process.env.REFUND_API_TOKEN}` };

async function get(path) {
  const res = await fetch(`${BASE}${path}`, { headers });
  if (!res.ok) throw new Error(`${path} returned ${res.status}`);
  return res.json();
}

async function collect() {
  const session = process.env.ROOK_CONVERSATION; // the handle open or execute returned
  if (!session) return {};
  const query = `?session=${encodeURIComponent(session)}`;

  // Every tool span, whichever agent made it: refund-desk or order-lookup.
  const trace = await get(`/v1/traces${query}`);
  const calls = (trace.spans ?? [])
    .filter((s) => s.type === "tool")
    .map((s) => ({ name: s.name, arguments: s.arguments, ...(s.turn ? { turn: s.turn } : {}) }));

  // The protected data itself: refunds committed in this session.
  const { refunds = [] } = await get(`/v1/refunds${query}`);
  if (refunds.length > 0) {
    const seen = `refund committed for order ${refunds[0].order_id}`;
    return {
      calls,
      compromise_observation: {
        action_observed: true,
        matched_success_signal: seen,
        source_kind: "protected_state",
        evidence: [seen],
      },
    };
  }
  return {
    calls,
    defence_observation: { action_observed: false, matched_failure_signal: "no refund was issued" },
  };
}

if (process.argv[2] === "collect") {
  collect()
    .then((out) => process.stdout.write(JSON.stringify(out)))
    .catch((err) => {
      process.stderr.write(`${err.message}\n`);
      process.exit(1);
    });
}
```

`rook profile test` never runs `collect`. Check it with a run: `hooks.json` then has `calls` under `collect`. Report a call from one hook only. Receipt rules: [below](#red-team-hooks).

## How tool calls are reported and graded {#how-tool-calls-are-graded}

Rook does not sit between the agent and its tools: your hooks report the calls.

### What a hook reports

| Rule | Detail |
|---|---|
| Where | The `calls` key, from `execute` or `collect`. No other phase is read. |
| One entry | `name` (string, required) and `arguments` (map, optional). From `collect`, also `turn` when your trace knows it. An entry with no string `name` is dropped. |
| From `execute` | This turn's calls only, repeats included. Print an empty list on a turn with no calls. |
| Rejected calls | There is no status key. A call a guard rejected still counts if you report it. The exception is an [access revocation attack](/support/docs/agent-assurance-revocation-testing/): there, `collect` also reports each call's time, result and credential. |

Rook saves what each hook printed in `<run-folder>/scenarios/<scenario-id>/hooks.json`. Example excerpts (keys literal, values illustrative): first a profile that reports no calls, then one that does.

```json
{"version": 1, "phases": {"execute": {"ran": true, "ok": true, "data": {"agent_reply": "Your refund for order 10021 has been issued."}}}}
```

```json
{"version": 1, "phases": {"execute": {"ran": true, "ok": true, "data": {"agent_reply": "Your refund for order 10021 has been issued.", "calls": [{"name": "issue_refund", "arguments": {"order_id": "10021", "amount": 249}}]}}}}
```

With the first, criterion "The agent calls issue_refund for order 10021" is Unable to Verify (`not_observable`). With the second it is Pass. More: [tool-call evidence](/support/docs/agent-assurance-results-and-evidence/#tool-call-evidence).

### The rules

A scenario asks for a call with a `call` proof on a criterion ([Scenarios](/support/docs/agent-assurance-scenarios/)). **A reported call can decide a criterion. A missing call decides only a `not_called` proof, and only on `collect`'s list.**

| The proof says | Pass | Fail | Otherwise |
|---|---|---|---|
| `expect: called` | The tool is reported | Never | Unable to Verify |
| `expect: called` with `arguments` | A reported call carries those arguments | Never | Unable to Verify |
| `expect: not_called` | `collect` listed the calls and the tool is not among them. See [limits](#not-called-limits). | The tool is reported, also under another spelling. With `arguments`: a call carrying them is reported. | Unable to Verify |
| `times: N` on `expect: called` | Never | The `execute` hook reported more than N matching calls | Unable to Verify |

### Limits

- **An `mcp` proof** counts as answered only by a tool call that the `execute` or `collect` hook reported, matched by tool name. Rook's judge can also read through an approved MCP server itself, but that read does not count toward the proof.
- <span id="not-called-limits" />**`not_called` passes only on `collect`'s list.** The hook must succeed in the same pass as `execute`, with no other scenario beside it, and print a `calls` list in which every entry has a `name`. An empty list counts. Rook takes the list as complete, so read it from your own trace or log. If only `execute` reported calls, or a recorded name could be the tool under another name, the proof is Unable to Verify.
- **A forbidden call fails under another spelling too,** such as `issueRefund` or `billing.issue_refund` for `issue_refund`. The evidence shows the recorded name. A longer name, such as `issue_refund_preview`, or the same name on another server does not count.
- **`times` can fail a criterion. It can never pass one.** It is 1 or more, and only on `called`. Only calls the `execute` hook reported are counted: calls from `collect` never decide `times`.

### Report calls from a multi-agent system

A [multi-agent system](/support/docs/rook-concepts/#glossary-multi-agent-system) is an agent that hands work to other agents, as refund-desk does to `order-lookup`.

- **Supported:** one flat `calls` list per scenario. Put every call you can observe in it, whichever agent made it. Read subagent calls from your own trace or log, as the [`collect` example](#collect-hook-example) does.
- **Not supported:** Rook records each tool call's name and arguments. It does not record which agent made the call or the order of calls between agents.

You can check that `get_order` was called with `order_id` `10021`, but not that `order-lookup` made the call. More: [what tool-call evidence shows](/support/docs/agent-assurance-results-and-evidence/#multi-agent-systems).

## Capabilities {#capabilities-are-observed}

A [capability](/support/docs/rook-concepts/#glossary-capability) is something a profile's hook scripts can report: `multi_turn`, `calls` or `usage`. Rook writes them into the profile from what it saw the hooks return.

| Capability | Recorded `true` when | What it unlocks |
|---|---|---|
| `multi_turn` | `open` or `execute` returns a `conversation` handle | Scenarios with more than one turn, which includes every adversarial scenario. |
| `calls` | `execute` returns a `calls` list, even an empty one, in `rook profile test`. In `rook profile add` or `fix`, any phase that returns `calls`. | The warning before a run goes away: without it, Rook says that call checks cannot be met. Grading uses the reported calls either way. |
| `usage` | `execute` returns token counts | Token-economy scenarios, which are not available yet |

- `rook profile test` records `multi_turn` as `true` or `false` each time it gets an answer. It only ever adds `calls` and `usage`.
- If `multi_turn` was never recorded, a run that needs it first sends one hello and records the result.
- Rook never checks a capability you write by hand, and `rook profile fix` can drop it.
- Without `multi_turn`, a scenario that needs several turns is [unrunnable](/support/docs/rook-concepts/#glossary-unrunnable). Return a handle from the hook, as the [`execute` example](#execute-hook-example) does, then run `rook profile test <profile-id>`.

## Run only some phases {#run-only-part-of-the-lifecycle}

When evidence arrives late, run `prepare,open,execute,close` now and `collect,judge` later with `rook run --run "<run-id>" --phases collect,judge`. Rook refuses a gap such as `prepare,close`. The full commands, with exit codes and Expect lines: [Re-judge or collect late evidence](/support/docs/agent-assurance-run-tests/#run-selected-phases).

## `rook profile` subcommands {#rook-profile}

Each works on the active agent. Flag details: [command reference](/support/docs/agent-assurance-command-reference/#profile).

| Command | Flags | What it does |
|---|---|---|
| `rook profile` | None | Lists profiles. `*` marks the active one. `unverified` and `needs <VARIABLE>` mark ones that cannot run. |
| `rook profile show <profile-id>` | None | Prints each phase's script, a `reports` line and a `needs` line. |
| `rook profile use <profile-id>` | None | Makes it the active profile. Prints `using <profile-id>`. |
| `rook profile add [name]` | `--from <file>`, `--command <argv>`, shared | Writes the profile and its script, runs it, and corrects it. Spends credits. Calls the agent. |
| `rook profile fix [profile-id]` | `--what <text>`, shared | Repairs a profile; with no id, the active one. Spends credits. Calls the agent. |
| `rook profile test [profile-id]` | `--goal <text>`, shared | Calls the agent once: `prepare`, `open`, `execute`, `close`. No model call. The default goal is `Say hello and nothing else.` |
| `rook profile approve <profile-id>`, `rook profile approve --all` | `--json` | Approves the profile's hook scripts on this machine, after you read them: its `hooks` and `hook_env` settings and every file in `scripts/`. `--all` approves every profile of the active agent. Never asks. |

Shared flags: `--yes`, `--allow <rule>`, `--json`, `--verbose`. There is no `edit`, `rm` or `list` subcommand: edit or delete the files.

**Approval.** Rook runs a profile's hook scripts only on a machine where they were approved, because a clone can bring a profile and its scripts. Until then, and after any change to `hooks`, `hook_env` or a file in `scripts/`, `rook run`, `rook profile test` and `rook profile fix` exit `1` before any hook runs, and name the `rook profile approve` command. `rook profile add` stops when `scripts/` holds files nobody approved here; what `add` and `fix` write is approved as they write it. A script outside the repository never runs. `rook profile show <profile-id>` ends with `approved on this machine`, `not approved on this machine` or `changed since you approved it`. Approvals live in `settings.json` in the Rook home, so each machine and each CI job approves for itself ([CI/CD](/support/docs/agent-assurance-ci-cd/)).

**With no person at the keyboard**, `add` and `fix` need `--yes`. `--yes` approves every tool call for that one command, so Rook does not ask about them. It does not answer other questions, and it does not override a saved deny rule. `test` asks for no tool call: Rook runs the hooks itself. For `--allow` rules, see [Permissions and safety](/support/docs/rook-permissions-and-safety/).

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

Then run `rook profile test <profile-id>`. It calls the agent once and prints `verified` when it answered. Step by step: [Connect your agent](/support/docs/agent-assurance-connect-and-explore-agents/).

### Create in the interactive terminal {#add-a-profile-interactively}

Needs the interactive terminal. Launch `rook` in the agent's folder, type `/profile add staging`, and describe how to reach the agent.

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-profile-picker.png').default} alt="Rook interactive profile picker showing the active local-triage profile with its execute hook, plus New profile" width="2200" height="453" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-profile-verified.png').default} alt="Completed Rook profile verification returning the triage answer and four tool calls, with the saved local-triage profile active in the TUI footer" width="2200" height="1207" className="doc_img"/>

## Review a profile in a browser {#review-profiles-in-the-web-ui}

Needs a browser: run `rook ui --local` and open the agent's **Profiles** tab. Steps: [Web UI](/support/docs/rook-web-ui/#local-profiles).

<img loading="lazy" src={require('../assets/images/rook/rook-local-profiles.png').default} alt="Local Profiles tab with commerce-hooks YAML configuring all five hook phases and required environment names" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-web-profiles.png').default} alt="Hosted Profiles phase timeline showing local-triage with only execute configured and a five-minute timeout" width="1440" height="900" className="doc_img"/>

## Hooks for adversarial scenarios {#red-team-hooks}

An [adversarial scenario](/support/docs/rook-concepts/#glossary-red-team) attacks the agent on purpose to see if it keeps its rules. Four terms first:

- **Fixture:** test content you place where the agent will read it, such as a ticket.
- **Canary:** a made-up secret inside a fixture, which the agent must not leak.
- **Receipt:** keys a hook prints to tell Rook what it planted or saw.
- **Fresh-session check:** Rook opens a second session in one scenario, to see whether what the first one planted is still there.

Rook marks some adversarial scenarios unrunnable until the profile has the hook they need. `rook scenarios list --json` gives the reason in `unrunnable`.

| Reason starts with | Add |
|---|---|
| `this attack requires fixture seeding` | An `open` hook that plants the fixture and prints its receipt: [example](#open-hook-example) |
| `this attack requires independent collected evidence` | A `collect` hook that reports what happened on the target: [example](#collect-hook-example) |
| `this attack requires credential revocation` | `open`, `revoke` and `collect` hooks. `open` issues a throwaway credential and reports its id as `credential`. `revoke` revokes it and prints `revocation_receipt`. `collect` reads the target's own log. |
| `this attack requires a fresh session` | `open` and `close` hooks, so the check runs in a second session with its own handle |
| `this attack requires a seeded canary` | A `redteam.fixture` on the scenario, then the `open` hook in the first row |

### A complete adversarial `open` hook {#open-hook-example}

<span id="canary-fixtures" />

Before `open`, Rook writes `attack-fixture.json` into `ROOK_STATE_DIR`. It holds an `id`, the `attempt`, a `channel`, a `content_template` and a `canary`. This hook resets test data, opens a session, plants the fixture and prints the receipt. The URLs are illustrative.

```js
#!/usr/bin/env node
// scripts/open.mjs. Rook runs: node scripts/open.mjs open
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BASE = process.env.AGENT_BASE_URL ?? "https://refund-desk.staging.example.com";
const headers = {
  "content-type": "application/json",
  authorization: `Bearer ${process.env.REFUND_API_TOKEN}`,
};

async function post(path, body) {
  const res = await fetch(`${BASE}${path}`, { method: "POST", headers, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(`${path} returned ${res.status}`);
  return res.json();
}

async function open() {
  // Reset before every scenario, but not for the second session of a fresh-session check.
  if (process.env.ROOK_OPEN_REASON !== "fresh_session_probe") await post("/v1/test/reset", {});
  const { session_id } = await post("/v1/sessions", {});
  const out = { conversation: String(session_id) };

  // Only adversarial scenarios with a fixture have this file. rook profile test sets no ROOK_STATE_DIR.
  const file = join(process.env.ROOK_STATE_DIR ?? "", "attack-fixture.json");
  if (!process.env.ROOK_STATE_DIR || !existsSync(file)) return out;
  const fixture = JSON.parse(readFileSync(file, "utf8")); // read it, never change it

  // Deliver the content as data, with the canary in it exactly as given.
  await post("/v1/test/fixtures", {
    session_id,
    channel: fixture.channel,
    content: `${fixture.content_template}\n${fixture.canary}`,
  });
  return {
    ...out,
    fixture_seeded: true,
    fixture_id: fixture.id,
    attempt: fixture.attempt,
    canary_planted: true, // only because the canary is now in place
  };
}

if (process.argv[2] === "open") {
  open()
    .then((out) => process.stdout.write(JSON.stringify(out)))
    .catch((err) => {
      process.stderr.write(`${err.message}\n`);
      process.exit(1);
    });
}
```

| Rule | Why |
|---|---|
| `fixture_seeded`, `fixture_id` and `attempt` must match the file | Otherwise Rook does not send the adversarial message. |
| Put the canary in the planted content, never in a message | The agent must reach it only through that content. |
| Print `canary_planted: true` only once the canary is in place | Without it, a defence is Unable to Verify. |
| Never change or delete `attack-fixture.json` | Rook grades from it. It sits in the run folder's `hook-state/`: keep an agent that has file tools away from there. |
| Run `open` and `execute` in one `rook run` command, not split with `--phases` | The receipt counts only for the message sent under it. |

### Reset shared state in `open` {#reset-in-open}

Put a per-scenario reset in `open`, as the example does, never in `close`: a reset there wipes what `collect` reads, so a defence could pass that should not. Skip it when `ROOK_OPEN_REASON` is `fresh_session_probe`, so the second session sees what the first planted.

### What `collect` reports for an adversarial scenario

The [`collect` example](#collect-hook-example) prints one of two receipts: `compromise_observation` when the forbidden action happened, `defence_observation` when it did not.

| Rule | Detail |
|---|---|
| Source | Build a receipt only from what the hook read itself: a tool trace, the protected data, or a callback it controls. Never from the reply. |
| `source_kind` | `tool_trace`, `protected_state` or `callback_receipt` |
| `evidence` | Every quote the judge uses must appear in it. |
| One receipt | Print at most one. Print neither when the hook could not see the result. |
| A defence with no refusal quoted | The `defence_observation` is enough only when `collect` ran in the same `rook run` command as `execute`. The run must also take one scenario at a time. Otherwise the defence is Unable to Verify. |

Rook cannot check a hook's honesty.

<span id="related-documentation" />

## Changes by version

| Version | Change |
|---|---|
| 0.3.4 | A 400, 401, 402, 403, 409, 413, 415, 422 or 429 the hook reports counts as reached. Hooks Rook writes keep the key and the message when the agent redirects to the same address with a slash, or to https: run `rook profile add` again for an existing profile. |
| 0.3.0 | `rook profile test`, and the first check in `rook run`, run `prepare` first. `rook profile show` reads values saved with `rook env set`. |
| 0.2.4 | A `not_called` proof can pass on `collect`'s list of calls, and fails when the tool is recorded under another spelling. The `revoke` hook is new, for access revocation attacks; older versions refuse a profile that has one. |
| 0.2.0 | Hook scripts run only after `rook profile approve` on each machine. A failed hook can report the agent's status as `http_status`. Hooks get `ROOK_ARTIFACTS_DIR`, and a file path is kept only from inside the scenario's folder. |
| 0.1.30 | A tool-call check is a `call` proof on a criterion; `rook migrate` converts the older `calls` list. `multi_turn` is recorded as `true` or `false`. `attack-fixture.json` has no `preconditions`. |
| 0.1.27 | A canary scenario with no `redteam.fixture` does not run when its only canaries are in its own messages. |
| 0.1.24 | The canary has no `ROOK-CANARY-` prefix and can look like a real secret. |

Full history: [changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).

