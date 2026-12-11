# Integrate Testim with HyperExecute

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

> Grids button. Click on Add New Grid button >> select TestMu AI as your Grid Type and click on Next button. Configure your Grid: Enter the name of your Grid. Update your Host and Port number. Enter your TestMu AI Username and Access Key >> click on Add button.",
          "url": "https://www.testmuai.com/support/docs/hyperexecute-testim-integration/#step-1-setup-the-grid"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Step 2: Record your Tests",
          "text": "Click on the New Test button >> Start Recording button. Enter your app URL >> click on Create Test. It will start recording the tests. After your testing is completed, stop the recording and save your test.",
          "url": "https://www.testmuai.com/support/docs/hyperexecute-testim-integration/#step-2-record-your-tests"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Step 3: Configure your Test to execute from CLI",
          "text": "Go to the Settings >> select the CLI tab. You will find the sample command >> copy that and paste it in the testRunnerCommand in your YAML file.",
          "url": "https://www.testmuai.com/support/docs/hyperexecute-testim-integration/#step-3-configure-your-test-to-execute-from-cli"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Step 4: Configure your YAML",
          "text": "Create an empty folder, inside which create your YAML file to trigger the test. In the pre flag, enter the command to download the testim cli. In the testRunnerCommand, enter your runner command copied in the previous step.",
          "url": "https://www.testmuai.com/support/docs/hyperexecute-testim-integration/#step-4-configure-your-yaml"
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "Step 5: Setup the CLI",
          "text": "After configuring your YAML file, you need to setup the CLI and the environment variables. The CLI is used for triggering the tests on HyperExecute. It is recommend to download the CLI binary on the host system and keep it in the root directory of the suite to perform the tests on HyperExecute. You can download the CLI for your desired platform from the below mentioned links: Now, you need to export your environment variables LTUSERNAME and LTACCESSKEY* that are available in the TestMu AI Profile page. Run the below mentioned commands in your terminal to setup the CLI and the environment variables. {`export LTUSERNAME=\"${ YOURLAMBDATEST_USERNAME()}\" export LTACCESSKEY=\"${ YOURLAMBDATESTACCESS_KEY()}\"`} {`set LTUSERNAME=\"${ YOURLAMBDATEST_USERNAME()}\" set LTACCESSKEY=\"${ YOURLAMBDATESTACCESS_KEY()}\"`}",
          "url": "https://www.testmuai.com/support/docs/hyperexecute-testim-integration/#step-5-setup-the-cli"
        },
        {
          "@type": "HowToStep",
          "position": 6,
          "name": "Step 6: Execute your Test",
          "text": "NOTE : In case of MacOS, if you get a permission denied warning while executing CLI, simply run chmod u+x ./hyperexecute to allow permission. In case you get a security popup, allow it from your System Preferences \u2192 Security & Privacy \u2192 General tab. Run the below command in your terminal at the root folder of the project: OR use this command if you have not exported your username and access key in the step 2. {./hyperexecute --user ${ YOURLAMBDATESTUSERNAME()} --key ${ YOURLAMBDATESTACCESSKEY()} --config RELATIVEPATHOFYOURYAMLFILE }",
          "url": "https://www.testmuai.com/support/docs/hyperexecute-testim-integration/#step-6-execute-your-test"
        }
      ]
    }
  ]) }}
/>

Testim is a AI Native test authoring platform designed to automate software testing, particularly web and mobile applications. It focuses on creating stable and reliable automated tests. It allows creating tests without writing code or by incorporating custom JavaScript for more intricate scenarios. You can manage and scale the test automation process efficiently, which is particularly valuable for Agile development teams.

This document details the seamless integration between HyperExecute and Testim, enabling you to run your automated tests.

## Prerequisite

- You will need your Testim account.
- TestMu AI account. You can [sign up for free](https://www.testmuai.com/register/?redirectTo=https://accounts.lambdatest.com/dashboard).
- TestMu AI [Username and Access Key](https://www.testmuai.com/support/docs/hyperexecute-how-to-get-my-username-and-access-key/)

## Step 1: Setup the Grid

- Click on your profile icon >> **Grids** button.
- Click on **Add New Grid** button >> select **TestMu AI** as your Grid Type and click on **Next** button.
- Configure your Grid:
    - Enter the name of your Grid.
    - Update your Host and Port number.
    - Enter your TestMu AI Username and Access Key >> click on **Add** button.

## Step 2: Record your Tests

- Click on the **New Test** button >> **Start Recording** button.
- Enter your app URL >> click on **Create Test**.
- It will start recording the tests. After your testing is completed, stop the recording and save your test.

## Step 3: Configure your Test to execute from CLI

- Go to the **Settings** >> select the **CLI** tab.
- You will find the sample command >> copy that and paste it in the `testRunnerCommand` in your YAML file.

## Step 4: Configure your YAML

Create an empty folder, inside which create your YAML file to trigger the test.

- In the `pre` flag, enter the command to download the testim cli.
- In the `testRunnerCommand`, enter your runner command copied in the previous step.

```yaml
---
version: 0.1
globalTimeout: 150
testSuiteTimeout: 150
testSuiteStep: 150

runson: mac

pre:
  - npm i -g @testim/testim-cli

runtime:
  language: node
  version: "18.0.0"

autosplit: true

concurrency: 1

testDiscovery:
 type: raw
 mode: static
 command: echo "HYP with Testim"

testRunnerCommand: ./.hyperexecute/snooper --frameWork testim --testimProject YOUR_PROJECT_ID --testimToken YOUR_TESTIM_TOKEN --testimProjectBranch YOUR_BRANCH_NAME
```

## Step 5: Setup the CLI

After configuring your YAML file, you need to setup the CLI and the environment variables.

### Download the HyperExecute CLI

The CLI is used for triggering the tests on HyperExecute. It is recommend to download the CLI binary on the host system and keep it in the root directory of the suite to perform the tests on HyperExecute.

You can download the CLI for your desired platform from the below mentioned links:

| Platform | HyperExecute CLI |
| ---------| ---------------- |
| Windows | https://downloads.lambdatest.com/hyperexecute/windows/hyperexecute.exe |
| MacOS | https://downloads.lambdatest.com/hyperexecute/darwin/hyperexecute |
| Linux | https://downloads.lambdatest.com/hyperexecute/linux/hyperexecute |

### Setup Environment Variable

Now, you need to export your environment variables *LT_USERNAME* and *LT_ACCESS_KEY* that are available in the [TestMu AI Profile page](https://www.testmuai.com/login/?redirectTo=https://accounts.lambdatest.com/details/profile).

Run the below mentioned commands in your terminal to setup the CLI and the environment variables.

  {`export LT_USERNAME="${ YOUR_LAMBDATEST_USERNAME()}"
export LT_ACCESS_KEY="${ YOUR_LAMBDATEST_ACCESS_KEY()}"`}

  {`set LT_USERNAME="${ YOUR_LAMBDATEST_USERNAME()}"
set LT_ACCESS_KEY="${ YOUR_LAMBDATEST_ACCESS_KEY()}"`}

## Step 6: Execute your Test

> **NOTE :** In case of MacOS, if you get a permission denied warning while executing CLI, simply run **`chmod u+x ./hyperexecute`** to allow permission. In case you get a security popup, allow it from your **System Preferences** → **Security & Privacy** → **General tab**.

Run the below command in your terminal at the root folder of the project:

```bash
./hyperexecute --config RELATIVE_PATH_OF_YOUR_YAML_FILE
```

OR use this command if you have not exported your username and access key in the step 2.

    {`./hyperexecute --user ${ YOUR_LAMBDATEST_USERNAME()} --key ${ YOUR_LAMBDATEST_ACCESS_KEY()} --config RELATIVE_PATH_OF_YOUR_YAML_FILE `}
