---
id: semaphore-integration-with-hyperexecute
title: Semaphore CI Integration With HyperExecute
hide_title: true
sidebar_label: Semaphore
description: Semaphore CI/CD, a cloud-based platform, now seamlessly integrates with TestMu AI HyperExecute for enhanced testing performance.
keywords:
  - testmu ai integrations
  - testmu ai integrations with ci/cd tools
  - ci/cd tools
  - continuous integration
  - continuous delivery
  - continuous integration tools
  - semaphore ci
url: https://www.testmuai.com/support/docs/semaphore-integration-with-hyperexecute/
site_name: TestMu AI
slug: semaphore-integration-with-hyperexecute/
canonical: https://www.testmuai.com/support/docs/semaphore-integration-with-hyperexecute/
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
      "@id": "https://www.testmuai.com/support/docs/semaphore-integration-with-hyperexecute/"
    },
    "headline": "Semaphore CI Integration With HyperExecute",
    "description": "Semaphore CI/CD, a cloud-based platform, now seamlessly integrates with TestMu AI HyperExecute for enhanced testing performance.",
    "url": "https://www.testmuai.com/support/docs/semaphore-integration-with-hyperexecute/",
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
        "name": "To integrate Semaphore Pipeline with HyperExecute, follow the below steps",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "curl -O https://downloads.lambdatest.com/hyperexecute/linux/hyperexecute\nchmod +x hyperexecute\n./hyperexecute --user <username> --key <key> --config <file>"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Sample Workflow File",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "version: v1.0\nname: HyperExecute tests\nagent:\n  machine:\n    type: e1-standard-2\n    os_image: ubuntu2404\nblocks:\n  - name: Run HyperExecute tests\n    task:\n      secrets:\n        - name: <your-secret-name>  # Holds LT_USERNAME and LT_ACCESS_KEY\n      jobs:\n        - name: HyperExecute\n          commands:\n            - checkout\n            - curl -fsSL https://downloads.lambdatest.com/hyperexecute/linux/hyperexecute -o hyperexecute\n            - chmod +x hyperexecute\n            - ./hyperexecute --user \"$LT_USERNAME\" --key \"$LT_ACCESS_KEY\" --config <your_yaml_file_path>"
      }
    ],
    "dateModified": "2026-09-09T19:10:37+05:30"
  }) }}
/>

# Semaphore Integration with HyperExecute

Semaphore CI/CD is a cloud-based platform that helps engineering teams of all sizes build, test, and deploy their software faster and more reliably. It provides a powerful and flexible way to automate your entire CI/CD pipeline, from code builds to unit tests to production deployments. It is easy to get started with and use, even if you're new to CI/CD. It offers a wide range of features and integrations, so you can customize your pipelines to meet the specific needs of your team and project.

This document will show you how to integrate Semaphore CI/CD with HyperExecute to greatly shorten your test cycles.

## How to Integrate Semaphore with HyperExecute

To integrate Semaphore Pipeline with HyperExecute, follow the below steps:

You can use your own project to configure and test it. For demo purposes, we are using the sample repository.

:::tip Sample repo
Download or Clone the code sample from the <BrandName /> GitHub repository to run the tests on the HyperExecute.

<a href="https://github.com/LambdaTest/hyp-ci-cd-integration-sample/tree/semaphore" className="github__anchor"><img loading="lazy" src={require('../assets/images/icons/github.png').default} alt="Image" className="doc_img"/> View on GitHub</a>
:::

**Step 1:** Go to the [Semaphore CI/CD](https://semaphoreci.com/) website and login to the site using GitHub or Bitbucket.

**Step 2:** Click on **Choose Repository** button.

<img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/semaphore/1.png').default} alt="Image"  className="doc_img"/>

**Step 3:** Select the desired repository and click on **Next** button.
<img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/semaphore/2.png').default} alt="Image"  className="doc_img"/>

**Step 4:** Click on **Continue to workflow setup** button.

<img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/semaphore/3.png').default} alt="Image"  className="doc_img"/>

**Step 5:** Select the  **Customize** button for custom setting in the workflow.

<img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/semaphore/4.png').default} alt="Image"  className="doc_img"/>

**Step 6:** In the #Job1 add the below mentioned script. Make sure to replace the `username` and `key` with your <BrandName /> [UserName and Access Key](/support/docs/hyperexecute-how-to-get-my-username-and-access-key/).

<VerifiedTag value="Verified" />

```bash
curl -O https://downloads.lambdatest.com/hyperexecute/linux/hyperexecute
chmod +x hyperexecute
./hyperexecute --user <username> --key <key> --config <file>
```

Click on **Run the workflow** button.

<img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/semaphore/5.png').default} alt="Image"  className="doc_img"/>

- Logs of the Pipeline executed.

<img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/semaphore/6.png').default} alt="Image"  className="doc_img"/>

- Output in the [HyperExecute](https://www.testmuai.com/login/?redirectTo=https://hyperexecute.lambdatest.com/hyperexecute/jobs) Dashboard

<img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/semaphore/7.png').default} alt="Image"  className="doc_img"/>

## Sample Workflow File

<VerifiedTag value="Verified" />

```yaml
version: v1.0
name: HyperExecute tests
agent:
  machine:
    type: e1-standard-2
    os_image: ubuntu2404
blocks:
  - name: Run HyperExecute tests
    task:
      secrets:
        - name: <your-secret-name>  # Holds LT_USERNAME and LT_ACCESS_KEY
      jobs:
        - name: HyperExecute
          commands:
            - checkout
            - curl -fsSL https://downloads.lambdatest.com/hyperexecute/linux/hyperexecute -o hyperexecute
            - chmod +x hyperexecute
            - ./hyperexecute --user "$LT_USERNAME" --key "$LT_ACCESS_KEY" --config <your_yaml_file_path>
```
