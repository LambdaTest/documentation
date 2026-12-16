# Scheduled Test Runs

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Schedule KaneAI test runs to repeat automatically. Each time the schedule triggers, Test Manager creates and executes a fresh test run from an editable **schedule template**. To change which test cases or configurations a schedule uses, [edit its template](#edit-a-scheduled-test-run). Saved edits apply from the next scheduled run. Previous runs keep their original results.

## Before you begin

Have an existing test run or template with the test cases and configurations you want to schedule. If you need to start from scratch, [create and save a test run](/support/docs/kaneai-hyperexecute-test-run-execution/) first.

## Step 1: Open the Test Runs Section

Open your project in **Test Manager**, select **Test Runs**, then select the **Scheduled Runs** tab.

## Step 2: Create a Schedule

Click **Create a Scheduled Run**. In **Choose a template run**, select a run and click **Next**.

| What you select | What the schedule uses |
| --- | --- |
| A **Schedule template** | The selected template. |
| A test run that has never executed | The selected test run becomes a template. |
| A previously executed test run | A template copy. The original run keeps its results. |
| A run labeled **Created by a schedule** | The template shown in **Uses its template**. |

You can also open a saved test run and select **Run on HyperExecute** > **Schedule Test Run**.

## Step 3: Enter Schedule Details

1. Enter a **Schedule name**.
2. Under **Trigger Test Run**, use **Every** and choose how often the run repeats.
   - **Hours**. Enter the interval and set the start and end times under **During time frame**.
   - **Days of week**. Set **Starts at** and select the days under **When to Run**.
3. Set **Schedule ends on**. Check the displayed local time zone and the preview, including the date of the last run.

For a one-time execution, open a regular test run and select **Run on HyperExecute** > **Run Instances Now**.

## Step 4: Review the Summary

Click **Next**. In **Schedule overview**, review the schedule timing, test cases, configurations, and total test instances.

## Step 5: Set Build Parameters and Schedule

1. Under **Build Parameters**, set the concurrency and select an environment if needed.
2. Under **Mode**, choose **Evidence Reporting** or **Classic Reporting** from the modes available for the selected test cases and configurations. See [Run modes](/support/docs/kaneai-hyperexecute-test-run-execution/#evidence-reporting).
3. Open **Advanced Configurations** to review the settings available for that mode, such as [Self-maintenance](/support/docs/kaneai-healing-and-dynamic-test/) and [Reports](/support/docs/kaneai-hyperexecute-test-run-execution/#reports).
4. Click **Schedule Test Run**.

[Adaptive Heal](/support/docs/kaneai-healing-and-dynamic-test/#adaptive-heal) is on by default for eligible Chrome desktop tests in new Evidence Reporting schedules. Organization and project settings can change that default. If you enable **Email Evidence Report link** under **Reports**, recipients get a link to the Evidence Report after each scheduled run.

## Step 6: Review a Schedule

Open the schedule from the **Scheduled Runs** tab. The **Template run** card shows the source template, and the list below shows the test runs the schedule has created. Open an individual run to review its results and test instances.

## Edit a Scheduled Test Run

To change the test cases, configurations, or assignees used by future runs:

1. In **Test Runs** > **Scheduled Runs**, open the schedule by name.
2. On the **Template run** card, click **Edit test cases**. Use **Open template** to view the template before editing.
3. Add or remove test cases and update their configurations or assignees in the test run editor.
4. Click **Save Test Run**. The next run uses the updated template. If multiple schedules share the template, each uses the changes the next time it runs.

To change timing or execution settings, select **Edit Schedule**. Use **Trigger** for the name and recurrence, or **Build params & advanced** for settings such as concurrency and environment. Click **Save changes**. To use a different reporting mode, create a new schedule.

## Find or Create a Template

To find templates, go to your project's **Test Runs** list, open the **View** filter, and select **Templates**. These runs have a **Schedule template** badge.

To make a template from a run before it has executed, open the run and choose **Run on HyperExecute** > **Convert to template**. You can then select the template when you create a schedule.

## Next Steps

- [KaneAI HyperExecute Test Run Execution](/support/docs/kaneai-hyperexecute-test-run-execution/)
- [Test Runs Configurations](/support/docs/test-runs-configurations/)
- [Test Run Instance View](/support/docs/kaneai-test-run-instance-view/)

> _Have any feedback or request? Reach out to us via support@testmuai.com and we would be happy to hear from you._
