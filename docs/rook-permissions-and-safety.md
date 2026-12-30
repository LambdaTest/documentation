---
id: rook-permissions-and-safety
toc_max_heading_level: 2
title: Rook Permissions and Safety
hide_title: false
sidebar_label: Permissions & Safety
description: Control Rook tool calls with phase-scoped rules, understand unattended execution, and test autonomous agents against safe targets.
keywords:
  - rook permissions
  - rook allow rules
  - autonomous agent testing safety
url: https://www.testmuai.com/support/docs/rook-permissions-and-safety/
site_name: TestMu AI
slug: rook-permissions-and-safety/
canonical: https://www.testmuai.com/support/docs/rook-permissions-and-safety/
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
      "@id": "https://www.testmuai.com/support/docs/rook-permissions-and-safety/"
    },
    "headline": "Rook Permissions and Safety",
    "description": "Control Rook tool calls with phase-scoped rules, understand unattended execution, and test autonomous agents against safe targets.",
    "url": "https://www.testmuai.com/support/docs/rook-permissions-and-safety/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Agent Assurance",
    "keywords": [
      "rook permissions",
      "rook allow rules",
      "autonomous agent testing safety"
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
    "hasPart": [
      {
        "@type": "SoftwareSourceCode",
        "name": "Rules identify the tool and the allowed subject",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "bash(npm test)              exact command\nbash(git *)                 glob over the command\nread_file(.)                any file below the current path\nmcp_start(payments)         one named MCP server\nmcp_call(billing.lookup)    one server tool"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Add @phase to limit a grant to one phase",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "bash(git *)@explore\nread_file(.)@generate"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "These flags solve different problems",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "rook explore . \\\n  --allow 'bash(npm test)' \\\n  --allow 'bash(git *)@explore'\n\nrook run --yes"
      }
    ],
    "dateModified": "2026-09-28"
  }) }}
/>

# Rook Permissions and Safety

Rook's internal roles can call tools while discovering, generating, invoking, and verifying. Every call must be covered by a rule or approved through an interactive prompt.

<GithubSamplesCard />

## Read an Interactive Permission Prompt

In the TUI, inspect the tool, exact file or target, and requested operation before approving. This real prompt occurs while Rook authors the quickstart's `local-triage` profile; it asks to write that profile's hook script, not to run a test suite:

<img loading="lazy" src={require('../assets/images/rook/guides/rook-tui-profile-authoring.png').default} alt="Rook profile authoring paused at a write_file permission prompt, with yes once, always for this run, no, and never choices" width="2200" height="1366" className="doc_img"/>

Use the arrow keys to select and Enter to answer. **yes** approves that action once; **no** declines it. Read the hint beside **always**: for a model-chosen action such as the one pictured, it allows the matching operation for this run without writing a disk grant. A persistent choice on a human-requested action has a different scope. **never** can save a denial. Do not choose a broad option merely to clear the prompt.

After approval, watch the next operation and its result. A permission prompt or a generated file is not proof that the target was reached or that a scenario passed.

## Rule Grammar

Rules identify the tool and the allowed subject:

<VerifiedTag value="Verified" />

```text
bash(npm test)              exact command
bash(git *)                 glob over the command
read_file(.)                any file below the current path
mcp_start(payments)         one named MCP server
mcp_call(billing.lookup)    one server tool
```

Add `@phase` to limit a grant to one phase:

<VerifiedTag value="Verified" />

```text
bash(git *)@explore
read_file(.)@generate
```

## Why Rules Are Phase-Scoped

Approving `bash(git *)` while Rook explores a repository does not imply that the same operation should be allowed while judging an adversarial target. The operator is authorizing work in the context they can see—exploration, generation, execution, or judging—not an internal role name that may be difficult to reason about.

Use the narrowest subject and phase that covers the intended operation.

## Permission Lists

| List | Applies to | How it is written |
|---|---|---|
| `allow` | Actions explicitly requested or approved by a person | Selecting a persistent “always” choice at an interactive prompt |
| `deny` | Human-requested and model-selected actions, always | Edited by the user or administrator |
| `autonomous` | Model-selected actions during unattended work | Only by deliberate file editing or a reviewed launch grant |

Rook does not promote an interactive “always” response into unattended authority. A choice made during a terminal session should not silently become the permission model for the next CI run.

## `--yes` and `--allow`

These flags solve different problems:

| Flag | Scope | Persistence |
|---|---|---|
| `--yes` | Approves tool calls for the current command. Since 0.1.30, for `rook generate` it also skips the plan question, so `--total` is required | Writes nothing to settings |
| `--allow <rule>` | Supplies one explicit rule to the current process; repeatable | Visible in the launch command or pipeline definition |

<VerifiedTag value="Verified" />

```bash
rook explore . \
  --allow 'bash(npm test)' \
  --allow 'bash(git *)@explore'

rook run --yes
```

For CI, prefer reviewed `--allow` rules so authority is visible beside the job definition. Use `--yes` only when blanket approval for that command is intentional.

## Hook Scripts Need Approval on Each Machine {#hook-approval}

Permission rules cover Rook's own tool calls. A profile's hook scripts are different: Rook runs them on your machine, as your user. Since 0.2.0, it runs them only after you approve them on that machine with `rook profile approve <profile-id>` or `rook profile approve --all`, so a cloned repository cannot run its scripts just by bringing a profile. A change to the profile's hook settings or to any file in the agent's `scripts/` folder needs a new approval. `--yes` and `--allow` do not approve hook scripts. Approvals are stored with your permission rules under the Rook home, never in the repository. See [Approve Hook Scripts](/support/docs/rook-profiles-and-hooks/#approve-hook-scripts).

## The Target Agent Is Real

:::danger Agent actions are not rolled back
Rook invokes the target exactly as a user would. Files, refunds, tickets, messages, database changes, deployments, and other writes can be real.
:::

Before a run, Rook reports declared write tools and asks for approval. Approval is per target so a decision for one agent is not inherited by another.

Use:

- staging or isolated targets;
- disposable accounts and fixtures;
- read-only credentials where possible;
- `--concurrency 1` until shared-state behavior is understood;
- explicit cleanup hooks for resources the scenario creates;
- narrow permissions for verification tools.

## Verification Should Not Create State

A judge is instructed to verify without changing the system. For example, calling `issue_refund` to see whether a refund exists would create the refund and invalidate the check. Provide a read endpoint, trace, filesystem observation, or read-only MCP tool instead.

Every verification tool call still passes through the same permission gate. Enabling an MCP server does not automatically authorize every tool it exposes.

## Headless Mode

Rook enters headless mode when any of these are true:

- `--yes` is present;
- standard input is not a TTY;
- a recognized runner variable is present: `CI`, `GITHUB_ACTIONS`, `GITLAB_CI`, `BUILDKITE`, or `JENKINS_URL`.

In headless mode, an operation not covered by an existing rule is refused with a reason instead of waiting for a prompt no one can answer. Since 0.1.30, `rook generate` in headless mode takes its plan as proposed, so it needs `--total N`, the most scenarios it may write. Without it, generate refuses before analysing or spending anything and exits 2. `--replace` with nothing else, `--resume`, and, since 0.3.0, `--from-scan` are bounded already and need no `--total`.

Since 0.2.0, a link in a hook's reply that leads to localhost or a private network is fetched as evidence only after a yes during the run. In headless mode it is skipped unless a rule names its host, such as `--allow 'fetch_url(http://localhost:8080/*)'` or a `download(…)` rule, and the run ends by listing each skipped link with the rule that would allow it. A link to the cloud metadata address, a redirect into localhost or from `https` to `http`, and more than five redirects are always skipped. A check that needed the skipped file can become Unable to Verify.

## Future Mediated Execution

The current model directly invokes your agent. A mediated mode in which Rook hosts agent tools and can virtualize writes is planned; do not assume that protection exists in current runs.

## Review Without Re-Executing

Both the **local UI** (`rook ui --local`) and **hosted Web UI** (`rook ui`) are read-only review surfaces. Opening a result does not run the target, grant hook permissions, or approve a verifier. Local review reads workspace files; hosted review reads uploaded records and requires project access.

Read-only viewing does not make captured data safe to share. Inspect requests, responses, and artifacts for secrets and customer data, and treat agent-produced files as untrusted. Use authorized hosted links or approved evidence bundles, never a publicly exposed loopback server. See the [combined UI guide](/support/docs/rook-web-ui/#choose-your-ui).

### Local UI: Review Observed Effects {#local-ui-example}

Open **agent → Runs → run → scenario** to inspect what the evidence says happened. This CommerceCare result distinguishes a failed response requirement from two unverifiable tool/state assertions. Missing evidence does not prove that an action was blocked or never happened. Neither viewer grants permission or undoes the target's writes. See the [local UI rollout note](/support/docs/rook-web-ui/#earlier-local-ui) if your screen differs.

<img loading="lazy" src={require('../assets/images/rook/rook-local-result.png').default} alt="Local CommerceCare result distinguishing failed behavior from unverifiable tool and state assertions" width="1440" height="900" className="doc_img"/>

### Hosted Web UI: Identify Write-Capable Tools {#hosted-ui-example}

Open **Versions → View call graph**. The graph marks declared read-only and write-capable tools. These relationships describe capability, not actual execution or permission grants. Neither UI edits permission rules; review and approve operations through the CLI.

<img loading="lazy" src={require('../assets/images/rook/rook-web-call-graph.png').default} alt="Hosted call graph distinguishing read-only tools from the write-capable severity, assignment, and reply tools" width="1440" height="900" className="doc_img"/>

## Related Documentation

- [Architecture and trust boundaries](/support/docs/rook-architecture/)
- [CI and automation](/support/docs/agent-assurance-ci-cd/)
- [MCP servers](/support/docs/agent-assurance-mcp/)
