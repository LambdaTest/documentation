---
id: github-actions-with-hyperexecute
title: GitHub Actions Integration
hide_title: true
sidebar_label: GitHub Actions
description: TestMu AI now integrates with GitHub Actions Pipeline to boost your go-to market delivery. Perform automated cross browser testing with TestMu AI to ensure your development code renders seamlessly through an online Selenium grid providing 3000+ real browsers running through machines.
keywords:
  - testmu ai integrations
  - testmu ai integrations with ci/cd tools
  - ci/cd tools
  - continuous integration,continuous delivery
  - continuous integration tools
  - gitlab ci
url: https://www.testmuai.com/support/docs/github-actions-with-hyperexecute/
site_name: TestMu AI
slug: github-actions-with-hyperexecute/
canonical: https://www.testmuai.com/support/docs/github-actions-with-hyperexecute/
---
import BrandName, { BRAND_URL } from '@site/src/component/BrandName';
import VerifiedTag from '@site/src/component/verifiedTag';



<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/github-actions-with-hyperexecute/"
    },
    "headline": "GitHub Actions Integration",
    "description": "TestMu AI now integrates with GitHub Actions Pipeline to boost your go-to market delivery. Perform automated cross browser testing with TestMu AI to ensure your development code renders seamlessly through an online Selenium grid providing 3000+ real browsers running through machines.",
    "url": "https://www.testmuai.com/support/docs/github-actions-with-hyperexecute/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "HyperExecute",
    "keywords": [
      "testmu ai integrations",
      "testmu ai integrations with ci/cd tools",
      "ci/cd tools"
    ],
    "proficiencyLevel": "Beginner",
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
    "hasPart": [
      {
        "@type": "SoftwareSourceCode",
        "name": "To create the GitHub Actions pipeline YAML file, follow the sample command below",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "name: HyperExecute\non:\n  workflow_dispatch:\n\njobs:\n  HyperExecute:\n    runs-on: ubuntu-latest\n    timeout-minutes: 15\n    strategy:\n      fail-fast: false\n    steps:\n      - name: Checkout sources\n        uses: actions/checkout@v7\n\n      - name: Download CLI and Setting Environment Variables\n        shell: bash\n        run: |\n          curl https://downloads.lambdatest.com/hyperexecute/linux/hyperexecute -o hyperexecute\n          chmod +x hyperexecute\n      \n      - name: Executing the Job\n        shell: bash\n        env:\n          LT_USERNAME: ${{ secrets.LT_USERNAME }}\n          LT_ACCESS_KEY: ${{ secrets.LT_ACCESS_KEY }}\n        run: |\n          ./hyperexecute --download-artifacts --config yaml/autosplit_linux.yaml\n          echo \"Test completion\""
      }
    ],
    "dateModified": "2026-12-26T12:00:00+05:30"
  }) }}
/>

# GitHub Actions Pipeline Integration with HyperExecute
* * *

GitHub Actions is a continuous integration and continuous delivery (CI/CD) platform that allows you to automate your build, test, and deployment pipeline. You can create workflows that build and test every pull request to your repository, or deploy merged pull requests to production.

This document will show you how to integrate GitHub Actions Pipeline with HyperExecute to [greatly shorten your test cycles](https://www.testmuai.com/hyperexecute-github-actions/).

## How To Integrate GitHub Actions Pipeline with HyperExecute

***

To integrate GitHub Actions Pipeline with HyperExecute, follow the below steps: 

You can use your own project to configure and test it. For demo purposes, we are using the sample repository.

:::tip Sample repo
Download or Clone the code sample from the <BrandName /> GitHub repository to run the tests on the HyperExecute.

<a href="https://github.com/LambdaTest/hyp-ci-cd-integration-sample/tree/main" className="github__anchor"><img loading="lazy" src={require('../assets/images/icons/github.png').default} alt="Image" className="doc_img"/> View on GitHub</a>
:::

### 1. Log into your GitHub account
-  Navigate to the main page of the repository.
-  Under your repository name, click  **Actions**.

### 2. Create a New Workflow
In the left sidebar, click the **New workflow** button. 
 
<img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/github/github_new_workflow.png').default} alt="Create New Project" width="" height=""/>

### 3. Create the GitHub Actions work-flow YAML file:

Before you create the workflow, add your <BrandName /> username and access key as repository secrets named `LT_USERNAME` and `LT_ACCESS_KEY` under **Settings** > **Secrets and variables** > **Actions** > **New repository secret**.

:::note Why secrets and not workflow inputs
Keep the username and access key in repository secrets, not in `workflow_dispatch` inputs or in the command itself. GitHub redacts a secret's value when a job prints it to the workflow log, and it recommends passing a secret to a program through an environment variable instead of a command-line argument, which other processes on the runner can read. A value typed into a workflow input, or written into the command line, is not treated as a secret.
:::

To create the GitHub Actions pipeline YAML file, follow the sample command below:

<VerifiedTag value="Verified" />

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
  - The third step runs the HyperExecute CLI binary with the path of the YAML created for HyperExecute. Its `env` block passes your <BrandName /> username and access key from the repository secrets as `LT_USERNAME` and `LT_ACCESS_KEY`, which the CLI reads, so they stay off the command line. To send other values to the run, see how to [pass GitHub Actions variables into HyperExecute](https://www.testmuai.com/blog/github-actions-environment-variables/). You can find more information on this [here.](/support/docs/hyperexecute-cli-run-tests-on-hyperexecute-grid/)



<img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/github/github_action_yaml.png').default} alt="Create New Pipeline" width="" height=""/>

### 4. Run the Workflow
To run the new pipeline that you just created, click the **Run workflow** button on the workflow page.
<img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/github/run_workflow.png').default} alt="Create New Project" width="" height=""/>

<p></p>

**Below is an example of how a test that is run on the GitHub Actions pipeline gets executed:**
<img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/github/githubactions_example.png').default} alt="Create New Project" width="" height=""/>

<p></p>

**Below is an example of a HyperExecute job that was triggered through the above pipeline:**
<img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/github/githubactions_execution.png').default} alt="Create New Project" width="" height=""/>

>
**Run your tests at speeds never seen before. Happy testing! :)**

## Related guides

- [GitHub CI integration with HyperExecute](/support/docs/github-with-hyperexecute/)
