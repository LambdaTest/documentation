# Job Artifacts

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Artifacts are files generated during test execution, including reports and logs. You can refer to these files for obtaining consolidated information about the executed test cases, and can seamlessly interact with artifacts through the HyperExecute UI.

Following the completion of a Job, these artifacts are automatically stored in the **artifacts folder**, distinguishing previous files into **old-artifacts** on subsequent runs while retaining the recent files in artifacts.

**On-premise deployments**
On-prem, open artifacts from your organization's own HyperExecute dashboard, not the public dashboard link in the steps below. Keep `--onprem-host` in any CLI command that downloads artifacts. See the [On-Premise User Guide](/support/docs/hyperexecute-on-premise-user-guide/#step-8-review-results-and-rerun-failures).

## Steps to Generate and Download Artifacts
Follow the below mentioned steps to generate the Artifacts for your desired framework:

**Step 1:** Go to the HyperExecute YAML file

**Step 2:** Add the below mentioned parameters in the YAML file to generate the Artifacts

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

- If you are generating multiple artifacts, then it is recommended to use this parameter, [`mergeArtifacts`](/support/docs/deep-dive-into-hyperexecute-yaml/#mergeartifacts) in your YAML, as it will zip all your Artifacts files while downloading from the dashboard.

- You can replace the Artifacts folder name value with any of the Matrix parameters value.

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

**Step 3:** Now trigger your job and go to the [HyperExecute](https://www.testmuai.com/login/?redirectTo=https://hyperexecute.lambdatest.com/hyperexecute/jobs) dashboard.

**Step 4:** Click on any of the artifacts generated. You can also download the artifacts from the dashboard

Here is the sample artifact generated.

Running HyperExecute from GitLab? Keep the CLI console log as a [GitLab job artifact](https://www.testmuai.com/blog/gitlab-artifacts/) with `when: always`.
