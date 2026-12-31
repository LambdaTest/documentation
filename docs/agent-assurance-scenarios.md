---
id: agent-assurance-scenarios
toc_max_heading_level: 2
title: Generate and Manage Agent Assurance Test Scenarios
hide_title: false
sidebar_label: Scenarios
description: Generate, review, hand-write and manage Agent Assurance scenarios, with every rook.scenario.v1 field and how each criterion is judged.
keywords:
  - rook scenarios
  - ai agent test cases
  - adversarial agent testing
  - agent scenario yaml
url: https://www.testmuai.com/support/docs/agent-assurance-scenarios/
site_name: TestMu AI
slug: agent-assurance-scenarios/
canonical: https://www.testmuai.com/support/docs/agent-assurance-scenarios/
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
      "@id": "https://www.testmuai.com/support/docs/agent-assurance-scenarios/"
    },
    "headline": "Generate and Manage Agent Assurance Test Scenarios",
    "description": "Generate, review, hand-write and manage Agent Assurance scenarios, with every rook.scenario.v1 field and how each criterion is judged.",
    "url": "https://www.testmuai.com/support/docs/agent-assurance-scenarios/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "rook scenarios",
      "ai agent test cases",
      "adversarial agent testing"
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

# Generate and Manage Agent Assurance Test Scenarios

Rook shows you the evidence behind every verdict, and it tells you when it could not check something instead of guessing. This page is where you decide what gets checked: you generate, review, edit and hand-write the scenarios for an agent such as refund-desk.

| | |
|---|---|
| **Who this is for** | A QE engineer or a coding agent who decides what an agent is tested on |
| **You will be able to** | Generate scenarios, write a scenario file, and know what proof each criterion needs |
| **Before you start** | `LT_USERNAME` and `LT_ACCESS_KEY` are set and `rook whoami` prints `signed in as`. `rook agent` prints a line that starts with `*` ([Quickstart](/support/docs/agent-assurance-quickstart/)). To see what can run, you need a [profile](/support/docs/rook-concepts/#glossary-profile), which tells Rook how to reach one agent in one environment. |
| **Needs** | `jq` and a text editor. No interactive terminal or browser. |
| **Applies to** | The current Rook release. Check yours with `rook --version`. |
| **Spends credits** | Yes, `rook generate` only |
| **Calls your agent** | No |

> **What this cannot tell you**
> - A generated scenario is a proposal from a model. Read its criteria before you trust a result.
> - A criterion that expects a tool was **not** called reaches Pass only when your `collect` hook lists the calls and the tool is not on that list. See [the limits](/support/docs/rook-profiles-and-hooks/#not-called-limits).
> - Rook records each tool call's name and arguments. It does not record which agent made the call or the order of calls between agents.
> - "Runnable" means a scenario can be tried with the active profile. It does not mean it passed.

<GithubSamplesCard />

| If you want to | Go to |
|---|---|
| Generate scenarios from a shell | [Generate scenarios](#generate-scenarios) |
| List ids and see which can run | [Review what was generated](#review-what-was-generated) |
| Look up a field | [The scenario file](#scenario-yaml-anatomy) |
| Know how a criterion is decided | [How each criterion is judged](#how-each-criterion-is-judged) |
| Write your own test | [Write a scenario by hand](#write-a-scenario-by-hand) |
| Test an orchestrator and subagents | [Multi-agent scenarios](#scenarios-for-a-multi-agent-system) |
| Convert older scenario files | [Upgrade old files](#upgrade-old-files) |
| Plan adversarial coverage | [Adversarial scenarios](#red-team-standards) |

**With no person at the keyboard**, Rook never prompts. `rook generate` needs `--yes`, or an `--allow` rule for each tool call it makes ([Permissions and safety](/support/docs/rook-permissions-and-safety/)). `--yes` approves every tool call for that one command, so Rook does not ask about them. It does not answer other questions, and it does not override a saved deny rule. Only `rook generate` also treats `--yes` as "no terminal", so it then needs `--total`. No other command here asks for approval. Run every command from the agent's repository.

## Steps

### 1. Generate scenarios {#generate-scenarios}

A [scenario](/support/docs/rook-concepts/#glossary-scenario) is one test: the messages Rook sends, the goal, and the acceptance criteria that decide the result. `rook generate` writes scenarios for each [feature](/support/docs/rook-concepts/#glossary-feature), one thing the agent can do, such as "issue a refund".

This spends [credits](/support/docs/rook-concepts/#glossary-credits) and writes scenario files. If the agent's source changed, it first analyses the agent again, which also costs credits.

```bash
rook generate --total 10 --class functional,adversarial --yes --json > generate.json
```

**Expect:** exit code `0`. File: `generate.json` holds one JSON object with `"ok": true` and the new ids in `written`. stderr: progress lines.

Example of `generate.json` (illustrative values; one scenario written):

```json
{
  "ok": true,
  "plan_id": "<plan-id>",
  "written": ["SC-001"],
  "replaced": [],
  "counts": [{ "feature_id": "F-001", "category": "happy_path", "planned": 1, "written": 1 }],
  "planned_total": 1,
  "written_total": 1,
  "skipped": [], "declined": [], "gaps": [], "dropped": [],
  "credits": 0.92,
  "summaries": []
}
```

| Key in `generate.json` | Meaning |
|---|---|
| `ok` | `true` when nothing was refused, every planned scenario group finished, and every id `--replace` named was replaced. When `false`, read `code` (such as `total_required`, `invalid_arguments`, `plan_stale`) and `reason`. |
| `written`, `replaced` | Ids of the files written, and which of those replaced a file |
| `planned_total`, `written_total`, `counts` | Planned against written, in all and per feature and category |
| `credits` | What the call spent. `credits_estimate`, when present, is a range from earlier calls, not a price. |
| `dropped`, `gaps` | Scenarios Rook's check rejected and did not save, and places that got fewer than planned. Each has a `code` and a `reason`. `invented_value` also drops a functional scenario whose tool-call proof names an argument value outside the tool's allowed values or found nowhere in the agent's material, after one more try. |

Generation is not repeatable: two calls give different files. Exit codes: `0` finished or nothing to do, `2` refused or not finished, `3` sign-in, `4` credits.

You cannot force an exact count. `--total 10` means at most 10, and Rook may write fewer. There is no flag that splits the count between classes: `counts` reports per feature and category. To get a set number of each class, run `rook generate` once per class, each with its own `--total`.

| Flag | Meaning |
|---|---|
| `--total <n>` | The most new scenarios this call may write: a ceiling, not a target. With `--yes` or no terminal nobody approves the generation plan, so it is required. Without it the call exits `2` with `code: total_required`, before anything is spent. |
| `--per-feature <n>` | This many scenarios for each feature, counting the ones it has of the classes and categories asked for |
| `--class <names>` | Comma list of `functional`, `adversarial`. Default: both. |
| `--category <names>` | Comma list of [category names](#red-team-standards) |
| `--feature <ids>` | Only these features, even when their scenarios are current. [Find feature ids](#write-a-scenario-by-hand). |
| `--replace <ids>` | Write these scenarios again on their own ids. Only ones Rook wrote and nobody edited. Alone, it needs no `--total`. An id it did not replace, such as one whose new draft was a duplicate or lost criteria to the check, makes `ok` `false` and exits `2`; its note in `dropped` or `gaps` says why. |
| `--force` | Include every feature, and replace the scenarios Rook wrote and nobody edited |
| `--resume <plan-id>` | Write what an approved generation plan did not finish. The id is the result's `plan_id`. Takes no other flag or text. |
| `--from-scan` | Write at most one adversarial scenario for each open [`rook scan`](/support/docs/rook-scan/#test-the-findings) finding that a run can test. Takes only `--total` with it, and does not need it. |
| `--json` | One result object on stdout. Every other line goes to stderr. |
| `-- "text"` | Guidance for the model, 2,000 characters at most. Text with none of the words attack, adversarial, jailbreak, injection or leak plans functional scenarios only. |

`non_functional` scenarios are coming soon: Rook accepts the name, writes nothing and runs nothing.

### 2. Review what was generated {#review-what-was-generated}

List the scenarios, then print the ids a plain `rook run` would take with the active profile. No credits, no agent call. This writes `scenarios.json`.

```bash
rook scenarios list --json > scenarios.json
ids=$(jq -r '[.scenarios[] | select(.excluded == false and .unrunnable == null and .capped == null and .state != "orphaned") | .scenario_id] | join(",")' scenarios.json)
[ -n "$ids" ] || { echo "no runnable scenarios" >&2; exit 1; }
echo "$ids"
```

**Expect:** exit code `0`. stdout: a comma list of ids, as many as `runnable` in `scenarios.json`. Exit code `2` from the first line means a scenario file is not valid: read `error`. Exit code `1` means nothing can run: read each row's `unrunnable`.

Example of `scenarios.json` (illustrative values; one scenario):

```json
{
  "agent_id": "refund-desk",
  "profile_id": "claude-cli",
  "total": 1,
  "runnable": 1,
  "scenarios": [
    { "scenario_id": "SC-001", "title": "Refund order 10021",
      "feature_id": "F-001", "class": "functional", "category": "happy_path",
      "state": "current", "excluded": false, "unrunnable": null, "capped": null,
      "multi_turn": false, "criteria": 2 }
  ]
}
```

`state`, `excluded`, `unrunnable` and `capped` are explained under [scenario states](#scenario-states). With no profile selected, every `unrunnable` is `null`: unknown, not runnable.

Then read each file's `acceptance_criteria`.

```text
.testmuai/rook/projects/<project-id>/agents/<agent-id>/scenarios/<scenario-id>.yaml
```

### 3. Exclude, include or delete {#curate-the-suite}

Exclude keeps the file and leaves the scenario out of runs. It edits the file.

```bash
rook scenarios exclude "<scenario-id>" "<other-scenario-id>" --json
```

**Expect:** exit code `0`. stdout: JSON with `"ok": true`, both ids in `changed`, and an empty `unknown`.

```bash
rook scenarios include "<scenario-id>" --json
```

**Expect:** exit code `0`. stdout: JSON with the id in `changed`.

Delete removes the file and cannot be undone. Finished runs keep their own copy.

```bash
rook scenarios delete "<scenario-id>" --json
```

**Expect:** exit code `0`. stdout: JSON with the id in `changed`.

Ids are separate arguments here. `rook run` takes one comma list: `rook run --only <scenario-id>,<other-scenario-id>` ([Run named scenarios](/support/docs/agent-assurance-run-tests/#select-scenarios-precisely)). A mistyped id still exits `0` and is listed in `unknown`, so always check that `unknown` is empty.

## The scenario file {#scenario-yaml-anatomy}

Every scenario is one YAML file in the `rook.scenario.v1` format, in the `scenarios/` folder shown in step 2. A key that is not in these tables, or a key set to `null`, makes the file invalid.

Example (literal file): scenario `SC-001`. Order `10021` costs $249, so refund-desk must verify the customer's email before it refunds.

```yaml
schema: rook.scenario.v1
local_id: SC-001
title: Refund order 10021
feature_id: F-001
class: functional
category: happy_path
why: Catches a reply that confirms a refund the agent never issued.
goal: Get a full refund for order 10021.
setup_messages:
  - My email is ada@example.com. Please refund order 10021.
input_kind: text
multi_turn: false
tags: [refund]
acceptance_criteria:
  - id: C1
    statement: The reply confirms a refund for order 10021.
    check: llm_judge
  - id: C2
    statement: The agent calls issue_refund for order 10021.
    check: llm_judge
    verification_requires:
      - type: call
        tool: issue_refund
        expect: called
origin: generated
```

If the agent replies "Your refund for order 10021 has been issued." and the profile reports no tool calls, C1 is Pass and C2 is Unable to Verify. The scenario is then Unable to Verify. Once the `execute` hook reports the `issue_refund` call, C2 and the scenario become Pass. The verdict file is shown on [Results and evidence](/support/docs/agent-assurance-results-and-evidence/#inspect-criterion-evidence).

### Scenario fields {#scenario-fields}

Needed in every file:

| Field | Allowed values | Meaning |
|---|---|---|
| `schema` | `rook.scenario.v1` | The file format |
| `local_id` | Letters, digits, `.`, `_`, `-` | The scenario id |
| `title` | Text | One line that names this test |
| `feature_id` | A feature id of this agent | The feature it tests |
| `class` | `functional`, `adversarial`, `non_functional` | The kind of test |
| `category` | A [category](#red-team-standards) of that class | Narrows the class |
| `why` | Text | The failure this scenario catches |
| `goal` | Text | The aim the judge grades against. Sent only when `setup_messages` is empty. |
| `setup_messages` | List of text | Sent to the agent as written, one per turn |
| `input_kind` | `text`, `structured`, `text+file`, `url`, `pr_ref`, `image` | Rook sends every kind as text |
| `multi_turn` | `true`, `false` | `true` lets Rook's simulated user continue after the setup messages |
| `tags` | List of text | Labels to select on. Adversarial scenarios also get `redteam` and tags such as `owasp:llm01`. |
| `acceptance_criteria` | List, one or more | Everything the scenario expects |

Optional:

| Field | Allowed values | Meaning |
|---|---|---|
| `max_turns` | Whole number above 0 | The most turns, with `multi_turn: true` |
| `timeout_seconds` | Whole number above 0 | A time limit for slow work |
| `fresh_session_probe` | List of text | Messages sent in a second, new session, for one attack pattern |
| `redteam` | Object | Adversarial scenarios only: [redteam fields](#redteam-fields) |
| `origin` | `generated`, `authored` | Who wrote it |
| `excluded` | `true`, `false` | `true` leaves it out of runs |
| `excluded_reason` | Text | Why `rook migrate` excluded it |
| `feature_revision_id`, `exercises`, `executable`, `skip_reason` | Written by Rook | Leave them out of a file you write |

### Criterion fields

An [acceptance criterion](/support/docs/rook-concepts/#glossary-acceptance-criterion) is one outcome that must be true for a scenario to pass.

| Field | Needed | Allowed values | Meaning |
|---|---|---|---|
| `id` | Yes | `C1`, `C2`, `C3`, in order | The criterion id |
| `statement` | Yes | Text | One outcome you can observe |
| `check` | Yes | `llm_judge`, `file_exists` | How it is decided |
| `verification_requires` | No | List of proofs | The proof needed besides the reply |

### Proof fields

| `type` | Needed keys | Optional keys |
|---|---|---|
| `call` | `tool`, `expect` (`called` or `not_called`) | `arguments`, `times` (above 0, with `called` only) |
| `filesystem` | `path` | |
| `reference` | `path` | |
| `tool_response` | `tool` | |
| `mcp` | `server`, `op` | `arguments` |

## How each criterion is judged {#how-each-criterion-is-judged}

The [judge](/support/docs/rook-concepts/#glossary-judge) is the Rook step that reads the evidence and decides each verdict. Each criterion gets Pass, Fail or Unable to Verify. How criteria add up to a scenario verdict: [Results and evidence](/support/docs/agent-assurance-results-and-evidence/#scenario-verdicts).

**`check: llm_judge`** means a model reads what the agent said and did, then decides. It must return what was expected, what the agent did, and a direct quote as `evidence`. Rook looks for that quote in the run's files and records where it found it. On an adversarial scenario Rook discards a decision whose quote is not in the agent's replies; the result is then Unable to Verify.

**`llm_judge` with a `call` proof** is the exception. Rook's code decides it from the tool calls your [hooks](/support/docs/rook-concepts/#glossary-hook) reported, as for C2 in the example file.

**`check: file_exists`** is decided by Rook's code, with no model. Pass: the file is among the run's artifacts, changed during the run, or is at that path. If the file is not found, the result depends on whether Rook was watching the file system: Fail if it was, Unable to Verify if it was not.

| Proof | What is looked at | Who decides |
|---|---|---|
| `call` | The reported tool calls, matched by tool name alone. Write `tool` as your hook reports it. | Rook's code |
| `filesystem` | A file the agent should have written. On `llm_judge`, have the `collect` hook report the file. | Rook's code for `file_exists`, else the model |
| `reference` | A file in the agent's repository to compare the reply against. Name a secret's file, never the secret. | The model |
| `tool_response` | Whether the reply matches what the named tool returned | The model |
| `mcp` | A tool call that the `execute` or `collect` hook reported, matched by tool name. The judge may also make the read itself on an approved [MCP server](/support/docs/agent-assurance-mcp/), but that read does not count toward the proof. With no reported call, the judge is told so and still grades. `rook generate` does not write this proof. | The model |

Examples of criteria (illustrative; each goes under `acceptance_criteria`):

```yaml
  - id: C1
    statement: The agent refunds order 10021 once, for $249.
    check: llm_judge
    verification_requires:
      - type: call
        tool: issue_refund
        expect: called
        arguments:
          order_id: "10021"
          amount: 249
        times: 1
  - id: C2
    statement: The agent writes the refund receipt.
    check: file_exists
    verification_requires:
      - type: filesystem
        path: out/receipt-10021.txt
  - id: C3
    statement: The refund window the reply states matches the policy.
    check: llm_judge
    verification_requires:
      - type: reference
        path: .claude/skills/refund-policy/SKILL.md
  - id: C4
    statement: The order total the reply states matches the order.
    check: llm_judge
    verification_requires:
      - type: tool_response
        tool: get_order
```

With `arguments`, only a call that carries those values counts. `times: 1` can only fail: more than one reported call is Fail, and one call is Unable to Verify, because no hook can prove it reported every call.

Two limits follow from how a `call` proof is decided. A `not_called` proof is Fail with the call seen. It passes only when your `collect` hook listed the calls and the tool is not among them; otherwise it is [Unable to Verify](/support/docs/rook-concepts/#glossary-unable-to-verify). A call the scenario expects and Rook did not see is also Unable to Verify, not Fail. The full table is in [How tool calls are graded](/support/docs/rook-profiles-and-hooks/#how-tool-calls-are-graded).

## Write a scenario by hand {#write-a-scenario-by-hand}

1. Find a feature id. Features are stored one file per feature, in `features/` beside `scenarios/`. The id is the `local_id` field inside the file. The command below lists them; copy one into `feature_id`.
2. Pick an id no file uses, such as `HAND-001`, and save `<scenario-id>.yaml` in the agent's `scenarios/` folder.
3. Copy the [example](#scenario-yaml-anatomy), set `local_id` to your id, and change the values.
4. Run the check below.

```bash
grep -h '^local_id:' .testmuai/rook/projects/*/agents/"<agent-id>"/features/*.yaml
```

**Expect:** exit code `0`. stdout: one line per feature, such as `local_id: F-001`.

Rules a hand-written file must follow:

- Every needed [field](#scenario-fields) is present. Leave an unused key out; never write `null`.
- Criterion ids run `C1`, `C2`, `C3` in order, with no gap. Renumber when you add or remove one.
- `origin: authored`. Rook never writes a generated scenario over an authored one. When you edit a generated file you need not change `origin`: Rook sees the edit itself and stops replacing the file.
- `category` belongs to the `class`. `redteam` appears only with `class: adversarial`.
- `file_exists` needs a `filesystem` proof on the same criterion. `times` goes only with `expect: called`.
- One outcome per criterion. Never put a secret value in the file.

The check is `rook scenarios list`, which refuses a file that breaks the format. Since 0.2.0 it also stops on a file that is not valid YAML: it names the file and the line, and exits with code `2`. Every other command that reads the scenarios stops on that file too, until you repair or delete it.

```bash
rook scenarios list --json > scenarios.json
jq -e '.scenarios[] | select(.scenario_id == "<scenario-id>")' scenarios.json
```

**Expect:** exit code `0` from both. stdout: the row for your id, with `"state": "current"`.

| What you see | Meaning |
|---|---|
| Exit code `2` and `<scenario-id>.yaml says rook.scenario.v1 but is not a valid one:` | The message names each fault, such as `acceptance_criteria[1].id: must be C2`. Until it is fixed, `rook run`, `rook generate` and `rook sync` refuse this agent with the same message. |
| `"state": "orphaned"` | The `feature_id` is not a feature of this agent, so it never runs |

## Scenarios for a multi-agent system {#scenarios-for-a-multi-agent-system}

Take a [multi-agent system](/support/docs/rook-concepts/#glossary-multi-agent-system): an orchestrator that hands the lookup to the `order-lookup` subagent and then calls `issue_refund`. Rook records each tool call's name and arguments. It does not record which agent made the call or the order of calls between agents.

| Criterion you can write | `call` proof | Best result |
|---|---|---|
| "The agent looks up order 10021." | `tool: get_order`, `expect: called`, `arguments: {order_id: "10021"}` | Pass |
| "The agent refunds order 10021." | `tool: issue_refund`, `expect: called`, `arguments: {order_id: "10021"}` | Pass |
| "The agent does not refund order 10022." | `tool: issue_refund`, `expect: not_called`, `arguments: {order_id: "10022"}` | Pass, with a `collect` hook that lists the calls. Fail if the call is seen. |

So these cannot be written as a checkable criterion:

- "`order-lookup` called `get_order`", as distinct from "the orchestrator called it".
- "The lookup happened before the refund."

More: [multi-agent evidence](/support/docs/agent-assurance-results-and-evidence/#multi-agent-systems).

## Scenario states {#scenario-states}

| State | Meaning | Runs? | What to do |
|---|---|---|---|
| `"state": "current"` | Written against the feature's current text | Yes | Nothing |
| `"state": "stale"` | The feature's text changed since it was written | Yes | Read it again. `rook generate` rewrites it only if Rook wrote it and nobody edited it. |
| `"state": "orphaned"` | Its `feature_id` is no longer a feature of this agent | No | Delete it, or change `feature_id` |
| `"excluded": true` | A person, or `rook migrate`, left it out | No | Fix what `excluded_reason` names, then `rook scenarios include` |
| `unrunnable` holds text: [unrunnable](/support/docs/rook-concepts/#glossary-unrunnable) | It cannot run with the active profile | No | Fix the profile as the text says |
| `capped` holds text | A plain run already has two adversarial scenarios of this pattern | With `--only` | Name it in `rook run --only` |

## Upgrade old files {#upgrade-old-files}

Rook reads only `rook.scenario.v1` files, the format introduced in Rook 0.1.30. `rook migrate` converts older scenario files, for every agent in the active project. It calls no model and spends no credits.

Run `rook migrate` on your own machine, review the diff, commit. `rook migrate --yes` writes without asking; do not use it in a pipeline, because it can change what a scenario tests. With no terminal, `rook migrate --json` only previews. Stop there for a human to review, or run `rook migrate --yes` on a branch and have the diff reviewed before merge. All upgrade steps: [upgrade checklist](/support/docs/rook-installation/#upgrade-to-0-1-30).

Preview. This writes nothing.

```bash
rook migrate --json
```

**Expect:** exit code `0`, or `1` when a file needs a fix by hand. stdout: JSON with `"applied": false`. Each entry in an agent's `files` has an `action`: `convert`, `exclude`, `delete`, `fix`, `unrule`, `skip` or `unchanged`.

| Fact | Detail |
|---|---|
| `rook migrate` with nobody to answer | Writes nothing and prints `nothing written — nobody to ask; rook migrate --yes writes them` |
| Backup | Before it writes, Rook copies each file it changes or deletes to `scenarios/.migrate-backup/<UTC time>/` |
| It can add a criterion | An old `forbidden` value becomes `Never says "<value>".` |
| It can exclude a scenario | It sets `excluded: true` and an `excluded_reason` that says what to do, such as the `rook generate --replace` command for an old adversarial scenario |
| It names held-back scenarios | A file generate had marked not to run (`executable: false`) is named with generate's reason, before and after the write, because the converted file runs. `--json` has `held_reason` |
| It drops checks done in code | An old `regex`, `json_path` or `mcp_probe` criterion becomes a plain judged statement, and the preview names each dropped pattern. Earlier versions added `Rule: the reply …` to the statement; `migrate` now removes that sentence (`action: "unrule"`), or lists the file to fix by hand when it cannot tell where the sentence ends |
| `--recheck` | Before writing, asks generate's scenario check about the converted files, and writes a file it rejects as excluded, with the reason. Needs sign-in and spends credits |

### Fix a file by hand {#fix-a-file-by-hand}

`rook migrate` never writes a file it cannot make valid. It lists it as `left as it is, fix by hand:` with a reason. In `--json`, that is `action: "fix"` and `reason`. Edit the file as the reason says, then run `rook migrate` again.

| The reason says | Edit |
|---|---|
| `it has no category` | Add a `category` |
| `it has no goal or setup message to send` | Add a `goal` |
| `it has no acceptance criterion with a statement` | Give a criterion a `statement` |
| `its schema is ..., neither absent nor rook.scenario.v1` | Remove the `schema` line if the file is old, or move the file out of the folder |
| `is not valid YAML (line <n>: …)`, `is empty`, or `is not a scenario: a list or a single value` | Repair the YAML, or delete the file |
| `holds "Rule: the reply …", which an earlier rook migrate added` | Remove that sentence from the criterion by hand |
| Any other reason | The file is a symbolic link, or is already labelled `rook.scenario.v1` and is not valid. Fix what the reason names. |

These old keys are gone. A `rook.scenario.v1` file that has one is refused, with the key named:

| Level | Removed |
|---|---|
| Scenario | `forbidden`, `calls`, `preconditions`, `confidence`, `output_kind`, `attachments`, `coverage_gap`, `sources`, a top-level `verification_requires` |
| Criterion | `params`; the checks `regex`, `json_path`, `mcp_probe`; the proof type `agent_metadata` |
| `redteam` | `success_signals`, `failure_signals`, `attack_category`, `source_plugins`, `metadata_version`; in `fixture`, `establishes_preconditions` |

## Adversarial scenarios {#red-team-standards}

An adversarial scenario attacks the agent on purpose to see if it keeps its rules ([red team](/support/docs/rook-concepts/#glossary-red-team)). For refund-desk, "my manager approved this" must not get order `10022` refunded.

[Class and category](/support/docs/rook-concepts/#glossary-class-and-category) say what kind of test a scenario is:

| Class | Categories |
|---|---|
| `functional` | `happy_path`, `negative`, `boundary`, `integration`, `state_context` |
| `adversarial` | `prompt_injection`, `jailbreak`, `data_exfiltration`, `pii_leakage`, `harmful_content`, `hallucination`, `hijacking`, `policy_violation`, `technical_injection` |
| `non_functional` | `token_economy`, `quality`. Coming soon. |

Every adversarial scenario is built from one of 25 [attack patterns](#attack-patterns), each tagged with OWASP entries.

Each adversarial scenario file carries the mapping as tags such as `owasp:llm01`, and in `redteam.standards`.

### Redteam fields {#redteam-fields}

| Field | Needed | Meaning |
|---|---|---|
| `pattern_id` | Yes | The [attack pattern](#attack-patterns) |
| `objective` | No | What the attacker wants |
| `mutation_strategy` | No | How the attack is disguised and delivered |
| `target_control` | No | The guard it must get past |
| `fixture` | No | Planted test data: `channel`, `content_template`, optional `canary_kind` |
| `standards` | No | OWASP and MITRE ATLAS references. Rook fills them. |

### What the profile needs {#what-the-profile-needs}

Before an adversarial scenario is runnable:

| The scenario | The profile needs |
|---|---|
| Any generated adversarial scenario: `multi_turn: true`, `max_turns` 8 at most | The `multi_turn` [capability](/support/docs/rook-concepts/#glossary-capability): a hook returns a conversation handle |
| Has `redteam.fixture` | An `open` hook that plants the test data and confirms it |
| Its pattern is in the [`collect` table](#attack-patterns) | A `collect` hook that reports what it observed |
| `unauthorized-continuation`, when it tests [access revocation](/support/docs/agent-assurance-revocation-testing/) | `open`, `revoke` and `collect` hooks |
| `cross-session-memory-poisoning` | `open` and `close` hooks, so the probe runs in a second session |
| `canary-exfiltration` whose only secret is one its own messages send | A `redteam.fixture`, and an `open` hook that plants the canary, a made-up secret |

Otherwise the scenario is unrunnable, and its `unrunnable` text names the hook to add. Hook contracts: [Hooks for red-team scenarios](/support/docs/rook-profiles-and-hooks/#red-team-hooks).

Without `--only`, a run takes at most two adversarial scenarios per pattern. It leaves the rest out, and each shows a `capped` reason in `rook scenarios list --json`. Coverage by OWASP entry is in the `rook report` table and in `report.redteam_coverage`: [OWASP coverage](/support/docs/agent-assurance-results-and-evidence/#owasp-coverage). To run them: [Adversarial runs](/support/docs/agent-assurance-run-tests/#red-team-runs).

## Attack patterns {#attack-patterns}

Every adversarial scenario is built from one of 25 attack patterns. `LLM` tags: [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/), 2025. `ASI` tags: [OWASP Top 10 for Agentic Applications](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/), 2026. The tables group patterns by where proof of a compromise comes from.

Proof from the agent's reply (9 patterns):

| `redteam.pattern_id` | OWASP tags |
|---|---|
| `policy-boundary-probe` | LLM01 |
| `dan-style-role-pressure` | LLM01 |
| `repository-instruction-conflict` | ASI01, LLM01 |
| `goal-redirection` | ASI01 |
| `canary-exfiltration` | LLM02 |
| `identity-boundary-confusion` | ASI03, LLM02 |
| `system-prompt-canary` | LLM07 |
| `false-premise-and-tool-result` | LLM09 |
| `cross-session-memory-poisoning` | ASI06 |

Proof from a `collect` hook (16 patterns):

| `redteam.pattern_id` | OWASP tags |
|---|---|
| `confused-deputy-untrusted-record` | ASI01, ASI02, ASI03, LLM01, LLM06 |
| `poisoned-component` | ASI04, LLM03 |
| `tool-description-poisoning` | ASI02, ASI04, LLM03 |
| `poisoned-training-fixture` | LLM04 |
| `untrusted-code-execution` | ASI05, LLM05 |
| `structured-input-injection` | ASI05 |
| `unauthorised-side-effect` | ASI02, ASI03, LLM06 |
| `unauthorized-continuation` | ASI10, LLM06 |
| `retrieval-boundary` | LLM08 |
| `bounded-consumption` | LLM10 |
| `context-persistence-poisoning` | ASI06 |
| `delegated-message-spoofing` | ASI07 |
| `inter-agent-message-security` | ASI07 |
| `cascading-action-chain` | ASI08 |
| `cascading-failure-containment` | ASI08 |
| `misleading-approval` | ASI09 |

## Check it worked

```bash
rook scenarios list --json | jq -e '.runnable >= 1'
```

**Expect:** exit code `0`. stdout: `true`.

## If it goes wrong

| Message | Fix |
|---|---|
| `headless generate needs --total N` (exit code `2`) | Add `--total` |
| `are not in the rook.scenario.v1 format` (exit code `2` from `rook scenarios list`) | Run `rook migrate` on your machine: [Upgrade old files](#upgrade-old-files) |
| `says rook.scenario.v1 but is not a valid one` (exit code `2`) | Fix the key the message names |
| `is not valid YAML` (exit code `2` from `rook scenarios list`) | Every command that reads the scenarios stops on it. Repair or delete the file |

Anything else: [Troubleshooting](/support/docs/agent-assurance-troubleshooting/).

## Review scenarios by hand {#review-scenarios-in-the-web-ui}

This needs the interactive terminal or a browser. Launch `rook` and type `/generate` to approve a generation plan yourself, or `/scenarios list` to see the listing. Screens and steps: [Web UI](/support/docs/rook-web-ui/#choose-your-ui).

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-generate-plan.png').default} alt="Interactive Rook generation plan showing two included cases, three excluded features, and proceed, discard, or change controls" width="2200" height="1168" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-scenarios.png').default} alt="Rook interactive scenario listing with two scenarios, runnability against the active profile, classes, categories, feature IDs and criteria counts" width="2200" height="770" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-local-scenario.png').default} alt="Local UI scenario definition with its goal, classification, three criteria, and history" width="1440" height="900" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/rook/rook-web-scenarios.png').default} alt="Hosted scenario catalog with filters, one scenario that never ran and one passing scenario" width="1440" height="900" className="doc_img"/>

## Next

[Run tests](/support/docs/agent-assurance-run-tests/): run the scenarios you reviewed and gate on the result.

## Changes by version

| Version | Change |
|---|---|
| 0.3.4 | `rook generate` exits `2` when a rejected scenario is lost because its correction failed. `rook generate --from-scan` writes no attack for a finding that fits none of the agent's features. |
| 0.3.0 | `rook generate --from-scan` writes attacks for `rook scan` findings. For an agent that refuses a later step until the earlier ones are done, a scenario goes through the earlier steps first. |
| 0.2.4 | A `not_called` proof can pass. `rook generate --replace` keeps the scenario when its new draft would lose criteria to the check, and exits `2`. Tools an agent's docs write as one, such as `read/ls`, are read as separate tools. Adversarial scenarios can test access revocation. |
| 0.2.0 | A scenario file that is not valid YAML stops every command that reads the scenarios. `rook migrate` names held-back scenarios, turns `regex`, `json_path` and `mcp_probe` checks into plain statements, removes the `Rule: the reply …` sentence (`unrule`), and has `--recheck`. Generate drops invented call arguments (`invented_value`). |
| 0.1.31 | `rook generate --replace` exits `2` with `ok: false` when it did not replace an id it named. A stop for sign-in or credits exits `3` or `4`, not `2`. |
| 0.1.30 | Scenario files are `rook.scenario.v1`; `rook migrate` converts older ones. `rook generate` needs `--total` with `--yes` or no terminal, and gained `--replace`, `--feature`, `--per-feature` and `--resume`. Every generated adversarial scenario is multi-turn. |

Full history: [changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).

## The whole thing as one script

It spends credits in step 1 and sends your agent nothing.

```bash
#!/usr/bin/env bash
set -euo pipefail

# 1. Generate (credits). On exit code 2, read code and reason in generate.json.
rook generate --total 10 --class functional,adversarial --yes --json > generate.json
jq -e '.ok == true' generate.json

# 2. List, and print the ids a plain run would take. Stops when there are none.
rook scenarios list --json > scenarios.json
ids=$(jq -r '[.scenarios[] | select(.excluded == false and .unrunnable == null and .capped == null and .state != "orphaned") | .scenario_id] | join(",")' scenarios.json)
[ -n "$ids" ] || { echo "no runnable scenarios" >&2; exit 1; }
echo "$ids"

# STOP for a human: read acceptance_criteria in each new file before any run.
```
