---
id: azure-with-hyperexecute
title: Azure DevOps Integration
hide_title: true
sidebar_label: Azure DevOps
description: TestMu AI now integrates with Azure DevOps Pipeline to boost your go-to market delivery. Perform automated cross browser testing with TestMu AI to ensure your development code renders seamlessly through an online Selenium grid providing 3000+ real browsers running through machines.
keywords:
  - testmu ai integrations
  - testmu ai integrations with ci/cd tools
  - ci/cd tools
  - continuous integration,continuous delivery
  - continuous integration tools
  - gitlab ci
url: https://www.testmuai.com/support/docs/azure-with-hyperexecute/
site_name: TestMu AI
slug: azure-with-hyperexecute/
canonical: https://www.testmuai.com/support/docs/azure-with-hyperexecute/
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
      "@id": "https://www.testmuai.com/support/docs/azure-with-hyperexecute/"
    },
    "headline": "Azure DevOps Integration",
    "description": "TestMu AI now integrates with Azure DevOps Pipeline to boost your go-to market delivery. Perform automated cross browser testing with TestMu AI to ensure your development code renders seamlessly through an online Selenium grid providing 3000+ real browsers running through machines.",
    "url": "https://www.testmuai.com/support/docs/azure-with-hyperexecute/",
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
        "name": "To configure the Azure DevOps pipeline YAML to execute the HyperExecute CLI Binary, add the following YAML to your azure-pipelines.yml file",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "trigger:\n- main\n\npool:\n  vmImage: 'ubuntu-latest'\n\nsteps:\n- bash: |\n    # Download the Linux HyperExecute CLI and make it executable\n    curl -fsSL https://downloads.lambdatest.com/hyperexecute/linux/hyperexecute -o hyperexecute\n    chmod +x hyperexecute\n  displayName: 'Download HyperExecute CLI'\n\n- bash: ./hyperexecute --config <your_yaml_file_path>\n  displayName: 'Run HyperExecute tests'\n  env:\n    # Map the secret variables added in step 5; the CLI reads LT_USERNAME and LT_ACCESS_KEY\n    LT_USERNAME: $(LT_USERNAME)\n    LT_ACCESS_KEY: $(LT_ACCESS_KEY)"
      }
    ],
    "dateModified": "2026-12-14T12:00:00+05:30"
  }) }}
/>

# Azure DevOps Pipeline Integration with HyperExecute
* * *

Azure DevOps offers developer services that enable teams to plan their work, collaborate on code development, and build and deploy applications. Azure DevOps fosters a collaborative culture and set of processes that bring together software developers, project managers, and contributors. It enables organizations to create and improve products at a much faster rate than traditional software development approaches allow.

<div className="ytframe"> 
<div className="youtube" data-embed="0Nzrfjcqymw">
    <div className="play-button"></div>
</div>
</div>

This document will show you how to integrate Azure Devops Pipeline with HyperExecute to greatly shorten your test cycles.

## How To Integrate Azure DevOps Pipeline with HyperExecute

***

To integrate Azure DevOps Pipeline with HyperExecute, follow the below steps: 

You can use your own project to configure and test it. For demo purposes, we are using the sample repository.

:::tip Sample repo
Download or Clone the code sample from the <BrandName /> GitHub repository to run the tests on the HyperExecute.

<a href="https://github.com/LambdaTest/hyp-ci-cd-integration-sample/tree/azure" className="github__anchor"><img loading="lazy" src={require('../assets/images/icons/github.png').default} alt="Image" className="doc_img"/> View on GitHub</a>
:::

### 1. Log into your Azure DevOps account

### 2. Create a New Project
 Go to the top-right corner of your Azure Devops profile page and click the **+ New Project** button.

<img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/azure/1.png').default} alt="Create New Project" width="" height=""/>

Follow the prompts to successfully create a new project.

### 3. Create a New Pipeline

Next, you need to create a new pipeline. To create a new pipeline, click the **Pipelines** button from the left panel or from the main page.

<img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/azure/2.png').default} alt="Create New Pipeline" width="" height=""/>

### 4. Configure the Azure Pipeline YAML to Execute HyperExecute CLI Binary:

To configure the Azure DevOps pipeline YAML to execute the HyperExecute CLI Binary, add the following YAML to your `azure-pipelines.yml` file:

<VerifiedTag value="Verified" />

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

***

### 5. Add Your Credentials as Secret Variables

Keep your <BrandName /> username and access key out of the pipeline file. Store them as variables of the pipeline, and keep the access key secret:

- On the **Review your pipeline YAML** page, or later from **Pipelines** > your pipeline > **Edit**, click **Variables**.

<img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/azure/3.png').default} alt="Review your pipeline YAML page in Azure DevOps, with the Variables button beside Save and run" width="" height=""/>

The YAML in this older screenshot passes the credentials with `-u` and `-k`. Use the YAML from step 4 instead.

- Add a variable named `LT_USERNAME` with your <BrandName /> username as the value.
- Add a variable named `LT_ACCESS_KEY` with your <BrandName /> access key as the value, and select **Keep this value secret**. You can keep the username secret too.
- Save the variables and the pipeline.

Azure Pipelines does not pass secret variables to scripts as environment variables on its own, which is why the run step maps them in its `env` block. It also tries to mask secret values in the job logs. To find your username and access key, see [how to get your username and access key](/support/docs/hyperexecute-how-to-get-my-username-and-access-key/).

***

### 6. Run the Pipeline
To run the new pipeline that you just created, click the **Run** or **Save and Run** button at the top-right corner of the page.


<p></p>

**An example of how a test that is run on the Azure DevOps pipeline gets executed:**
<img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/azure/azure_execution.png').default} alt="Create New Project" width="" height=""/>

<p></p>

**An example of a HyperExecute job that was triggered through the above pipeline:**
<img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/azure/azure_execution2.png').default} alt="Create New Project" width="" height=""/>


>
**Run your tests at speeds never seen before. Happy testing! :)**

