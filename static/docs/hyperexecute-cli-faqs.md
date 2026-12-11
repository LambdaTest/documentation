# HyperExecute CLI FAQs

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

**On-premise deployments**
On-prem, download the CLI from **Help** > **Hyperexecute CLI** on your own dashboard and add `--onprem-host` to every command. Tests run on Linux and Windows only. See [Install and configure the CLI](https://www.testmuai.com/support/docs/hyperexecute-on-premise-user-guide/#step-3-install-and-configure-the-cli).

## 1. **Can HyperExecute CLI download test artifacts generated during execution?**

  Yes, HyperExecute can download the artifacts generated during the test execution. In addition, HyperExecute has APIs to download artifacts for a particular job.

## 2. **I am not able to open HyperExecute on MacOS because the developer is not verified. What do I do?**

  The binary for Mac is unsigned. You might get a permission denied warning while executing HyperExecute on macOS and linux machines. To allow permissions you can use the following command: `chmod u+x ./hyperexecute`.
  Thus, you might see a security popup on whether to allow the execution of the tool or not. You can allow it from your **System Preferences** → **Security & Privacy** → **General** tab.

## 3. **Is there a way where I can follow all of the steps in my test run on HyperExecute?**

  Every time you run a test via the [HyperExecute CLI](https://www.testmuai.com/support/docs/hyperexecute-cli-run-tests-on-hyperexecute-grid/), a `hyperexecute-cli.log` file is generated. It is present in the parent directory of your test and contains the details of your entire test run.

  This `hyperexecute-cli.log` file will also help you in debugging any issues with your tests. You can view the file and figure out exactly where your test run failed.

  If you want more help with debugging your issues, you can always contact [support@testmuai.com](mailto:support@testmuai.com) and provide them with this file along with your Job ID.

For more information on the HyperExecute CLI, visit this [page](https://www.testmuai.com/support/docs/hyperexecute-cli-run-tests-on-hyperexecute-grid/).

>If you have more questions, then just give us a shout and we will answer them for you.
