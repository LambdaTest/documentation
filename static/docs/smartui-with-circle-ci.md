# Circle CI Pipeline Integration with SmartUI

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

\n\n## Best Practices\n\n\n\n\n**Secret Management**\n\n- Never commit credentials to repository\n- Use CircleCI Environment Variables for all sensitive data\n- Mark variables as secret to hide values in logs\n- Rotate secrets regularly\n- Use different secrets for different environments\n\n<\/TabItem>\n\n\n**Pipeline Optimization**\n\n- Use parallel jobs for faster execution\n- Cache dependencies to speed up pipelines\n- Only run visual tests on relevant branches\n- Set up pipeline conditions to avoid unnecessary runs\n\n**Example:**\n```yaml\nworkflows:\n  version: 2\n  smartui_pipeline:\n    jobs:\n      - smartui_test:\n          filters:\n            branches:\n              only:\n                - main\n                - develop"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 2",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "environment:\n  BUILD_NAME: \"${CIRCLE_BRANCH}-${CIRCLE_SHA1:0:7}\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Pass variable to job",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "   environment:\n     PROJECT_TOKEN: $PROJECT_TOKEN"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Check pipeline logs for errors",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "   - run:\n       name: Check Logs\n       when: on_failure\n       command: |\n         cat /tmp/*.log || true"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Increase pipeline timeout",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "   - run:\n       name: Execute Tests\n       no_output_timeout: 60m"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Run tests in parallel using matrix",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "   jobs:\n     smartui_test:\n       matrix:\n         parameters:\n           test_group: [1, 2, 3]"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Use specific Node version",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "   docker:\n     - image: circleci/node:18"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Clear npm cache",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "   - run:\n       name: Install Dependencies\n       command: |\n         npm cache clean --force\n         npm install"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Ensure Node.js is available in Docker image",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "   docker:\n     - image: circleci/node:18"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Verify npm is available",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "   - run:\n       name: Check npm\n       command: npm --version"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Install SmartUI CLI explicitly",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "   - run:\n       name: Install SmartUI CLI\n       command: npm install -g @lambdatest/smartui-cli"
      }
    ],
    "dateModified": "2026-09-09T19:10:37+05:30"
  }) }}
/>

 Variables. Add the following variables: LT_USERNAME: Your TestMu AI username. LTACCESSKEY: Your TestMu AI access key.",
          "url": "https://www.testmuai.com/support/docs/smartui-with-circle-ci/#step-3-add-environment-variables"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Step 4: Setup your Workflow",
          "text": "Step 4: Setup your Workflow",
          "url": "https://www.testmuai.com/support/docs/smartui-with-circle-ci/#step-4-setup-your-workflow"
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "Step 5: Check the output",
          "text": "After triggering the workflow, check your results in the SmartUI Dashboard",
          "url": "https://www.testmuai.com/support/docs/smartui-with-circle-ci/#step-5-check-the-output"
        }
      ]
    }
  ]) }}
/>
CircleCI is a popular CI/CD tool known for its speed, flexibility, and seamless integration with version control systems like GitHub and Bitbucket. It is cloud-native and also offers an on-premises solution.

This guide explains how to integrate your project with the CircleCI CI/CD pipeline to trigger visual regression testing with TestMu AI SmartUI whenever changes are made to your repository.

## Steps to Integrate CircleCI Pipeline with SmartUI
To integrate CircleCI Pipeline with SmartUI, follow the below steps. You can use your own project to configure and test it. For demo purposes, we are using the sample repository.

**Sample repo**
Download or Clone the code sample from the TestMu AI GitHub repository to run the tests on the SmartUI.

 View on GitHub

### Step 1: Set Up Your Repository
Ensure your project is hosted in GitHub, or any supported repository.

### Step 2: Create a New Pipeline:

- Navigate to Pipelines in your CircleCI project.
- Select New Pipeline and connect your repository.

### Step 3: Add Environment Variables

Go to Pipeline Settings > Variables. Add the following variables:
- `LT_USERNAME`: Your TestMu AI username.
- `LT_ACCESS_KEY`: Your TestMu AI access key.

### Step 4: Setup your Workflow

```yaml title=".circleci/config.yml"
version: 2.1
jobs:
  smartui_test:
    docker:
      - image: circleci/node:16
    environment:
      LT_USERNAME: $LT_USERNAME
      LT_ACCESS_KEY: $LT_ACCESS_KEY
    steps:
      - checkout
      - run:
          name: Install Dependencies
          command: npm install @lambdatest/smartui-cli
      - run:
          name: Execute SmartUI Tests
          command: |
            npx smartui --version
            npx smartui config:create smartui-web.json
            npx smartui --config smartui-web.json exec -- mvn --quiet test -D suite=sdk-cloud.xml

workflows:
  version: 2
  smartui_pipeline:
    jobs:
      - smartui_test
```

### Step 5: Check the output

- After triggering the workflow, check your results in the [SmartUI Dashboard](https://www.testmuai.com/login/?redirectTo=https://smartui.lambdatest.com/projects)

## Best Practices

**Secret Management**

- Never commit credentials to repository
- Use CircleCI Environment Variables for all sensitive data
- Mark variables as secret to hide values in logs
- Rotate secrets regularly
- Use different secrets for different environments

**Pipeline Optimization**

- Use parallel jobs for faster execution
- Cache dependencies to speed up pipelines
- Only run visual tests on relevant branches
- Set up pipeline conditions to avoid unnecessary runs

**Example:**
```yaml
workflows:
  version: 2
  smartui_pipeline:
    jobs:
      - smartui_test:
          filters:
            branches:
              only:
                - main
                - develop
```

**Build Naming**

- Use meaningful build names that include branch/commit info
- Include commit SHA for traceability
- Use consistent naming conventions

**Example:**
```yaml
environment:
  BUILD_NAME: "${CIRCLE_BRANCH}-${CIRCLE_SHA1:0:7}"
```

**Error Handling**

- Set up proper error handling in pipelines
- Use pipeline status checks
- Configure notifications for failures
- Add retry logic for flaky tests

**Resource Management**

- Limit concurrent pipeline runs
- Clean up old builds regularly
- Monitor pipeline execution time
- Optimize test execution order

**Resource Management**

- Limit concurrent pipeline runs
- Clean up old builds regularly
- Monitor pipeline execution time
- Optimize test execution order

## Troubleshooting

**Issue: Pipeline Fails with "Variable Not Found"**

**Symptoms**: Pipeline fails with error about missing environment variables

**Possible Causes**:
- Variables not created in CircleCI project
- Variable names don't match
- Variables not accessible to job
- Variable scope issues

**Solutions**:
1. Verify variables exist in project settings:
   - Go to Project Settings → Environment Variables
   - Check `LT_USERNAME`, `LT_ACCESS_KEY`, and `PROJECT_TOKEN` exist

2. Ensure variable names match exactly (case-sensitive)

3. Check variable scope (project or context level)

4. Verify variables are not masked if you need to see them in logs

**Issue: PROJECT_TOKEN Not Available**

**Symptoms**: Pipeline prompts for PROJECT_TOKEN or token not found

**Possible Causes**:
- PROJECT_TOKEN not set as environment variable
- Variable not passed to job
- Variable masked incorrectly

**Solutions**:
1. Add PROJECT_TOKEN as CircleCI Environment Variable

2. Pass variable to job:
```yaml
environment:
  PROJECT_TOKEN: $PROJECT_TOKEN
```

3. Check variable is accessible to the job

4. Verify variable scope includes your project

**Issue: Tests Run But No Results in Dashboard**

**Symptoms**: Pipeline completes but screenshots don't appear in SmartUI

**Possible Causes**:
- Incorrect PROJECT_TOKEN
- Project name mismatch
- Network issues
- Pipeline job failure

**Solutions**:
1. Verify PROJECT_TOKEN is correct:
   - Check token in SmartUI Project Settings
   - Ensure token includes project ID prefix

2. Check pipeline logs for errors:
```yaml
- run:
    name: Check Logs
    when: on_failure
    command: |
      cat /tmp/*.log || true
```

3. Verify network connectivity in pipeline

4. Check if SmartUI CLI step completed successfully

**Issue: Pipeline Times Out**

**Symptoms**: Pipeline execution exceeds time limit

**Possible Causes**:
- Too many tests running
- Slow test execution
- Network latency
- Resource constraints

**Solutions**:
1. Increase pipeline timeout:
```yaml
- run:
    name: Execute Tests
    no_output_timeout: 60m
```

2. Run tests in parallel using matrix:
```yaml
jobs:
  smartui_test:
    matrix:
      parameters:
        test_group: [1, 2, 3]
```

3. Optimize test execution
4. Split tests across multiple pipeline jobs

**Issue: Dependencies Installation Fails**

**Symptoms**: npm install or dependency installation fails

**Possible Causes**:
- Network issues
- Package registry problems
- Version conflicts
- Node version mismatch

**Solutions**:
1. Use specific Node version:
```yaml
docker:
  - image: circleci/node:18
```

2. Clear npm cache:
```yaml
- run:
    name: Install Dependencies
    command: |
      npm cache clean --force
      npm install
```

3. Use package-lock.json for consistent installs

4. Check for version conflicts in package.json

**Issue: SmartUI CLI Not Found**

**Symptoms**: `npx smartui` command fails with command not found"

**Possible Causes**:
- Node.js not installed
- npm not available
- PATH issues

**Solutions**:
1. Ensure Node.js is available in Docker image:
```yaml
docker:
  - image: circleci/node:18
```

2. Verify npm is available:
```yaml
- run:
    name: Check npm
    command: npm --version
```

3. Install SmartUI CLI explicitly:
```yaml
- run:
    name: Install SmartUI CLI
    command: npm install -g @lambdatest/smartui-cli
```

**Getting Help**

If you encounter issues not covered here:

- Review [CircleCI Documentation](https://circleci.com/docs/)
- Check [SmartUI CLI Documentation](/support/docs/smartui-cli) for CLI-specific issues
- Visit [TestMu AI Support](https://www.testmuai.com/support/docs/) for additional resources
- Contact support at support@testmuai.com or use [24/7 Chat Support](https://www.testmuai.com/support/docs/)

## Additional Resources

- [Comprehensive Troubleshooting Guide](/support/docs/smartui-troubleshooting-guide)
- [SmartUI CLI Documentation](/support/docs/smartui-cli)
- [CircleCI Documentation](https://circleci.com/docs/)
- [Project Settings](/support/docs/smartui-project-settings)
- [Running Your First Project](/support/docs/smartui-running-your-first-project)
