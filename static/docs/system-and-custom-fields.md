# System and Custom Fields

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Select **Settings** in the AI Test Factory sidebar to manage fields for your organization.

- Select **System Fields** to manage the built-in fields for **Test Cases** or **Test Runs**.
- Select **Custom Fields** to manage fields your team defines.

### System Fields
Are default fields present in the Test Manager. These fields help organize and track your test cases, test runs or instances. They can be seamlessly integrated into your test management process and customized by adding values. Test Cases & Test Runs have their separate System Fields.

- Test Cases have these pre defined fields: **Priority**, **Status**, and **Type**.
- Test Runs can have only one System Field that is the `Status`.

To manage these fields, navigate to the System Fields tab, where you'll see dedicated sections for both Test Case and Test Runs fields.

These System Fields can have Custom Values which can be added by simply selecting any field and clicking on **Add Value**.

 Every new Status value of Test Runs will have a unique random color defined to it on creation.

Custom Status values of Test Runs also take part in deriving the status of a manual test instance from its step results. Once every step of an instance is executed, a step carrying a custom status makes that the status of the instance, and it is never resolved into **Passed**. See [How the Test Instance Status Is Derived](/support/docs/test-run-creation-and-management/#how-the-test-instance-status-is-derived).

**Deleting a Status value changes recorded results**
Deleting a Status value of Test Runs, or unlinking a project from it, resets every test instance holding that status to **Not Started** and leaves the steps that carried it unmarked. This runs in the background and lands shortly after the delete completes, so refresh the test run if you do not see it straight away. Renaming a value instead applies the new name wherever it is in use, on instances and on steps, and resets nothing.

### Custom Fields
Custom fields store information beyond the built-in fields. Select **Custom Fields**, then **New Field**. Open **Type** to choose String, Textarea, Number, Dropdown - Single select, Dropdown - Multi select, Boolean (Checkbox), Date, User, or URL.

The type also decides how you can filter test cases by the field. Dropdown (Single Select), Dropdown (Multi Select), and User fields can be used to include or exclude values in filters. See [Include or Exclude Values](/support/docs/manual-test-case-creation/#include-or-exclude-values).

For either dropdown type, select **Add Value** under **Dropdown Values** to add an option.

Enter a **Name**. For a string field, you can also enter a **Placeholder**. Turn on **Mark as Required** or **Apply to all future projects** if needed.

To assign the field to existing projects, select **Link Projects**, choose the projects, and select **Save changes**.

Select **Create** to finish.
