# Bitbucket Pipeline Integration with SmartUI

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

\n\n## Best Practices\n\n\n\n\n**Secret Management**\n\n- Never commit credentials to repository\n- Use Bitbucket Pipelines Variables for all sensitive data\n- Rotate secrets regularly\n- Use different secrets for different environments\n\n<\/TabItem>\n\n\n**Pipeline Optimization**\n\n- Use parallel steps for faster execution\n- Cache dependencies to speed up pipelines\n- Only run visual tests on relevant branches\n- Set up pipeline conditions to avoid unnecessary runs\n\n**Example:**\n```yaml\nbranches:\n  main:\n    - step:\n        name: Run Visual Tests"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 2",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "variables:\n  BUILD_NAME: \"$BITBUCKET_BRANCH-$BITBUCKET_COMMIT\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Pass variable to step",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "   variables:\n     PROJECT_TOKEN: $PROJECT_TOKEN"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Check pipeline logs for errors",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "   after-script:\n     - echo \"Checking logs...\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Run tests in parallel using parallel steps",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "   parallel:\n     - step:\n         name: Test Group 1\n     - step:\n         name: Test Group 2"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Use specific Node version",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "   image: node:18"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Clear npm cache",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "   script:\n     - npm cache clean --force\n     - npm install"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Ensure Node.js is available",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "   image: node:18"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Verify npm is available",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "   script:\n     - npm --version"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Install SmartUI CLI explicitly",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "   script:\n     - npm install -g @lambdatest/smartui-cli"
      }
    ],
    "dateModified": "2026-09-09T19:10:37+05:30"
  }) }}
/>

> Project. Enter your Project details and click on Create Project. Now click on the Create Repository button. You can either create a new repository or import your existing repository.",
          "url": "https://www.testmuai.com/support/docs/smartui-with-bitbucket/#step-1-setup-your-projects-and-repository-in-bitbucket"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Step 2: Create a New Workflow",
          "text": "Navigate to the Deployment section. Select your required template for CI/CD workflow file. For the demo we are using the Test template. Now, write your workflow YAML file. Here is the sample file for your reference. Commit this yaml file in your repository and make the required changes in your code to automatically trigger the pipeline. You can also store your LTUSERNAME, LTACCESSKEY and PROJECTTOKEN as secrets in your Bitbucket project repository.",
          "url": "https://www.testmuai.com/support/docs/smartui-with-bitbucket/#step-2-create-a-new-workflow"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Step 3: Check the output",
          "text": "After triggering the workflow, check your results in the SmartUI Dashboard",
          "url": "https://www.testmuai.com/support/docs/smartui-with-bitbucket/#step-3-check-the-output"
        }
      ]
    }
  ]) }}
/>
Bitbucket is a web-based version control repository hosting service owned by Atlassian. It is primarily designed for development teams to manage their code, collaborate on projects, and streamline their workflows.

This document will show you how to integrate Bitbucket Pipeline with SmartUI to shorten your test cycles.

## Steps to Integrate Bitbucket Pipeline with SmartUI
To integrate Bitbucket Pipeline with SmartUI, follow the below steps. You can use your own project to configure and test it. For demo purposes, we are using the sample repository.

**Sample repo**
Download or Clone the code sample from the TestMu AI GitHub repository to run the tests on the SmartUI.

 View on GitHub

### Step 1: Setup your Projects and Repository in Bitbucket
- Click on the **Create** >> **Project**.
- Enter your Project details and click on **Create Project**.

- Now click on the **Create Repository** button. You can either create a new repository or import your existing repository.

### Step 2: Create a New Workflow
- Navigate to the **Deployment** section. Select your required template for CI/CD workflow file. For the demo we are using the Test template.
- Now, write your workflow YAML file. Here is the sample file for your reference.
- Commit this yaml file in your repository and make the required changes in your code to automatically trigger the pipeline.

```yaml reference title="bitbucket-pipelines.yml"
https://github.com/amanchopra1905/smartui-ci-cd-integrations/blob/bitbucket/bitbucket-pipelines.yml
```

You can also store your *LT_USERNAME*, *LT_ACCESS_KEY* and *PROJECT_TOKEN* as secrets in your Bitbucket project repository.

### Step 3: Check the output

- After triggering the workflow, check your results in the [SmartUI Dashboard](https://www.testmuai.com/login/?redirectTo=https://smartui.lambdatest.com/projects)

## Best Practices

**Secret Management**

- Never commit credentials to repository
- Use Bitbucket Pipelines Variables for all sensitive data
- Rotate secrets regularly
- Use different secrets for different environments

**Pipeline Optimization**

- Use parallel steps for faster execution
- Cache dependencies to speed up pipelines
- Only run visual tests on relevant branches
- Set up pipeline conditions to avoid unnecessary runs

**Example:**
```yaml
branches:
  main:
    - step:
        name: Run Visual Tests
```

**Build Naming**

- Use meaningful build names that include branch/commit info
- Include commit SHA for traceability
- Use consistent naming conventions

**Example:**
```yaml
variables:
  BUILD_NAME: "$BITBUCKET_BRANCH-$BITBUCKET_COMMIT"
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

**Symptoms**: Pipeline fails with error about missing variables

**Possible Causes**:
- Variables not created in Bitbucket repository
- Variable names don't match
- Variables not accessible to pipeline

**Solutions**:
1. Verify variables exist in repository settings:
   - Go to Repository Settings → Pipelines → Repository variables
   - Check `LT_USERNAME`, `LT_ACCESS_KEY`, and `PROJECT_TOKEN` exist

2. Ensure variable names match exactly (case-sensitive)

3. Check variable scope (repository, workspace, or deployment level)

4. Verify variables are secured if needed

**Issue: PROJECT_TOKEN Not Available**

**Symptoms**: Pipeline prompts for PROJECT_TOKEN or token not found

**Possible Causes**:
- PROJECT_TOKEN not set as repository variable
- Variable not passed to step
- Variable secured incorrectly

**Solutions**:
1. Add PROJECT_TOKEN as Bitbucket Repository Variable

2. Pass variable to step:
```yaml
variables:
  PROJECT_TOKEN: $PROJECT_TOKEN
```

3. Check variable is secured if needed

4. Verify variable scope includes your branch

**Issue: Tests Run But No Results in Dashboard**

**Symptoms**: Pipeline completes but screenshots don't appear in SmartUI

**Possible Causes**:
- Incorrect PROJECT_TOKEN
- Project name mismatch
- Network issues
- Pipeline step failure

**Solutions**:
1. Verify PROJECT_TOKEN is correct:
   - Check token in SmartUI Project Settings
   - Ensure token includes project ID prefix

2. Check pipeline logs for errors:
```yaml
after-script:
  - echo "Checking logs..."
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
1. Increase pipeline timeout in Bitbucket settings

2. Run tests in parallel using parallel steps:
```yaml
parallel:
  - step:
      name: Test Group 1
  - step:
      name: Test Group 2
```

3. Optimize test execution
4. Split tests across multiple pipeline steps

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
image: node:18
```

2. Clear npm cache:
```yaml
script:
  - npm cache clean --force
  - npm install
```

3. Use package-lock.json for consistent installs

4. Check for version conflicts in package.json

**Issue: SmartUI CLI Not Found**

**Symptoms**: `npx smartui` command fails with command not found"

**Possible Causes**:
- Node.js not available in image
- npm not available
- PATH issues

**Solutions**:
1. Ensure Node.js is available:
```yaml
image: node:18
```

2. Verify npm is available:
```yaml
script:
  - npm --version
```

3. Install SmartUI CLI explicitly:
```yaml
script:
  - npm install -g @lambdatest/smartui-cli
```

**Getting Help**

If you encounter issues not covered here:

- Review [Bitbucket Pipelines Documentation](https://support.atlassian.com/bitbucket-cloud/docs/get-started-with-bitbucket-pipelines/)
- Check [SmartUI CLI Documentation](/support/docs/smartui-cli) for CLI-specific issues
- Visit [TestMu AI Support](https://www.testmuai.com/support/docs/) for additional resources
- Contact support at support@testmuai.com or use [24/7 Chat Support](https://www.testmuai.com/support/docs/)

## Additional Resources

- [SmartUI CLI Documentation](/support/docs/smartui-cli)
- [Bitbucket Pipelines Documentation](https://support.atlassian.com/bitbucket-cloud/docs/get-started-with-bitbucket-pipelines/)
- [Project Settings](/support/docs/smartui-project-settings)
- [Running Your First Project](/support/docs/smartui-running-your-first-project)
