# Test Insights - Advanced insights for analyzing test runs

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

## About Test Insights
TestMu AI Analytics provides Test Insights, a powerful feature designed to help you analyze your test runs and gain valuable insights into your testing processes. With Test Insights, you can visualize your test runs, track progress, and improve the quality of your tests with actionable analytics.

## Prerequisites for Test Insights
1. **TestMu AI Account**: You must have an active TestMu AI account to access Test Insights.
2. **Subscription Plan**: Test Insights is available for users with the HyperExecute or App/Web Automation subscription plan.
3. **Test Execution Data**: You should have test execution data available in your TestMu AI account. Test Insights analyzes this data to provide insights into your test runs.
4. **Access to Analytics**: Ensure you have access to the TestMu AI Analytics platform to view and analyze your test insights.

## Getting Started with Test Insights

To get started with Test Insights, follow these steps:
1. **Log in to your TestMu AI account**: Go to the [TestMu AI website](https://www.testmuai.com) and log in with your credentials.
2. **Navigate to the Analytics section**: Click on the "Insights" tab in the left sidebar of the TestMu AI dashboard.
3. **Select Test Insights**: In the Insights section, click on "Test Insights" to access the insights dashboard.
4. **View Test Runs**: You will see a list of your test runs, along with various metrics and visualizations.
5. **Analyze Test Data**: Use the available filters and options to analyze your test data, including execution time, pass/fail rates, and more.

## Key Features of Test Insights
- **Test Run Visualization**: Easily visualize your test runs with detailed graphs and charts, allowing you to identify trends and patterns in your testing data.
- **Test Performance Analysis**: Analyze the performance of your tests, including execution time, pass/fail rates, and more, to optimize your testing processes.
- **Test Failure Classification**: Automatically classify test failures to help you quickly identify and address issues in your code.
- **Actionable Analytics**: Gain actionable insights from your test data to make informed decisions and improve the overall quality of your software.
- **Historical Data Comparison**: Compare your current test runs with historical data to identify regressions and improvements over time.

## Unique Test Instances

The **Show Unique Instances** toggle consolidates retry runs to give you a cleaner, more accurate view of your test results.

**How it works:**

- When **ON**: Within a single build run, tests are grouped by **test name + environment** (browser + OS + device + resolution) as a single instance. Only the **final run** of each instance is considered in reporting, eliminating noise from intermediate retry attempts.

- When **OFF**: All individual test executions are shown, including every retry attempt.

The grouping is scoped to individual build IDs, meaning each build's metrics reflect only the deduplicated results within that specific build run.

This feature is especially useful when your test pipeline uses automatic retries, as it shows the true pass/fail state of each test-environment combination rather than inflating counts with intermediate failures.

**Your Settings Are Remembered:**
Your Show Unique Instances preference is automatically saved, so you don't need to re-enable it each time you visit. Test Insights and Build Insights remember their settings independently, allowing you to configure each page to suit your workflow.

**Processing Time**
Retry run consolidation requires a small amount of processing time after test execution completes. If you've just finished running tests, wait a moment before toggling on Unique Instances to ensure all data is consolidated.

**Learn More**
Want to understand exactly how unique instances and retry attempts are detected? See our comprehensive guide on [Unique Test Instances and Intelligent Retry Detection](/support/docs/analytics-unique-instances-retry-detection/) for step-by-step examples and best practices.

## Use Cases for Test Insights

- **Test Optimization**: Use Test Insights to identify slow-running tests and optimize them for better performance.
- **Quality Assurance**: Monitor the quality of your tests by analyzing pass/fail rates and identifying areas for improvement.
- **Regression Detection**: Quickly detect regressions in your code by comparing current test runs with historical data.
- **Team Collaboration**: Share insights with your team to foster collaboration and improve the overall testing process.

## Related guides

- [Build Insights](/support/docs/analytics-build-insights/): analyze results and health for a whole build.
- [Filter by custom data](/support/docs/analytics-filter-by-custom-data/): narrow your analytics by the custom attributes you send with a test.
