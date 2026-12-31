# GitHub Actions Pipeline Integration with HyperExecute

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

GitHub Actions is a continuous integration and continuous delivery (CI/CD) platform that allows you to automate your build, test, and deployment pipeline. You can create workflows that build and test every pull request to your repository, or deploy merged pull requests to production.

This document will show you how to integrate GitHub Actions Pipeline with HyperExecute to [greatly shorten your test cycles](https://www.testmuai.com/hyperexecute-github-actions/).

## How To Integrate GitHub Actions Pipeline with HyperExecute

To integrate GitHub Actions Pipeline with HyperExecute, follow the below steps:

You can use your own project to configure and test it. For demo purposes, we are using the sample repository.

**Sample repo**
Download or Clone the code sample from the TestMu AI GitHub repository to run the tests on the HyperExecute.

 View on GitHub

### 1. Log into your GitHub account
-  Navigate to the main page of the repository.
-  Under your repository name, click  **Actions**.

### 2. Create a New Workflow
In the left sidebar, click the **New workflow** button.

### 3. Create the GitHub Actions work-flow YAML file:

Before you create the workflow, add your TestMu AI username and access key as repository secrets named `LT_USERNAME` and `LT_ACCESS_KEY` under **Settings** > **Secrets and variables** > **Actions** > **New repository secret**.

**Why secrets and not workflow inputs**
Keep the username and access key in repository secrets, not in `workflow_dispatch` inputs or in the command itself. GitHub redacts a secret's value when a job prints it to the workflow log, and it recommends passing a secret to a program through an environment variable instead of a command-line argument, which other processes on the runner can read. A value typed into a workflow input, or written into the command line, is not treated as a secret.

To create the GitHub Actions pipeline YAML file, follow the sample command below:

```bash
name: HyperExecute
on:
workflow_dispatch:

jobs:
HyperExecute:
runs-on: ubuntu-latest
timeout-minutes: 15
strategy:
fail-fast: false
steps:
- name: Checkout sources
uses: actions/checkout@v7

- name: Download CLI and Setting Environment Variables
shell: bash
run: |
curl https://downloads.lambdatest.com/hyperexecute/linux/hyperexecute -o hyperexecute
chmod +x hyperexecute

- name: Executing the Job
shell: bash
env:
LT_USERNAME: ${{ secrets.LT_USERNAME }}
LT_ACCESS_KEY: ${{ secrets.LT_ACCESS_KEY }}
run: |
./hyperexecute --download-artifacts --config yaml/autosplit_linux.yaml
echo "Test completion"
```
- **On:**
  - **Workflow_dispatch:** Lets you start the workflow manually with the **Run workflow** button in the **Actions** tab. It takes no inputs, because the job reads your credentials from the repository secrets.
- **Jobs:**
 In the Jobs Section, declare the workflow of the pipeline execution.
  - **runs-on**: Runs-on contains the value of the OS flavor you would like to execute the GitHub Actions Pipeline on.
- **Steps**:
In the steps section, you should declare the execution commands.
  - The first step in the above sample YAML changes the path of the root directory.
  - In the second step it downloads the HyperExecute CLI binary.
  - The third step runs the HyperExecute CLI binary with the path of the YAML created for HyperExecute. Its `env` block passes your TestMu AI username and access key from the repository secrets as `LT_USERNAME` and `LT_ACCESS_KEY`, which the CLI reads, so they stay off the command line. To send other values to the run, see how to [pass GitHub Actions variables into HyperExecute](https://www.testmuai.com/blog/github-actions-environment-variables/). You can find more information on this [here.](/support/docs/hyperexecute-cli-run-tests-on-hyperexecute-grid/)

### 4. Run the Workflow
To run the new pipeline that you just created, click the **Run workflow** button on the workflow page.

**Below is an example of how a test that is run on the GitHub Actions pipeline gets executed:**

**Below is an example of a HyperExecute job that was triggered through the above pipeline:**

>
**Run your tests at speeds never seen before. Happy testing! :)**

## Related guides

- [GitHub CI integration with HyperExecute](/support/docs/github-with-hyperexecute/)
