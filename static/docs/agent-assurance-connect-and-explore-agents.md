# Connect and Explore AI Agents

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Rook shows you the evidence behind every verdict, and it tells you when it could not check something instead of guessing. First it has to reach your agent. This page connects an agent such as `refund-desk`, running behind an HTTP API, and proves the connection works.

| | |
|---|---|
| **Who this is for** | A QE engineer or a coding agent connecting their own agent to Rook |
| **You will be able to** | Register an [agent](https://www.testmuai.com/support/docs/rook-concepts/#glossary-agent), create a profile that reaches it, and prove one real reply came back |
| **Before you start** | `LT_USERNAME` and `LT_ACCESS_KEY` are set, and `rook whoami` prints `signed in as`. A [project](https://www.testmuai.com/support/docs/rook-concepts/#glossary-project) is active: `rook project use "<name>"` ([Quickstart](https://www.testmuai.com/support/docs/agent-assurance-quickstart/)). You have a test URL and token for the agent. |
| **Needs** | Node.js, which runs the hook scripts. No interactive terminal or browser. |
| **Applies to** | Rook 0.1.30 |
| **Spends credits** | Yes, in steps 2 and 4, with no quote first |
| **Calls your agent** | Yes, in steps 4 and 5. In the sample, `issue_refund` only changes data held in memory. On a real agent it moves money and cannot be undone, so point Rook at a test target. |

> **What this cannot tell you**
> - `verified` means the agent answered once. It does not mean the answer was right.
> - Explore describes the agent from files. It does not prove the deployed agent matches them.
> - If the profile does not report tool calls, Rook cannot check any criterion about a tool.

| If you want to | Go to |
|---|---|
| Pick a way to connect | [How does Rook reach my agent?](#how-does-rook-reach-my-agent) |
| Know what explore does | [What explore reads](#what-explore-reads) |
| Copy one script | [One script](#the-whole-thing-as-one-script) |

## How does Rook reach my agent? {#how-does-rook-reach-my-agent}

Rook reaches an agent in one way only: through a [profile](https://www.testmuai.com/support/docs/rook-concepts/#glossary-profile). A profile tells Rook how to reach one agent in one environment. It names [hook](https://www.testmuai.com/support/docs/rook-concepts/#glossary-hook) scripts: a hook is a script that Rook runs at a named phase of a run. The `execute` hook sends the message and returns the reply.

There are no profile "types": you describe your agent, and `rook profile add` writes the script. Every field, phase and output key: [Profiles and hooks](https://www.testmuai.com/support/docs/rook-profiles-and-hooks/).

| Your agent is | Give `rook profile add` | The script then |
|---|---|---|
| Behind an HTTP API with a token | `--from <file>`: a cURL request or notes, with the token named as a variable | Sends the message and returns the answer field. This page's steps. |
| Started by one command line | `--command '<command line>'` | Passes the message to the command and returns what it prints |
| A Claude Code agent in `.claude/agents/` | `--command 'claude -p "{{goal}}"'` ([Quickstart](https://www.testmuai.com/support/docs/agent-assurance-quickstart/)) | The same |
| A streaming endpoint (SSE or websocket) | `--from <file>`, and say that it streams | Reads the whole stream and returns one complete reply |
| A job API that answers later | `--from <file>`: name the job id, the poll request and the end states | Polls until the job ends |
| Behind a login, or keeps its own session | `--from <file>`: describe the login and session calls | Also uses the `prepare`, `open` and `close` hooks |
| Something else | A file that describes it, or a hook you write yourself | Can call anything Node.js can. See the [hook contract](https://www.testmuai.com/support/docs/rook-profiles-and-hooks/#hook-output). |

**With no person at the keyboard**, Rook never prompts: add `--yes`. It approves every tool call for one command and does not override a saved deny rule. For `--allow` rules, see [Permissions and safety](https://www.testmuai.com/support/docs/rook-permissions-and-safety/).

## Steps {#steps}

Run every command from your agent's repository: Rook keeps its files there, in `.testmuai/rook/`. Replace `REFUND_API_TOKEN` and the URL with your own.

### 1. Store the token

The profile holds the token's name, never its value. This step stores the value in `~/.testmuai/rook/env.json`, outside your repository, where the hook can read it. No credits, no agent call.

Put one line, `REFUND_API_TOKEN=<your-test-token>`, in a file outside the repository, then run:

```bash
rook env set --from "$HOME/refund-desk.env"
```

**Expect:** exit code `0`. stdout: `stored: REFUND_API_TOKEN — rook env to list`.

Skip this step when your shell or CI already exports the variable: the shell's value wins. `rook env` lists names with masked values, `rook env show <NAME>` prints one in full, and `rook env rm <NAME>` forgets one. More: [Environment and secrets](https://www.testmuai.com/support/docs/rook-environment-and-secrets/).

### 2. Register the agent

[Explore](https://www.testmuai.com/support/docs/rook-concepts/#glossary-explore) is the step where Rook reads your codebase to find agents and what they do. It spends credits and writes files under `.testmuai/rook/`. It does not send your agent a message.

```bash
rook explore . --yes
```

**Expect:** exit code `0`. stdout: a line that starts with `written:`. Then `rook agent` prints a line that starts with `*` and names your agent.

**The headless limit.** With nobody to ask, Rook registers only an agent it is highly confident about: one that a file declares. For anything else it prints `below the floor, not accepted`. No flag overrides that.

Declaring files are `.claude/agents/<name>.md`, `.github/agents/<name>.md` and `agents.yaml`. With only code, prompts or a requirements document, use one of these:

- **Headless route:** add `.claude/agents/<name>.md` with `name:` and `description:` front matter, then explore again.
- **Interactive route:** run `rook explore .` in an interactive terminal and answer `yes`.

To steer explore, add free text after `--`, such as `rook explore . --yes -- "focus on the refund rules"`. It does not widen which folders Rook may read.

### 3. Describe the call

`rook profile add` needs to know how to call the agent. This writes `call.txt` here. Name the token variable. Never paste the token.

```bash
cat > call.txt <<'EOF_CALL'
POST https://refund-desk.staging.example.com/v1/chat
Send REFUND_API_TOKEN from the environment as a Bearer token.
Send the message in the JSON field "message".
Return the JSON field "reply" as agent_reply.
Return the list in "tool_calls" as calls.
There is no session.
To verify, ask: What is the status of order 10021?
Never call issue_refund while verifying.
EOF_CALL
```

**Expect:** exit code `0`. File: `call.txt`. The values are illustrative: use a URL and field names you have seen work.

### 4. Create the profile

This spends credits, calls your agent once or more, and writes a profile file and a hook script.

```bash
rook profile add staging --from call.txt --yes
```

**Expect:** exit code `0`. stdout: a line that starts with `written:` and ends with `profiles/staging.yaml`. For a first profile, also `staging is now the active profile`. If the agent already had a profile, run `rook profile use staging`.

Exit code `0` does not prove the profile works. A line that starts with `not verified —` means it was saved but the agent did not answer. Step 5 is the proof.

### 5. Test the profile

This sends your agent one read-only question through the saved hooks. Rook makes no model call.

```bash
rook profile test staging --goal "What is the status of order 10021?" --yes
```

**Expect:** exit code `0`. stdout: `staging: answered in <n>ms — verified`, then the agent's reply. Exit code `1`: the hook failed or returned an empty reply, and stderr says why.

| You see | It means |
|---|---|
| `verified` | The hooks ran and returned a reply that was not empty. Rook records this on your machine only. Read the reply: it must be the agent's answer, not a job id or a status. |
| `it reports calls` | The `execute` hook returned a list of tool calls, so Rook can check criteria such as "`get_order` was called". The line shows the first time Rook sees it. |
| No `calls` on the `reports` line of `rook profile show staging` | Rook sees only the reply. A criterion about a tool will be [Unable to Verify](https://www.testmuai.com/support/docs/rook-concepts/#glossary-unable-to-verify). Next: `rook profile fix staging --what "return the tool calls as calls" --yes`. |
| `it returned no conversation handle` | Scenarios with several turns, and all adversarial scenarios, will not run. |

How calls are reported and graded: [tool calls](https://www.testmuai.com/support/docs/rook-profiles-and-hooks/#how-tool-calls-are-graded).

## Check it worked

```bash
rook profile
```

**Expect:** exit code `0`. stdout: a line that starts with ` * staging`, with no `unverified` and no `needs` on it.

## What explore reads, and what it never does {#what-explore-reads}

Explore reads files in the folder you name: agent declarations (`.claude/agents/*.md`, `agents.yaml`, `.mcp.json`), prompts, code, tool lists, skills, policies, tests and requirements documents.

| Explore never | Detail |
|---|---|
| Invents a fact | An unknown stays unknown. If nothing settles whether a tool writes, Rook records `unknown`. |
| Sends your agent a message | Only a profile's hooks call the agent. Explore can start tool servers the workspace declares, to list their tools. |
| Reads a URL | Clone the repository first. |
| Removes an agent | Not with no terminal. |
| Uploads the result | It prints `on disk only — nothing has been recorded upstream`. [Sync](https://www.testmuai.com/support/docs/rook-concepts/#glossary-sync) uploads. |

Explore again after prompts, tools or policies change: Rook re-reads only what changed. `--force` re-reads everything.

## If it goes wrong

| Message contains | Fix |
|---|---|
| `below the floor, not accepted` | Declare the agent in a file, as in step 2, then explore again |
| `no active agent — rook agent use <id>` | Run `rook agent`, then `rook agent use <id>` |
| `not set on this machine — REFUND_API_TOKEN` | Repeat step 1, or export the variable |
| `not verified —` | `rook profile fix staging --yes`. It spends credits and calls your agent. |
| `the script ran and returned no answer — its extraction is wrong` | `rook profile fix staging --what "the answer is in the reply field" --yes` |

Every other message: [Troubleshooting](https://www.testmuai.com/support/docs/agent-assurance-troubleshooting/#profile-and-hooks).

## Next

[Scenarios](https://www.testmuai.com/support/docs/agent-assurance-scenarios/): generate the tests that run through this profile.

## Pick an agent by hand {#manage-multiple-agents}

`rook agent` lists the project's agents, and `rook agent use <id>` selects one. There is no `rm` subcommand.

The rest needs the interactive terminal or a browser. Launch `rook` and type `/explore .` to confirm an agent yourself, or `/agent` to pick one. `rook ui --local` shows what explore wrote: [Web UI](https://www.testmuai.com/support/docs/rook-web-ui/#local-agent).

## Changes by version

| Version | Change |
|---|---|
| 0.1.30 | When source changed after the last explore, `rook generate` names the changed files. With nobody to ask, it explores again first. |

Full history: [changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).

## The whole thing as one script

It spends credits and calls your agent. Change the URL and field names first.

```bash
#!/usr/bin/env bash
set -euo pipefail
# STOP for a human if the token is not in the environment.
: "${REFUND_API_TOKEN:?export REFUND_API_TOKEN, a test token}"

# Sign-in check. STOP for a human if it fails.
rook whoami
# 1. The token is exported above, so nothing is stored.
# 2. Register the agent (credits). STOP for a human if no line starts with *.
rook explore . --yes
rook agent | grep '^\*'
# 3. Describe the call (writes call.txt)
cat > call.txt <<'EOF_CALL'
POST https://refund-desk.staging.example.com/v1/chat
Send REFUND_API_TOKEN from the environment as a Bearer token.
Send the message in the JSON field "message".
Return the JSON field "reply" as agent_reply.
Return the list in "tool_calls" as calls.
There is no session.
To verify, ask: What is the status of order 10021?
Never call issue_refund while verifying.
EOF_CALL
# 4. Create the profile (credits, agent call)
rook profile add staging --from call.txt --yes
# 5. Test it (agent call). Exit code 1 stops the script.
rook profile test staging --goal "What is the status of order 10021?" --yes
# Check: staging is active and verified.
rook profile use staging
rook profile | grep '^ \* staging' | grep -v unverified
```
