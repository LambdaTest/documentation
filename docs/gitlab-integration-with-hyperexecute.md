---
id: gitlab-integration-with-hyperexecute
title: GitLab Integration:HyperExecute
hide_title: true
sidebar_label: GitLab
description: TestMu AI integrates with GitLab Pipeline to boost your go-to market delivery. Perform automated cross browser testing with TestMu AI to ensure your development code renders seamlessly through an online Selenium grid providing 3000+ real browsers running through machines.
keywords:
  - testmu ai integrations
  - testmu ai integrations with ci/cd tools
  - ci/cd tools
  - continuous integration,continuous delivery
  - continuous integration tools
  - gitlab ci
url: https://www.testmuai.com/support/docs/gitlab-integration-with-hyperexecute/
site_name: TestMu AI
slug: gitlab-integration-with-hyperexecute/
canonical: https://www.testmuai.com/support/docs/gitlab-integration-with-hyperexecute/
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
      "@id": "https://www.testmuai.com/support/docs/gitlab-integration-with-hyperexecute/"
    },
    "headline": "GitLab Integration:HyperExecute",
    "description": "TestMu AI integrates with GitLab Pipeline to boost your go-to market delivery. Perform automated cross browser testing with TestMu AI to ensure your development code renders seamlessly through an online Selenium grid providing 3000+ real browsers running through machines.",
    "url": "https://www.testmuai.com/support/docs/gitlab-integration-with-hyperexecute/",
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
        "name": "Sample .gitlab-ci.yml for HyperExecute",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "stages:\n  - test\n\nhyperexecute:\n  stage: test\n  image: ubuntu:latest\n  rules:\n    # Run on the default branch (adjust as needed)\n    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH\n  before_script:\n    # ubuntu:latest does not ship curl, so install it first\n    - apt-get update && apt-get install -y curl ca-certificates\n    # Download the Linux HyperExecute CLI and make it executable\n    - curl -fsSL https://downloads.lambdatest.com/hyperexecute/linux/hyperexecute -o hyperexecute\n    - chmod +x hyperexecute\n  script:\n    # LT_USERNAME and LT_ACCESS_KEY come from the masked CI/CD variables added in step 4\n    # Replace <your_yaml_file_path> with the path of your HyperExecute YAML file\n    - ./hyperexecute --user \"$LT_USERNAME\" --key \"$LT_ACCESS_KEY\" --config <your_yaml_file_path>"
      }
    ],
    "dateModified": "2026-12-04T12:00:00+05:30"
  }) }}
/>

# GitLab Integration with HyperExecute
* * *

GitLab is a web-based Git repository that provides free open and private repositories, issue-following capabilities, and wikis. It is a complete DevOps platform that enables professionals to perform all the tasks in a project, from project planning and source code management to monitoring and security.

This document will show you how to integrate GitLab Pipeline with HyperExecute to greatly shorten your test cycles.

## How To Integrate GitLab Pipeline with HyperExecute

***

To integrate GitLab Pipeline with HyperExecute, follow the below steps: 

You can use your own project to configure and test it. For demo purposes, we are using the sample repository.

:::tip Sample repo
Download or Clone the code sample from the <BrandName /> GitHub repository to run the tests on the HyperExecute.

<a href="https://github.com/LambdaTest/hyp-ci-cd-integration-sample/tree/gitlab" className="github__anchor"><img loading="lazy" src={require('../assets/images/icons/github.png').default} alt="Image" className="doc_img"/> View on GitHub</a>
:::

### 1. Log into your GitLab account


### 2. Create a New Project

To create a new project and connect your external repository to GitLab CI/CD, click the **Run CI/CD for external repository** tab on the bottom right. 
 
<img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/gitlab/create_gitlab_project.png').default} alt="Create New Project" width="" height=""/>

### 3. Connect Your External Repository:

On GitLab, you can either connect your external repository from [GitHub](https://www.github.com) or by URL. In this example, we will connect our external repository by URL. 

To connect your external repository by URL, fill in the required information in the form below and click the **Create Project** button at the bottom of the page.

<img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/gitlab/connect_gitlab_by_url.png').default} alt="Create New Project" width="" height=""/>


### 4. Add Your Credentials as CI/CD Variables

Keep your <BrandName /> username and access key out of the pipeline file. Store them as project variables, and the pipeline reads them at run time.

- In your GitLab project, go to **Settings** > **CI/CD**, expand **Variables**, and click **Add variable**. You need the Maintainer role.
- Add a variable with the key `LT_USERNAME` and your <BrandName /> username as the value.
- Add a variable with the key `LT_ACCESS_KEY` and your <BrandName /> access key as the value.
- Keep the visibility of both variables at **Masked**, the default, so GitLab shows `[MASKED]` in job logs instead of the value. GitLab can mask a value only when it is a single line with no spaces and at least 8 characters long. If your username is shorter than 8 characters, set `LT_USERNAME` to **Visible** and keep `LT_ACCESS_KEY` masked.
- If you also select **Protect variable**, the variables are passed only to pipelines that run on protected branches or tags, such as your default branch.

To find your username and access key, see [how to get your username and access key](/support/docs/hyperexecute-how-to-get-my-username-and-access-key/).

### 5. Configure the Pipeline
- To configure the new pipeline that you just created, click the **Configure Pipeline** button in the center of the page.
<img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/gitlab/configure_gitlab.png').default} alt="Create New Project" width="" height=""/>

<p></p>

- Click on the **+Set up CI/CD** button as shown below.
<img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/gitlab/set_up_cicd_gitlab.png').default} alt="Create New Project" width="" height=""/>
<p></p>

- Create a new `.gitlab-ci.yml` file at the root of the repository.

Below is a sample of GitLab YAML created for your reference:

<VerifiedTag value="Verified" />

```yaml title=".gitlab-ci.yml"
stages:
  - test

hyperexecute:
  stage: test
  image: ubuntu:latest
  rules:
    # Run on the default branch (adjust as needed)
    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
  before_script:
    # ubuntu:latest does not ship curl, so install it first
    - apt-get update && apt-get install -y curl ca-certificates
    # Download the Linux HyperExecute CLI and make it executable
    - curl -fsSL https://downloads.lambdatest.com/hyperexecute/linux/hyperexecute -o hyperexecute
    - chmod +x hyperexecute
  script:
    # LT_USERNAME and LT_ACCESS_KEY come from the masked CI/CD variables added in step 4
    # Replace <your_yaml_file_path> with the path of your HyperExecute YAML file
    - ./hyperexecute --user "$LT_USERNAME" --key "$LT_ACCESS_KEY" --config <your_yaml_file_path>
```

- **stages:** Lists the stages of the pipeline. This example has one stage, `test`.
- **hyperexecute:** The job that runs your tests. It runs in the `test` stage on the `ubuntu:latest` image.
- **rules:** Runs the job on pushes to the default branch. Change the condition to run it on other branches or on merge requests.
- **before_script:** Installs curl, downloads the Linux build of the HyperExecute CLI and makes it executable.
- **script:** Runs the HyperExecute CLI with your <BrandName /> username and access key, read from the masked variables, and the path of the YAML file created for HyperExecute. For every flag the CLI accepts, see the [HyperExecute CLI guide](/support/docs/hyperexecute-cli-run-tests-on-hyperexecute-grid/).

To start the HyperExecute job before slower jobs in earlier stages finish, see [GitLab CI stages and needs](https://www.testmuai.com/blog/gitlab-ci-stages/).

### 6. Run Your Job
- To commit your changes and run your job, click the **Commit Changes** button.
<p></p>
<img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/gitlab/new_yaml_file.png').default} alt="Create New Project" width="" height=""/>

<p></p>

**Below is an example of a HyperExecute job that was triggered through the above pipeline:**
<img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/gitlab/successful_gitlab.png').default} alt="Create New Project" width="" height=""/>

>
**Run your tests at speeds never seen before. Happy testing! :)**

