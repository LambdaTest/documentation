# testRigor Integration

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

testRigor is a Generative AI-based codeless test automation tool that helps companies empower manual testers to create test automation through executable specifications in plain English. This innovative system enables your team to easily build and maintain tests, while its AI Native features significantly reduce the effort required for test maintenance.

TestMu AI integration with testRigor enables you to perform desktop web, mobile web and native app testing across 50,000+ real devices and 10,000+ browser/device combinations.

## Prerequisites

1. Create a TestMu AI account to begin testing your web application. If you do not have an account, register for free.

2. Ensure you have a testRigor account.

## Creating Test Suite In testRigor

1. Sign in to your testRigor account.

2. After you log in to testRigor, it will prompt you to create a new test suite. You need to furnish details like test suite name, type of testing (Desktop Web, Mobile Web or Native and Hybrid Mobile), test URL and so on.

3. Once you provide test suite details, click **Create Test Suite** and you will be routed to the testRigor dashboard.

## Integrating TestMu AI With testRigor

1. In the testRigor dashboard, select **Settings** from the left sidebar.

2. Navigate to the **Integrations** tab.

3. Click the *Enable TestMu AI* checkbox and enter your TestMu AI Username and Access Key. You can find your credentials in the [TestMu AI Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build).

In case, you wish to test locally or privately hosted websites, you can select the *Enable TestMu AI Tunnel* checkbox and set your desired Tunnel Name.

4. Click **Save**.

5. Next, go to the **Multiple browsers** tab.

6. Choose your cloud **Provider** as TestMu AI. Select **OS**, **OS Version**, **Browser** and **Browser Version**. Click **Add Browser** and then **Save**.

## Running Tests With testRigor On The TestMu AI Platform

1. From the testRigor's left sidebar, click **Test Cases**.

2. Open the dropdown menu of the test case you want to re-run, and click **Re-test**.

> The below test case demonstrates TestMu AI Selenium Automation's booking a demo functionality. First, it visits the TestMu AI Selenium Automation website, clicks on the "Book A Demo" button, enters the required fields and then presses the "Schedule Demo" button.

3. Now visit the TestMu AI Automation Dashboard to view your test execution results.

Moving your tests to KaneAI? The [testRigor to KaneAI migration guide](https://www.testmuai.com/support/docs/testrigor-to-kaneai-migration-guide/) shows how to collect your testRigor steps and data and re-create each test in natural language. To weigh the two first, see [KaneAI vs testRigor](https://www.testmuai.com/kaneai-vs-testrigor/).
