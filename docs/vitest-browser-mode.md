---
id: vitest-browser-mode
title: How to Configure @lambdatest/vitest for Vitest Browser Mode
hide_title: true
toc_max_heading_level: 2
sidebar_label: "Vitest"
description: Set up the @lambdatest/vitest provider in vitest.config.ts, add your TestMu AI credentials, configure browsers and Safari, and run Vitest Browser Mode in CI.
keywords:
  - vitest browser mode on testmu ai
  - run vitest tests in real browsers
  - vitest cross browser testing
  - "@lambdatest/vitest"
  - vitest browser mode ci

url: https://www.testmuai.com/support/docs/vitest-browser-mode/
site_name: TestMu AI
slug: vitest-browser-mode/
canonical: https://www.testmuai.com/support/docs/vitest-browser-mode/
---

# How to Configure @lambdatest/vitest for Vitest Browser Mode

[Vitest Browser Mode](https://vitest.dev/guide/browser/) runs your Vitest tests inside a real browser instead of a simulated DOM such as jsdom or happy-dom. Component tests, DOM interactions, layout, focus handling and browser APIs behave exactly as they do for your users, because a real browser engine executes them.

On your own machine, Browser Mode can only use the browsers you have installed locally, usually a single headless Chromium. With the `@lambdatest/vitest` package, the same tests run on real Chrome, Microsoft Edge, Firefox and WebKit browsers in the TestMu AI cloud, on Windows and macOS, in parallel. You change one line in `vitest.config.ts`, and your test files stay exactly as they are.

For an overview of running Vitest tests on cloud browsers, see [run Vitest Browser Mode on cloud browsers](https://www.testmuai.com/vitest-browser-mode/).

Every run on TestMu AI gives you:

- Real browsers on real operating systems, chosen per test instance, including browser versions other than the one installed on your machine
- Parallel sessions, so a cross-browser run takes about as long as your slowest single browser
- A video recording, command log and console output for every session on the Automation Dashboard
- Each session marked passed or failed with the pass and fail counts from Vitest, so failures are visible without opening your terminal
- No changes to your tests: `page`, `userEvent`, `expect.element` and framework renderers such as `vitest-browser-react` work as they do locally

## How the Integration Works

Vitest stays on your machine (or your CI runner). Only the browser moves to the cloud:

1. Vitest starts its local server, which serves your test files and the test page, as it does in any Browser Mode run.
2. The `lambdatest()` provider starts a TestMu AI tunnel from your machine, so a browser in the cloud can reach that local server.
3. For each browser instance in your config, the provider opens a session on the TestMu AI Automation Grid through the Playwright endpoint, with the browser, version and operating system you chose.
4. The cloud browser loads the test page through the tunnel, and Vitest runs your tests in it, streaming results back to your terminal as usual.
5. Before each browser closes, the provider marks its session passed or failed on the dashboard, with a remark such as `4 passed, 0 failed`.
6. When Vitest exits, the provider stops the tunnel.

The package is open source: [@lambdatest/vitest on npm](https://www.npmjs.com/package/@lambdatest/vitest).

## Prerequisites

Before you start, make sure you have the following:

| Requirement | Version or detail | Why it is needed |
| --- | --- | --- |
| TestMu AI account | Any plan with Automation access | Sessions run on the Automation Grid. [Sign up](https://www.testmuai.com/register/?redirectTo=https://automation.lambdatest.com/build) if you do not have an account. |
| Username and access key | From the Automation Dashboard | The package authenticates with these. Click **Access Key** at the top right of the [Automation Dashboard](https://automation.lambdatest.com/build) to copy both. |
| Node.js | 22.12 or newer | Required by `@lambdatest/vitest`. |
| Vitest | 4.1 or newer (tested with 5.1) | Browser Mode with the provider API the package plugs into. |
| `@vitest/browser-playwright` and `playwright` | Matching your Vitest version | The package drives the cloud browser through Vitest's Playwright provider. |
| `@vitest/browser-webdriverio` and `webdriverio` | Optional | Only for the Selenium route, used for Safari and older browser versions. |

If your project does not use Browser Mode yet, set it up locally first with `npx vitest init browser` and confirm a test passes. That way, any problem you see on the cloud is about the cloud setup and not about Browser Mode itself.

## Run Your First Vitest Test on TestMu AI

The steps below take an existing Browser Mode project to the TestMu AI cloud. If you are starting fresh, the sample test in Step 4 gives you something to run.

### Step 1: Install the Package

Add `@lambdatest/vitest` as a dev dependency in the project that holds your `vitest.config.ts`:

```bash
npm install --save-dev @lambdatest/vitest
```

With other package managers:

```bash
pnpm add -D @lambdatest/vitest
yarn add -D @lambdatest/vitest
```

The package uses the `@vitest/browser-playwright` and `playwright` packages already in your project. If they are missing, install them with `npm install --save-dev @vitest/browser-playwright playwright`. You do not need to download browsers with `npx playwright install`, because the browsers run in the cloud.

### Step 2: Set Your Credentials

The package reads your TestMu AI username and access key from two environment variables, `LT_USERNAME` and `LT_ACCESS_KEY`. Click **Access Key** at the top right of the [Automation Dashboard](https://automation.lambdatest.com/build) to copy both values, then set them in the terminal that runs Vitest.

**macOS/Linux**

```bash
export LT_USERNAME="YOUR_LAMBDATEST_USERNAME"
export LT_ACCESS_KEY="YOUR_LAMBDATEST_ACCESS_KEY"
```

**Windows (Command Prompt)**

```bash
set LT_USERNAME="YOUR_LAMBDATEST_USERNAME"
set LT_ACCESS_KEY="YOUR_LAMBDATEST_ACCESS_KEY"
```

**Windows (PowerShell)**

```powershell
$env:LT_USERNAME="YOUR_LAMBDATEST_USERNAME"
$env:LT_ACCESS_KEY="YOUR_LAMBDATEST_ACCESS_KEY"
```

Keep the access key out of `vitest.config.ts` and out of any committed `.env` file. In CI, store both values as secrets (see [Run in CI](#run-in-ci)).

### Step 3: Switch the Browser Provider

In `vitest.config.ts`, import `lambdatest` from the package and use it in place of `playwright()`. This is the only change your project needs:

```ts
import { defineConfig } from 'vitest/config'
// Before: import { playwright } from '@vitest/browser-playwright'
import { lambdatest } from '@lambdatest/vitest'

export default defineConfig({
  test: {
    browser: {
      enabled: true,
      // Before: provider: playwright(),
      provider: lambdatest(),
      instances: [{ browser: 'chromium' }],
    },
  },
})
```

What each key does here:

- `browser.enabled: true` turns on Browser Mode, so tests run in a browser instead of Node.
- `provider: lambdatest()` opens that browser on TestMu AI. With no options, it uses the latest Chrome on Windows 11.
- `instances` lists the browsers to run every test in. Each entry becomes one cloud session. `chromium` runs in Chrome.

### Step 4: Write or Reuse a Test

Any Browser Mode test runs unchanged. If you need one to try the setup with, save this as `tests/counter.test.ts`:

```ts
import { expect, test } from 'vitest'
import { page } from 'vitest/browser'

test('increments a counter in a real browser', async () => {
  document.body.innerHTML = '<button id="inc">count is 0</button>'
  let count = 0
  const button = document.querySelector<HTMLButtonElement>('#inc')!
  button.addEventListener('click', () => {
    button.textContent = `count is ${++count}`
  })

  await page.getByRole('button').click()
  await page.getByRole('button').click()
  await expect.element(page.getByRole('button')).toHaveTextContent('count is 2')
})
```

The test mounts a button, clicks it twice through `page`, which drives the real cloud browser, and checks the rendered text with `expect.element`, which retries until the element matches or times out.

### Step 5: Run the Tests

Run Vitest as you normally do:

```bash
npx vitest run
```

On the first run, the package downloads the TestMu AI tunnel binary to `~/.lambdatest/v3`. Later runs reuse it. The package then starts a tunnel, opens a cloud session for each browser instance, and runs your tests. Alongside Vitest's usual output, you see lines like these:

```bash
[lambdatest] tunnel vitest-22ca0c76 connected
[lambdatest] chromium: session marked passed (1 passed, 0 failed)
```

A cloud session can take a few seconds longer to start than a local browser, while the grid assigns a machine. If all your parallel sessions are busy, the session waits in the queue for up to 300 seconds before the run fails.

### Step 6: View Your Results on the Automation Dashboard

Open the [Automation Dashboard](https://automation.lambdatest.com/build). Each Vitest run appears as a build, named after your project folder by default. You can set your own build name with the `build` option.

<img loading="lazy" src={require('../assets/images/vitest-browser-mode/vitest-build-list.webp').default} alt="Vitest build listed on the TestMu AI Automation Dashboard" width="1254" height="303" className="doc_img"/>

Open the build to see one session per browser instance. Each one is marked passed or failed by the package, based on the results Vitest reported for that browser.

<img loading="lazy" src={require('../assets/images/vitest-browser-mode/vitest-build-sessions.webp').default} alt="Vitest build with one passed session per browser instance" width="1254" height="307" className="doc_img"/>

Open a session for its details: the test remark with the pass and fail counts, the browser, version, operating system and resolution, the tunnel used, the full command log and a video of the run.

<img loading="lazy" src={require('../assets/images/vitest-browser-mode/vitest-session-details.webp').default} alt="Vitest session details with test remark, command log and video" width="1210" height="636" className="doc_img"/>

## Run Tests Across Browsers and Operating Systems

Each entry in `instances` runs your whole test suite in one browser. List several entries to run the same tests across browsers, and give an entry its own `lambdatest()` provider when it needs a different browser, version or operating system from the default.

```ts
import { defineConfig } from 'vitest/config'
import { lambdatest } from '@lambdatest/vitest'

export default defineConfig({
  test: {
    browser: {
      enabled: true,
      // The default for every instance that does not set its own provider
      provider: lambdatest({ build: 'checkout-ui' }),
      instances: [
        // Chrome, latest, Windows 11
        { browser: 'chromium' },
        // Microsoft Edge: a chromium instance with a different TestMu AI browser
        { browser: 'chromium', name: 'edge', provider: lambdatest({ browserName: 'MicrosoftEdge' }) },
        // Firefox, Windows 11
        { browser: 'firefox' },
        // WebKit (the Safari engine) on macOS
        { browser: 'webkit', provider: lambdatest({ platform: 'macOS Tahoe' }) },
        // A pinned Chrome version, to check an older release
        { browser: 'chromium', name: 'chrome-130', provider: lambdatest({ browserVersion: '130' }) },
      ],
    },
  },
})
```

When two instances use the same Vitest browser name, give each a `name` so Vitest and the dashboard can tell them apart. The `name` becomes the session name on the dashboard.

### Browser and Platform Mapping

Vitest knows three browser engines. The package maps each to a TestMu AI browser:

| Vitest instance | Runs on TestMu AI as | Default platform | Notes |
| --- | --- | --- | --- |
| `chromium` | Google Chrome | Windows 11 | The default for a new config |
| `chromium` with `browserName: 'MicrosoftEdge'` | Microsoft Edge | Windows 11 | Same Chromium engine, Edge branding and behaviour |
| `firefox` | Playwright Firefox (`pw-firefox`) | Windows 11 | Firefox build that Playwright ships for automation |
| `webkit` | Playwright WebKit (`pw-webkit`) | Set to macOS | Set `platform: 'macOS Tahoe'`; see the note below |

For `platform`, use any desktop operating system TestMu AI offers, such as `Windows 11`, `Windows 10`, `macOS Tahoe` or `macOS Sequoia`. For `browserVersion`, use `latest` or a specific major version such as `130`; Chrome and Edge are available from version 83. The [Capabilities Generator](https://www.testmuai.com/capabilities-generator/) lists every browser, version and platform combination available on your plan.

Run WebKit on macOS. On Windows, a WebKit session loads the test page but cannot open the WebSocket that Vitest uses to talk to it back through the tunnel, so the run hangs.

### Safari and Older Browsers Through the Selenium Route

The default route drives browsers through the Playwright endpoint, which covers Chrome, Edge, Firefox and WebKit. For desktop Safari or browser versions that the Playwright endpoint does not offer, use the Selenium route. It runs through the TestMu AI Selenium hub with Vitest's WebdriverIO provider.

Install the WebdriverIO provider:

```bash
npm install --save-dev @vitest/browser-webdriverio webdriverio
```

Then put Safari in its own Vitest project. Vitest requires every browser instance in one project to use the same provider, and the Selenium route uses Vitest's WebdriverIO provider. A Safari instance next to Playwright-route instances stops at startup with `All browser instances within a project must use the same provider`.

```ts
/// <reference types="@vitest/browser-webdriverio" />
import { defineConfig } from 'vitest/config'
import { lambdatest } from '@lambdatest/vitest'

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'cloud',
          browser: {
            enabled: true,
            provider: lambdatest(),
            instances: [{ browser: 'chromium' }, { browser: 'firefox' }],
          },
        },
      },
      {
        // Selenium route = Vitest's WebdriverIO provider, so a separate project
        test: {
          name: 'safari',
          browser: {
            enabled: true,
            provider: lambdatest({ via: 'selenium', platform: 'macOS Tahoe' }),
            instances: [{ browser: 'safari' }],
          },
        },
      },
    ],
  },
})
```

On the Selenium route, browsers run headed rather than headless, so each one holds its parallel session until Vitest finishes. Keep the number of Selenium instances within your plan's parallel sessions.

### Parallel Sessions

Vitest opens up to `maxWorkers` browsers at the same time, and each open browser uses one parallel session on your TestMu AI plan. When your config has more instances than your plan's parallel sessions, set `maxWorkers` to your parallel session count:

```ts
export default defineConfig({
  test: {
    maxWorkers: 2, // your plan's parallel sessions
    browser: {
      enabled: true,
      provider: lambdatest(),
      instances: [{ browser: 'chromium' }, { browser: 'firefox' }, { browser: 'webkit', provider: lambdatest({ platform: 'macOS Tahoe' }) }],
    },
  },
})
```

Vitest then runs two browsers at once, closes each as soon as its tests finish, and starts the next. The package runs cloud browsers headless on the Playwright route so that Vitest can close a finished browser and free its session. The video and command log are still recorded.

## Configuration Reference

`lambdatest()` takes one optional object. Every key has a default, so `lambdatest()` with no arguments is a working setup. Options set on an instance's own provider apply to that instance only.

| Option | Type | Default | What it controls |
| --- | --- | --- | --- |
| `platform` | string | `Windows 11` | Operating system of the cloud machine, such as `macOS Tahoe` or `Windows 10` |
| `browserVersion` | string | `latest` | Browser version, `latest` or a major version such as `130` |
| `browserName` | string | Mapped from the instance | TestMu AI browser to open. Set `MicrosoftEdge` on a `chromium` instance to run Edge |
| `build` | string | Your project folder's name | Build name on the Automation Dashboard. All sessions of one run share it |
| `name` | string | The Vitest project or instance name | Session name on the dashboard |
| `tunnelName` | string | None | Name of a TestMu AI tunnel you already run. The package then starts no tunnel of its own |
| `ltOptions` | object | None | Any other `LT:Options` capability, passed to the session as is |
| `via` | `'playwright'` or `'selenium'` | `'playwright'` | `selenium` runs through the Selenium hub with Vitest's WebdriverIO provider, for Safari and older browsers |

### Extra Capabilities With ltOptions

`ltOptions` passes any [Playwright capability](/support/docs/playwright-test-execution-setup/) to the session. The ones most useful with Vitest:

| Capability | Values | Effect |
| --- | --- | --- |
| `resolution` | `1920x1080` (default), `1366x768`, `2048x1536` and others | Desktop resolution of the cloud machine |
| `video` | `true` (default) or `false` | Records a video of the session |
| `console` | `true` or `false` | Captures the browser console log, useful when a test fails on an uncaught error |
| `network` | `true` or `false` | Captures network logs for the session |
| `tags` | Array of strings | Tags to filter and group sessions on the dashboard |
| `geoLocation` | Country code such as `US` or `DE` | Runs the browser from that country |
| `idleTimeout` | Seconds, up to 1800 | How long a session may wait between commands |

```ts
provider: lambdatest({
  ltOptions: {
    resolution: '1366x768',
    console: true,
    network: true,
    tags: ['vitest', 'components'],
  },
}),
```

### Name Builds After Your CI Run

A fixed build name groups every run together. To get one build per pipeline run or commit, build the name from your CI environment:

```ts
provider: lambdatest({
  build: `checkout-ui ${process.env.GITHUB_RUN_NUMBER ?? 'local'}`,
}),
```

## Use Browser Mode Alongside Node Tests

Most projects mix two kinds of tests: fast unit tests that run in Node or jsdom, and component or DOM tests that need a real browser. Vitest [projects](https://vitest.dev/guide/projects) keep them in one config. Only the browser project goes to TestMu AI; the unit project keeps running in Node on your machine, so it stays fast and uses no cloud sessions.

```ts
import { defineConfig } from 'vitest/config'
import { lambdatest } from '@lambdatest/vitest'

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'unit',
          environment: 'jsdom',
          include: ['tests/unit/**/*.test.ts'],
        },
      },
      {
        test: {
          name: 'browser',
          include: ['tests/browser/**/*.test.ts'],
          browser: {
            enabled: true,
            provider: lambdatest({ build: 'web-app browser tests' }),
            instances: [{ browser: 'chromium' }, { browser: 'firefox' }],
          },
        },
      },
    ],
  },
})
```

Run everything, or one project at a time:

```bash
npx vitest run                         # unit tests in Node, browser tests on TestMu AI
npx vitest run --project unit          # unit tests only, no cloud sessions
npx vitest run --project browser       # browser tests only, on TestMu AI
```

To keep local development fast and use the cloud only in CI, switch both the provider and the instance list with an environment variable. Vitest requires one provider per project, so switching only the provider breaks as soon as an instance sets its own `lambdatest({...})` provider, as the Edge instance does here.

```ts
import { defineConfig } from 'vitest/config'
import { playwright } from '@vitest/browser-playwright'
import { lambdatest } from '@lambdatest/vitest'

// GitHub Actions and most CI systems set CI=true
const cloud = !!process.env.CI && process.env.CI !== 'false'

export default defineConfig({
  test: {
    browser: {
      enabled: true,
      provider: cloud ? lambdatest() : playwright(),
      instances: cloud
        ? [
            { browser: 'chromium' },
            { browser: 'chromium', name: 'edge', provider: lambdatest({ browserName: 'MicrosoftEdge' }) },
            { browser: 'firefox' },
          ]
        : [{ browser: 'chromium' }],
    },
  },
})
```

With this, `npx vitest` on your machine uses your local browser and the browser UI, and the same command in CI runs on TestMu AI.

## Run in CI

A CI job runs the same command as your machine. It needs only the two credentials as secrets: the package starts and stops the tunnel inside the job, so no extra service or sidecar is needed.

### GitHub Actions

Add `LT_USERNAME` and `LT_ACCESS_KEY` as repository secrets under **Settings > Secrets and variables > Actions**, then add a workflow such as `.github/workflows/vitest-browser.yml`:

```yaml
name: Vitest Browser Mode
on: [push, pull_request]

jobs:
  browser-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      # Reuse the tunnel binary between runs instead of downloading it each time
      - uses: actions/cache@v4
        with:
          path: ~/.lambdatest/v3
          key: lambdatest-tunnel-${{ runner.os }}
      - run: npx vitest run
        env:
          LT_USERNAME: ${{ secrets.LT_USERNAME }}
          LT_ACCESS_KEY: ${{ secrets.LT_ACCESS_KEY }}
```

### GitLab CI

Add `LT_USERNAME` and `LT_ACCESS_KEY` as masked variables under **Settings > CI/CD > Variables**, then add a job to `.gitlab-ci.yml`:

```yaml
vitest-browser:
  image: node:22
  script:
    - npm ci
    - npx vitest run
```

GitLab passes the masked variables to the job as environment variables, and the package reads them from there. The tunnel binary downloads at the start of each pipeline, which adds a few seconds.

### What to Expect in CI

- The first pipeline downloads the tunnel binary from `downloads.lambdatest.com`. If your runners sit behind a proxy that blocks it, download and unzip the binary yourself and set `LT_TUNNEL_BIN` to its path.
- Each pipeline gets its own tunnel name, so parallel pipelines do not interfere with each other.
- The job fails when any test fails, as with a local Vitest run, and the dashboard shows the failing session in red.

## Tunnel and Local Testing

In Browser Mode, the test page and your source files are served by Vitest on your own machine, at a `localhost` address the cloud browser cannot reach on its own. The TestMu AI tunnel closes that gap: it opens a secure connection from your machine to TestMu AI, and the cloud browser reaches your local Vitest server through it. Your code never has to be deployed or exposed publicly. For more on how the tunnel works, see [Test locally hosted pages](/support/docs/testing-locally-hosted-pages/).

### The Tunnel the Package Manages

By default, the package handles the tunnel for you:

- On the first run, it downloads the tunnel binary for your operating system to `~/.lambdatest/v3`, the same folder `@lambdatest/node-tunnel` uses, and reuses it afterwards.
- Before the first browser opens, it starts one tunnel for the whole run with a unique name such as `vitest-22ca0c76`, and waits up to 60 seconds for it to connect.
- Every browser instance in the run connects through that same tunnel.
- When Vitest exits, it asks the tunnel to disconnect, so the grid releases it at once, then stops the process. If Vitest is killed instead of exiting, the tunnel stops with the Node process.
- The tunnel writes a log file named `lambdatest-<tunnel name>.log` to your system's temp folder. A failed start names this file in its error message.

### Localhost Aliasing

Vitest serves the test page at `localhost`. Safari and WebKit treat `localhost` as the cloud machine itself and skip the tunnel, so the package opens the page as `localhost.lambdatest.com` instead. That host name resolves to `127.0.0.1` and is routed through the tunnel. The package also adds it to Vite's allowed hosts, so you do not need to change your Vite `server` settings.

### Use a Tunnel You Already Run

If your team already runs a TestMu AI tunnel, for example a shared tunnel on a CI host or one with proxy settings your network needs, pass its name and the package uses it instead of starting its own:

```ts
provider: lambdatest({ tunnelName: 'my-team-tunnel' }),
```

That tunnel must be running before Vitest starts, and must be able to reach the machine where Vitest runs.

### Use Your Own Tunnel Binary

If your network blocks `downloads.lambdatest.com`, download the tunnel for your operating system from the [TestMu AI tunnel docs](/support/docs/testing-locally-hosted-pages/), unzip it, and point the package at the binary:

```bash
export LT_TUNNEL_BIN=/path/to/LT
```

## Troubleshooting

Most problems show up as an error message in your terminal before any test runs. Find the message below:

| Error or symptom | Cause | Fix |
| --- | --- | --- |
| `@lambdatest/vitest: set LT_USERNAME and LT_ACCESS_KEY` | The credentials are not in the environment of the process that runs Vitest | Export both variables in the same terminal, or add them to your CI job's environment |
| `the LambdaTest tunnel could not start (...)` | Wrong username or access key, or the tunnel cannot reach TestMu AI | Check both values on the Automation Dashboard. The error names the tunnel log file with the full reason |
| `the LambdaTest tunnel did not connect within 60 s` | A firewall or proxy blocks the tunnel's outbound connection | Allow the tunnel through your network, or run a tunnel with your proxy settings and pass its name as `tunnelName` |
| `could not download the LambdaTest tunnel from ...` | A proxy or firewall blocks `downloads.lambdatest.com` | Download and unzip the tunnel yourself, and set `LT_TUNNEL_BIN` to the `LT` binary |
| `Cannot find package 'vite'` | npm is set to `legacy-peer-deps=true`, so it skipped Vitest's `vite` peer dependency | Add `vite` to your devDependencies, or run `npm ci --legacy-peer-deps=false` |
| Sessions wait, then the run times out | More browsers are open than your plan's parallel sessions, and the queue wait passed 300 seconds | Set `maxWorkers` to your parallel session count |
| A WebKit session loads the page, then hangs | WebKit on Windows cannot open Vitest's WebSocket through the tunnel | Run WebKit with `platform: 'macOS Tahoe'` |
| A session shows Completed instead of Passed or Failed | The browser closed before the package could mark it, for example when the run was interrupted | Rerun to completion; status is set as each browser closes |

For anything else, open the failing session on the Automation Dashboard. The video shows what the browser rendered, the command log shows each step Vitest drove, and `console: true` in `ltOptions` adds the browser console.

## Known Limitations

- On the Playwright route, cloud browsers run headless so Vitest can close a finished browser and free a parallel session. Vitest's browser UI with the live test iframe is therefore not available on the cloud. To debug interactively, run the same test locally with `playwright()`, and use the session video for cloud runs.
- On the Selenium route, sessions stay open and headed until Vitest finishes, so keep Selenium instances within your parallel sessions.
- WebKit instances need a macOS `platform`.
- As in any Browser Mode run, `alert`, `confirm` and `print` cannot run natively, because they would block the page Vitest talks to. Vitest replaces them with mocks; mock them yourself to control their return values.
- Browser Mode loads your code as native ES modules, so `vi.spyOn` on an imported module namespace throws. Use `vi.mock('./module.js', { spy: true })` instead, as the [Vitest docs](https://vitest.dev/guide/browser/) describe.

## Using the Vitest Agent Skill With TestMu AI

The [vitest-skill](https://github.com/LambdaTest/agent-skills/tree/main/vitest-skill) is part of [TestMu AI Skills](/support/docs/agent-skills/), a set of skills that guide AI coding assistants such as Claude Code, Cursor and GitHub Copilot in writing production-ready tests. It covers project setup, dependency configuration, local execution, debugging patterns and CI integration for Vitest.

Install it into your assistant's skills folder:

```bash
# Clone the repo and copy the skill you need
git clone https://github.com/LambdaTest/agent-skills.git
cp -r agent-skills/vitest-skill .claude/skills/

# Or for Cursor / Copilot
cp -r agent-skills/vitest-skill .cursor/skills/
```

To install every framework skill instead, clone the repository directly into your tool's skills folder, such as `.claude/skills/`, `.cursor/skills/`, `.gemini/skills/` or `.agent/skills/`.

## Related Guides

- [Playwright Test Runner on TestMu AI](/support/docs/playwright-test-runner/) runs Playwright end-to-end suites on the same grid.
- [Configure Playwright capabilities](/support/docs/playwright-test-execution-setup/) lists every capability you can pass through `ltOptions`.
- [Test locally hosted pages](/support/docs/testing-locally-hosted-pages/) explains the TestMu AI tunnel in depth.
- [Vitest Browser Mode guide](https://vitest.dev/guide/browser/) covers Browser Mode itself: the `page` API, locators, framework renderers and configuration.
