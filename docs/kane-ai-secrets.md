---
id: kane-ai-secrets
title: 'Utilizing KaneAI Secrets Feature: A Step-by-Step Guide'
hide_title: false
sidebar_label: Secrets
description: Learn how to create, update and use custom secrets from the test manager and while executing your tests using the Kane AI
keywords:
  - testmu ai automation
  - testmu ai kaneai
  - kaneai secrets
  - kaneai environment secrets
  - kaneai parameters
url: https://www.testmuai.com/support/docs/kane-ai-secrets/
site_name: TestMu AI
slug: kane-ai-secrets/
canonical: https://www.testmuai.com/support/docs/kane-ai-secrets/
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
      "@id": "https://www.testmuai.com/support/docs/kane-ai-secrets/"
    },
    "headline": "Utilizing KaneAI Secrets Feature: A Step-by-Step Guide",
    "description": "Learn how to create, update and use custom secrets from the test manager and while executing your tests using the Kane AI",
    "url": "https://www.testmuai.com/support/docs/kane-ai-secrets/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "KaneAI",
    "keywords": [
      "testmu ai automation",
      "testmu ai kaneai",
      "kaneai secrets"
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
        "name": "Format",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "use the value of {{secrets.user.email}} in the email text field"
      }
    ],
    "dateModified": "2026-11-30T12:00:00+05:30"
  }) }}
/>
KaneAI now supports the use of secret variables to enhance security and streamline functionality. This feature leverages HashiCorp Vault for secure management of sensitive information, ensuring robust protection for your data while maintaining ease of use. This guide outlines the process for creating, managing, and utilizing secret variables within KaneAI.

:::note
- In Web/App Agent, users will see list of all secrets created at user or org level for that user.
- A user role can create only user level secrets, while an admin can create user-level, org-level, or [environment](#environment-secrets) secrets.
- A user can delete their own secrets, but only an admin can delete org-level and environment secrets.
- Secret variables will be accessible in test steps, modules, and test cases.
:::

## Secret Scopes

Every secret has a scope, which decides who can use it and how you reference it in a test step.

| Scope | Who can use it | Reference |
|---|---|---|
| User | Only you | `{{secrets.user.NAME}}` |
| Organization | Everyone in your organization | `{{secrets.org.NAME}}` |
| Environment | Everyone in your organization, when a test runs in that environment | `{{secrets.env.NAME}}` |

Use an environment secret when a sensitive value, such as a password or an API token, is different in each environment. See [Environment Secrets](#environment-secrets).

## How to Create Secrets and use them in your tests?
You can create Secrets variables via:
- Test Manager
- Web/App Agent

### Create Secrets via Test Manager
**Step 1:** Navigate to the Test Manager. <br />
**Step 2:** Click on the settings icon > Secrets.<br />
**Step 3:** Click on the **Create new secret** button.<br />
**Step 4:** Provide the secret key and value, choose a **Scope**, and click on the **Create Secret** button.

<img loading="lazy" src={require('../assets/images/kane-ai/features/secrets/test-manager-secret.gif').default} alt="Creating a new secret with a key and value in KaneAI" className="doc_img"/> 

### Create Secrets via Web/App Agent
**Step 1:** Navigate to the **"Write a Step"** field where you typically write your test scenarios in plain English. <br />
**Step 2:** To switch to Secrets mode, type the forward slash / or click on the + icon. You will see a Secret pop-up option appear. <br />
**Step 3:** Provide the secret key and value and click on the **Create Secret** button.

<video class="right-side" width="100%" controls id="vid">
<source src= {require('../assets/images/kane-ai/features/secrets/kane-ai-secret.mp4').default} type="video/mp4" />
</video>

## How to use your Secrets?
Once created, you can now reference any secret variables in your test steps using **double-curly braces syntax (e.g.,`{{email}}`)**.

> To use a previously created variable in any subsequent step or test case, reference the variable using the same `{{` syntax. This will list down all existing variables for this test.

Format:

<VerifiedTag value="Verified" />

```bash
use the value of {{secrets.user.email}} in the email text field

<VerifiedTag value="Verified" />

```

<video class="right-side" width="100%" controls id="vid">
<source src= {require('../assets/images/kane-ai/features/secrets/use-secrets.mp4').default} type="video/mp4" />
</video>

## How to Update your Secrets?
**Step 1:** Navigate to the Test Manager. <br />
**Step 2:** Click on the settings icon > Secrets.<br />
**Step 3:** Click on the **pencil** icon to update that respective secret value.<br />
**Step 4:** Provide the secret value and click on the **Update secret** button.

<img loading="lazy" src= {require('../assets/images/kane-ai/features/secrets/update-secret.png').default} alt="Image"  className="doc_img"/>

## How to Delete your Secrets?
**Step 1:** Navigate to the Test Manager. <br />
**Step 2:** Click on the settings icon > Secrets.<br />
**Step 3:** Click on the **delete** icon to update that respective secret value.<br />
**Step 4:** Provide the secret value and click on the confirmation button.

<img loading="lazy" src= {require('../assets/images/kane-ai/features/secrets/delete-secret.png').default} alt="Image"  className="doc_img"/>

## Environment Secrets

An environment secret holds a separate, encrypted value for each environment, such as Dev, Stage, and Production. It works like an [environment variable](/support/docs/kane-ai-using-variables/#environment-variables), but its value is encrypted and masked everywhere.

Use environment secrets for credentials that change between environments. In the following steps, all three values change when you run the test in a different environment, and the password is never shown:

```text
Go to {{environment.url}}
Enter {{environment.username}} in the username field
Enter {{secrets.env.password}} in the password field
```

Environment secrets are available to everyone in your organization, and resolve only when a test runs in their environment.

### Create an Environment Secret

You can create an environment secret from the environment's page or from the Secrets page.

**From the environment's page:**

1. Open the [Variables page](https://www.testmuai.com/login/?redirectTo=https://kaneai.lambdatest.com/variables) and select the environment under **Environments**.
2. Click **Create new** and choose **Secret**.
3. Enter a **Name** and a **Secret value**. The **Scope** is already set to the environment you opened.
4. Click **Create secret**.

<img loading="lazy" src={require('../assets/images/kane-ai/features/secrets/environment/create-environment-secret.png').default} alt="Create new dialog on an environment's page with the type set to Secret and the scope set to that environment" className="doc_img"/>

**From the Secrets page:**

1. Open **Secrets** on the [Variables page](https://www.testmuai.com/login/?redirectTo=https://kaneai.lambdatest.com/variables) and click **Create new secret**.
2. Enter a **Key** and a **Value**.
3. In **Scope**, select an environment from the **Environments** list.
4. Click **Create secret**.

<img loading="lazy" src={require('../assets/images/kane-ai/features/secrets/environment/secret-scope-options.png').default} alt="Scope options when creating a secret: User level, Organization level, and each environment" className="doc_img"/>

To use the same secret in several environments, create it with the same name in each one and give each its own value. A test that references `{{secrets.env.password}}` then gets the value for whichever environment it runs in.

### View Environment Secrets

An environment's page lists its variables and secrets together. Use the type filter to show only variables or only secrets, or search by name. Secret values are always masked.

Environment secrets are listed only on their environment's page. The **Secrets** page lists user and organization secrets.

<img loading="lazy" src={require('../assets/images/kane-ai/features/secrets/environment/environment-variables-and-secrets.png').default} alt="An environment's page listing a variable and a masked secret together" className="doc_img"/>

### Use an Environment Secret

Reference an environment secret in a test step as `{{secrets.env.NAME}}`. Its value comes from the environment the test uses:

- **Authoring:** the environment you [select for the authoring session](/support/docs/kane-ai-using-variables/#select-an-environment-for-an-authoring-session).
- **Test runs:** the environment you choose when you [run or schedule a test run](/support/docs/kane-ai-using-variables/#how-to-use-environments-during-test-runs), from the UI or through the API.

You don't edit test steps to switch environments. The same reference resolves to the value of the environment selected for the session or run.

Environment secrets follow the same rules as environment variables. For example, the session is locked to one environment, and a step fails if the secret isn't defined in that environment. See [What changes in a session with a selected environment](/support/docs/kane-ai-using-variables/#what-changes-in-a-session-with-a-selected-environment).

### Edit or Delete an Environment Secret

To change an environment secret, open its environment's page, click the actions menu on the secret's row, and choose **Edit**.

- You can replace the value, but the current value is never shown.
- The name and scope cannot be changed. To move a secret to another environment, create it in that environment and delete the old one.
- The **Use in tests** field shows the secret's reference, which you can copy into a test step.

<img loading="lazy" src={require('../assets/images/kane-ai/features/secrets/environment/edit-environment-secret.png').default} alt="Edit secret dialog showing the locked name, a field for a new value, and the reference to use in tests" className="doc_img"/>

To remove an environment secret, choose **Delete** from the same menu.

:::note
Environment secrets are not supported when you author or replay tests locally with [Kane CLI](https://www.testmuai.com/docs/kane-cli-introduction), which does not support environments yet.
:::

## Data Masking & Anonymization

TestMu AI protects sensitive data in tests through synthetic substitution and capture-time masking.

- **AI Autofill (synthetic substitution)** - generates realistic substitute values against your real dataset structure, so production values are replaced rather than encoded. No mapping between original and substituted values is retained, removing the re-identification vector.
- **Secret variables (HashiCorp Vault)** - values marked as secret are resolved at runtime from HashiCorp Vault and are never written to action logs, session logs, screenshots (known secret values are redacted from screenshot OCR before upload), video recordings, run summaries, or reports.
- **Lambda Masking** - hides sensitive data in recorded test commands and session recordings.
- **SmartUI PII masking** - masks PII regions in visual snapshots. Masking is enforced at capture time, not applied post-hoc, so masked data is never persisted in artifacts.
