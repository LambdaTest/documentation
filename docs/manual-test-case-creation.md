---
id: manual-test-case-creation
title: Create & Manage Test Cases
sidebar_label: Create Test Cases Manually
description: Learn efficient manual test case creation with TestMu AI's Test Manager, streamlining testing processes and enhancing test execution.
keywords:
  - test case creation
  - test case
  - test cases
  - manual test case creation
url: https://www.testmuai.com/support/docs/manual-test-case-creation/
site_name: TestMu AI
slug: manual-test-case-creation/
canonical: https://www.testmuai.com/support/docs/manual-test-case-creation/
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
      "@id": "https://www.testmuai.com/support/docs/manual-test-case-creation/"
    },
    "headline": "Create & Manage Test Cases",
    "description": "Learn efficient manual test case creation with TestMu AI's Test Manager, streamlining testing processes and enhancing test execution.",
    "url": "https://www.testmuai.com/support/docs/manual-test-case-creation/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Test Manager",
    "keywords": [
      "test case creation",
      "test case",
      "test cases"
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

Test Manager streamlines the process of creating, managing, and editing test cases. It enables users to develop manual test cases, allowing efficient management of all testing activities from a single platform.

## Creating a Test Case

After selecting your project, type your test case **title** to create a new test case. You can create a **folders** to organize and store the test cases.

<img
  loading="lazy"
  src={require('../assets/images/mobile-app-testing/manual_test_case_creation/empty_project.png').default}
  alt=" "
  className="doc_img"
/>

To add a new test case, click on the **Add Test Case** button on the right side or use `Command + \` for Mac and `Control + \` for Windows shortcut to create a new test case.

:::tip
Press **shift + Enter** to create multiple test cases simultaneously. 
:::

<img loading="lazy" src={require('../assets/images/mobile-app-testing/multiple-test-cases.webp').default} alt="Real " className="doc_img"/>
After test case is created you will be redirected to a screen listing all the test cases. 

:::tip
 By default test cases having no parent folder are stored under **Untitled** folder. 
:::
<img loading="lazy" src={require('../assets/images/mobile-app-testing/manual_test_case_creation/new_test_case.png').default} alt=" " className="doc_img"/>

***

## Work With the Folders Panel

The folders panel on the left of the **Test Cases** tab lists your folders under **Repository**, followed by **Shared Incoming** and **Archived**.

### Read the Folder Counts

Each folder shows two counts, such as `3/12`:

- The first is the number of test cases directly in that folder.
- The second is the number of test cases in the folder and all of its subfolders.

Hover over the counts to see them spelled out, for example **3 in this folder · 12 with subfolders**. A folder without subfolders shows only the first part, such as **5 in this folder**, and a folder with no test cases shows no count. Archived test cases are counted only in the **Archived** view.

The same counts are shown wherever this folder tree appears, such as the **Test Runs** tab, a test run's **Folders** sidebar, and the folder tree you pick test cases from when you create a test run.

### Resize or Collapse the Panel

- Drag the right edge of the panel to make it wider or narrower, up to 40% of the page. Drag it well past its narrowest width to collapse the panel.
- To resize from the keyboard, move to the panel's edge with **Tab**, then press **←** or **→**. **Home** sets the narrowest width and **End** the widest.
- Click the button next to **Repository** to collapse the panel. It collapses the whole panel, whichever of **Repository**, **Shared Incoming**, or **Archived** you have open. To expand it again, click the button next to the folder name above the test case list.

With the panel collapsed, the test case list uses the full width of the page. The panel's width and whether it is collapsed are remembered in your browser, separately for the **Test Cases** and **Test Runs** tabs.

***

## Filter Test Cases

Search by test case ID or title, and use the filters beside the search bar to narrow the list:

- **Status** and **Tags**.
- Under **More**: **Automation Status**, **Created At**, **Created By**, **Requirement**, **Defects**, **Priority**, **Type**, **PR Status**, and the custom fields linked to the project.

Filters apply to the folder you are viewing, together with any search text. The **Archived** view and the **Shared Incoming** view offer the same filters, and Shared Incoming adds a **Project** filter for the source project.

#### Filter by Requirement or Defects

The **Requirement** and **Defects** filters separate what a test case validates from what testing found. Each one can show test cases by status, by tracker, or by specific issue keys:

| Filter | Status options | What it checks |
|---|---|---|
| **Requirement** | **Link status**: Any, Linked, or Not linked | Issues linked on the test case |
| **Defects** | **Defect status**: Any, Has defects, or No defects | Issues raised or linked on the test case's instances and steps |

To narrow either filter further, use **Tracker** to pick one of the trackers with linked issues in the project, or search for and select specific issue keys. A test case that has only defects counts as **Not linked**.

To find test cases with no requirement:

1. Open **More** and select **Requirement**.
2. Set **Link status** to **Not linked**, and click **Apply**.

<img loading="lazy" src={require('../assets/images/test-manager/filters/requirement-filter-not-linked.png').default} alt="Requirement filter with Link status set to Not linked" className="doc_img"/>

The list shows the matching test cases and how many they are out of the total.

<img loading="lazy" src={require('../assets/images/test-manager/filters/requirement-filter-results.png').default} alt="Test case list filtered to test cases with no linked requirement, with the matching count" className="doc_img"/>

:::info
Requirements and defects are currently in slow rollout. To get early access, raise a request to our support team. Until they are enabled for your organization, you see a single **Issues** filter.
:::

#### Include or Exclude Values

Each filter that lists values has two modes, which you switch next to the filter's search box:

- **Equals** (default): shows test cases that have any of the selected values.
- **Not Equals**: hides test cases that have any of the selected values.

To exclude values:

1. Open a filter, for example **Tags**.
2. Select **Not Equals** next to the filter's search box.
3. Select the values to leave out.

<img loading="lazy" src={require('../assets/images/test-manager/filters/tags-filter-dropdown.png').default} alt="Tags filter set to Not Equals on the Test Cases list" className="doc_img"/>

Switching between **Equals** and **Not Equals** keeps the values you selected. Selecting **Not Equals** without choosing any value does not change the list.

#### Test Cases With No Value Are Kept

**Not Equals** hides only the test cases that hold a selected value. Test cases with no value for that field stay in the list.

For example, say a custom field **Layer** has the values API, UI, and E2E, and older test cases were never given a layer. Excluding API and UI shows the E2E test cases **and** the test cases with no layer. Selecting E2E under **Equals** would show only the E2E test cases.

Fields that every test case has, such as **Status**, are never empty. Excluding every value of such a field leaves no test cases.

#### Fields With Multiple Values

**Tags** and multi select custom fields can hold several values on one test case. Under **Not Equals**, a test case is hidden if it has **any** of the excluded values. Excluding the tag `iOS` hides a test case tagged `iOS` and `Android`, and keeps a test case tagged only `Android` as well as test cases with no tags.

#### Combining Filters

- Within one filter, **Equals** matches test cases that have any of the selected values, and **Not Equals** hides test cases that have any of them.
- Across filters, a test case has to match every filter. Each filter can be in its own mode, for example **Priority** Equals High together with **Tags** Not Equals `flaky`.
- The folder you are viewing and the search text narrow the result further.

#### Fields That Support Not Equals

| Supports Not Equals | Does not support Not Equals |
|---|---|
| Status, Tags, Automation Status, Created By, Requirement, Defects, Priority, Type, PR Status, Project (in Shared Incoming) | Created At, which filters by date range |
| Custom fields of type **Dropdown (Single Select)**, **Dropdown (Multi Select)**, and **User** | Custom fields of type **String**, **Textarea**, **Number**, **URL**, **Date**, and **Boolean (Checkbox)** |

#### Share a Filtered View

Your filters, including the **Not Equals** mode, are saved in the page URL. Reload the page, bookmark it, or share the link, and the same filtered list opens. Select **Clear current filters and sorting** to reset the list.

#### Act on Filtered Test Cases

When you select all test cases in a filtered list, bulk actions such as updating fields, moving, exporting, archiving, and deleting apply to exactly the test cases the filters show. Test cases hidden by a **Not Equals** filter are left untouched.

To run the test cases you selected, click **Create Test Run** above the list. See [Create a Test Run From the Test Case List](/support/docs/test-run-creation-and-management/#create-a-test-run-from-the-test-case-list).

***

## Manage Test Case

:::note
To retire a test case without deleting it, use **Archive** in the test case's three-dot menu. An archived test case leaves the repository and becomes read-only, but keeps its version history, past run results, and linked issues, and can be restored at any time. See [Archive and Restore Test Cases](/support/docs/test-case-archive/).
:::

### Test Case Details

When you select a test case, you’ll be redirected to the Test Case Details page, where you can view Test Case details such as: **Test Case Title**, **Description**, **Precondition** , **Attachments**, **System Fields**: **Type**, **Status**, **Priority**, **Tag(s)** & **Custom Fields** 


<img loading="lazy" src={require('../assets/images/test-manager/test-cases/test-case-summary.png').default} alt=" " className="doc_img"/>

:::tip Reading these details during execution
Testers can read the same details from a test instance without leaving the test run, on its **Test case details** tab. See [Read the Test Case Details During Execution](/support/docs/test-run-creation-and-management/#read-the-test-case-details-during-execution).
:::

***

### Images and Attachments

#### Add Several Images at Once

The rich text editor in the **Description**, **Preconditions**, and step fields, and in remarks during a test run, can insert several images in one go:

1. Click the **Image** button in the editor toolbar.
2. On the **Upload** tab, select the images. Hold **Cmd** (macOS) or **Ctrl** (Windows), or **Shift**, to select more than one.

The images are inserted in the order you selected them. Each image must be a JPEG, PNG, or GIF file of up to 5 MB.

- If one of the files is not a supported image or is too large, the others are still inserted and a message names the file that was skipped.
- If an image fails to upload, none of the images from that selection are inserted and a message names the file. An empty or broken image is never inserted.

You can still paste images into the editor or drag them in.

#### Add Several Attachments

In the **Attachments** section of a test case and on its steps, you can select several files at once. A file that is not supported or is too large is skipped with a message, and the rest are uploaded. If one upload fails, the files that uploaded successfully are kept and a message names the file that failed.

#### Browse Attachments in the Preview

Click an attachment, or press **Enter** on it, to open it in the preview. When there are several attachments in the same place, such as the test case's **Attachments** section or one step, the preview shows a counter such as **2 / 4**:

- Use the arrows in the preview, or press **←** and **→**, to move between them. Browsing stops at the first and last attachment and does not wrap around.
- A file that cannot be previewed, such as a PDF, CSV, or video, offers a **Download** option instead, and you can keep browsing from it.
- Press **Esc** or click the close button to close the preview.

When there is only one attachment, the preview shows no arrows and no counter. Images placed inside rich text open in the same preview one at a time.

The same preview is used for step and remark attachments on a test instance during a test run.

***

### Test Case Steps

Test Steps can be accessed from the `Test Steps` section, present in the Summary Page of a Test Case. 

<img loading="lazy" src={require('../assets/images/test-manager/test-cases/test-steps-page.png').default} alt=" "  className="doc_img"/>

The Test Manager offers a comprehensive Steps section with a rich text editor and these features:

<img loading="lazy" src={require('../assets/images/test-manager/test-cases/add-new-step.png').default} alt=" " className="doc_img"/>

**1. Add Step level Attachments**

**2. Add Steps and Modules in between Steps**

**3. Duplicate a Step:** Click the three-dot menu on any created step and select `Duplicate Step` to create a copy of that step immediately below it. This option is available for individual steps only and is not available for Modules.

**4. Importing or Creating a Module:**

- Select Test Steps & click on the `Create Module` option to make a sharable module out of them. 

- Import existing Modules by clicking on the Modules button. 

To know more about how to use Modules refer the [Modules doc](/support/docs/create-modules/).

**5. Use Variables, Parameters, and Secrets:** Type `{{` in a step to insert a variable or secret, or `${` to insert a parameter. To learn more, see [Variables, Parameters, and Secrets in Manual Test Cases and Modules](/support/docs/test-manager-variables-parameters-secrets/).

:::note
In the Classic experience, modules that contain If-Else blocks or While Loops run only in KaneAI test cases. Selecting one in the **Add Module** dialog leaves **Add in step** disabled. Modules that use variables, parameters, or secrets can be added. See [Importing Modules into Test Cases](/support/docs/create-modules/).
:::

#### Add New Step:

To add a new step click on on the `Add Test Step` button. 

<img loading="lazy" src={require('../assets/images/test-manager/test-cases/save-test-case.png').default} alt=" "  className="doc_img"/>


:::info
You can use the **Generate with AI** option to ask agent to analyse your test case details & generate the next step of action for you. 
:::

#### Save Changes:

To save the changes made in the Test Case click on the `Save Changes` button OR use the `Command + /` for Mac & `Ctrl + /` shortcut. 

:::note
 Any change in the Test Case, on **saving** will create a new version for that Test Case. You can add a commit message to note the reason for changes. To know more about how versioning works checkout the [Versioning doc](/support/docs/test-case-versioning/). 
:::

***

### Automate with KaneAI

A saved test case can be handed to **KaneAI** for automated authoring. Open the test case and click **Automate with KaneAI** in the **Automate** section of the test case detail. This opens a KaneAI session pre-filled with the test case's steps, where you author the automated test and then execute it.

If the test case uses environment variables, choose the environment in the **Environment** field before you start testing. The environment cannot be changed once the session starts. See [Choose an Environment When Automating With KaneAI](/support/docs/test-manager-variables-parameters-secrets/#choose-an-environment-when-automating-with-kaneai).

This works for both test case templates:

| Template | What KaneAI receives |
|----------|----------------------|
| **Manual Test Steps** | The ordered steps and their expected results |
| **Behaviour Driven Development** | The `Given` / `When` / `Then` scenarios, read directly — no conversion is needed |

:::note
The action requires KaneAI access, and the test case must have content — a test case with no steps or no scenarios cannot be automated.
:::

***

### Test Case Runs Section

**Test Case Runs Section** provides an overview of a test case's executions & plannings, whether are manual or automated. It includes detailed information of Test Instances of the Test case such as **applied configuration**, **executed by**, **Test Run name**, **Test Instance Execution Status**, **Execution time** and filters based on available fields. 

#### Executed Test Instances of Test Case

- This section displays test instances that have been executed. You can filter the test instances based on the **executor** and the **current status**.   

<img loading="lazy" src={require('../assets/images/mobile-app-testing/manual_test_case_creation/executed_runs.png').default} alt=" " className="doc_img"/>

#### Planned Test Instances of Test Case
- This section shows Planned Instances that are included in a Test Run but their execution is not yet started. You can filter Test Instances based on the **Assignee** of the Test Instance. 

<img loading="lazy" src={require('../assets/images/mobile-app-testing/manual_test_case_creation/planned_runs.png').default} alt=" " className="doc_img"/>

- On clicking on that Test Case's execution you will be redirected to `Automation Dashboard` if its a Automation execution, the `Test Instance Page` if its Manual Instance or `Test Runs Page` if its a unexecuted Automation Instance. 

***

### Issues section

This section lists the issues associated with the Test Case, on two tabs:

- **Requirements**: the Jira, Azure DevOps, and Linear issues linked on the test case, which describe what it validates. For more information, refer to [Link Jira Issues](/support/docs/link-jira-issues-with-test-manager/), [Link Azure DevOps Issues](/support/docs/link-ado-issues-with-test-manager/), or [Link Linear Issues](/support/docs/link-linear-issues-with-test-manager/).
- **Defects**: the issues raised or linked on the test case's instances and steps during test runs. This list is read-only. For more information, refer to [Track Bugs and Issues in Test Runs](/support/docs/track-issues-in-test-runs/).

***

### Version History

This section allows you to manage the Version History of the test caase by comparing Versions, Viewing or Reverting to them. For more information refer [this page](/support/docs/test-case-versioning). 

***

