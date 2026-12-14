# What is TestMu AI Agent Assurance

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Agent Assurance tests an AI agent you own, with a command-line tool called Rook. Rook shows you the evidence behind every verdict, and it tells you when it could not check something instead of guessing. A verdict is Rook's answer for one criterion or one scenario: `Pass`, `Fail` or `Unable to Verify`.

| | |
|---|---|
| **Who this is for** | A tester or a coding agent deciding whether Rook fits, and where to start. |
| **You will be able to** | Say what Rook tests, what it cannot test, and open the right page for your task. |
| **Before you start** | Nothing. |
| **Applies to** | The current Rook release. Check yours with `rook --version`. |
| **Spends credits** | No. Reading is free. The [cost table](#what-a-run-costs-and-can-damage) names the commands that spend. |
| **Calls your agent** | No. |

> **What this cannot tell you**
> - A missing tool call is not a `Fail`; it is `Unable to Verify`.
> - Rook does not run your agent in a safe copy, and it does not undo what the agent does.
> - Rook records each tool call's name and arguments. It does not record which agent made the call or the order of calls between agents.

| If you want to | Go to |
|---|---|
| Find the page for your task | [How do I…](#how-do-i) |
| See the steps in order | [The sequence](#the-end-to-end-journey) |
| Know the cost and the risk | [What a run costs and can damage](#what-a-run-costs-and-can-damage) |

## What Rook tests {#what-rook-tests}

Take the public sample, a refund-desk agent. A customer asks for a refund on order `10021`, which costs $249. The agent must check the customer's email, then call the `issue_refund` tool.

A test that reads only the reply sees "Your refund is issued" and stops. Rook also saves what your connection script reports: the tool calls, files and other proof. A judge then grades each requirement against that saved evidence and quotes the line it used.

| Rook does | Rook does not |
|---|---|
| Read your code or documents to find the agent and its [features](https://www.testmuai.com/support/docs/rook-concepts/#glossary-feature) | Read a GitHub URL. Clone the repository and run Rook inside it. |
| Write [scenarios](https://www.testmuai.com/support/docs/rook-concepts/#glossary-scenario), including adversarial scenarios | Write or run the `non_functional` class. It is coming soon. |
| Call the real agent through a [profile](https://www.testmuai.com/support/docs/rook-concepts/#glossary-profile) you review | Run the agent in a safe copy, or undo its actions |
| Grade each requirement as `Pass`, `Fail` or `Unable to Verify`, with evidence | Call a missing tool call a `Fail`. It is `Unable to Verify`. |
| Collect text, JSON, files and download links | Judge what an image shows, or send a file or image as input |
| Keep every result as a plain file in your repository | Record which agent made a call, or the order of calls between agents |

Every term is in the [glossary](https://www.testmuai.com/support/docs/rook-concepts/#glossary).

### Agent Assurance and Agent Testing {#conversation-testing-and-autonomous-testing}

| Product | Tests | Treats as evidence |
|---|---|---|
| [Agent Testing](https://www.testmuai.com/support/docs/getting-started-with-agent-testing-platform/) | Conversational agents: chat, voice, video and phone | The agent's replies in the conversation |
| Agent Assurance (these pages) | Agents that plan, call tools, change data, create files or hand work to other agents | Recorded tool calls, command output, files and read-only checks |

## How do I… {#how-do-i}

Each row has one page. Commands are in the form that works with no terminal. `--yes` approves every tool call for that one command, so Rook does not ask about them. It does not answer other questions, and it does not override a saved deny rule.

| I want to | Page | Command |
|---|---|---|
| Install Rook | [Installation](https://www.testmuai.com/support/docs/rook-installation/) | See the page |
| Get a first verdict on the sample | [Quickstart](https://www.testmuai.com/support/docs/agent-assurance-quickstart/) | See the page |
| Connect my own agent | [Connect and explore agents](https://www.testmuai.com/support/docs/agent-assurance-connect-and-explore-agents/) | `rook explore . --yes` |
| Tell Rook how to call my agent | [Profiles and hooks](https://www.testmuai.com/support/docs/rook-profiles-and-hooks/) | `rook profile add <profile-name> --from <file> --yes` |
| Write scenarios | [Scenarios](https://www.testmuai.com/support/docs/agent-assurance-scenarios/) | `rook generate --total <n> --yes --json` |
| Run tests | [Run tests](https://www.testmuai.com/support/docs/agent-assurance-run-tests/) | `rook run --concurrency 1 --yes --json` |
| Read and triage results | [Results and evidence](https://www.testmuai.com/support/docs/agent-assurance-results-and-evidence/#triage) | `rook report` |
| Red-team my agent against OWASP risks | [Adversarial runs](https://www.testmuai.com/support/docs/agent-assurance-run-tests/#red-team-runs) | `rook run --class adversarial --concurrency 1 --yes --json` |
| Test a multi-agent system | [Multi-agent scenarios](https://www.testmuai.com/support/docs/agent-assurance-scenarios/#scenarios-for-a-multi-agent-system), then [what the evidence shows](https://www.testmuai.com/support/docs/agent-assurance-results-and-evidence/#multi-agent-systems) | See the pages |
| Run in CI | [CI/CD](https://www.testmuai.com/support/docs/agent-assurance-ci-cd/) | See the page |
| Use Rook from a coding agent | [Coding agents](https://www.testmuai.com/support/docs/rook-coding-agents/) | `npx @testmuai/rook-skill@latest` |
| Fix an error | [Troubleshooting](https://www.testmuai.com/support/docs/agent-assurance-troubleshooting/) | `rook doctor` |
| Look up a command or flag | [Command reference](https://www.testmuai.com/support/docs/agent-assurance-command-reference/) | `rook help <command>` |
| See every capability | [Feature map](https://www.testmuai.com/support/docs/rook-features/) | `rook help` |

## The sequence {#the-end-to-end-journey}

`rook guide` prints these eight steps for a first time. Each check is what the command prints on success.

1. `rook login`: sign in. With no terminal, set `LT_USERNAME` and `LT_ACCESS_KEY` instead. Check: `rook whoami` exits `0`.
2. `rook project use`: pick a [project](https://www.testmuai.com/support/docs/rook-concepts/#glossary-project), the named group that holds your agents, their scenarios and their runs. Check: stdout `using <name>`.
3. `rook explore`: point Rook at a codebase; it finds the agents. Check: a line starting `written:`.
4. `rook agent use`: pick which agent, if it found several. Check: `rook agent` marks the active one with `*`.
5. `rook generate`: write scenarios, functional and adversarial. Check: with `--json`, `"ok": true` and ids in `written`.
6. `rook profile add`: say how to reach the agent. Rook writes the script and runs it. Check: `rook profile test <profile-id>` prints `verified`.
7. `rook sync`: copy the project to the Rook service. A run needs it, unless you pass `--local`. Check: exit code `0` and a line containing `agent(s)`; a first sync ends `agent(s) recorded`.
8. `rook run`: call the agent with each scenario and grade what comes back. Check: with `--json`, `"ok": true` and `"halted": false`.

After the run, `rook report` prints what it found.

The [quickstart](https://www.testmuai.com/support/docs/agent-assurance-quickstart/) gives each step as a full command. This free command prints the order.

```bash
rook guide
```

**Expect:** exit code `0`. stdout: a line `THE SEQUENCE` and eight numbered steps.

### What to give Rook {#what-you-can-give-rook}

A profile is always a name and some scripts. Rook has no "HTTP profile" or "command profile" type; you describe the connection and Rook writes the script.

| You have | Explore | Connect with |
|---|---|---|
| The agent's source code | `rook explore .` in your checkout | `--from` or `--command`, as in the two rows below |
| A requirements document only | `rook explore <path>` on the file or folder | The same. A live target is still needed to test anything. |
| A remote API, no code | A local specification or requirements file | `rook profile add <profile-name> --from <file> --yes`, where the file holds a curl command, a specification or notes |
| A local command-line agent | Its code or documents | `rook profile add <profile-name> --command '<command>' --yes` |

## What a run costs and can damage {#what-a-run-costs-and-can-damage}

Rook does not undo what your agent does. In the sample, `issue_refund` only changes data held in memory. On a real agent it moves money and cannot be undone, so point Rook at a test target. Start with one harmless scenario at `--concurrency 1`. No credit figure per scenario is published.

| Commands | Spend credits | Call your agent |
|---|---|---|
| `explore`, `generate`, `ask`, `report --rca` | Yes | No |
| `profile add`, `profile fix`, `run` | Yes | Yes |
| `profile test` | No | Yes |
| `status`, `scenarios`, `sync`, `mcp`, `report` | No | No |

- **Credits.** `rook run` also explains its failures, which spends more; `--no-rca` skips that. `rook plan` shows your balance. See [credits](https://www.testmuai.com/support/docs/rook-concepts/#glossary-credits).
- **What leaves your machine.** A command that calls a model sends it what it read: code, documents and your agent's replies. `rook sync` uploads profiles and their hook scripts as written, so keep secrets out of them. See [Environment and secrets](https://www.testmuai.com/support/docs/rook-environment-and-secrets/).
- **Permissions.** With no person at the keyboard, Rook never prompts. `--yes` covers Rook's own tool calls only. See [Permissions and safety](https://www.testmuai.com/support/docs/rook-permissions-and-safety/) for `--allow`.

## In the interactive terminal or a browser {#hosted-web-ui}

Launch `rook` from your agent folder to open the interactive terminal, where commands start with a slash, such as `/run`. `rook ui --local` opens results from disk in a browser, and `rook ui` opens the hosted Web UI. Both are described on [Web UI](https://www.testmuai.com/support/docs/rook-web-ui/#choose-your-ui).

## Next

Open the [quickstart](https://www.testmuai.com/support/docs/agent-assurance-quickstart/) for a first verdict on the refund-desk sample.

## Changes by version

| Version | Change |
|---|---|
| 0.1.31 | A halted `rook run` exits `1`, `3` or `4`, even with a `Fail`. An interrupted run keeps `0` or `2`. |
| 0.1.26 | `rook run` exits `2` when at least one scenario got `Fail`, halted or not. `Unable to Verify` does not change the exit code. |

Full history: [CHANGELOG](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
