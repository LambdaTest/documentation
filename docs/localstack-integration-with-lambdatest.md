---
id: localstack-integration-with-lambdatest
title: LocalStack Integration With TestMu AI
hide_title: true
sidebar_label: LocalStack
description: LocalStack is a tool that acts as a drop-in replacement for AWS on your local machine, understand the how LocalStack integration with TestMu AI will help you.
keywords:
  - testmu ai integrations
  - push issues to localstack
  - free cross browser testing tool
  - cross platform testing tools
  - check browser compatibility online
  - testmu ai localstack integration
  - integrate localstack with testmu ai
  - create issue in localstack from testmu ai
  - localstack integration with testmu ai
  - create localstack issues from testmu ai
  - bug tracking tools
  - project management tools
url: https://www.testmuai.com/support/docs/localstack-integration-with-testmu/
site_name: TestMu AI
slug: localstack-integration-with-testmu/
canonical: https://www.testmuai.com/support/docs/localstack-integration-with-testmu/
---
import BrandName, { BRAND_URL } from '@site/src/component/BrandName';
import { CookieTrackingSignup } from '@site/src/component/CookieTracking';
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
      "@id": "https://www.testmuai.com/support/docs/localstack-integration-with-testmu/"
    },
    "headline": "LocalStack Integration With TestMu AI",
    "description": "LocalStack is a tool that acts as a drop-in replacement for AWS on your local machine, understand the how LocalStack integration with TestMu AI will help you.",
    "url": "https://www.testmuai.com/support/docs/localstack-integration-with-testmu/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Integration",
    "keywords": [
      "testmu ai integrations",
      "push issues to localstack",
      "free cross browser testing tool"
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
        "name": "For macOS/Linux:",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "export LOCALSTACK_API_KEY=<YOUR_API_KEY>\nlocalstack start -d"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "For Windows:",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "$env:LOCALSTACK_API_KEY=<YOUR_API_KEY> localstack start -d"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Running LocalStack Test Cases on Your Local Machine",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "git clone \ngit@github.com:localstack-samples/sample-serverless-image-resizer-s3-lambda.git\ncd sample-serverless-image-resizer-s3-lambda\npython -m venv .venv\nsource .venv/bin/activate\npip install -r requirements-dev.txt"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Running LocalStack Test Cases on Your Local Machine",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "pip install awscli-local"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Step 2: After the installation of awslocal, you can create the AWS infrastructure on LocalStack by running the following command",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "bin/deploy.sh"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Step 3: You can fetch the function URL by running the following commands",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "awslocal lambda list-function-url-configs --function-name presign \nawslocal lambda list-function-url-configs --function-name list"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Run the following command to execute the tests for your application",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "pytest tests/"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Name the file he.yml and add the following configuration",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "codeRepository": "https://github.com/macnev2013/sample-serverless-image-resizer-s3-lambda",
        "text": "version: \"0.1\"\nrunson: linux\nautosplit: true\nparallelism: 2\nconcurrency: 2\nscenarioCommandStatusOnly: true\nruntime:\n  language: python\n  version: 3.9.16\npre:\n  - pip install -r requirements-dev.txt\n  - LOCALSTACK_API_KEY=${{ .secrets.LOCALSTACK_API_KEY }} localstack start -d\n  - localstack wait -t 60\n  - bin/deploy.sh\ntestDiscovery:\n  type: raw\nmode: remote\ncommand: pytest --co -q tests | sed '$d'\ntestRunnerCommand: pytest $test\nsourcePayload:\n  platform: git\n  link: https://github.com/macnev2013/sample-serverless-image-resizer-s3-lambda\n  ref: main\n  accessToken: ${{ .secrets.PAT }}"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Add the following YAML configuration to the workflow",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "name: HyperExecute\non:\n  push:\n    branches:\n      - main\njobs:\n  HE:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v2\n      - run: |\n\nwget https://downloads.lambdatest.com/hyperexecute/linux/hyperexecute\n          chmod +x hyperexecute\n          ./hyperexecute --user ${{ secrets.LT_USERNAME }} --key ${{ secrets.HE }} \n--config he.yaml        "
      }
    ],
    "dateModified": "2026-05-29T18:18:43+05:30"
  }) }}
/>

# LocalStack Integrates With <BrandName />
***

LocalStack is a tool that acts as a drop-in replacement for AWS on your local machine. It works on your laptop or in your CI environment. With LocalStack, you can run your AWS applications or Lambdas on your own computer without needing to connect to a remote cloud provider!

<div className="ytframe">
<div className="youtube" data-embed="BKjPOhQE2hg" data-loading-attribute="eager">
  <div className="play-button"></div>
</div>
</div>

LocalStack and <BrandName /> have partnered to create a special combination that makes your tests run faster. Using LocalStack's local cloud emulation abilities and <BrandName />'s smart AI solutions, developers and testers can speed up their work and get products out quickly. This collaboration helps you test things faster and bring your products to market sooner.

You can run the tests on your own machine first, then run the same tests on HyperExecute from your CI pipeline.


## Prerequisites
***

1. A <BrandName /> account. Don't have an account, <a href="https://www.testmuai.com/register/?redirectTo=https://hyperexecute.lambdatest.com/" onClick={CookieTrackingSignup}>register for free</a>.
2. A LocalStack account. If you don’t have one, [sign up at LocalStack](https://app.localstack.cloud/sign-in).


## Installing LocalStack CLI
***
LocalStack runs in Docker, so install Docker and start its engine first. The sample project on this page uses `lstk`, the LocalStack command-line tool. Install it with npm:

```bash
npm install -g @localstack/lstk
```

For other ways to install it, see the [`lstk` documentation](https://docs.localstack.cloud/aws/developer-tools/running-localstack/lstk/).

## Getting Your LocalStack Auth Token
***
LocalStack replaced its older API keys and CI keys with [auth tokens](https://blog.localstack.cloud/completing-the-transition-to-auth-tokens/). Sign in to LocalStack and copy your token from the [Auth Tokens page](https://app.localstack.cloud/workspace/auth-token).

## Setting the Auth Token
***
LocalStack reads the token from the `LOCALSTACK_AUTH_TOKEN` environment variable. Set it in the terminal you will use to start LocalStack.

### **For macOS/Linux:**

<VerifiedTag value="Verified" />

```bash
export LOCALSTACK_AUTH_TOKEN="<YOUR_AUTH_TOKEN>"
```

### **For Windows (PowerShell):**

<VerifiedTag value="Verified" />

```powershell
$env:LOCALSTACK_AUTH_TOKEN="<YOUR_AUTH_TOKEN>"
```
## Running LocalStack Test Cases on Your Local Machine
***

This walkthrough uses LocalStack's [image resizer sample](https://github.com/localstack-samples/sample-serverless-image-resizer-s3-lambda). A small web page asks a Lambda function for an S3 pre-signed URL, you upload an image, and an S3 notification starts a Python Lambda that resizes it.

Besides Docker and `lstk`, the sample needs the AWS CLI, Python 3.11, `make` and `jq`.

**Step 1:** Clone the sample and install its Python packages.

```bash
git clone https://github.com/localstack-samples/sample-serverless-image-resizer-s3-lambda.git
cd sample-serverless-image-resizer-s3-lambda
make install
```

**Step 2:** Start LocalStack. The command stops with a message if `LOCALSTACK_AUTH_TOKEN` is not set.

```bash
make start
```

**Step 3:** Build the Lambda functions and create the AWS resources on LocalStack.

```bash
make deploy
```

This creates the **S3 buckets**, stores the bucket names in the parameter store, creates a topic for failed resizes, creates the Lambda functions, connects the S3 bucket to the resize function, and deploys the web page. The output ends with the function URLs of the `presign` and `list` functions.

**Step 4:** Open **https://webapp.s3-website.localhost.localstack.cloud:4566/** in your browser and paste the two function URLs into the form.

<img loading="lazy" src={require('../assets/images/localstack-integration/localstack-one.webp').default} alt="" width="1346" height="647" className="doc_img"/>

**Step 5:** Upload an image and download the resized file from the `localstack-thumbnails-app-resized` bucket.

**Step 6:** Run the integration tests.

```bash
make test
```

Next, run the same tests on HyperExecute.

## Running LocalStack Test Cases On Your HyperExecute
***

One way to run LocalStack test cases on HyperExecute is by leveraging GitHub Actions, the in-built continuous integration, and continuous delivery (CI/CD) platform provided by GitHub. To setup HyperExecute on GitHub Actions, we will create two files:

* A GitHub Action workflow located at .github/workflows/main.yml downloads the HyperExecute CLI binary and sets it up.
* A HyperExecute file named `he.yml` declares the workflow of the pipeline execution via a YAML configuration.

**Step 1:** Navigate to the root directory and click on **Add File** button. Name the file `he.yml` and add the following configuration. It runs a fork of the sample that still has the older layout, with the deploy script in `bin/`. Change `link` to your own repository when you use your own project:

<VerifiedTag value="Verified" />

```yaml
version: "0.1"
runson: linux
autosplit: true
parallelism: 2
concurrency: 2
scenarioCommandStatusOnly: true
runtime:
  language: python
  version: 3.9.16
pre:
  - pip install -r requirements-dev.txt
  - LOCALSTACK_AUTH_TOKEN=${{ .secrets.LOCALSTACK_AUTH_TOKEN }} localstack start -d
  - localstack wait -t 60
  - bin/deploy.sh
testDiscovery:
  type: raw
  mode: remote
  command: pytest --co -q tests | sed '$d'
testRunnerCommand: pytest $test
sourcePayload:
  platform: git
  link: https://github.com/macnev2013/sample-serverless-image-resizer-s3-lambda
  ref: main
  accessToken: ${{ .secrets.PAT }}
```

`${{ .secrets.PAT }}` is a GitHub access token saved as the `PAT` secret in HyperExecute. It is needed for a private repository only. For a public one, such as this sample, delete the `accessToken` line.

<img loading="lazy" src={require('../assets/images/localstack-integration/localstack-three.webp').default} alt="" width="1347" height="644" className="doc_img"/>

**Step 2:** Commit the he.yml file on your repository. Ensure that the `LOCALSTACK_AUTH_TOKEN` secret has been configured in your GitHub repository as a secret. 

**Step 3:** Navigate to the **Settings** page of the repository, and from the sidebar, click **Secrets and Variables**. Click **Actions** and click the **New Repository Secret** button to add three secrets: `HE` with your access key, `LT_USERNAME` with your username, and `LOCALSTACK_AUTH_TOKEN`. The `LOCALSTACK_AUTH_TOKEN` secret is also added in the HyperExecute portal.

<img loading="lazy" src={require('../assets/images/localstack-integration/localstack-four.webp').default} alt="" width="1347" height="644" className="doc_img"/>

**Step 4:** To create the GitHub Actions pipeline `YAML` file, navigate to the repository where your code is available. In this example, you can assume that we are adding this to the previous code sample that we demonstrated. 

**Step 5:** Under your repository name, click **Actions**. In the left sidebar, click the **New Workflow** button. Add the following `YAML` configuration to the workflow:

<VerifiedTag value="Verified" />

```yaml
name: HyperExecute
on:
  push:
    branches:
      - main
jobs:
  HE:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: |
          wget https://downloads.lambdatest.com/hyperexecute/linux/hyperexecute
          chmod +x hyperexecute
          ./hyperexecute --user ${{ secrets.LT_USERNAME }} --key ${{ secrets.HE }} --config he.yml
```

**Step 6:** Save the configuration in your GitHub Actions pipeline. Below is an example of how a test that is run on the GitHub Actions pipeline gets executed:

<img loading="lazy" src={require('../assets/images/localstack-integration/localstack-five.webp').default} alt="" width="1347" height="644" className="doc_img"/>

Below is an example of a **HyperExecute** job that was triggered through the above pipeline:

<img loading="lazy" src={require('../assets/images/localstack-integration/localstack-six.webp').default} alt="" width="1347" height="644" className="doc_img"/>

> That was all you need to know for <BrandName /> + LocalStack Integration. Increase your productivity with our integrations. If you still have any questions for us, please feel free to let us know. Our experts are always available on <span className="doc__lt" onClick={() => window.openLTChatWidget()}>**chat**</span> to help you out with any roadblock regarding our product. Happy testing!


