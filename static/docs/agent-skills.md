# Agent Skills

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

**Agent Skills** are instruction packages that teach an AI coding assistant how to write and run test automation on TestMu AI. Install one, and your assistant works like an SDET who already knows that framework's project layout, dependency versions, cloud execution config, and CI wiring.

Each skill is open source and framework-specific. A skill covers one framework or platform, so the agent uses that tool's own idioms instead of generic automation code. The full set lives in the [TestMu AI Agent Skills](https://github.com/LambdaTest/agent-skills) repository.

Skills work with Claude Code, GitHub Copilot, Cursor, Gemini CLI, and any assistant that loads custom skills.

## How to Install a Skill

Use the `agentskillsforall` installer to add a skill straight from the repository. No manual cloning is required.

Add skills by name. Run the installer once per skill you want:

```bash
npx agentskillsforall add https://github.com/LambdaTest/agent-skills.git --skill selenium-skill
npx agentskillsforall add https://github.com/LambdaTest/agent-skills.git --skill playwright-skill
npx agentskillsforall add https://github.com/LambdaTest/agent-skills.git --skill cypress-skill
```

List every skill in the repository, then install the one you want:

```bash
npx agentskillsforall list https://github.com/LambdaTest/agent-skills.git
```

Once installed, ask your assistant to write and run tests. It picks up the matching skill automatically.

**Installing the Rook skill**
Rook's skill ships from the [public Rook repository](https://github.com/LambdaTest/rook/tree/main/skill-installer/skills), separately from the framework skills above, so `agentskillsforall` does not install it. Follow the [Rook coding-agent setup guides](https://www.testmuai.com/support/docs/rook-coding-agents/) for Claude Code, Codex, Gemini CLI, GitHub Copilot CLI, OpenCode, Cursor CLI, Antigravity CLI, VS Code, Windsurf, or Antigravity IDE. The Rook skill installer is `npx @testmuai/rook-skill@latest` for Claude Code, Codex, and Gemini CLI; the other guides use manual project installation. Install Rook CLI separately.

## Core Skills by Frameworks and Products

Pick the skill for the framework you already test in. Each card opens that skill's source on GitHub. Web frameworks run on the TestMu AI browser grid, and app frameworks target real Android and iOS devices.

Web Automation

    Selenium↗
    WebDriver tests that run on the TestMu AI browser grid.

    Cypress↗
    End-to-end specs that run locally and on the cloud.

    Playwright↗
    Cross-browser tests with fast cloud execution.

    Puppeteer↗
    Headless Chrome automation on the TestMu AI cloud.

App Automation

    Appium↗
    One suite for real Android and iOS devices.

    Espresso↗
    Native Android UI tests with Espresso.

    XCUITest↗
    Native iOS UI tests with XCUITest.

    Flutter↗
    Widget and integration tests for Flutter apps.

Products

    HyperExecute↗
    Shard test suites across the HyperExecute cloud.

    SmartUI↗
    Visual regression with pixel-diff baselines.

    Browser Cloud↗
    A real cloud browser for any AI agent.

    Accessibility↗
    Wire accessibility scans into your test framework.

    Kane CLI↗
    Natural-language browser automation in agent mode.

    Rook↗
    Evidence-backed assurance checks for your AI agents.

## Workflow skills

`kane-testing-skills` is five skills for the workflow around any test runner, from agreeing what to test to reporting what was tested. They work with whichever framework your repo already uses. No account needed.

kane-testing-skills

    1↗
    kane-test-intent
    Writes 3 to 7 acceptance criteria and asks you to approve them.

    2↗
    kane-write-e2e
    Writes one test per criterion in the framework your repo already uses.

    3↗
    kane-run
    Runs them and reports only what the runner returned.

    4↗
    kane-failure-triage
    Classifies a failure before changing a test.

    5↗
    kane-pr-evidence
    Writes the "Tested" section of the pull request.

### Install the workflow skills

One command installs all five:

```bash
npx agentskillsforall add https://github.com/LambdaTest/kane-testing-skills.git
```

## Explore the Full Skill Catalog

The skills above are the most common starting points. The framework skills repository ships 70+ skills across eight testing categories.

Beyond web and mobile, it covers BDD (Cucumber, Behave, SpecFlow), unit testing (Jest, Pytest, JUnit 5, TestNG), and API testing (Postman, Newman, OpenAPI). List everything with `npx agentskillsforall list`, or browse the [full skill catalog on GitHub](https://github.com/LambdaTest/agent-skills).
