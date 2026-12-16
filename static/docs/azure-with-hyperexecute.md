# Azure DevOps Pipeline Integration with HyperExecute

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Azure DevOps offers developer services that enable teams to plan their work, collaborate on code development, and build and deploy applications. Azure DevOps fosters a collaborative culture and set of processes that bring together software developers, project managers, and contributors. It enables organizations to create and improve products at a much faster rate than traditional software development approaches allow.

This document will show you how to integrate Azure Devops Pipeline with HyperExecute to greatly shorten your test cycles.

## How To Integrate Azure DevOps Pipeline with HyperExecute

To integrate Azure DevOps Pipeline with HyperExecute, follow the below steps:

You can use your own project to configure and test it. For demo purposes, we are using the sample repository.

**Sample repo**
Download or Clone the code sample from the TestMu AI GitHub repository to run the tests on the HyperExecute.

 View on GitHub

### 1. Log into your Azure DevOps account

### 2. Create a New Project
 Go to the top-right corner of your Azure Devops profile page and click the **+ New Project** button.

Follow the prompts to successfully create a new project.

### 3. Create a New Pipeline

Next, you need to create a new pipeline. To create a new pipeline, click the **Pipelines** button from the left panel or from the main page.

### 4. Configure the Azure Pipeline YAML to Execute HyperExecute CLI Binary:

To configure the Azure DevOps pipeline YAML to execute the HyperExecute CLI Binary, add the following YAML to your `azure-pipelines.yml` file:

```yaml title="azure-pipelines.yml"
trigger:
- main

pool:
vmImage: 'ubuntu-latest'

steps:
- bash: |
# Download the Linux HyperExecute CLI and make it executable
curl -fsSL https://downloads.lambdatest.com/hyperexecute/linux/hyperexecute -o hyperexecute
chmod +x hyperexecute
displayName: 'Download HyperExecute CLI'

- bash: ./hyperexecute --config <your_yaml_file_path>
displayName: 'Run HyperExecute tests'
env:
# Map the secret variables added in step 5; the CLI reads LT_USERNAME and LT_ACCESS_KEY
LT_USERNAME: $(LT_USERNAME)
LT_ACCESS_KEY: $(LT_ACCESS_KEY)
```

- **trigger:** Runs the pipeline on every push to the **main** branch of your repository. Change it to the branch that holds your Azure Pipeline YAML.
- **pool:** Runs the job on a Microsoft-hosted agent with the `ubuntu-latest` image, so the pipeline downloads the Linux build of the HyperExecute CLI. For a macOS or Windows agent, use the matching download link from the [HyperExecute CLI guide](/support/docs/hyperexecute-cli-run-tests-on-hyperexecute-grid/).
- **steps:** Two Bash steps run in order:
    - The first downloads a fresh copy of the HyperExecute CLI binary and makes it executable.
    - The second runs the HyperExecute CLI with the path of the YAML file created for HyperExecute. Its `env` block maps your secret variables to the `LT_USERNAME` and `LT_ACCESS_KEY` environment variables, which the CLI reads, so your credentials stay out of the pipeline file and off the command line.

### 5. Add Your Credentials as Secret Variables

Keep your TestMu AI username and access key out of the pipeline file. Store them as variables of the pipeline, and keep the access key secret:

- On the **Review your pipeline YAML** page, or later from **Pipelines** > your pipeline > **Edit**, click **Variables**.

The YAML in this older screenshot passes the credentials with `-u` and `-k`. Use the YAML from step 4 instead.

- Add a variable named `LT_USERNAME` with your TestMu AI username as the value.
- Add a variable named `LT_ACCESS_KEY` with your TestMu AI access key as the value, and select **Keep this value secret**. You can keep the username secret too.
- Save the variables and the pipeline.

Azure Pipelines does not pass secret variables to scripts as environment variables on its own, which is why the run step maps them in its `env` block. It also tries to mask secret values in the job logs. To find your username and access key, see [how to get your username and access key](/support/docs/hyperexecute-how-to-get-my-username-and-access-key/).

### 6. Run the Pipeline
To run the new pipeline that you just created, click the **Run** or **Save and Run** button at the top-right corner of the page.

**An example of how a test that is run on the Azure DevOps pipeline gets executed:**

**An example of a HyperExecute job that was triggered through the above pipeline:**

>
**Run your tests at speeds never seen before. Happy testing! :)**
