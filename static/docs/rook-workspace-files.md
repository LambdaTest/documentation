# Rook Workspace Files

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Rook uses plain files rather than a hidden workspace database. That makes agents, test definitions, profiles, and evidence packs available for normal review, diffing, editing, and version control.

## Repository Tree

```text
.testmuai/rook/
├── settings.json                         active project and permission rules
├── .gitignore                            machine-only and sensitive exclusions
├── cache/                                derived indexes; safe to rebuild
└── projects/
    └── <project-id>/
        ├── project.yaml
        ├── active                        selected agent
        ├── jobs/                         in-flight upstream writes
        └── agents/
            └── <agent-id>/
                ├── agent.yaml            derived agent definition
                ├── coverage-gaps.yaml    attack patterns with no scenario
                ├── generate-record.json  scenarios generate wrote and still owns
                ├── mcp-tools.json        MCP tool schemas kept by rook mcp tools
                ├── state.json            machine-local server IDs
                ├── features/
                │   ├── F-001.yaml
                │   └── F-005.yaml
                ├── scenarios/
                │   ├── SC-001.yaml
                │   ├── SC-011.yaml
                │   └── .migrate-backup/  originals kept by rook migrate
                ├── profiles/
                │   ├── active
                │   └── staging.yaml
                ├── scripts/
                │   └── order-desk.mjs
                └── runs/
                    └── 01M0VPKFSDC07CWWF51FGAVCCR/
                        ├── run.yaml
                        ├── agent.yaml
                        ├── features.yaml
                        ├── profile.yaml
                        ├── scenario-inventory.yaml
                        ├── scenarios/
                        └── report.yaml
```

Since 0.1.30, scenario files are `rook.scenario.v1` files. Only `rook generate` writes and reads `generate-record.json`: it is how generate knows which scenario files it wrote and nobody has edited since. `mcp-tools.json` appears after `rook mcp tools`. `rook migrate` copies every file it changes or deletes into `scenarios/.migrate-backup/<UTC time>/`, which Rook never reads.

## Why Runs Copy Their Inputs

Directory names can include a readable project slug and its ID, such as `<project-name>--<project-id>`. Use the evidence path printed by your run or `/report`; do not construct it from the hosted URL. Local run directory names can also differ from hosted run IDs.

Every run directory is self-contained. It snapshots:

- the agent definition as it was;
- the feature set as it was;
- the selected profile as it was;
- the scenarios as they were;
- all per-scenario verdicts and evidence;
- the final report.

This makes a verdict readable later even after the working agent, profile, features, and scenario definitions have all changed. It also lets reports distinguish a regression from a definition change.

## Files Excluded From Git

On first use, Rook adds a `.gitignore` below `.testmuai/rook/` for data that should not travel:

```gitignore
*.log
.env
cache/
projects/*/jobs/
projects/*/agents/*/state.json
```

These entries cover logs, credentials, derived caches, in-flight jobs, and machine-specific IDs. Rook appends missing defaults rather than rewriting the file, because a repository may have intentional local policy.

## What Is Safe to Review and Commit

Project YAML, agent definitions, features, scenarios, profiles containing references, hook scripts without embedded credentials, and completed evidence packs are designed to be readable project artifacts.

Before committing:

1. Review hook scripts for accidental literal secrets.
2. Confirm profile YAML names variables under `env` (for example `API_KEY`) and holds no literal secret, including in `hook_env`.
3. Inspect run evidence for target data that should not leave the test environment.
4. Keep machine-only `.gitignore` entries intact.

## Global State Lives Elsewhere

Credentials, actual environment values, history, logs, and installed versions are stored under `~/.testmuai/rook/` by default. Set `ROOK_HOME` to isolate that state for CI or another account.

Each session keeps a transcript at `~/.testmuai/rook/sessions/<project>/<session>/transcript.jsonl`, readable only by your user. It records every prompt Rook sent, every tool call and result, and every answer. Since 0.1.12 it also records each message sent to the agent under test with its reply, and how each job, sync, run phase, and scenario ended; lines use format version 2, and strings of 4 KiB or more are stored in a `blobs/` folder beside the transcript. Rook masks the credentials it holds or recognizes before writing each line, but masking is best effort and transcripts from earlier versions are not masked, so treat it like a log that can contain target data and environment values.

## Synchronization

`rook sync` copies a reviewed project tree upstream as one write. Run results are stored locally first; `rook runs sync` reconciles finished runs that still owe remote records. Neither operation changes the historical input snapshots inside an existing run.

Inside the interactive TUI, enter `/sync` after reviewing the files. This actual quickstart capture confirms that the triage agent was recorded upstream; it does not say that a test has run or passed:

## Review Files in Either UI

Use `rook ui --local` from this workspace to browse its agents and runs, then open a run's scenario and choose **Request**, **Response**, **Verdict**, or **Artefacts** in the **Evidence** panel. The local UI reads saved records, including unsynchronized work and `--local` runs, but does not list every file in the directory tree above. Keep that tree intact when moving an approved evidence bundle. See the [earlier layout](https://www.testmuai.com/support/docs/rook-web-ui/#earlier-local-ui) if your CLI has the old files list.

Use `rook ui` for the hosted Web UI's uploaded versions and run artifacts. Local edits are not visible there until synchronized, and `--local` runs (named `--test` before 0.1.29) keep their evidence local. Since 0.1.20, a synchronized agent's local runs are listed with their totals only, under **Local runs** (**Test runs** before 0.1.29). Hosted IDs may differ from run-directory IDs; use the UI's links instead of constructing URLs. See the [local and hosted walkthrough](https://www.testmuai.com/support/docs/rook-web-ui/#choose-your-ui).

### Local UI: Browse the Scenario's Files {#local-ui-example}

On a run's scenario result, open **Evidence → Artefacts**. The CommerceCare sample lists `collect.json` and `judge-working.json`; select **View** to inspect a file and the drawer's return control to go back. Request, response, and verdict have their own drawer tabs. Since 0.1.29 the local list also shows `hooks.json`, nested files and the agent's `coverage-gaps.yaml`; `snapshot.yaml`, and nested files past the list's limit, stay on disk only, so keep the original run directory for a complete investigation.

### Hosted Web UI: Browse Uploaded Artifacts {#hosted-ui-example}

Open **run → scenario → Evidence → Artefacts** for additional uploaded files. The evidence drawer also has **Request**, **Response**, and **Verdict** tabs. Neither viewer's Artefacts list mirrors the complete run directory. This separate hosted triage sample lists judge-working.json here.

## Related Documentation

- [Concepts and data model](https://www.testmuai.com/support/docs/rook-concepts/)
- [Architecture](https://www.testmuai.com/support/docs/rook-architecture/)
- [Environment and secrets](https://www.testmuai.com/support/docs/rook-environment-and-secrets/)
- [Verdicts and reports](https://www.testmuai.com/support/docs/agent-assurance-results-and-evidence/)
