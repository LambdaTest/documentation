# What is TestMu AI Agent Assurance

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Agent Assurance tests an AI agent you own, with a command-line tool called Rook. Rook shows you the evidence behind every verdict, and it tells you when it could not check something instead of guessing.

| | |
|---|---|
| **Who this is for** | A tester or a coding agent deciding whether Rook fits, and where to start. |
| **You will be able to** | Say what Rook tests, what it cannot test, and open the right page for your task. |
| **Before you start** | Nothing. You do not need Rook installed to read this page. |
| **Applies to** | Rook 0.1.30 |
| **Spends credits** | No. Reading is free. The [cost table](#what-a-run-costs-and-can-damage) names the commands that spend. |
| **Calls your agent** | No. |

> **What this cannot tell you**
> - A missing tool call is not a `Fail`; it is `Unable to Verify`.
> - Rook does not sandbox your agent or undo what it does.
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
| Call the real agent through a [profile](https://www.testmuai.com/support/docs/rook-concepts/#glossary-profile) you review | Sandbox the agent or undo its actions |
| Grade each requirement as `Pass`, `Fail` or `Unable to Verify`, with evidence | Call a missing tool call a `Fail`. It is `Unable to Verify`. |
| Collect text, JSON, files and download links | Judge what an image shows, or send a file or image as input |
| Keep every result as a plain file in your repository | Record which agent made a call, or the order of calls between agents |

A scenario is one test. A feature is one thing the agent can do. A profile tells Rook how to reach one agent in one environment. Every term is in the [glossary](https://www.testmuai.com/support/docs/rook-concepts/#glossary).

### Agent Assurance and Agent Testing {#conversation-testing-and-autonomous-testing}

TestMu AI has two products for agents.

| Product | Tests | Treats as evidence |
|---|---|---|
| [Agent Testing](https://www.testmuai.com/support/docs/getting-started-with-agent-testing-platform/) | Conversational agents: chat, voice, video and phone | The agent's replies in the conversation |
| Agent Assurance (these pages) | Agents that plan, call tools, change data, create files or hand work to other agents | Recorded tool calls, command output, files and read-only checks |

## How do I… {#how-do-i}

Each row has one page. The command is the shell form; the flags a no-terminal run needs are on the linked page.

| I want to | Page | Command |
|---|---|---|
| Install Rook | [Installation](https://www.testmuai.com/support/docs/rook-installation/) | See the page |
| Get a first verdict on the sample | [Quickstart](https://www.testmuai.com/support/docs/agent-assurance-quickstart/) | See the page |
| Connect my own agent | [Connect and explore agents](https://www.testmuai.com/support/docs/agent-assurance-connect-and-explore-agents/) | `rook explore .` |
| Tell Rook how to call my agent | [Profiles and hooks](https://www.testmuai.com/support/docs/rook-profiles-and-hooks/) | `rook profile add` |
| Write scenarios | [Scenarios](https://www.testmuai.com/support/docs/agent-assurance-scenarios/) | `rook generate` |
| Run tests | [Run tests](https://www.testmuai.com/support/docs/agent-assurance-run-tests/) | `rook run` |
| Read and triage results | [Results and evidence](https://www.testmuai.com/support/docs/agent-assurance-results-and-evidence/#triage) | `rook report` |
| Red-team my agent against OWASP risks | [Adversarial runs](https://www.testmuai.com/support/docs/agent-assurance-run-tests/#red-team-runs) | `rook run --class adversarial` |
| Test a multi-agent system | [Multi-agent scenarios](https://www.testmuai.com/support/docs/agent-assurance-scenarios/#scenarios-for-a-multi-agent-system), then [what the evidence shows](https://www.testmuai.com/support/docs/agent-assurance-results-and-evidence/#multi-agent-systems) | `rook generate` |
| Run in CI | [CI/CD](https://www.testmuai.com/support/docs/agent-assurance-ci-cd/) | See the page |
| Use Rook from a coding agent | [Coding agents](https://www.testmuai.com/support/docs/rook-coding-agents/) | `npx @testmuai/rook-skill@latest` |
| Fix an error | [Troubleshooting](https://www.testmuai.com/support/docs/agent-assurance-troubleshooting/) | `rook doctor` |
| Look up a command or flag | [Command reference](https://www.testmuai.com/support/docs/agent-assurance-command-reference/) | `rook help <command>` |
| See every capability | [Feature map](https://www.testmuai.com/support/docs/rook-features/) | `rook help` |

## The sequence {#the-end-to-end-journey}

`rook guide` gives this order for a first time. Ask for a later step and Rook says what is missing.

1. **Sign in.** Set `LT_USERNAME` and `LT_ACCESS_KEY` as environment variables, then check with `rook whoami`.
2. **Project.** `rook project use` picks the [project](https://www.testmuai.com/support/docs/rook-concepts/#glossary-project), the named group that holds your agents, their scenarios and their runs.
3. **Explore.** `rook explore` reads a codebase and finds the agents. `rook agent use` picks one if it found several.
4. **Generate.** `rook generate` writes scenarios, functional and adversarial.
5. **Profile.** `rook profile add` writes the script that reaches your agent, runs it once, and corrects it.
6. **Sync.** `rook sync` copies the project to Rook's hosted service. A run needs it, unless you pass `--local`.
7. **Run.** `rook run` calls the agent with each scenario and grades what comes back.
8. **Report.** `rook report` prints what a run found. With `--rca` it also explains why.

The [quickstart](https://www.testmuai.com/support/docs/agent-assurance-quickstart/) gives each step as a full command with its expected output. To print this order from an installed Rook, run the command below. It is free and calls nothing.

```bash
rook guide
```

**Expect:** exit code `0`. stdout: a line `THE SEQUENCE` and eight numbered steps.

### What to give Rook {#what-you-can-give-rook}

A profile is always a name and some scripts. Rook has no "HTTP profile" or "command profile" type; you describe the connection and Rook writes the script.

| You have | Explore | Connect with |
|---|---|---|
| The agent's source code | `rook explore .` in your checkout | `rook profile add` |
| A requirements document only | `rook explore <path>` on the file or folder | `rook profile add`. A live target is still needed to test anything. |
| A remote API, no code | A local specification or requirements file | `rook profile add <name> --from <file>`, where the file holds a curl command, a specification or notes |
| A local command-line agent | Its code or documents | `rook profile add <name> --command '<command>'` |

A document tells Rook what should happen. Only a run against the live agent shows what does happen.

## What a run costs and can damage {#what-a-run-costs-and-can-damage}

Rook does not undo what your agent does. In the sample, `issue_refund` only changes data held in memory. On a real agent it moves money and cannot be undone, so point Rook at a test target. Start with one harmless scenario at `--concurrency 1`.

| Commands | Spend credits | Call your agent |
|---|---|---|
| `explore`, `generate`, `ask`, `report --rca` | Yes | No |
| `profile add`, `profile fix`, `run` | Yes | Yes |
| `profile test` | No | Yes |
| `status`, `scenarios`, `sync`, `mcp`, `report` | No | No |

- **Credits.** `rook run` also explains its failures, which spends more; `--no-rca` skips that. `rook plan` shows your balance. See [credits](https://www.testmuai.com/support/docs/rook-concepts/#glossary-credits).
- **What leaves your machine.** A command that calls a model sends it what it read: code, documents and your agent's replies. `rook sync` uploads profiles and their hook scripts as written, so keep secrets out of them. See [Environment and secrets](https://www.testmuai.com/support/docs/rook-environment-and-secrets/).
- **Permissions.** With no person at the keyboard, Rook never prompts. `--yes` approves a command's tool calls but does not override a saved deny rule. See [Permissions and safety](https://www.testmuai.com/support/docs/rook-permissions-and-safety/) for `--allow`.

## In the interactive terminal or a browser {#hosted-web-ui}

Not for scripts. Launch `rook` from your agent folder to open the interactive terminal, where commands start with a slash, such as `/run`. `rook ui --local` opens results from disk in a browser, and `rook ui` opens the hosted Web UI. Both are described on [Web UI](https://www.testmuai.com/support/docs/rook-web-ui/#choose-your-ui).

## Next

Open the [quickstart](https://www.testmuai.com/support/docs/agent-assurance-quickstart/) for a first verdict on the refund-desk sample.

## Changes by version

| Version | Change |
|---|---|
| 0.1.26 | `rook run` exits `2` when the run finished and a scenario failed. `Unable to Verify` does not change the exit code. |

Full history: [CHANGELOG](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md).
