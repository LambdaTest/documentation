# Getting Started with Accessibility MCP Tool

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Accessibility MCP Tool is part of the [TestMu AI MCP Server](https://www.testmuai.com/support/docs/testmu-mcp-server/). It runs accessibility checks on publicly hosted URLs and local React applications, and returns a detailed report with remediation guidance.

## Key Features

- Identifies accessibility issues in your application.
- Generates an accessibility report you can share with your team.
- Provides remediation guidance for a11y issues in locally hosted applications.

## Available Tools

The Accessibility MCP Tool provides 4 tools. Run a new scan with `a11y_run_scan`, or read the report of a scan that already ran with `a11y_get_report` and its `testId`.

| Tool | What it does | Access |
|---|---|---|
| `a11y_run_scan` | Runs a new accessibility scan (axe-core, with the account's WCAG settings) on the given public URLs in a cloud browser and returns the issues found and a testId. | Changes data (destructive) |
| `a11y_get_report` | Reads the report of an accessibility scan that already ran, by its testId (from a11y_run_scan), with optional severity and page filters and paging. | Read-only |
| `a11y_run_local_scan` | Runs an accessibility scan (axe-core) of a web app served on `http://localhost:<port>` on the user's machine, reached by a cloud browser through a TestMu AI tunnel. | Changes data (destructive) |
| `a11y_get_tunnel_setup_steps` | Returns step-by-step shell instructions to build and serve a local web app and open a TestMu AI tunnel to it, for the user to run in their own terminal, so its accessibility can then be scanned with a11y_run_local_scan. | Read-only |

**Access** shows what a tool can do to your account: *Read-only* tools only read data; *Changes data* tools create or edit something; *destructive* tools overwrite, delete, stop, approve, merge, spend credits or place calls, so your AI client may ask you to confirm before it runs them.

## How to Invoke

Once your MCP client is connected, use natural language to interact with the Accessibility tool. Example prompts:

- "Run an accessibility report on `https://example.com`."
- "Show me how to serve my local app through a TestMu AI tunnel so it can be scanned."
- "I have a local app running on port 3000 via TestMu AI tunnel, check it for a11y failures."
- "Show me the accessibility violations on the homepage and how to fix them."

Your AI client will route the request to the appropriate tool and return the report or remediation guidance inline.

To scan a public URL without an MCP client, paste it into the [website accessibility checker](https://www.testmuai.com/wcag-accessibility-checker/), which checks the page against WCAG 2.2, ADA, and Section 508.
