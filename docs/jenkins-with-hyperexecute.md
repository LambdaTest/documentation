---
id: jenkins-with-hyperexecute
title: Jenkins Integration
hide_title: true
sidebar_label: Jenkins
description: Streamline automation with Jenkins and HyperExecute by exploring TestMu AI's comprehensive support documentation.
keywords:
  - testmu ai integrations
  - testmu ai integrations with ci/cd tools
  - ci/cd tools
  - continuous integration,continuous delivery
  - continuous integration tools
  - gitlab ci
url: https://www.testmuai.com/support/docs/jenkins-with-hyperexecute/
site_name: TestMu AI
slug: jenkins-with-hyperexecute/
canonical: https://www.testmuai.com/support/docs/jenkins-with-hyperexecute/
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
      "@id": "https://www.testmuai.com/support/docs/jenkins-with-hyperexecute/"
    },
    "headline": "Jenkins Integration",
    "description": "Streamline automation with Jenkins and HyperExecute by exploring TestMu AI's comprehensive support documentation.",
    "url": "https://www.testmuai.com/support/docs/jenkins-with-hyperexecute/",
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
        "name": "Code sample 1",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "      curl -O https://downloads.lambdatest.com/hyperexecute/darwin/hyperexecute\n      chmod u+x hyperexecute\n      ./hyperexecute --user <your_username> --key <your_access_key> --config <RELATIVE_PATH_OF_YOUR_YAML_FILE>"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 2",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "        curl -O https://downloads.lambdatest.com/hyperexecute/windows/hyperexecute.exe \n        hyperexecute.exe --user <your_username> --key <your_access_key> --config <RELATIVE_PATH_OF_YOUR_YAML_FILE>"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Sample Jenkins File",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "pipeline {\n    agent { label 'linux' }\n\n    environment {\n        // Jenkins credentials that hold your username and access key\n        LT_USERNAME = credentials('LT_USERNAME')\n        LT_ACCESS_KEY = credentials('LT_ACCESS_KEY')\n    }\n\n    stages {\n<<<<<<< stage\n        stage('Run the suite on HyperExecute') {\n||||||| base\n        # Download and Run Hyperexecute stage (optional)\n        stage('Download & Run Hyperexecute') {\n=======\n        stage('Download and run HyperExecute') {\n>>>>>>> fix\n            steps {\n<<<<<<< stage\n                withCredentials([usernamePassword(credentialsId: 'testmu-hyperexecute',\n                                                  usernameVariable: 'LT_USERNAME',\n                                                  passwordVariable: 'LT_ACCESS_KEY')]) {\n                    sh '''\n                        set -eu\n                        curl -fsSL -O https://downloads.lambdatest.com/hyperexecute/linux/hyperexecute\n                        chmod u+x hyperexecute\n                        ./hyperexecute --user \"$LT_USERNAME\" --key \"$LT_ACCESS_KEY\" --config hyperexecute.yaml\n                    '''\n                }\n||||||| base\n                # Download Hyperexecute CLI for macOS (adjust for other OS)\n                sh name: 'Download Hyperexecute CLI', script: 'wget https://downloads.lambdatest.com/hyperexecute/darwin/hyperexecute'\n                # Grant execute permission to the downloaded binary\n                sh name: 'Make Hyperexecute executable', script: 'chmod +x hyperexecute'\n                # Run Hyperexecute with user credentials and configuration file\n                sh name: 'Run Hyperexecute Tests', script: './hyperexecute --user <your_username> --key <your_access_key> --config <RELATIVE_PATH_OF_YOUR_YAML_FILE_path>\n=======\n                // HyperExecute CLI for macOS. Change the URL for another OS.\n                sh 'curl -O https://downloads.lambdatest.com/hyperexecute/darwin/hyperexecute'\n                sh 'chmod +x hyperexecute'\n                sh './hyperexecute --user \"$LT_USERNAME\" --key \"$LT_ACCESS_KEY\" --config <RELATIVE_PATH_OF_YOUR_YAML_FILE>'\n>>>>>>> fix\n            }\n        }\n    }\n}"
      }
    ],
    "dateModified": "2026-12-26T12:00:00+05:30"
  }) }}
/>

# Jenkins Integration
* * *
Jenkins is an open-source automation server that is easy to install and configure. It can also be used as a simple CI server or turned into a continuous delivery hub for any project.

You can now integrate HyperExecute with your Jenkins project to shorten your test cycles.


**How to Integrate HyperExecute with Jenkins**

To integrate HyperExecute with your Jenkins project, follow the steps listed below. 

You can use your own project to configure and test it. For demo purposes, we are using the sample repository.

:::tip Sample repo
Download or Clone the code sample from the <BrandName /> GitHub repository to run the tests on the HyperExecute.

<a href="https://github.com/LambdaTest/hyp-ci-cd-integration-sample/tree/Jenkins" className="github__anchor"><img loading="lazy" src={require('../assets/images/icons/github.png').default} alt="Image" className="doc_img"/> View on GitHub</a>
:::

1. Log Into your Jenkins account. You will be directed to your Jenkins dashboard. 

  <img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/jenkins/j1.png').default} alt="Jenkins Plugin"  className="doc_img" width="966" height="419"/>


2. Select the project you want to integrate with HyperExecute. Or else, click on **+ New Item** on the left panel to create a new project. 

  <img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/jenkins/j2.png').default} alt="Jenkins Plugin"  className="doc_img" width="966" height="419"/>

3. After opening your project, click on **Configure**.

  <img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/jenkins/j3.png').default} alt="Jenkins Plugin"  className="doc_img" width="966" height="419"/>

4. Click on **Build Steps**. 

  <img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/jenkins/j4.png').default} alt="Jenkins Plugin"  className="doc_img" width="966" height="419"/>


5. Add a new build step and select **Execute Shell** if you are running your tests on MacOS. Alternatively, select **Execute Windows** batch command if you want to run your test on Windows. 

  <img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/jenkins/j5.png').default} alt="Jenkins Plugin"  className="doc_img" width="966" height="419"/>

6. Copy and paste the following code snippet in the **Command** section of your Build Step. Click on **Save** to add your Build Step. 

  - **For MacOS**:

      <VerifiedTag value="Verified" />

      ```
      curl -O https://downloads.lambdatest.com/hyperexecute/darwin/hyperexecute
      chmod u+x hyperexecute
      ./hyperexecute --user <your_username> --key <your_access_key> --config <RELATIVE_PATH_OF_YOUR_YAML_FILE>
      ```
  - **For Windows**:

      <VerifiedTag value="Verified" />

      ```
        curl -O https://downloads.lambdatest.com/hyperexecute/windows/hyperexecute.exe 
        hyperexecute.exe --user <your_username> --key <your_access_key> --config <RELATIVE_PATH_OF_YOUR_YAML_FILE>
      ```

    **Note**: Replace the placeholder values in the code with your username and access key for HyperExecute.

    To keep the access key out of the job configuration and the build log, store it as a Jenkins credential, bind it to environment variables with the Credentials Binding plugin, and pass `$LT_USERNAME` and `$LT_ACCESS_KEY` (`%LT_USERNAME%` and `%LT_ACCESS_KEY%` in a Windows batch command) in place of the placeholder values. The [Sample Jenkins File](#sample-jenkins-file) below does the same in a Pipeline job.

    <img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/jenkins/j6.png').default} alt="Jenkins Plugin"  className="doc_img" width="966" height="419"/>

7. Build your Jenkins project by clicking on **Build Now** and wait for a few minutes.

  <img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/jenkins/j7.png').default} alt="Jenkins Plugin"  className="doc_img" width="966" height="419"/>

  After your build is successful, go to the [HyperExecute dashboard](https://www.testmuai.com/login/?redirectTo=https://hyperexecute.lambdatest.com/hyperexecute) to monitor the progress of your tests.

  <img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/jenkins/j8.png').default} alt="Jenkins Plugin"  className="doc_img" width="966" height="419"/>

  The **HyperExecute Dashboard**: 

  <img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/jenkins/j9.png').default} alt="Jenkins Plugin"  className="doc_img" width="966" height="419"/>

  Click on the job to find out more details about your tests. 

  <img loading="lazy" src={require('../assets/images/hyperexecute/integration/ci-cd/jenkins/j10.png').default} alt="Jenkins Plugin"  className="doc_img" width="966" height="419"/>

* * *
You have successfully integrated your Jenkins project with HyperExecute. 

## Sample Jenkins File

Add your username and access key to Jenkins as a **Username with password** credential with the ID `testmu-hyperexecute`, then use this Jenkinsfile on an agent labelled `linux`. The key stays in the Jenkins credentials store and is masked in the build log. Change `hyperexecute.yaml` to the path of your own YAML file.

```bash
pipeline {
    agent { label 'linux' }

    environment {
        // Jenkins credentials that hold your username and access key
        LT_USERNAME = credentials('LT_USERNAME')
        LT_ACCESS_KEY = credentials('LT_ACCESS_KEY')
    }

    stages {
        stage('Run the suite on HyperExecute') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'testmu-hyperexecute',
                                                  usernameVariable: 'LT_USERNAME',
                                                  passwordVariable: 'LT_ACCESS_KEY')]) {
                    sh '''
                        set -eu
                        curl -fsSL -O https://downloads.lambdatest.com/hyperexecute/linux/hyperexecute
                        chmod u+x hyperexecute
                        ./hyperexecute --user "$LT_USERNAME" --key "$LT_ACCESS_KEY" --config hyperexecute.yaml
                    '''
                }
            }
        }
    }
}
```

