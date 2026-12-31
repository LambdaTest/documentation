---
id: smartui-agent-skills
title: Run Your SmartUI Visual Tests Using Agent Skills
hide_title: false
sidebar_label: SmartUI Agent Skills
description: "Use TestMu AI Agent Skills to set up and run SmartUI visual tests from natural language prompts, and to migrate from Percy, Applitools Eyes or Lost Pixel."
keywords:
    - TestMu AI
    - SmartUI
    - Visual Regression
    - Visual Testing
    - Screenshot Comparison
    - Agent Skills
    - AI Coding Assistant
    - Claude Code
    - Cursor
    - Percy Migration
    - Applitools Migration
    - Lost Pixel Migration
url: https://www.testmuai.com/support/docs/smartui-agent-skills/
site_name: TestMu AI
slug: smartui-agent-skills/
canonical: https://www.testmuai.com/support/docs/smartui-agent-skills/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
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
      "@id": "https://www.testmuai.com/support/docs/smartui-agent-skills/"
    },
    "headline": "Run Your SmartUI Visual Tests Using Agent Skills",
    "description": "Use TestMu AI Agent Skills to set up and run SmartUI visual tests from natural language prompts, and to migrate from Percy, Applitools Eyes or Lost Pixel.",
    "url": "https://www.testmuai.com/support/docs/smartui-agent-skills/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "SmartUI",
    "keywords": [
      "TestMu AI",
      "SmartUI",
      "Visual Regression",
      "Percy Migration",
      "Applitools Migration",
      "Lost Pixel Migration"
    ],
    "proficiencyLevel": "Beginner",
    "dependencies": "A TestMu AI account; Your TestMu AI Username and Access Key from the Automation Dashboard; Your SmartUI Project Token, available from the SmartUI app after creating a project; A compatible AI coding agent (Claude Code, GitHub Copilot, Cursor, Gemini CLI, or similar).",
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
        "name": "Clone the Agent Skills repository and copy the SmartUI skill into your agent's skills directory",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "codeRepository": "https://github.com/LambdaTest/agent-skills",
        "text": "git clone https://github.com/LambdaTest/agent-skills.git\n\n# For Claude Code\ncp -r agent-skills/smartui-skill .claude/skills/\n\n# For Cursor\ncp -r agent-skills/smartui-skill .cursor/skills/\n\n# For GitHub Copilot\ncp -r agent-skills/smartui-skill .github/skills/\n\n# For Gemini CLI\ncp -r agent-skills/smartui-skill .gemini/skills/"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Export your TestMu AI credentials and SmartUI project token as environment variables so the agent can run tests on the cloud (Linux / MacOS)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "export LT_USERNAME=\"YOUR_LAMBDATEST_USERNAME\"\nexport LT_ACCESS_KEY=\"YOUR_LAMBDATEST_ACCESS_KEY\"\nexport PROJECT_TOKEN=\"YOUR_SMARTUI_PROJECT_TOKEN\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Set Up Your Authentication (Windows)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "PowerShell",
        "text": "$env:LT_USERNAME=\"YOUR_LAMBDATEST_USERNAME\"\n$env:LT_ACCESS_KEY=\"YOUR_LAMBDATEST_ACCESS_KEY\"\n$env:PROJECT_TOKEN=\"YOUR_SMARTUI_PROJECT_TOKEN\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Ask the agent to run it, or run the command it generated yourself",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "npx smartui exec -- npx playwright test"
      }
    ],
    "dateModified": "2026-12-28T21:30:00+05:30"
  }) }}
/>

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "How to Run Visual Tests Using the SmartUI Skill",
      "description": "Once the skill is installed and your credentials are set, you drive everything through natural-language prompts. Your agent reads the skill, applies the right pattern for your framework, and runs the test on the TestMu AI cloud. You do not write the configuration or the snapshot calls yourself.",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Step 1: Ask the agent to set up SmartUI",
          "text": "Describe the visual test you want. Be specific about the pages or components and, if it matters, the browsers and viewports: \"Add SmartUI visual regression tests to my Playwright suite. Capture the homepage and the login page across Chrome, Firefox, and Safari at desktop and mobile viewports.\" From this, the agent will: Install the SmartUI CLI and the driver for your framework Create a smartui.config.json with the browsers, viewports, and wait conditions you asked for Add the correct snapshot call at the right points in your test (for example, smartuiSnapshot(page, 'Homepage') for Playwright, or smartui.takeScreenshot for Selenium) Wire up the npx smartui exec command that runs the whole thing on the cloud",
          "url": "https://www.testmuai.com/support/docs/smartui-agent-skills/#step-1-ask-the-agent-to-set-up-smartui"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Step 2: Run the visual test",
          "text": "Ask the agent to run it, or run the command it generated yourself: The agent executes your suite through the SmartUI CLI, which captures a screenshot at every snapshot call and uploads it to your project for comparison.",
          "url": "https://www.testmuai.com/support/docs/smartui-agent-skills/#step-2-run-the-visual-test"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Step 3: Review and iterate",
          "text": "The agent reports the outcome and links you to the build in your SmartUI dashboard, where the visual comparisons live (see Understanding the Results). From there you can keep iterating in plain language: \"The header changed on purpose, approve the new baseline.\" \"Add a snapshot of the checkout page and re-run.\"",
          "url": "https://www.testmuai.com/support/docs/smartui-agent-skills/#step-3-review-and-iterate"
        }
      ]
    }
  ]) }}
/>

SmartUI catches visual bugs by comparing screenshots of your UI against an approved baseline. Wiring it into a test suite means installing the CLI, adding snapshot calls, and tuning a config. You can hand that off to your AI coding agent instead.

The [`smartui-skill`](https://github.com/LambdaTest/agent-skills/tree/main/smartui-skill) is part of [<BrandName /> Agent Skills](https://github.com/LambdaTest/agent-skills), a library of instruction packs that give AI coding agents the know-how to build working test automation on <BrandName />. Describe the pages you want covered, and it wires SmartUI into your existing framework and runs the comparison on the <BrandName /> cloud.

:::tip
Using Claude Code or Codex? The [SmartUI Agent Plugin](/support/docs/smartui-agent-plugin/) installs the SmartUI skill and the MCP server together.
:::

## Prerequisites

- A [<BrandName /> account](https://www.testmuai.com/register/?redirectTo=https://smartui.lambdatest.com/)
- Your <BrandName /> **Username** and **Access Key** from the [Automation Dashboard](https://accounts.lambdatest.com/detail/profile)
- Your SmartUI **Project Token**, available from the [SmartUI app](https://smartui.lambdatest.com/) after creating a project
- A compatible AI coding agent (Claude Code, GitHub Copilot, Cursor, Gemini CLI, or similar)

## Installing the SmartUI Agent Skill

Clone the Agent Skills repository and copy the SmartUI skill into your agent's skills directory:

<VerifiedTag value="Verified" />

```bash
git clone https://github.com/LambdaTest/agent-skills.git

# For Claude Code
cp -r agent-skills/smartui-skill .claude/skills/

# For Cursor
cp -r agent-skills/smartui-skill .cursor/skills/

# For GitHub Copilot
cp -r agent-skills/smartui-skill .github/skills/

# For Gemini CLI
cp -r agent-skills/smartui-skill .gemini/skills/
```

:::tip
If you prefer installing all available framework skills, clone the repository directly into your tool's skills directory (e.g., `.claude/skills/`, `.cursor/skills/`).
:::

## Supported AI Tools

| Tool           | Type      | Installation Path            |
| -------------- | --------- | ---------------------------- |
| Claude Code    | CLI       | `.claude/skills/`            |
| GitHub Copilot | Extension | `.github/skills/`            |
| Cursor         | IDE       | `.cursor/skills/`            |
| Gemini CLI     | CLI       | `.gemini/skills/`            |
| Codex CLI      | CLI       | `.codex/skills/`             |
| OpenCode       | CLI       | `.opencode/skills/`          |
| Claude.ai      | Web       | Settings > Features > Skills |

## Set Up Your Authentication

Export your <BrandName /> credentials and SmartUI project token as environment variables so the agent can run tests on the cloud:

<VerifiedTag value="Verified" />

<Tabs className="docs__val">
<TabItem value="bash" label="Linux / MacOS" default>

```bash
export LT_USERNAME="YOUR_LAMBDATEST_USERNAME"
export LT_ACCESS_KEY="YOUR_LAMBDATEST_ACCESS_KEY"
export PROJECT_TOKEN="YOUR_SMARTUI_PROJECT_TOKEN"
```

</TabItem>
<TabItem value="powershell" label="Windows">

```powershell
$env:LT_USERNAME="YOUR_LAMBDATEST_USERNAME"
$env:LT_ACCESS_KEY="YOUR_LAMBDATEST_ACCESS_KEY"
$env:PROJECT_TOKEN="YOUR_SMARTUI_PROJECT_TOKEN"
```

</TabItem>
</Tabs>

## How to Run Visual Tests Using the SmartUI Skill

Once the skill is installed and your credentials are set, you drive everything through natural-language prompts. Your agent reads the skill, applies the right pattern for your framework, and runs the test on the <BrandName /> cloud. You do not write the configuration or the snapshot calls yourself.

### Step 1: Ask the agent to set up SmartUI

Describe the visual test you want. Be specific about the pages or components and, if it matters, the browsers and viewports:

> "Add SmartUI visual regression tests to my Playwright suite. Capture the homepage and the login page across Chrome, Firefox, and Safari at desktop and mobile viewports."

From this, the agent will:

- Install the SmartUI CLI and the driver for your framework
- Create a `smartui.config.json` with the browsers, viewports, and wait conditions you asked for
- Add the correct snapshot call at the right points in your test (for example, `smartuiSnapshot(page, 'Homepage')` for Playwright, or `smartui.takeScreenshot` for Selenium)
- Wire up the `npx smartui exec` command that runs the whole thing on the cloud

### Step 2: Run the visual test

Ask the agent to run it, or run the command it generated yourself:

<VerifiedTag value="Verified" />

```bash
npx smartui exec -- npx playwright test
```

The agent executes your suite through the SmartUI CLI, which captures a screenshot at every snapshot call and uploads it to your project for comparison.

### Step 3: Review and iterate

The agent reports the outcome and links you to the build in your [SmartUI dashboard](https://smartui.lambdatest.com/), where the visual comparisons live (see [Understanding the Results](#understanding-the-results)). From there you can keep iterating in plain language:

> "The header changed on purpose, approve the new baseline."
>
> "Add a snapshot of the checkout page and re-run."

### Example prompts to try

- "Set up SmartUI screenshot comparison for my Cypress tests and run it on TestMu AI"
- "Capture visual snapshots of my Storybook components with SmartUI"
- "Add a full-page snapshot after the cart loads and compare across three viewports"
- "My login page snapshot is failing, show me what changed"

## Understanding the Results

The first run of a SmartUI test establishes the **baseline**, the approved reference set. No comparison happens on this run; there is nothing to compare against yet. Every later run captures fresh screenshots and compares them against the baseline, reporting a **mismatch percentage** per screenshot for each browser and viewport.

Review the comparisons in your [SmartUI dashboard](https://smartui.lambdatest.com/), where you approve intended changes to update the baseline or flag unintended differences as regressions.

## Migration Skills

Three more skills move an existing visual test suite to SmartUI. Your tests and your test framework stay as they are. The skill changes the old tool's packages, configuration, snapshot calls and CI step.

| Skill | Moves you from | Covers |
|---|---|---|
| [`percy-migration-skill`](#migrate-from-percy) | Percy | Percy for web, Percy on Automate, App Percy, Storybook, static snapshots and uploads |
| [`applitools-migration-skill`](#migrate-from-applitools-eyes) | Applitools Eyes | Eyes SDKs, Ultrafast Grid, Classic runner, Eyes Storybook and Eyes Images |
| [`lost-pixel-migration-skill`](#migrate-from-lost-pixel) | Lost Pixel | Storybook, Ladle, Histoire, page shots and custom shots |

### Install a migration skill

<Tabs className="docs__val">
<TabItem value="any" label="Codex and other agents" default>

Run this in your project folder, with the name of the skill you need:

```bash
npx agentskillsforall add https://github.com/LambdaTest/agent-skills.git --skill lost-pixel-migration-skill
```

This works for Codex, Claude Code and other coding agents. To choose the agent in the command, add `-a` with its name, for example `-a codex`.

</TabItem>
<TabItem value="claude" label="Claude Code plugin">

Type these in Claude Code, not in your terminal:

```text
/plugin marketplace add LambdaTest/agent-skills
/plugin install testmu-migrations@testmu-agent-skills
```

This installs every <BrandName /> migration skill, including the three above.

</TabItem>
</Tabs>

### Run the migration

Open your agent in the repository and ask in plain language:

- "Migrate this repo from Lost Pixel to SmartUI"
- "Move our Percy snapshots to SmartUI"
- "Migrate our Applitools Eyes tests to SmartUI"

The agent then:

1. Finds the old tool's packages, configuration, snapshot calls and CI steps.
2. Shows you its plan before it converts anything. The Percy and Applitools skills first ask which SmartUI setup you want. The Lost Pixel skill waits for your approval before it edits.
3. Converts the configuration, the snapshot calls and the CI step.
4. Lists every setting that has no SmartUI equivalent, so you can decide what to do with it.
5. Gives you the command for the first SmartUI build.

:::note
The Lost Pixel skill keeps the `.lostpixel/` folder and the `lost-pixel` package until you confirm that the first SmartUI build looks right. Screenshots of stories and pages start from a new baseline, because SmartUI takes and names them itself.
:::

To check the first build from your agent, add the [SmartUI MCP server](/support/docs/smartui-mcp-guide/).

### What each migration handles

| | Percy | Applitools Eyes | Lost Pixel |
|---|---|---|---|
| Languages | JavaScript, TypeScript, Python, Java, C#, Ruby | JavaScript, TypeScript, Python, Java, C#, Ruby | JavaScript, TypeScript |
| Packages | Removes the Percy packages. Adds the SmartUI CLI and the SmartUI driver for your framework. | Removes the Applitools packages. Adds the SmartUI CLI and the SmartUI driver for your framework. | Replaces `lost-pixel` with the SmartUI Storybook CLI or the SmartUI CLI. |
| Snapshot calls | Each Percy call becomes the SmartUI call. Names stay the same. | Each Eyes checkpoint becomes one SmartUI call. The runner, open and close calls are removed. Names are made unique. | Stories need no calls. Screenshots from your own tests are uploaded. |
| Config | `.percy.yml` becomes `.smartui.json`. | `applitools.config.js` and the `Configuration` setters become `.smartui.json`. | `lostpixel.config.*` becomes a SmartUI config file. Per-story settings move to `exclude` and `customViewports`. |
| Browsers and widths | `widths` become `viewports`. | The Ultrafast Grid browser list becomes `browsers` and `viewports`. | `breakpoints` become `viewports`. |
| Ignored areas | Ignore and consider regions become `ignoreDOM` and `selectDOM`. | Ignore regions become `ignoreDOM`. | Masks have no CLI setting and need your decision. |
| Commands and CI | `percy exec` becomes `smartui exec`. `PERCY_TOKEN` becomes `PROJECT_TOKEN`. | The test command runs under `smartui exec`. `APPLITOOLS_API_KEY` becomes your <BrandName /> credentials. | The Lost Pixel CI step is replaced. `LOST_PIXEL_API_KEY` becomes `PROJECT_TOKEN`. |
| Storybook | Moves to the SmartUI Storybook CLI. | Moves to the SmartUI Storybook CLI. | Moves to the SmartUI Storybook CLI. |
| Screenshots from cloud sessions and native apps | Percy on Automate and App Percy become SmartUI hooks on <BrandName /> sessions. | Native app tests become SmartUI hooks on <BrandName /> real devices. | Not applicable. |
| Baselines | Do not transfer. The first SmartUI build is the new baseline. | Do not transfer. The first SmartUI build is the new baseline. | Stories and pages start from a new baseline. |
| The old tool | Removed, unless you ask to run both for a while. | Removed, unless you ask to run both for a while. | Kept until you confirm the first SmartUI build. |
| Record of the migration | Written to `TESTMU_MIGRATION.md`. | Written to `TESTMU_MIGRATION.md`. | Given as a summary in the chat. |

Every skill lists the settings that have no SmartUI equivalent and leaves a `TODO(testmu-migration)` comment at each place, so nothing is dropped without you knowing.

### Migrate from Percy

The `percy-migration-skill` moves Percy visual tests to SmartUI. This section shows what it changes, so you can review its work.

#### What moves from Percy

The skill first asks which SmartUI setup you want.

| Percy | SmartUI |
|---|---|
| Web project with `percySnapshot` calls | SmartUI SDK: `smartuiSnapshot` calls, with the tests run under `smartui exec`. See [SmartUI SDK](/support/docs/smartui-cli-exec/). |
| Percy on Automate and App Percy, with `percyScreenshot` calls | SmartUI hooks: `smartui.takeScreenshot` on <BrandName /> browser and real device sessions. |
| `percy snapshot` with a list of pages | `smartui capture` with a `urls.json` file. |
| `percy upload` | [`smartui upload`](/support/docs/smartui-cli-upload/). |
| `percy storybook` | [SmartUI Storybook CLI](/support/docs/smart-ui-storybook/). |

#### Percy snapshot call

```js title="Percy"
const percySnapshot = require('@percy/playwright');

await percySnapshot(page, 'Pricing', { ignoreRegionSelectors: ['.ad-slot'] });
```

```js title="SmartUI"
const { smartuiSnapshot } = require('@lambdatest/playwright-driver');

await smartuiSnapshot(page, 'Pricing', { ignoreDOM: { cssSelector: ['.ad-slot'] } });
```

The skill keeps every snapshot name, so you can match the old and new builds.

#### Percy config

```yaml title="Percy: .percy.yml"
version: 2
snapshot:
  widths: [375, 1280]
```

```json title="SmartUI: .smartui.json"
{
  "web": {
    "browsers": ["chrome"],
    "viewports": [[375], [1280]]
  }
}
```

#### Percy options

| Percy | SmartUI |
|---|---|
| `widths` | `web.viewports`, for example `[[375], [1280]]`. |
| `browsers` | `web.browsers`: `chrome`, `firefox`, `safari`, `edge`. |
| `percyCSS` | `customCSS`. See [Custom CSS](/support/docs/smartui-custom-css/). |
| `scope` | `selectDOM` or `element` in the snapshot options. |
| Ignore regions | `ignoreDOM` in the snapshot options. |
| Consider regions | `selectDOM` in the snapshot options. |
| `enableJavaScript` | `enableJavaScript`. |
| `sync` | `sync`. |
| `PERCY_BRANCH`, `PERCY_TARGET_BRANCH` | `CURRENT_BRANCH`, `BASELINE_BRANCH`. |
| `percy build:wait` | `--fetch-results`. See [Fetch Results](/support/docs/smartui-sdk-fetch-results/). |

#### Percy CI step

```yaml title="Percy"
- name: Percy
  run: npx percy exec -- npx playwright test
  env:
    PERCY_TOKEN: ${{ secrets.PERCY_TOKEN }}
```

```yaml title="SmartUI"
- name: SmartUI
  run: npx smartui --config .smartui.json exec -- npx playwright test
  env:
    PROJECT_TOKEN: ${{ secrets.PROJECT_TOKEN }}
```

By default, `smartui exec` does not fail the job when screenshots change. If your pipeline failed on `percy build:wait`, the skill adds `--fetch-results` and a short script that fails the job on changed screenshots.

#### Percy settings with no direct match

The skill lists these and asks you what to do:

- **Parallel builds:** `PERCY_PARALLEL_TOTAL`, `PERCY_PARALLEL_NONCE` and `percy build:finalize` are not needed. Use the same `--buildName` in every shard.
- **`minHeight` and `domTransformation`:** no equivalent.
- **Snapshot `execute` scripts:** partly supported. `smartui capture` runs `afterNavigation` and `beforeSnapshot` scripts from `urls.json`, as described in [SmartUI CLI](/support/docs/smartui-cli/). It also runs a `beforeNavigation` script. Percy's `beforeResize` and `afterResize` scripts have no equivalent.
- **`disallowedHostnames`:** no equivalent.
- **`percyCaptureMode: auto`:** no equivalent. The skill places explicit screenshot calls.
- **Story parameters:** `parameters.percy` in a story is not read. Skipped stories become `exclude` patterns.
- **SDKs without a SmartUI driver:** Nightwatch and Playwright for .NET can use SmartUI hooks on <BrandName /> sessions. Ember has no equivalent.
- **Approving builds from the CLI:** approve in the SmartUI dashboard.

#### Percy baselines

Percy baselines and build history do not transfer. The first SmartUI build on your baseline branch becomes the baseline. Run the full suite on that branch, review and approve the build in SmartUI, then switch your pull request pipelines. See [Baseline Management](/support/docs/smartui-baseline-management/).

### Migrate from Applitools Eyes

The `applitools-migration-skill` moves Applitools Eyes visual tests to SmartUI. This section shows what it changes, so you can review its work.

#### What moves from Applitools Eyes

The skill first asks which SmartUI setup you want.

| Applitools Eyes | SmartUI |
|---|---|
| Web tests, with the Ultrafast Grid or the Classic runner | SmartUI SDK: `smartuiSnapshot` calls, with the tests run under `smartui exec`. SmartUI renders each snapshot on the browsers and viewports in `.smartui.json`. |
| Native app tests, and tests that already run on a cloud grid | SmartUI hooks: `smartui.takeScreenshot` on <BrandName /> sessions. |
| Eyes Storybook | [SmartUI Storybook CLI](/support/docs/smart-ui-storybook/). |
| Eyes Images | [`smartui upload`](/support/docs/smartui-cli-upload/) for a folder of images. |

#### Applitools checkpoint

SmartUI has no runner, and no open or close call for each test. One snapshot call replaces them.

```js title="Applitools Eyes"
import { BatchInfo, BrowserType, Configuration, Eyes, Target, VisualGridRunner } from '@applitools/eyes-playwright';

const runner = new VisualGridRunner({ testConcurrency: 5 });
const config = new Configuration();
config.setAppName('shop-web');
config.setBatch(new BatchInfo({ name: 'release-42' }));
config.addBrowser(1280, 800, BrowserType.CHROME);
config.addBrowser(1280, 800, BrowserType.FIREFOX);

const eyes = new Eyes(runner);
eyes.setConfiguration(config);
await eyes.open(page, 'shop-web', 'Checkout');
await eyes.check('payment form', Target.window().fully());
await eyes.closeAsync();
await runner.getAllTestResults();
```

```js title="SmartUI"
import { smartuiSnapshot } from '@lambdatest/playwright-driver';

await smartuiSnapshot(page, 'Checkout - payment form');
```

```json title="SmartUI: .smartui.json"
{
  "web": {
    "browsers": ["chrome", "firefox"],
    "viewports": [[1280, 800]]
  }
}
```

```bash
PROJECT_NAME='shop-web' npx smartui --config .smartui.json exec --buildName release-42 -- npx playwright test
```

:::note
Eyes identifies a checkpoint by its test and step, so two tests can both have a step named "Home". SmartUI identifies a screenshot by its name alone within the project. The skill gives every snapshot a unique name, such as `Checkout - payment form`.
:::

#### Applitools options

| Applitools Eyes | SmartUI |
|---|---|
| App name | The SmartUI project, set with `PROJECT_NAME`. |
| Batch name | The build name, set with `--buildName`. |
| `addBrowser`, `browsersInfo` | `web.browsers` and `web.viewports`. Every browser is rendered at every viewport. |
| `Target.region`, `checkRegion`, `checkElement` | `element` in the snapshot options. |
| `ignoreRegion`, `ignoreRegions` | `ignoreDOM` in the snapshot options. |
| `ignoreDisplacements` | `smartIgnore` in `.smartui.json`. See [Smart Ignore](/support/docs/smartui-smartignore/). |
| `waitBeforeCapture` | `waitForTimeout` or `waitForPageRender` in `.smartui.json`. |
| `branchName`, `baselineBranchName` | `CURRENT_BRANCH`, `BASELINE_BRANCH`. |
| `APPLITOOLS_API_KEY` | `LT_USERNAME` and `LT_ACCESS_KEY`. |
| `getAllTestResults`, the test failing on a difference | `--fetch-results`. See [Fetch Results](/support/docs/smartui-sdk-fetch-results/). |

SmartUI compares pixels by default, which is stricter than the Eyes Strict match level. Expect more differences on the first changed build. `smartIgnore` reduces them.

#### Applitools CI step

The test command runs under `smartui exec`, and the `APPLITOOLS_API_KEY` secret is replaced:

```yaml title="SmartUI"
- name: SmartUI
  run: npx smartui --config .smartui.json exec --buildName "${{ github.run_id }}" -- npx playwright test
  env:
    PROJECT_NAME: shop-web
    LT_USERNAME: ${{ secrets.LT_USERNAME }}
    LT_ACCESS_KEY: ${{ secrets.LT_ACCESS_KEY }}
```

By default, a visual difference does not fail the run. You review it in SmartUI.

#### Applitools settings with no direct match

The skill lists these and asks you what to do:

- **A match level for one region:** `layoutRegion`, `strictRegion` and `contentRegion` have no equivalent. Use `ignoreDOM` or `selectDOM`.
- **`floatingRegion`:** no equivalent. `smartIgnore` covers content that shifts.
- **`MatchLevel.IgnoreColors`:** a project setting in the SmartUI dashboard, not a snapshot option.
- **`MatchLevel.Dynamic`:** `ignoreDOM` stops comparing the element. It does not check the pattern of the value.
- **Older browser versions and Internet Explorer:** SmartUI uses the current versions of Chrome, Firefox, Safari and Edge.
- **`baselineEnvName`:** a baseline belongs to one name, browser and viewport.
- **Frames:** `Target.frame` has no direct equivalent. Snapshot the page of the frame, or the parent page.
- **Text extraction, visual locators and accessibility validation:** not part of SmartUI.

#### Applitools baselines

Applitools baselines, branches and review history do not transfer. The first SmartUI build of a project becomes its baseline. Run the full suite once on your main branch and check the screenshots. Differences that you already accepted in Applitools can show up again on the second build and need approval once. See [Baseline Management](/support/docs/smartui-baseline-management/).

### Migrate from Lost Pixel

The Lost Pixel team has [announced](https://www.lost-pixel.com/blog/lost-pixel-team-is-joining-figma) that it is joining Figma and sunsetting the product, and its [GitHub repository](https://github.com/lost-pixel/lost-pixel) is archived. The `lost-pixel-migration-skill` moves your Lost Pixel tests to SmartUI. This section shows what it changes, so you can review its work.

You need Node.js 20.3 or later, and Storybook 6.4 or later for Storybook tests. The mapping is based on Lost Pixel `3.22.0`. Older versions do not support every option.

#### What moves from Lost Pixel

| Lost Pixel mode | SmartUI tool |
|---|---|
| `storybookShots` | [SmartUI Storybook CLI](/support/docs/smart-ui-storybook/), `@lambdatest/smartui-storybook` |
| `pageShots` | [SmartUI CLI](/support/docs/smartui-cli-complete-reference/), `smartui capture` with a list of URLs |
| `ladleShots`, `histoireShots` | SmartUI CLI, `smartui capture` with one URL for each story. The skill builds this list with its `stories-to-urls.mjs` script. |
| `customShots` | SmartUI CLI, [`smartui upload`](/support/docs/smartui-cli-upload/), or the SmartUI SDK in your tests |

#### Lost Pixel config

`lostpixel.config.ts` becomes a SmartUI config file that you pass with `--config`:

```ts title="Lost Pixel: lostpixel.config.ts"
export const config = {
  storybookShots: {
    storybookUrl: './storybook-static',
    breakpoints: [375, 1280],
  },
  browser: 'chromium',
  waitBeforeScreenshot: 1000,
  generateOnly: true,
  failOnDifference: true,
};
```

```json title="SmartUI: .smartui-storybook.json"
{
  "storybook": {
    "browsers": ["chrome"],
    "viewports": [[375], [1280]],
    "waitForTimeout": 1000
  }
}
```

A viewport with only a width, such as `[375]`, captures the full page.

On Storybook 6, also set `buildStoriesJson` in `.storybook/main.js`, unless `storyStoreV7` is already on. Without it, the build has no `stories.json` file and the SmartUI Storybook CLI finds no stories:

```js title=".storybook/main.js"
module.exports = {
  features: {
    buildStoriesJson: true,
  },
};
```

#### Lost Pixel per-story settings

SmartUI does not read `parameters.lostpixel` in your stories. Those settings move into `exclude` and `customViewports` in the config file:

```ts title="Lost Pixel: Button.stories.ts"
export const Loading = {
  parameters: {
    lostpixel: { disable: true },
  },
};

export const Primary = {
  parameters: {
    lostpixel: {
      breakpoints: [500],
      waitBeforeScreenshot: 3000,
    },
  },
};
```

```json title="SmartUI: .smartui-storybook.json"
{
  "storybook": {
    "browsers": ["chrome"],
    "viewports": [[375], [1280]],
    "exclude": ["id:/^example-button--loading$/"],
    "customViewports": [
      {
        "stories": ["^Example/Button: Primary$"],
        "styles": { "width": 500 },
        "waitForTimeout": 3000
      }
    ]
  }
}
```

- **Skipped stories:** a story with `lostpixel.disable` becomes an `exclude` pattern. Patterns can start with `id:`, `title:`, `path:` or `name:`. See [Filter Stories](/support/docs/smartui-storybook-include-exclude/).
- **Custom viewports are added to the main viewports.** In Lost Pixel, a story's own breakpoints replace the global ones. In SmartUI, expect extra screenshots for these stories.
- **`stories` matches the screenshot name,** which is the story title and name joined as `Title: Story`. Keep the `^` and `$`, because a plain `Primary` also matches other stories with that word. Story IDs do not match.
- **Set `styles.width` in every entry.** An entry without `styles` is ignored, and its `waitForTimeout` applies only to that width.

#### Lost Pixel options

| Lost Pixel | SmartUI Storybook CLI |
|---|---|
| `storybookUrl` | The folder or URL you pass to `smartui storybook`. |
| `breakpoints` | `viewports`, for example `[[375], [1280]]`. Up to five, each at least 320 px wide. |
| `browser` | `browsers`: `chromium` becomes `chrome`, `webkit` becomes `safari`, `firefox` stays. `edge` is also available. |
| `waitBeforeScreenshot` | `waitForTimeout`, in milliseconds. |
| `waitForSelector` | No direct match. Use `waitForTimeout`. |
| `filterShot`, `lostpixel.disable` | `include` and `exclude` patterns. |
| `lostpixel.breakpoints` | `customViewports`, as shown in the example above. |
| `threshold` | No CLI setting. Use the comparison settings of the project. |
| `mask` | No CLI setting. See the list below. |
| `failOnDifference` | `--fail-on unreviewed`. |
| `lost-pixel update` | Approve the changes in the SmartUI dashboard. |
| `shotConcurrency` | Not needed. SmartUI takes the screenshots in the cloud. |
| `apiKey`, `lostPixelProjectId` | `PROJECT_TOKEN`, and `LT_USERNAME` with `LT_ACCESS_KEY` for a Storybook URL. |

#### Lost Pixel CI step

```yaml title="Lost Pixel"
- run: npm ci
- run: npm run build-storybook
- name: Lost Pixel
  uses: lost-pixel/lost-pixel@v3.22.0
  env:
    LOST_PIXEL_API_KEY: ${{ secrets.LOST_PIXEL_API_KEY }}
```

```yaml title="SmartUI"
- run: npm ci
- run: npm run build-storybook
- name: SmartUI
  run: npx smartui storybook ./storybook-static --config .smartui-storybook.json --fail-on unreviewed
  env:
    PROJECT_TOKEN: ${{ secrets.PROJECT_TOKEN }}
    CURRENT_BRANCH: ${{ github.head_ref || github.ref_name }}
```

- **`--fail-on unreviewed` is the closest match to `failOnDifference: true`.** The job fails with exit code `4` on changed and new screenshots until someone approves them. A baseline build always passes. See [CI Gating and Exit Codes](/support/docs/smartui-storybook-ci-gating/) for the other policies.
- **`CURRENT_BRANCH` records pull request builds under the right branch name.**
- **A second build for the same commit and branch fails with exit code `3`.** If you re-run jobs, add `--force-rebuild`.
- **Use Node.js 20.3 or later in the workflow.**

#### Lost Pixel settings with no direct match

The skill lists these and asks you what to do:

- **Masks:** make the story render fixed data, such as a set date or price. You can also add ignore regions in the SmartUI dashboard. For page shots, the skill hides the element with a `beforeSnapshot` script in `urls.json`.
- **Element-only shots:** `elementLocator` has no equivalent in the Storybook CLI, which captures the whole story. To capture one element, use a Playwright test with the `element` snapshot option of the SmartUI SDK.
- **Extra shots:** `extraShots` is not read. Write each variation as its own story.
- **More than five breakpoints:** keep the five that matter most, or use `customViewports` for the stories that need more.
- **Per-story thresholds:** use the comparison settings of the project.

#### Lost Pixel baselines

Images in `.lostpixel/baseline/` do not carry over for stories and pages. SmartUI takes its own screenshots and names them differently: Lost Pixel's `example-button--primary` becomes `Example/Button: Primary`.

The first build of a project becomes its baseline. Merge or finish your open visual changes first, then run that first build on your main branch and review it before you switch your pull requests. See [Baseline Management](/support/docs/smartui-baseline-management/).

For screenshots that your own tests take, the skill can upload your old `.lostpixel/baseline` images as the first build, so those keep their baseline.

You can run both tools side by side for a few pull requests, because they use separate config files.
