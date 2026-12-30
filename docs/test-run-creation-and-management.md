---
id: test-run-creation-and-management
title: Test Run - Creation and Management
hide_title: false
sidebar_label: Create & Manage Test Runs
description: Gain insights into effective Test Run Creation with TestMu AI, designed to streamline your workflow.
keywords:
  - test run
  - test run creation 
url: https://www.testmuai.com/support/docs/test-run-creation-and-management/
site_name: TestMu AI
slug: test-run-creation-and-management/
canonical: https://www.testmuai.com/support/docs/test-run-creation-and-management/
---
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
      "@id": "https://www.testmuai.com/support/docs/test-run-creation-and-management/"
    },
    "headline": "Test Run - Creation and Management",
    "description": "Gain insights into effective Test Run Creation with TestMu AI, designed to streamline your workflow.",
    "url": "https://www.testmuai.com/support/docs/test-run-creation-and-management/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Test Manager",
    "keywords": [
      "test run",
      "test run creation"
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
    "dateModified": "2026-12-24T12:00:00+05:30"
  }) }}
/>
This guide outlines the steps required to create, configure, and manage test runs within <BrandName />'s Test Manager. It provides developers and testers with a clear understanding of the process, enabling efficient test execution and organization.

## 1. Creating a Test Run
### Initiate a New Test Run
- Open your project in AI Test Factory.
- Under **Test Manager**, select **Test runs**.
- Select **Create Test Run**.
- Under **Type**, choose **Non KaneAI Generated** for manual tests or **KaneAI Generated** for KaneAI tests.
- Enter a **Test run name**. To describe the purpose of the test run, click **Add description** and enter it.

:::tip
Use descriptive names to easily identify test runs later.
:::

<img loading="lazy" src={require('../assets/images/test-manager/ai-test-factory/manual-run.jpg').default} alt="Create Test Run drawer with Non KaneAI Generated selected for manual tests" className="doc_img"/>

### Add Tags
- Assign relevant Tags to categorize the test run.
- Click **Create Test Run** to proceed.

Creating the test run takes you through three steps: **Enter Details**, **Add Test Cases**, and **Set Configurations and Assignee**. The steps are shown at the top of the page, so you can see which one you are on.

### Create a Test Run From the Test Case List
You can also start a test run from **Test cases**, with the test cases you select already added to it. This works for both KaneAI and non-KaneAI test cases.

1. In **Test cases**, select one or more test cases. To select every test case in the folder or filtered list, select the checkbox beside the search bar, then click **Select all** if it appears.
2. Click **Create Test Run** in the bar above the list.

<img loading="lazy" src={require('../assets/images/test-manager/test-factory/tm-case-run.webp').default} alt="Create Test Run above the selected test cases" className="doc_img"/>

3. In the **Create Test Run** panel, enter a **Test run name**. Tags, milestones, and a description are optional.
4. Check how many test cases will be added at the bottom of the panel, and click **Create Test Run**.

<img loading="lazy" src={require('../assets/images/test-manager/test-factory/create-test-run-panel.webp').default} alt="Create Test Run with the run type set automatically and the Test run name field" className="doc_img"/>

The test run opens on the [Set Configurations and Assignee](#set-configurations-and-assignee) step, so you skip picking test cases again. A large selection is [added in the background](#large-test-runs-are-processed-in-the-background).

#### Run Type and Added Test Cases
You do not choose a type here. The panel sets the run type to **KaneAI Generated** or **Non KaneAI Generated** from the test cases you selected.

- **Non-KaneAI test cases**: all of them are added.
- **KaneAI test cases**: only those with generated code are added. The panel shows how many are **Added** and how many are **Excluded**. Hover over the info icon next to **Excluded** to see the reason.
- **All KaneAI test cases in a folder or filtered list**: the panel shows how many are **Selected**. Those without generated code are left out when the test run is created.

#### When Create Test Run Is Unavailable
Hover over the button to see why it is unavailable.

| Reason | What to do |
|---|---|
| You selected both KaneAI and non-KaneAI test cases. | Select only one kind, and create a separate test run for the other. |
| None of the selected KaneAI test cases has generated code. | Wait for code generation to finish, or select test cases that have generated code. |
| You selected KaneAI test cases, and your organization has no KaneAI plan. | Select non-KaneAI test cases. |
| The selection includes test cases shared from another project. | Deselect them. To add shared test cases, create the test run from **Test runs**. See [Share Test Cases Across Projects](/support/docs/share-test-cases-across-projects/#add-shared-test-cases-to-test-runs). |
| You do not have permission to create test runs in the project. | Ask a project admin for access. |

The button is not shown in the **Archived** and **Shared Incoming** views.

## 2. Adding and Configuring Test Cases
### Add Test Cases
In the **Add Test Cases** step, choose the test cases to include in the test run.

- Use the **Folders** tree to work folder by folder. Each folder shows how many of its test cases are selected, and selecting a folder's checkbox selects every test case in it.
- Use search and the **Status**, **Tags**, and **More** filters to narrow the list. Most filters can also exclude values: switch one to **Not Equals** to leave out test cases with the selected values, while test cases with no value for that field stay in the list. See [Include or Exclude Values](/support/docs/manual-test-case-creation/#include-or-exclude-values).
- Select test cases one by one, or use the checkbox in the list header to select every test case the list shows. With filters applied, select all picks exactly the test cases the filters show.
- The number of selected test cases is shown at the bottom of the page. Use **Clear All** to start over.
- Click **Add Test Cases** to add the selection and move to the next step.

The same picker opens when you add or remove test cases later from **Manage Test Cases**.

<img loading="lazy" src={require('../assets/images/test-run/create-flow/add-test-cases.png').default} alt="Add Test Cases step with the folder tree, filters, and every test case selected" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/test-manager/filters/manage-test-cases-status-filter.png').default} alt="Status filter set to Not Equals in Manage Test Cases" className="doc_img"/>

:::tip
Test cases shared into your project from other projects can be added to a test run too. Select them from **Shared Incoming**. See [Share Test Cases Across Projects](/support/docs/share-test-cases-across-projects/#add-shared-test-cases-to-test-runs).
:::

### Set Configurations and Assignee
In the **Set Configurations and Assignee** step, every added test case is listed along with what it still needs. A test case is flagged when it has no configuration, or when some of its test instances have no assignee. Below each test case, a summary shows how many configurations and test instances it has, and how many of those test instances are assigned. Expand a test case to see its configurations.

For each test case, you can:
- **Set Config**: choose the configurations to run it on. Each configuration creates one test instance of the test case. Once a test case has configurations, use the same action to update them.
- **Set Assignee**: assign its test instances to a team member.
- **Delete**: remove the test case from the test run.

To change many test cases at once, select them, or select all of them from the list header, and use the same actions in the header.

The summary bar at the bottom of the page shows the number of test cases added, the number of test instances, how many test cases are missing a configuration, how many test instances are missing an assignee, and the configurations in use.

To add or remove test cases without leaving this step, click **Manage Test Cases**.

<img loading="lazy" src={require('../assets/images/test-run/create-flow/set-configurations-and-assignee.png').default} alt="Set Configurations and Assignee step with every test case selected and configurations and assignees still missing" className="doc_img"/>

### Add Configurations
**Set Config** opens the **Add Configuration** panel.
- Search configurations by name, or filter them by OS, browser, and resolution.
- Select the configurations to apply. You can select several, or all of them.
- Click **Create a Configuration** to add one that does not exist yet, or **Manage configurations** to open your configuration list.
- Click **Apply**.

> Note: Configurations allow you to define environment settings, such as browser and device combinations.

:::warning
Applying configurations to several test cases at once replaces the configurations those test cases already have.
:::

<img loading="lazy" src={require('../assets/images/test-run/create-flow/add-configuration-panel.png').default} alt="Add Configuration panel with every configuration selected" className="doc_img"/>

To run a parameterized test case once for each dataset row, set a dataset on its configuration. See [Run Parameterized Manual Test Cases](/support/docs/test-manager-variables-parameters-secrets/#run-parameterized-manual-test-cases).

### Large Test Runs Are Processed in the Background
When you add a large number of test cases, or apply configurations or assignees to a large number of them, the change is applied in the background. The page stays responsive while you set up large test runs, instead of hanging or failing.

- While a change is being applied, a progress indicator is shown at the top of the step. You can wait on the page, or continue working elsewhere and come back later.
- **Save Test Run** is unavailable until the change finishes.
- When the change finishes, the list and the summary bar are updated. For example, applying 40 configurations to 91 test cases creates 3,640 test instances.

<img loading="lazy" src={require('../assets/images/test-run/create-flow/applying-changes-in-background.png').default} alt="Configurations being applied in the background, with Save Test Run unavailable" className="doc_img"/>

<img loading="lazy" src={require('../assets/images/test-run/create-flow/configurations-applied.png').default} alt="Set Configurations and Assignee step after 40 configurations were applied to 91 test cases" className="doc_img"/>

## 3. Saving and Managing Test Runs
### Finalize the Test Run
- Click Save Test Run to finalize the setup.
- View the created test run and its associated test instances in the dashboard.

Test instances are organized using a **Folders** sidebar on the left, reflecting the folder structure of the test cases added to the test run. Only folders whose test cases are included in the test run are displayed.

Each folder shows two counts, such as `0/5`: the test instances directly in that folder, then the test instances in the folder and all of its subfolders. Hover over the counts to see them spelled out, for example **0 in this folder · 5 with subfolders**.

- Select a folder to filter and view only its test instances. The status summary (Passed, Failed, Not Started, Skipped) is displayed in the top-right corner of the listing for the selected folder.
- Collapse or expand folders for easier navigation.
- Click the **three-dot menu** on the **Folders** header to toggle **Include Child Folders**. When enabled (default), selecting a parent folder also displays test instances from its child folders.

<img loading="lazy" src={require('../assets/images/test-run/6.png').default} alt="Real "  className="doc_img"/>

<!-- screenshot: folder sidebar with Include Child Folders option -->

### Bulk Update Options
- To update multiple test instances:
- Select multiple test instances.
- Use **Set Assignee** or **Set Status** to apply changes in bulk.

<img loading="lazy" src={require('../assets/images/test-run/7.png').default} alt="Real "  className="doc_img"/>

Setting statuses here counts as setting them by hand, so those test instances are no longer marked as derived until their steps change again. See [Setting the Test Instance Status Yourself](#setting-the-test-instance-status-yourself).

### Update Test Step Status
- Within any test instance, individually update the status of each test step.
- Add remarks or actual outcomes for manual test steps.
- Move a step back to **Not Started** if it has to be executed again.

Marking a step keeps your place in the step list: the page stays where it is, so you can carry on with the next step without scrolling back to it.

The top of the step list shows the number of steps and how many are in each status, and updates as you mark them.

On a manual test instance, marking a step also updates the status of the test instance itself. See [How the Test Instance Status Is Derived](#how-the-test-instance-status-is-derived).

<img loading="lazy" src={require('../assets/images/test-run/8.png').default} alt="Real "  className="doc_img"/>

### Update Several Steps at Once

On a manual test instance, you can select several steps and set one status on all of them in a single action, for example to pass every step of a check you have already completed.

1. Hover over the status marker to the left of a step, or move to it with **Tab**, and select the checkbox that appears. Once one step is selected, every step shows its checkbox.
2. Select the other steps you want to update. To select every step, use the checkbox at the top of the step list. Select it again to clear the selection.
3. Click **Set Status** and choose a status. The list offers your project's statuses, custom statuses included.

<img loading="lazy" src={require('../assets/images/test-run/run-ux/bulk-step-status.png').default} alt="Two steps selected on a manual test instance, with the Set Status menu open above the step list" className="doc_img"/>

The top of the step list shows how many steps are selected, for example **2 of 7 steps selected**. Click **Clear** to deselect them all.

When you set the status:

- Every selected step is updated, a confirmation names how many steps were marked, and the selection is cleared.
- If the update fails, no step is changed and your selection is kept.
- The test instance status is recalculated once for the whole update. See [How the Test Instance Status Is Derived](#how-the-test-instance-status-is-derived).
- The execution log records one entry for each step whose status changed. Steps that already had that status get no entry.

Moving to another test instance clears the selection. Steps cannot be updated in an archived test run, on an archived test case, or by users who can only view the project.

### Move Between Test Instances

You can move to the previous or next test instance of the run without going back to the test instance list.

The instance header shows where you are in the run, for example **2 of 28**, with **Previous test instance** and **Next test instance** buttons beside it. You can also press **←** and **→**.

- The order and the set of test instances follow the list you opened the instance from, including its search, filters, folder, and page. Moving past the last instance of a page opens the first instance of the next page, and going back to the run shows that page with the same filters.
- **Previous** is unavailable on the first test instance and **Next** on the last. Navigation does not wrap around.
- **←** and **→** do nothing while you are typing in a field or the editor, while a modifier key is held, or while a dialog or an attachment preview is open.
- If a test instance stops matching the list's filters after you open it, for example because you changed its status while a status filter is applied, it stays in the sequence until you reopen the list.

While you scroll through the steps, the instance header stays at the top of the page, so the navigation, the test instance status and the **Test steps**, **Test case details** and **Issues** tabs remain in reach.

### How the Test Instance Status Is Derived

On a manual test instance, changing the status of a step recalculates the status of the instance from **all** of its steps, not only the one you changed. You record the verdict once, on the step, and the instance follows.

The instance status is written only when the recalculated value differs from the one already stored, so nothing else about the instance changes.

The rules below are checked in order, and the first one that matches decides the status.

| Order | If | The test instance becomes |
|---|---|---|
| 1 | Any step is **Failed** | **Failed** |
| 2 | Any step has not been executed yet — **Not Started**, or not marked at all | **Not Started** |
| 3 | Every step is executed and at least one is on a **custom status** | That custom status, from the lowest-numbered step holding one |
| 4 | Every step is executed and at least one is **Passed** | **Passed** |
| 5 | Every step is executed and none of the above applies | **Skipped** |

#### Examples

`Blocked` and `Deferred` below are examples of custom statuses your project may have added to the Test Run **Status** field.

| Step statuses, in order | Test instance status | Why |
|---|---|---|
| Passed, Passed, Passed | Passed | Every step was executed and passed. |
| Passed, Failed, Passed | Failed | One failed step is enough, wherever it is. |
| Failed, Failed, Skipped | Failed | More than one failure makes no difference. |
| Blocked, Failed, Passed | Failed | A failure outranks a custom status. |
| Passed, Not Started, Not Started | Not Started | Steps are still unexecuted. |
| Passed, Blocked, Not Started | Not Started | An unexecuted step outranks the custom status. |
| Not Started, Not Started, Not Started | Not Started | Nothing has been executed yet. |
| Not marked, Passed, Skipped | Not Started | A step with no status counts as unexecuted. |
| Passed, Blocked, Skipped | Blocked | Every step is executed, so the custom status decides. |
| Blocked, Passed, Skipped | Blocked | A custom status is never resolved into Passed. |
| Blocked, Deferred, Passed | Blocked | With two custom statuses, the lowest-numbered step wins. |
| Skipped, Skipped, Blocked | Blocked | A custom status outranks Skipped. |
| Passed, Skipped, Passed | Passed | A skipped step does not block a pass. |
| Skipped, Skipped, Skipped | Skipped | Everything was executed, and nothing passed or failed. |

#### Custom Statuses in a Derived Status

Custom statuses are the extra values your project adds to the Test Run **Status** system field. See [System and Custom Fields](/support/docs/system-and-custom-fields/#system-fields).

- A custom status is an end state. It is never resolved into **Passed** by a later rule, and the execution end time is stamped on the instance when it is derived.
- Renaming a custom status applies the new name on the instance and on its steps, and the instance stays marked as derived.
- Deleting a custom status, or unlinking a project from it, resets every instance holding it to **Not Started** and leaves the steps that carried it unmarked.

#### Setting the Test Instance Status Yourself

- You can still set the test instance status by hand at any time, and it is kept exactly as you set it.
- A status you set by hand is no longer marked as derived. The next real step status change derives over it.
- Re-selecting the status a step already has is not a change, so it triggers no recalculation and leaves a hand-set instance status alone.
- Setting statuses in bulk from the test instance list counts as setting them by hand. See [Bulk Update Options](#bulk-update-options).
- Updating several steps in one bulk action produces a single recalculation, not one per step.
- Moving a step back to **Not Started** pulls the instance out of an end state such as **Passed**, **Failed** or a custom status, and clears its execution end time.

#### Where Derivation Does Not Apply

- Automation and KaneAI test instances, whose status is reported by the runner.
- Test instances in an archived test run.
- Test instances that have no steps. Their status stays manually settable.
- Test instances already on **Timed Out**, **Aborted**, **Lambda Error** or **Muted**. These are never overwritten.

:::note
A derived status change is recorded on the test instance audit log against the person who changed the step, naming the step that drove it. See [Test Instance Audit Logs](/support/docs/test-instance-audit-logs/). Syncing an instance to a newer test case version resets it and stops it being marked as derived, until its next step status change. See [Sync Test Instances](/support/docs/sync-test-instance/).
:::

A derived status rolls up to the test run in the same way a hand-set one does, so the test run status and its status counts stay in step with what was executed.

#### Turn Status Derivation On or Off

Deriving the test instance status from step results is enabled by default for every organization and applies to all of its projects.

This behaviour is configured at the Organization level within the **Org Product Preferences** section of **Organization settings**, under **Test Manager** > **Manual Test Status**, [here](https://www.testmuai.com/login/?redirectTo=https://accounts.lambdatest.com/org-settings/test-manager/manual-test-status). Use the **Set test instance status from step results** toggle, then save your changes.

<img loading="lazy" src={require('../assets/images/test-run/manual-test-status-setting.png').default} alt="Manual Test Status setting under Test Manager in Org Product Preferences" className="doc_img"/>

- Turn it off and no test instance status is derived any more. Statuses that were already derived are left as they are.
- Turn it on and it applies from each instance's next step status change. Nothing is recalculated or rewritten for executions that already happened.

:::note
Only **Admins** of the Organization can change this setting.
:::

### Read the Test Case Details During Execution

A manual test instance opens on three tabs: **Test steps**, **Test case details**, and **Issues**.

The **Test case details** tab shows the content of the test case you are executing, so you do not have to leave the run to read it:

- **Description**, **Pre-conditions**, and **Attachments**, which you can preview or download.
- **Status**, **Type**, **Priority**, **Automation Status**, **Tags**, and any **Custom Fields**.

Fields that have no value are left out. The tab is read only: you cannot edit the test case or add attachments from here. To change any of it, open the test case from its ID in the instance header and edit it on the [Test Case Details](/support/docs/manual-test-case-creation/#test-case-details) page.

<img loading="lazy" src={require('../assets/images/test-run/test-case-details-tab.png').default} alt="Test case details tab on a manual test instance" className="doc_img"/>

The tab shows the test case **as of the version this instance is linked to**, the version badge next to the test case ID, which is not always the latest version of the test case. When you update the instance to a newer version, the tab reflects the new version along with the steps. See [Sync Test Instances](/support/docs/sync-test-instance/).

:::note Applies to Manual Test Runs Only
The **Test case details** tab is available on manual test instances.
:::

## 4. Filtering Test Instances

A filter bar above the test instance list lets you narrow down a test run by:

- **Test instance attributes**: Status, Assignee, Platform, OS, Browser, Resolution, Device.
- **Test case attributes**: Tags, Priority, Test Case Status.
- **Test Case Custom Fields**: available under **More**.

Filters work on both Manual and Automation test runs, apply at the **All Test Instances** view as well as at any folder, and persist as you switch between folders. The active filter state is also reflected in the page URL, so you can bookmark or share a filtered view.

<img loading="lazy" src={require('../assets/images/test-manager/test-factory/tm-filters.png').default} alt="Search instance, Tags, Status, Assignee and More in the All Test Instances toolbar" className="doc_img"/>

:::note Supported Custom Field types
Custom Fields can be filtered only for types: **Single Select Dropdown**, **Multi Select Dropdown**, **User**, **Boolean**, and **Date**. Of these, **Single Select Dropdown**, **Multi Select Dropdown**, and **User** can also be excluded with **Not Equals**.
:::

### Exclude Values

Each filter that lists values can either include or exclude the values you select. Switch a filter to **Not Equals** next to its search box to hide the test instances that have any of the selected values, for example every instance on **Windows**, or every instance assigned to one tester.

**Not Equals** keeps test instances that have no value for that field. Excluding an assignee keeps the unassigned instances, and excluding an OS or browser keeps the instances with no configuration. To hide the unassigned instances as well, also select **Unassigned** in the **Assignee** filter.

Filters in different fields combine, so an instance has to match all of them. When you select all instances in a filtered view, bulk updates apply only to the instances the filters show. For how exclusion works on each kind of field, see [Include or Exclude Values](/support/docs/manual-test-case-creation/#include-or-exclude-values).

## 5. Enhancing Test Runs with Test Evidences
### Adding Remarks and Attachments
- Add Remarks or actual outcomes to enhance test instance execution details.
- You can add remarks and attachments at both the individual test step level and the overall test instance level.

<img loading="lazy" src={require('../assets/images/test-run/9.png').default} alt="Real "  className="doc_img"/>

The Remark field supports **rich text formatting**, including:
- Inline image embedding: paste or drag images into the field, or use the editor's **Image** button to pick several images at once. See [Add Several Images at Once](/support/docs/manual-test-case-creation/#add-several-images-at-once).
- Text styling such as bold, italic, bullet lists, and other standard rich text options.

:::note
Remarks have a maximum limit of **5000 characters**.
:::

- Attach supporting files or screenshots to the remarks for better context. When you attach several files and one of them fails, the others are still attached.
- Click an attachment to preview it, then use the arrows or the **←** and **→** keys to browse the other attachments of the same step. See [Browse Attachments in the Preview](/support/docs/manual-test-case-creation/#browse-attachments-in-the-preview).

<img loading="lazy" src={require('../assets/images/test-run/10.png').default} alt="Real "  className="doc_img"/>

## 6. Execute Test Runs on <BrandName /> Cloud

Execute your manual test instances directly on <BrandName /> Cloud, no local setup or environment configuration required. This allows your team to run manual tests on real browsers and devices hosted on the cloud, making it one of the most efficient ways to validate your test cases.

**To execute a test run:**

1. Click the **Play** icon on any test instance to launch execution on <BrandName /> Cloud.

<img loading="lazy" src={require('../assets/images/test-run/11.png').default} alt="Real "  className="doc_img"/>

2. During execution, update the status of individual test cases and test steps in real time as you verify each one.

<img loading="lazy" src={require('../assets/images/test-run/14.png').default} alt="Real "  className="doc_img"/>

:::tip Why execute on the Cloud?
Running test instances on <BrandName /> Cloud gives you access to a wide range of real browsers, devices, and OS combinations, without maintaining local infrastructure. It ensures consistent, reliable test execution across environments.
:::

:::note Track bugs during execution
Bugs raised or linked while executing an instance are surfaced under that Test Case instance. To link Jira, Azure DevOps, or Linear tickets at the instance and step level, see [Track Bugs and Issues in Test Runs](/support/docs/track-issues-in-test-runs/).
:::

## 7. Test Run Options

You can manage your test runs using the options available in the **three-dot menu** on each test run. The following actions are available:

| Action | Description |
|---|---|
| **Set as Archive** | Move completed test runs to the archive to keep your workspace clean and organized. Test instances in an archived test run do not have their status derived from step results. |
| **Update Details** | Change the test run's name, description, tags, and milestone without leaving the list. See [Update a Test Run's Details](#update-a-test-runs-details). |
| **Manage Test Run** | Modify the test run by adding or removing test cases from **Manage Test Cases**, or by changing configurations and assignees. Large changes are [processed in the background](#large-test-runs-are-processed-in-the-background). KaneAI test runs can only be edited if they have not been executed. This action was previously called **Edit Test Run**. |
| **Duplicate Test Run** | Create a copy of the test run for re-execution or variation testing. |
| **Delete** | Permanently remove a test run that is no longer needed. |

<img loading="lazy" src={require('../assets/images/test-run/run-ux/test-run-row-menu.png').default} alt="Test run options menu on the Test Runs list, with Set as Archive, Update Details, Manage Test Run, Duplicate Test Run, and Delete" className="doc_img"/>

**Update Details** and **Manage Test Run** are not offered for Kane CLI test runs or for KaneAI-generated test runs that have already started. For an archived test run, the menu offers only **Set as Active** and **Delete**.

:::note
Archiving a test run is not the same as archiving a test case. An archived test case stays in any run it was already part of and keeps its executions as history, but it is not offered when you create a new test run and is not carried across when you duplicate one. See [Archive and Restore Test Cases](/support/docs/test-case-archive/).
:::

### Update a Test Run's Details

To rename a test run, or change its description, tags, or milestone:

1. On the **Test runs** list, open the **three-dot menu** on the test run and select **Update Details**.
2. In the **Update Test Run** panel, edit the **Test run name**, **Description**, **Tag(s)**, or milestone. The panel opens with the run's current values, ready for you to type a new name.
3. Click **Update**.

<img loading="lazy" src={require('../assets/images/test-run/run-ux/update-test-run-drawer.png').default} alt="Update Test Run panel opened from the Test Runs list, with the test run name, description, tags, and milestone" className="doc_img"/>

The list shows the new details straight away and keeps its filters. The test run's test instances, configurations, assignees, and statuses are not changed. The name is required and can be up to 255 characters. Click **Cancel** to close the panel without saving.

The same panel opens from **Update Details** in the **three-dot menu** of the **Manage Test Run** page.

### Manage the Test Cases in a Test Run

Select **Manage Test Run** from the **three-dot menu**, or click the pencil button, labelled **Manage Test Run**, in the header of the test run, to add or remove test cases and change configurations and assignees. Archived test runs cannot be managed.

<img loading="lazy" src={require('../assets/images/test-run/12.png').default} alt="Editing an existing test run"  className="doc_img"/>

:::tip Act on many test runs at once
Select several test runs in the list to move them to another folder, copy them into fresh runs for the next cycle, or delete them in one action. You can also drag selected runs onto a folder to move or copy them. A moved run keeps its ID and execution history, and a copied run starts with every test instance at Not Started. See [Bulk Move, Copy, and Delete Test Runs](/support/docs/test-run-bulk-actions/).
:::

:::tip Share the results of a manual run
Click **Report** in the header of a manual Test Run to generate an HTML or PDF report with every test instance, step result, tester remark, and screenshot. You can download it or email a download link to your stakeholders. See [Download and Email a Manual Test Run Report](/support/docs/test-run-report/).
:::

## 8. Work With the Folders Panel on the Test Runs List

The **Folders** panel on **Test runs** lists the folders you organize test runs into.

### Read the Folder Counts

Each folder shows two counts, such as `10/12`: the test runs directly in that folder, then the test runs in the folder and all of its subfolders. Hover over the counts to see them spelled out, for example **10 in this folder · 12 with subfolders**. A folder without subfolders shows only the first part, such as **1 in this folder**. A folder with no test runs shows no count.

<img loading="lazy" src={require('../assets/images/test-manager/folders/folder-count-tooltip.png').default} alt="Hovering a folder's counts on the Test Runs list shows 10 in this folder and 12 with subfolders" className="doc_img"/>

### Resize or Collapse the Panel

- Drag the right edge of the panel to make it wider or narrower, up to 30% of the page. Drag it well past its narrowest width to collapse the panel.
- To resize from the keyboard, move to the panel's edge with **Tab**, then press **←** or **→**. **Home** sets the narrowest width and **End** the widest.
- Click the button next to **Folders** to collapse the panel, and the button next to the folder name above the list to expand it again. With the panel collapsed, the list uses the full width of the page.

The panel's width and whether it is collapsed are remembered in your browser, so it opens the way you left it.

The folders panel on **Test cases** can be resized and collapsed in the same way. See [Work With the Folders Panel](/support/docs/manual-test-case-creation/#work-with-the-folders-panel).
