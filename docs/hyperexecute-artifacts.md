---
id: hyperexecute-artifacts
title: Job Artifacts
hide_title: false
sidebar_label: HyperExecute Job Artifacts
description: Learn how to generate the Artifacts for your desired framework and seamlessly interact with artifacts through the HyperExecute UI.
keywords:
  - TestMu AI Hyperexecute
  - TestMu AI Hyperexecute help
  - TestMu AI Hyperexecute documentation
url: https://www.testmuai.com/support/docs/hyperexecute-artifacts/
site_name: TestMu AI
slug: hyperexecute-artifacts/
canonical: https://www.testmuai.com/support/docs/hyperexecute-artifacts/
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
      "@id": "https://www.testmuai.com/support/docs/hyperexecute-artifacts/"
    },
    "headline": "Job Artifacts",
    "description": "Learn how to generate the Artifacts for your desired framework and seamlessly interact with artifacts through the HyperExecute UI.",
    "url": "https://www.testmuai.com/support/docs/hyperexecute-artifacts/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "HyperExecute",
    "keywords": [
      "TestMu AI Hyperexecute",
      "TestMu AI Hyperexecute help",
      "TestMu AI Hyperexecute documentation"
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
        "name": "Follow the below mentioned steps to generate the Artifacts for your desired framework",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "uploadArtifacts:\n    - name: Executed-Job-Artifacts #user defined name of the artifact\n      path:\n        - src/test/index.html #path of the generated artifact\n    - name: My-Job-Artifacts\n      path:\n        - src/collect/info.html"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Steps to Generate and Download Artifacts",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "matrix:\n   os: [win]\n   browser: [\"chrome-latest-1\", \"firefox-latest-2\"]\n\nmergeArtifacts: true\nuploadArtifacts:\n  - name: $browser\n    path: \n      - allure-results/"
      }
    ],
    "dateModified": "2026-12-14T12:00:00+05:30"
  }) }}
/>
Artifacts are the files your tests produce, such as reports, logs and screenshots. List their paths under `uploadArtifacts` in the YAML file, and you can download them from the job page.

Following the completion of a Job, these artifacts are automatically stored in the **artifacts folder**, distinguishing previous files into **old-artifacts** on subsequent runs while retaining the recent files in artifacts.

:::info On-premise deployments
On-prem, open artifacts from your organization's own HyperExecute dashboard, not the public dashboard link in the steps below. Keep `--onprem-host` in any CLI command that downloads artifacts. See the [On-Premise User Guide](/support/docs/hyperexecute-on-premise-user-guide/#step-8-review-results-and-rerun-failures).
:::

## Steps to Generate and Download Artifacts
Follow the below mentioned steps to generate the Artifacts for your desired framework:

**Step 1:** Go to the HyperExecute YAML file

**Step 2:** Add the below mentioned parameters in the YAML file to generate the Artifacts

<VerifiedTag value="Verified" />

```yaml
uploadArtifacts:
    - name: Executed-Job-Artifacts #user defined name of the artifact
      path:
        - src/test/index.html #path of the generated artifact
    - name: My-Job-Artifacts
      path:
        - src/collect/info.html
```

HyperExecute reads this key under either spelling: `uploadArtifacts`, used on this page, or `uploadArtefacts`, used in the [YAML reference](/support/docs/deep-dive-into-hyperexecute-yaml/#uploadartefacts). Use one spelling throughout your YAML file.

:::note
- If you are generating multiple artifacts, then it is recommended to use this parameter, [`mergeArtifacts`](/support/docs/deep-dive-into-hyperexecute-yaml/#mergeartifacts) in your YAML, as it will zip all your Artifacts files while downloading from the dashboard.

- You can replace the Artifacts folder name value with any of the Matrix parameters value.

<VerifiedTag value="Verified" />

```yaml
matrix:
   os: [win]
   browser: ["chrome-latest-1", "firefox-latest-2"]

mergeArtifacts: true
uploadArtifacts:
  - name: $browser
    path: 
      - allure-results/
```

As shown in the above code, the artifacts folder generated will be named **chrome-latest-1** and **firefox-latest-2**
:::

**Step 3:** Now trigger your job and go to the [HyperExecute](https://www.testmuai.com/login/?redirectTo=https://hyperexecute.lambdatest.com/hyperexecute/jobs) dashboard.

**Step 4:** Click on any of the artifacts generated. You can also download the artifacts from the dashboard, or with the [`--download-artifacts`](/support/docs/hyperexecute-cli-run-tests-on-hyperexecute-grid/#--download-artifacts) flag of the CLI

<img loading="lazy" src={require('../assets/images/hyperexecute/features/artifacts-reports/artifacts.gif').default} alt="Image"  className="doc_img"/>

Here is the sample artifact generated.

<img loading="lazy" src={require('../assets/images/hyperexecute/features/artifacts-reports/artifact4.png').default} alt="Image"  className="doc_img"/>

Running HyperExecute from GitLab? Keep the CLI console log as a [GitLab job artifact](https://www.testmuai.com/blog/gitlab-artifacts/) with `when: always`.
