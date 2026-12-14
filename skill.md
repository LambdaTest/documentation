---
name: kane-cli-docs
description: Use when running, writing, debugging, or wiring into CI any browser
  or native-mobile end-to-end test with Kane CLI (the kane-cli command, npm
  package @testmuai/kane-cli). Trigger on requests to run a natural-language
  test, author or replay _test.md files, batch-run suites with testrun, parse
  --agent NDJSON output, read result codes or exit codes, configure
  variables/context/profiles, or add Kane CLI to GitHub Actions, GitLab,
  Jenkins, or Bitbucket.
metadata:
  mintlify-proj: lambdatest
  version: "1.0"
---

## Product summary

Kane CLI (`kane-cli`, npm `@testmuai/kane-cli`) runs end-to-end tests written in plain English. An AI agent drives a real Chrome browser (or an Android emulator / iOS simulator / real device for mobile). Three things matter to an agent: one-shot `kane-cli run "<objective>"`, committed `_test.md` files replayed from cache with `kane-cli testmd run`, and suites run with `kane-cli testrun run`. Machine-readable output comes from `--agent` (NDJSON on stdout). Docs: https://www.testmuai.com/docs (full page list: https://www.testmuai.com/docs/llms.txt).

Key local files:
- `~/.testmuai/kaneai/tui-config.json`: persistent settings (`kane-cli config show`)
- `~/.testmuai/kaneai/profiles/`: credentials (managed by `kane-cli login`/`logout`; never edit)
- `.testmuai/variables/*.json`: project variables, auto-loaded
- `.testmuai/context.md`: project context for the agent
- `output-<stem>/` beside each `_test.md`: `Result.md` report plus replay recordings (commit these)
- `.testmuai/evidence/*.evidence`: sealed evidence pack (a zip; do not commit)

## When to use

- The user asks to run a browser or mobile check described in plain English, or to verify a UI/flow on a URL.
- The user wants a repeatable regression test saved as Markdown in the repo.
- You are adding browser verification to a CI pipeline or a shell script.
- You need to read a Kane CLI result, exit code, or `result_code` and decide what to do.
- You are wiring test data, secrets, or project context into runs.

Do not use it for unit or API-only tests that need no browser (Kane CLI can make HTTP calls inside an objective, but it is a browser-first tool).

## Quick reference

| Task | Command |
|---|---|
| One-off run | `kane-cli run "<objective>" --url <url> --headless --agent --timeout 300` |
| Run saved test | `kane-cli testmd run tests/x_test.md --agent --headless` |
| Run a suite | `kane-cli testrun run --tags smoke --parallel 4 --headless --on-failure fail-fast` |
| Dry-run suite | `kane-cli testrun run --match '^tests/' --dry-run` |
| Save ad-hoc run as test | `kane-cli run "..." --name my-flow` (writes `.testmuai/tests/my-flow_test.md`) |
| Check identity | `kane-cli whoami` |
| Set default URL | `kane-cli config set-url <url>` |
| Set a variable inline | `--variables '{"user":{"value":"alice"},"pw":{"value":"x","secret":true}}'` |
| Local evidence viewer | `kane-cli evidence serve <pack>` |

Test file skeleton:

```markdown
---
mode: testing
max_steps: 30
variables:
  email: "qa@example.com"
---
## Open the site
Go to https://staging.example.com/login.
## Sign in
Sign in as {{email}} and verify the dashboard loads.
```

Each `## ` heading is a step. Put prose in the body or one `@import ./helpers/x.md`, never both.

## Decision guidance

| Situation | Use |
|---|---|
| One exploratory or verification objective | `kane-cli run` |
| Test to keep in git and re-run on every build | `testmd` (`_test.md`) |
| Many committed tests as one execution | `testrun run` |
| Runner has no Chrome, or mobile on non-Mac | `testrun run --remote` (needs `kane-cli plugin install remote-execution`) |
| Chrome not installable in image | `--ws-endpoint` / `--cdp-endpoint` on a single run |
| Test must not change data | `explore --policy read_only`, or avoid mutating steps |
| Agent behaviour on login walls | `mode: testing` (continue) vs `action` (stop for human) |
| Find product bug vs test bug | `--bug-detection continue` while authoring; read evidence pack |

## Workflow

1. **Confirm auth and target.** Run `kane-cli whoami`. In CI, use `--username`/`--access-key` from secrets; never run `kane-cli login` (it opens a browser).
2. **Inspect the project.** Run `kane-cli testmd list` and `kane-cli config show`. Read existing `_test.md` files and `.testmuai/variables/` before writing new ones.
3. **Write the objective or test.** Lead with a verb, name the start URL, phrase actions as goals, and end every flow with a verifiable check of the page state. Use `store X as 'name'` to capture values. Use `{{variables}}` for data and secrets.
4. **Run with agent flags.** Always pass `--agent`, plus `--headless` and `--timeout` in CI.
5. **Read the outcome in this order:** process exit code, then the last `run_end` (or `test_md_done` / `testrun_done`) line, then `output-<stem>/Result.md`, then the evidence pack.
6. **Debug failures.** Open the failing step's screenshot and console/network logs in the pack (`kane-cli evidence serve`). Fix the objective if it is an automation issue, or report a product bug if the app is wrong.
7. **Iterate on tests.** Edit only the step you need. Edits cascade to later steps, so expect re-authoring.

## Common gotchas

- **Interactive pickers cannot run for agents.** `kane-cli config project`, `config folder`, `config chrome-profile`, and `testmd` with no args open pickers. Ask the user to run them, or pass explicit IDs (`config project <id>`, `projects list` to find IDs).
- **`--agent` is required for parsing.** Without it you get the TUI, not NDJSON. Always check the exit code first: an early refusal can exit `2` with no `run_end` line.
- **Exit 0 from `--analyzer-only` means "judged," not "all true."** Read `condition_results`.
- **Missing variables do not fail the run.** A `{{name}}` with no value is typed literally and only a warning is printed. Treat the `unresolved_variables` warning as a blocker in CI.
- **Variables in a `_test.md` win over `--variables`.** Frontmatter and step `yaml` override CLI variable values for the same key; flags only add new keys.
- **Editing step N re-authors N and every authorable step after it.** Keep test edits minimal. Do not delete replay-only recordings (`@db`, `@api`, `@js`, etc.).
- **Commit `output-<stem>/`, never `.testmuai/evidence/` or `.testmuai/variables/` with secrets.**
- **Bare domains are normalized to `https://`.** A non-TTY run with no start URL fails; supply `--url` or put the site in the objective.
- **`--retry` and `--retry-count` do nothing** (they print a notice). Adaptive healing is on by default; use `--no-adaptive-heal` to disable.
- **`testrun` takes `--tags`, `--match`, and `--parallel`, not `--variables`.** Put values in the variables file or member frontmatter. `--match` uses project-relative paths.
- **Local emulator/simulator runs need macOS Apple Silicon.** Elsewhere use `--remote` or real devices (`target: android|ios`).
- **Mobile `target:` is flat.** The nested `target: {platform, app}` form is rejected.
- **Install problems:** if `npm install -g` fails with `sharp: Please add node-addon-api`, see the troubleshooting page; it is non-fatal for runs.

## Verification checklist

- [ ] `kane-cli testmd list` shows the new file, and its name ends in `_test.md` (helpers must not).
- [ ] Frontmatter keys are all recognised (`unknown config key` otherwise); no auth keys in frontmatter.
- [ ] Every step is either prose or a single `@import`/`@executor`, not mixed.
- [ ] Every flow ends in an assertion about the resulting page state.
- [ ] No unresolved-variable warnings, or they are intentionally literal (`\{{name}}`).
- [ ] Run was executed with `--agent`, and the process exit code was checked (0 pass, 1 fail, 2 error, 3 timeout/cancel).
- [ ] `output-<stem>/Result.md` shows the expected step statuses; `output-<stem>/` is staged in git.
- [ ] No secrets in committed files; secrets are `secret: true` variables or CI secrets.

## Resources

- Full page index for agents: https://www.testmuai.com/docs/llms.txt
- CLI command and flag reference: https://www.testmuai.com/docs/kane-cli-cli-reference
- Writing test.md files: https://www.testmuai.com/docs/kane-cli-testmd
- Agent mode NDJSON schema: https://www.testmuai.com/docs/kane-cli-agent-mode
- Error and result codes: https://www.testmuai.com/docs/kane-cli-error-codes

---

> For additional documentation and navigation, see: https://www.testmuai.com/docs/llms.txt