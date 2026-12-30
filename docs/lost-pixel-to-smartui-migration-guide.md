---
id: lost-pixel-to-smartui-migration-guide
title: Migrate from Lost Pixel to SmartUI
sidebar_label: Lost Pixel To SmartUI Migration
description: "Move Lost Pixel visual tests to TestMu AI SmartUI: map Storybook, Ladle, Histoire, page and custom shots, convert config options and keep custom baselines."
keywords:
  - Lost Pixel migration
  - Lost Pixel alternative
  - Lost Pixel to SmartUI
  - lostpixel.config.ts
  - Storybook visual testing
  - Visual regression testing
  - TestMu AI SmartUI
slug: lost-pixel-to-smartui-migration-guide/
url: https://www.testmuai.com/support/docs/lost-pixel-to-smartui-migration-guide/
site_name: TestMu AI
canonical: https://www.testmuai.com/support/docs/lost-pixel-to-smartui-migration-guide/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import BrandName, { BRAND_URL } from '@site/src/component/BrandName';


<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/lost-pixel-to-smartui-migration-guide/"
    },
    "headline": "Migrate from Lost Pixel to SmartUI",
    "description": "Move Lost Pixel visual tests to TestMu AI SmartUI: map Storybook, Ladle, Histoire, page and custom shots, convert config options and keep custom baselines.",
    "url": "https://www.testmuai.com/support/docs/lost-pixel-to-smartui-migration-guide/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "SmartUI",
    "keywords": [
      "Lost Pixel migration",
      "Lost Pixel alternative",
      "Lost Pixel to SmartUI"
    ],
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
    "dateModified": "2026-12-30T12:00:00+05:30"
  }) }}
/>

# Migrate from Lost Pixel to SmartUI

[Lost Pixel is being sunset](https://github.com/lost-pixel/lost-pixel) and its open-source repository is archived. This guide shows how to move your Lost Pixel visual tests to <BrandName /> SmartUI.

Your Storybook, Ladle, Histoire or Playwright setup stays as it is. You replace the Lost Pixel package, its config file, its story parameters and its CI step.

The mapping in this guide is based on Lost Pixel `3.22.0`. Older versions do not support every option listed here.

## Prerequisites

- A [<BrandName /> account](https://www.testmuai.com/register/), with your **Username** and **Access Key** from your [profile](https://accounts.lambdatest.com/detail/profile).
- For Storybook only: a SmartUI project and its `PROJECT_TOKEN`. For the steps, see [Running Your First Project](/support/docs/smartui-running-your-first-project/).
- Node.js `v20.3` or later.

Keep the `lost-pixel` package and the `.lostpixel/` folder until you have checked your first SmartUI build.

## Find your shot mode

Open `lostpixel.config.ts` (or `.js`, `.cjs`, `.mjs`) and check which shot modes it sets. If it sets none, Lost Pixel uses `storybookShots`.

| Lost Pixel mode | SmartUI replacement | Package |
|---|---|---|
| `storybookShots` | [`smartui storybook`](#migrate-storybook-shots) | `@lambdatest/smartui-storybook` |
| `pageShots` | [`smartui capture`](#migrate-page-shots) | `@lambdatest/smartui-cli` |
| `ladleShots`, `histoireShots` | [`smartui capture`](#migrate-ladle-and-histoire-shots) with a generated URL list | `@lambdatest/smartui-cli` |
| `customShots` | [`smartui upload`](#migrate-custom-shots), or the SmartUI SDK in your tests | `@lambdatest/smartui-cli` |

:::warning
Both packages install a command named `smartui`. If you need both, install them in separate packages or CI jobs.
:::

## Set your credentials

For page, Ladle, Histoire and custom shots, set your username, access key and a project name. If the project does not exist, the SmartUI CLI creates it. Use a different project name for each Lost Pixel shot mode.

<Tabs className='docs__val' groupId='language'>
<TabItem value='MacOS/Linux' label='MacOS/Linux' default>

```bash
export LT_USERNAME="YOUR USERNAME"
export LT_ACCESS_KEY="YOUR ACCESS KEY"
export PROJECT_NAME="YOUR PROJECT NAME"
```

</TabItem>
<TabItem value='PowerShell' label='PowerShell'>

```powershell
$env:LT_USERNAME="YOUR USERNAME"
$env:LT_ACCESS_KEY="YOUR ACCESS KEY"
$env:PROJECT_NAME="YOUR PROJECT NAME"
```

</TabItem>
</Tabs>

The Storybook CLI needs a project token instead. Set it only for Storybook runs:

<Tabs className='docs__val' groupId='language'>
<TabItem value='MacOS/Linux' label='MacOS/Linux' default>

```bash
export PROJECT_TOKEN="123456#1234abcd-****-****-****-************"
```

</TabItem>
<TabItem value='PowerShell' label='PowerShell'>

```powershell
$env:PROJECT_TOKEN="123456#1234abcd-****-****-****-************"
```

</TabItem>
</Tabs>

To render a Storybook URL instead of a static build, also set `LT_USERNAME` and `LT_ACCESS_KEY`.

In CI, store the access key and the token as secrets. They replace `LOST_PIXEL_API_KEY`.

## Migrate Storybook shots

1. Install the SmartUI Storybook CLI:

```bash
npm install --save-dev @lambdatest/smartui-storybook
```

2. Convert your config. The two files below capture the same widths in the same browser:

<Tabs className='docs__val'>
<TabItem value='lostpixel' label='Lost Pixel' default>

```ts title="lostpixel.config.ts"
export const config = {
  storybookShots: {
    storybookUrl: './storybook-static',
    breakpoints: [375, 1280],
  },
  browser: 'chromium',
  waitBeforeScreenshot: 1000,
};
```

</TabItem>
<TabItem value='smartui' label='SmartUI'>

```json title=".smartui-storybook.json"
{
  "storybook": {
    "browsers": ["chrome"],
    "viewports": [[375], [1280]],
    "waitForTimeout": 1000
  }
}
```

</TabItem>
</Tabs>

3. Build your Storybook and run SmartUI on the output folder:

```bash
npm run build-storybook
npx smartui storybook ./storybook-static --config .smartui-storybook.json
```

If you use Storybook 6, set `buildStoriesJson` first, as described in [Storybook Integration](/support/docs/smart-ui-storybook/).

### Convert story parameters

SmartUI does not read `parameters.lostpixel`. Move these settings to the `storybook` block of your SmartUI config:

- **`disable`:** list the story in `exclude`, for example `"exclude": ["id:/^example-button--large$/"]`. See [Filter Stories](/support/docs/smartui-storybook-include-exclude/).
- **`breakpoints`:** add one `customViewports` entry for each width:

```json
"customViewports": [
  {
    "stories": ["^Example/Button: Primary$"],
    "styles": { "width": 500 },
    "waitForTimeout": 3000
  }
]
```

`stories` takes regular expressions that are matched against the screenshot name, `<title>: <story name>`. Use `^` and `$` so that the pattern does not match other stories.

:::note
In Lost Pixel, the breakpoints of a story replace the global ones. In SmartUI, `customViewports` are captured in addition to `viewports`, so expect extra screenshots for those stories.
:::

- **`waitBeforeScreenshot`:** set `waitForTimeout` in the story's `customViewports` entry. If a story is still captured too early, raise the global `waitForTimeout`.

## Migrate page shots

1. Install the SmartUI CLI:

```bash
npm install --save-dev @lambdatest/smartui-cli
```

2. Put the browsers and widths in a SmartUI config file:

```json title=".smartui.json"
{
  "web": {
    "browsers": ["chrome"],
    "viewports": [[375], [1280]]
  }
}
```

3. List your pages in `urls.json`. Join `baseUrl` and `path` from the Lost Pixel config to get each `url`. Set the wait on each entry, because `smartui capture` does not read `waitForTimeout` from `.smartui.json`. To replace a `mask`, hide the element in `beforeSnapshot`:

```json title="urls.json"
[
  {
    "name": "pricing",
    "url": "http://localhost:3000/pricing",
    "waitForTimeout": 1000,
    "execute": {
      "beforeSnapshot": "document.querySelectorAll('.live-price').forEach(e => e.style.visibility = 'hidden')"
    }
  }
]
```

4. Start your app, then capture the pages. The CLI opens them from the machine it runs on, so `localhost` URLs work:

```bash
npx smartui capture urls.json --config .smartui.json
```

`urls.json` has no viewport setting. If some pages have their own `breakpoints`, capture them in a separate run with a second config file.

For all capture options, see [Capture Static URLs](/support/docs/smartui-cli/).

## Migrate Ladle and Histoire shots

Capture these stories as pages. The [`stories-to-urls.mjs`](https://github.com/LambdaTest/agent-skills/blob/main/lost-pixel-migration-skill/scripts/stories-to-urls.mjs) script writes the `urls.json` file from a running Ladle or Histoire.

1. Install the CLI and create `.smartui.json` as described in [Migrate page shots](#migrate-page-shots).
2. Copy the script into your repository.
3. Start Ladle. For Histoire, run `npx histoire build`, then `npx histoire preview --port 6006`, because its dev server does not provide the story list. Then run the script with the URL:

```bash
# Ladle
node stories-to-urls.mjs ladle http://localhost:61000 > urls.json

# Histoire
node stories-to-urls.mjs histoire http://localhost:6006 > urls.json
```

4. Capture the stories:

```bash
npx smartui capture urls.json --config .smartui.json
```

Run the script before each capture so that new stories are included. For Ladle, it skips stories with `lostpixel.disable` and keeps their `waitBeforeScreenshot`. Stories without their own wait get none, so add `waitForTimeout` to those entries if you need it. Apply `filterShot`, masks and per-story breakpoints yourself.

## Migrate custom shots

If your tests already save screenshots to a folder, upload that folder. Your tests do not change. In a new SmartUI project, you can also keep your Lost Pixel baselines, if they are stored in your repository:

1. Install the CLI:

```bash
npm install --save-dev @lambdatest/smartui-cli
```

2. Upload the old baselines first. The first build of a project becomes its baseline:

```bash
npx smartui upload .lostpixel/baseline --files png --ignoreResolutions --buildName "lost-pixel-baseline"
```

Wait until this build is complete in SmartUI before you continue.

3. Upload the current screenshots from your `currentShotsPath` folder:

```bash
npx smartui upload ./screenshots --files png --ignoreResolutions --buildName "first-compare"
```

- File names must be the same in both folders.
- Use `--ignoreResolutions` on every upload in the project. Screenshots are then matched by name only, so an image whose height changed is still compared.
- Lost Pixel reads only the top level of `currentShotsPath`, but `smartui upload` also reads subfolders. Skip the ones you do not need with `--ignoreDir`.
- If `.lostpixel/baseline` also holds story or page screenshots, upload only the custom ones.

See [Upload through CLI](/support/docs/smartui-cli-upload/) for all upload options. To take the screenshots with SmartUI instead of uploading them, use the [Playwright SDK](/support/docs/smartui-playwright-sdk/).

## Option reference

| Lost Pixel | SmartUI |
|---|---|
| `breakpoints` | `viewports`, for example `[[375], [1280]]`. Up to 5 viewports, each at least 320 pixels wide. If you set no `breakpoints`, use the width of your existing baseline images |
| `browser` | `browsers`: `chromium` becomes `chrome`, `webkit` becomes `safari`, `firefox` stays `firefox` |
| `waitBeforeScreenshot` | Storybook: `waitForTimeout` in the `storybook` block. Pages, Ladle and Histoire: `waitForTimeout` on each entry in `urls.json`. In milliseconds, up to `30000` |
| `mask` | Pages: `execute.beforeSnapshot`. SDK: `ignoreDOM`. Storybook: see [What has no direct equivalent](#what-has-no-direct-equivalent) |
| `threshold` below `1` | The **Accept** percentage under **Custom Mismatch Acceptance** in the [project settings](/support/docs/smartui-project-settings/). Multiply by 100: `0.01` becomes `1` |
| `filterShot` | Storybook: [`include` and `exclude`](/support/docs/smartui-storybook-include-exclude/). Pages: leave the page out of `urls.json` |
| `beforeScreenshot` | Pages: `execute.beforeSnapshot`. Storybook: a `play` function |
| `pagesJsonUrl`, `pagesJsonRefiner` | Your own script that writes `urls.json` before the capture |
| `viewport` on a page | A width in `viewports`. Use a second config file if only some pages need it |
| `configureBrowser` | Pages: `userAgent`, `cookies`, `requestHeaders` and `basicAuthorization` in `.smartui.json`. Other browser context options have no equivalent |
| `shotConcurrency` | `--parallel` on `smartui capture` |
| `failOnDifference` | Storybook: [`--fail-on`](/support/docs/smartui-storybook-ci-gating/). Capture and upload: save the results with `--fetch-results` and check them in a script |
| `lost-pixel update` | Approve the screenshots in SmartUI. See [Approval Workflow](/support/docs/smartui-approval-workflow-guide/) |
| `apiKey`, `lostPixelProjectId` | `LT_USERNAME`, `LT_ACCESS_KEY` and `PROJECT_NAME`. Storybook: `PROJECT_TOKEN` |

## What has no direct equivalent

| Lost Pixel | What to do |
|---|---|
| `mask` on Storybook stories | Add [ignore regions](/support/docs/smartui-draw-on-ui/) in SmartUI, or render the story with fixed data |
| `elementLocator` on stories | Capture the element in a Playwright test with the SDK `element` option |
| `waitForSelector` | Use `waitForTimeout` |
| `threshold` of `1` or more (a number of pixels) | Choose a percentage instead |
| `threshold` on one story | Use the project's Comparison Settings |
| `extraShots` and `args` | Write each variation as its own story |
| More than 5 breakpoints, or widths below 320 pixels | Choose up to 5 widths of 320 pixels or more |
| `flakynessRetries`, `compareEngine`, `shotNameGenerator`, `browserLaunchOptions`, `afterScreenshot`, `timeouts` | Remove them |

## Update your CI

Replace the Lost Pixel step with the SmartUI command. For example, for Storybook in GitHub Actions, add these steps after `actions/checkout`:

```yaml
- uses: actions/setup-node@v4
  with:
    node-version: 20
- run: npm ci
- run: npm run build-storybook
- name: SmartUI visual tests
  run: npx smartui storybook ./storybook-static --config .smartui-storybook.json --fail-on unreviewed
  env:
    PROJECT_TOKEN: ${{ secrets.PROJECT_TOKEN }}
    CURRENT_BRANCH: ${{ github.head_ref || github.ref_name }}
```

- `CURRENT_BRANCH` records pull request builds under the right branch name.
- `--fail-on unreviewed` fails the job on new or changed screenshots that nobody has approved, similar to `failOnDifference`.
- The Storybook CLI stops with exit code `3` if a build already exists for the same commit and branch. Add `--force-rebuild` if you re-run jobs.
- For `smartui capture` and `smartui upload`, set `LT_USERNAME`, `LT_ACCESS_KEY` and `PROJECT_NAME` in `env` instead of `PROJECT_TOKEN`.
- On Linux, jobs that use `smartui capture` must run `npx playwright install-deps` first.

## Create your baseline and clean up

SmartUI takes and names story and page screenshots itself, so the old Lost Pixel images cannot be used as their baseline. Only [custom shots](#migrate-custom-shots) keep their baselines.

1. Run the first SmartUI build on your main branch, before you enable the CI step for other branches. This build becomes the baseline.
2. In SmartUI, check that the build has every story, page or image that Lost Pixel covered.
3. Remove `lost-pixel`, `lostpixel.config.*`, `.lostpixel/`, the `parameters.lostpixel` blocks, the old CI step and the `LOST_PIXEL_API_KEY` secret.

## Migrate with an AI coding agent

The [`lost-pixel-migration-skill`](https://github.com/LambdaTest/agent-skills/tree/main/lost-pixel-migration-skill) helps your AI coding agent do this migration. Install it:

```bash
npx agentskillsforall add https://github.com/LambdaTest/agent-skills.git --skill lost-pixel-migration-skill
```

Then ask your agent:

> "Migrate our Lost Pixel Storybook tests to SmartUI"

The agent shows you a plan before it edits your files. Review the plan and the changes as you would for any pull request.

## Related pages

- [Storybook Integration](/support/docs/smart-ui-storybook/)
- [Capture Static URLs](/support/docs/smartui-cli/)
- [Upload through CLI](/support/docs/smartui-cli-upload/)
- [Baseline Management](/support/docs/smartui-baseline-management/)
- [SmartUI Agent Skills](/support/docs/smartui-agent-skills/)
