# Using AI Test Factory

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

AI Test Factory brings KaneAI and Test Manager into one workspace. You can switch between writing tests and managing a project's test cases and runs from the same sidebar.

## What changed for KaneAI and Test Manager users?

| If you use | Where to start |
| --- | --- |
| **KaneAI** | Open **KaneAI Agent** to [write a test](#write-a-test) or [generate tests from requirements](#generate-tests-from-requirements). To find earlier work, open **Sessions**. To manage tests in the selected project, select **Open Test Manager** below the prompt. |
| **Test Manager** | Select your project at the top of the page. Under **Test Manager** in the sidebar, open **Test cases** to work on tests or **Test runs** to [review results](#run-tests-and-read-results). If a page isn't listed, open **More** or [customize your project pages](#customize-project-pages). |

The pages you can use depend on your plan, organization settings, and [project type](#standard-and-agentic-projects). If a feature is locked or missing, [check the access limits](#access-limits-and-missing-pages).

For a two-minute tour, open **What is new** at the top of the page and select **Show me around**.

## Find your way around the sidebar

The pages above the divider cover all your projects. Under **Test Manager**, you work in the project named above it. To switch projects, select the project name at the top of the page.

| Sidebar item | What you can do |
| --- | --- |
| **KaneAI Agent** | Start a test, ask a question, or start an exploration. |
| **Sessions** | View all your authoring, assurance, and Ask KaneAI sessions. |
| **Projects** | Find, star, create, archive, or delete a project. |
| **Library** | Reuse modules, functions, variables, secrets, and configurations. |
| **Exploration** | Open an existing exploration or start a new one. |
| **Kane CLI** | Set up the command-line tool and the GitHub App. |
| **Settings** | Manage fields and other organization settings. |
| **Test Manager** | Manage test cases, runs, and other pages available for the selected project. |

## Standard and agentic projects

When you create a project, choose a **Project type** based on how you want to work.

- **Standard** — You write, organize, and run test cases using manual tests, KaneAI authoring, and automation runs.
- **Agentic** — KaneAI explores your app and reads your documents to identify use cases, create test cases, and show what your tests cover.

You may see **Exploration** above the sidebar divider even when you select a standard project. Under **Test Manager**, the **Issues**, **Exploration**, **Traceability**, and **Sources** pages are available only in agentic projects. In a standard project, **Customize project pages** labels these four pages **Agentic projects only**.

## Customize project pages

At the bottom of the **Test Manager** list in the sidebar, open **More** (…) and select **Customize project pages**.

1. Select up to six pages. If six are already selected, clear one before selecting another.
2. Drag the pages into the order you want. The page marked **Opens first** is the one you see when you open a project.
3. Select **Done**.

Your choices apply to every project and affect only your view.

## Write a test

1. Open **KaneAI Agent**. If no project is selected or you want to switch projects, use the project selector at the top of the page.
   - **Use an existing project** — Select the project where you want to save the test.
   - **Create a project** — Open **Projects** in the sidebar and select **Create Project**. Choose a [project type](#standard-and-agentic-projects), enter a **Project name**, and finish creating the project. Return to **KaneAI Agent** and select the new project if needed.
2. If you want to choose a browser, device, or app first, select **Quick author** below the message box. You can also choose **Classic** or **New experience** for authoring and configure settings such as custom headers.
3. Describe what the test should do. For example, enter “Add a shirt to the cart and check out as a guest.”
4. Select the send button. KaneAI replies in the chat and starts authoring the test.
5. Open the authoring session to watch the steps or guide KaneAI as it works.
6. Review the steps and select **Save** when they look right.

## Generate tests from requirements

1. Open **KaneAI Agent** and select **Generate tests**.
2. Paste a requirement, link a Jira, Linear, or Azure DevOps work item, or attach a document.
3. Review the use cases and test cases KaneAI proposes and keep the ones you want.

You can also start from your project's **Test cases** page. Open the **Add test case** menu to generate test cases.

## Ask KaneAI

On any page except **KaneAI Agent**, select **Ask KaneAI** at the top of the page or press **Ctrl+J** (**Cmd+J** on a Mac). KaneAI uses the current page as context for its answer.

You can ask about test cases, runs, coverage, or KaneAI itself. Try these questions:

- Why did checkout fail in the last run?
- Which use cases have no test?
- How do I test a flow that needs a login?

## Explore an app

Exploration and assurance require an **agentic** project. Each project can have one exploration of one app.

1. Open **Exploration** and select **New exploration**.
2. Enter the app's address and describe what you want KaneAI to explore.
3. Open the exploration to review its screens, flows, and findings.

To run the same exploration again, select **Re-explore**.

## Run tests and read results

- **For one test**, open the test case and select [Quick run](/support/docs/kaneai-quick-run/).
- **For several tests**, open **Test runs**, [create a run](/support/docs/kaneai-hyperexecute-test-run-execution/), and choose the test cases and configurations.

When the run finishes, open it to review each result. Select **Ask KaneAI** to get an explanation.

In **Test runs**, open [Scheduled](/support/docs/kaneai-scheduled-test-runs/) to find recurring runs. Open **Policies** to review the rules a run must meet before you ship.

## Access limits and missing pages

| What you see | What to check |
| --- | --- |
| Exploration, authoring, or Kane CLI is locked or hidden. | Check whether your plan includes the feature. |
| AI pages are locked and the product is called **Test Factory**. | An admin has turned off AI for your organization. |
| Exploration and assurance are unavailable in a project. | Check the project type. Both features require an agentic project. |
| A seventh page cannot be added to the sidebar. | You can select up to six pages. Clear one selection to make room for another. |
| Sessions and Ask KaneAI are missing, along with Issues in an agentic project. | In the classic view, turn on **New experience** at the bottom of the sidebar if the switch is available. If you don’t see it, ask your organization admin to confirm which features are available to you. |
