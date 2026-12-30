# SmartUI Visual Regression Testing for PDF Files

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

## Step 1: Establishing a SmartUI Project

To initiate a SmartUI PDF Comparison Project, adhere to the following instructions:

1. Navigate to the [SmartUI Projects Page](https://www.testmuai.com/login/?redirectTo=https://smartui.lambdatest.com/).
2. Tap on the `new project` button.
3. Specify your platform type as `PDF`.
4. Provide your `project` name, designate `approvers`, and add `tags` (optional).
5. Confirm your entry by clicking on **Submit**.

Once your project is active, retrieve your `Project Token` from the application. Here's an example of a project token:

```bash
projectToken = "123456#1234abcd-****-****-****-************"
```

## Upload Methods

SmartUI provides three different methods to upload PDFs for visual regression testing. Choose the method that best fits your workflow:

      API Upload
      Upload PDFs using REST API for programmatic integration and automation.

      CLI Upload
      Upload PDFs using command-line interface for quick testing and CI/CD integration.

      Java SDK Upload
      Upload PDFs using Java SDK for enterprise applications and test automation frameworks.

Only files in `.pdf` format are compatible with this feature.

## How PDF pages count toward your plan

Each PDF page that SmartUI compares against a baseline counts once toward your SmartUI plan, as PDF. The first upload to a new project only sets the baseline. On a plan with a separate PDF limit, pages count toward that limit. On a combined plan, they count toward the same limit as screenshots. To see how many PDF pages your organization has used, see [Usage and Plan Limits](/support/docs/smartui-usage/).

## Use Cases of Smart PDF Comparison

- **Software Documentation**: Track changes and ensure consistency across document versions.
- **Legal & Compliance**: Spot differences in contracts or regulatory documents.
- **Design Validation**: Verify design updates and maintain visual consistency.
- **Proofreading**: Detect edits between document versions for quick review.
- **Quality Assurance**: Compare specs or blueprints to uphold standards.
- **Archiving**: Confirm integrity of records over time by highlighting modifications.

For text and visual methods outside SmartUI, read [how to compare two PDFs for differences](https://www.testmuai.com/blog/compare-two-pdfs/).
