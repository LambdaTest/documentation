# Kane CLI Use Cases

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Kane CLI is a natural-language command line tool for testing. Instead of writing test scripts, you describe what you want to test in plain English inside a `kane-cli run "..."` command. Kane CLI opens a real browser session, performs the described navigation and API calls, evaluates your assertions, and prints a live step-by-step log together with a plain-language pass or fail summary. Every successful run can be saved as a structured, shareable test case inside KaneAI Test Manager for future reuse.

Kane CLI can also explore an app for you: `kane-cli explore` maps its screens, the flows between them, and anything that looks broken, and saves tests designed from that map to your Test Manager project. To run your first exploration, see [Kane CLI Exploration](https://www.testmuai.com/docs/kane-cli-exploration).

The categories below group the most common scenarios you can cover with Kane CLI, each with the exact steps to follow. Every use case is a single command you can copy, adapt to your own endpoints, and drop straight into a CI pipeline.

## Browse by Category

      🔗 API Testing
      Smoke tests, auth-token chaining, schema and field validation, negative paths, SLA gates, and multi-step transactions.

      🤖 AI Coding Agents
      Give Claude Code, Codex CLI, or Gemini CLI a real browser: verify a change, reproduce a bug, diagnose failures, and commit verified runs as tests.
