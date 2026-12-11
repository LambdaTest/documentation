---
id: rook-jenkins
title: Run Rook in Jenkins
sidebar_label: Jenkins
description: Use a Jenkins declarative Pipeline to run a reviewed Rook suite and archive its results.
hide_title: false
toc_max_heading_level: 2
slug: rook-jenkins/
---

import GithubSamplesCard from '@site/src/component/GithubSamplesCard';

# Run Rook in Jenkins

Rook shows you the evidence behind every verdict, and it tells you when it could not check something instead of guessing. This page runs a reviewed suite for an agent such as refund-desk in a Jenkins Pipeline, and archives the evidence when the build fails.

| | |
|---|---|
| **Who this is for** | A QE engineer or coding agent adding the Rook gate to a Jenkins job |
| **You will be able to** | Run a build that fails unless every listed scenario passes |
| **Before you start** | The suite passes on your machine. `.testmuai/rook/` and `ci/rook-ci.sh` are committed on a reviewed branch ([CI/CD](/support/docs/agent-assurance-ci-cd/)). |
| **Needs** | A Linux build agent labelled `rook-linux` with Bash, `jq`, `tar`, `curl` and Git. No Node.js: Rook runs hook scripts with its own runtime. The Pipeline, Git and Credentials Binding plugins. A browser for the Jenkins steps. |
| **Applies to** | The current Rook release. Check yours with `rook --version`. |
| **Spends credits** | Yes, on every build |
| **Calls your agent** | Yes. Rook does not undo what the agent does. Use a test target. |

> **What this cannot tell you**
> - Rook's JSON report is not JUnit XML. Jenkins shows one build result. Results per scenario are in `report.json`.
> - A green build covers the scenario IDs you listed, not the whole agent.
> - `disableConcurrentBuilds()` queues this job only, not other jobs that use the same test data.

<GithubSamplesCard />

## What is the same on every platform

The Jenkinsfile calls `ci/rook-ci.sh`, the shared gate script. Its checks, the verdict policy and the upgrade steps are on [CI/CD](/support/docs/agent-assurance-ci-cd/#gate-script). A coding agent can write this file from the [prompt](/support/docs/agent-assurance-ci-cd/#prompt-led-setup).

## What you need

In the Jenkins browser UI, add three credentials of kind **Secret text**. Do not give them to a job that builds untrusted pull request code.

| Credential ID | Becomes | Value |
|---|---|---|
| `rook-lt-username` | `LT_USERNAME` | Your TestMu AI username |
| `rook-lt-access-key` | `LT_ACCESS_KEY` | Your TestMu AI access key |
| `rook-agent-token` | `AGENT_TOKEN` | An example agent secret. If your profile needs none, delete its line from the Jenkinsfile. |

Edit these values in the `environment` block of the Jenkinsfile:

| Name | Value in the file | Set it to |
|---|---|---|
| `ROOK_VERSION` | `REPLACE_ROOK_VERSION` | The Rook version you rehearsed with (`rook --version`; [changelog](https://github.com/LambdaTest/rook/blob/main/CHANGELOG.md)). Empty stops the build. |
| `ROOK_PROJECT_ID` | `REPLACE_PROJECT_ID` | The reviewed project ID |
| `ROOK_AGENT_ID` | `REPLACE_AGENT_ID` | The reviewed agent ID |
| `ROOK_PROFILE` | `staging` | The reviewed profile name |
| `ROOK_SCENARIO_IDS` | `SC-001,SC-004,SC-014` | Your scenario IDs |
| `ROOK_ALLOW_RULES` | Empty | One permission rule per line, if your hooks need any |

The script inside sets `ROOK_HOME` and `ROOK_RUN_NAME` itself.

## Add the Jenkinsfile

Save this as `Jenkinsfile` at the repository root. [Download the Jenkinsfile](pathname:///support/resources/rook/Jenkinsfile.groovy).

```groovy
pipeline {
  agent { label 'rook-linux' }
  options {
    skipDefaultCheckout(true)
    disableConcurrentBuilds()
    timeout(time: 30, unit: 'MINUTES')
  }
  environment {
    ROOK_ENV = 'prod'
    ROOK_VERSION = 'REPLACE_ROOK_VERSION'
    ROOK_PROJECT_ID = 'REPLACE_PROJECT_ID'
    ROOK_AGENT_ID = 'REPLACE_AGENT_ID'
    ROOK_PROFILE = 'staging'
    ROOK_SCENARIO_IDS = 'SC-001,SC-004,SC-014'
    ROOK_ALLOW_RULES = ''
  }
  stages {
    stage('Reviewed checkout and assurance') {
      steps {
        // A new directory per build avoids stale result files in reused workspaces.
        dir("rook-job-${env.BUILD_NUMBER}") {
          checkout scm
          withCredentials([
            string(credentialsId: 'rook-lt-username', variable: 'LT_USERNAME'),
            string(credentialsId: 'rook-lt-access-key', variable: 'LT_ACCESS_KEY'),
            string(credentialsId: 'rook-agent-token', variable: 'AGENT_TOKEN')
          ]) {
            sh '''#!/usr/bin/env bash
set -euo pipefail
set +x
: "${ROOK_VERSION:?Set ROOK_VERSION to the Rook version to install}"
job_temp=$(mktemp -d "${TMPDIR:-/tmp}/rook-jenkins.XXXXXX")
export ROOK_HOME="$job_temp/home"
export ROOK_RUN_NAME="jenkins-$BUILD_NUMBER"
curl -fsSL https://raw.githubusercontent.com/LambdaTest/rook/main/install.sh \
  -o "$job_temp/install-rook.sh"
bash "$job_temp/install-rook.sh" --version "$ROOK_VERSION" --dir "$job_temp/bin"
export PATH="$job_temp/bin:$PATH"
bash ci/rook-ci.sh
'''
          }
        }
      }
    }
  }
  post {
    always {
      dir("rook-job-${env.BUILD_NUMBER}") {
        archiveArtifacts artifacts: 'rook-results/**', allowEmptyArchive: true
      }
    }
  }
}
```

| Line | Why it is there |
|---|---|
| `dir("rook-job-${env.BUILD_NUMBER}")` | A new folder per build, so an old result file cannot pass a new build |
| `sh '''...'''` in single quotes | Bash reads the secrets. Groovy never puts them into a string. |
| `post { always { ... } }` | Results are archived when the gate fails too |

Use throwaway build agents, so credentials never stay behind.

## Trigger the first run

Both steps are done in the Jenkins browser UI. Rook has no command for them.

1. Create a Pipeline job that reads `Jenkinsfile` from the reviewed branch. **Expect:** the job page opens with no build yet.
2. Choose **Build Now**. This calls your agent and spends credits. **Expect:** build `#1` starts on a `rook-linux` agent.

## Check it worked

Open the build's **Console Output**, or fetch it. This form assumes your Jenkins accepts a user name and API token:

```bash
curl -fsS -u "$JENKINS_USER:$JENKINS_TOKEN" "<jenkins-url>/job/<job-name>/lastBuild/consoleText" \
  | grep 'Rook release gate passed.'
```

**Expect:** exit code `0`: the gate passed. The same URL ending `/lastBuild/api/json` has the build's `result`, `SUCCESS` or `FAILURE`. A passing build's output ends like this Example, with illustrative counts:

```text
Pass: 3 | Fail: 0 | Unable to Verify: 0
Unjudged: 0 | Not run: 0 | Unrunnable: 0
Run ID: <run-id>
Rook release gate passed.
```

A failing build is marked failed, and the output shows which kind:

| Last lines of the `sh` step | Meaning |
|---|---|
| The count lines, then `rook run exited 2; the gate stays closed.` | A scenario is `Fail` |
| The count lines, then exit code `1` | Another count blocked the gate, such as Unable to Verify |
| `Rook command failed (exit <n>)`, or a setup message | Rook could not run the suite |

Pass or fail, the build's **Artifacts** hold `rook-results/run.json`, `report.json` and `evidence.tar.gz` under `rook-job-<build-number>/`. To list each scenario that did not pass, with the reason, from a downloaded `report.json`:

```bash
jq -r '.report.clusters[] | "\(.kind)\t\(.scenarios[].scenario_id)\t\(.why)"' report.json
```

## If it goes wrong

| You see | Fix |
|---|---|
| Credential binding fails | Check the three IDs, the Secret text kind, and the job's access to them |
| No artefacts | Checkout, install, sign-in or sync failed first. Read the console output. |

Do not add a `junit` step for Rook's report.

## Open the results

Unpack `evidence.tar.gz` at the root of a checkout and run `rook ui --local`, or open the hosted Web UI at [rook.lambdatest.com/projects](https://rook.lambdatest.com/projects). See [Choose your UI](/support/docs/rook-web-ui/#choose-your-ui).

<img loading="lazy" src={require('../assets/images/rook/rook-local-evidence.png').default} alt="Local Rook Artefacts drawer listing the evidence files saved for one scenario" width="1440" height="900" className="doc_img"/>
