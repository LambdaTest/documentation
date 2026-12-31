---
id: system-and-custom-fields
title: System and Custom Fields
hide_title: true
sidebar_label: Settings (System & Custom Fields)
description: Learn about TestMu AI's system and custom Fields feature for test project organization. Explore System Fields and create Custom Fields to enhance your testing workflows.
keywords:
  - test manager
  - fields and values
  - system fields
  - custom fields
  - projects
url: https://www.testmuai.com/support/docs/system-and-custom-fields/
site_name: TestMu AI
slug: system-and-custom-fields/
canonical: https://www.testmuai.com/support/docs/system-and-custom-fields/
---


import BrandName, { BRAND_URL } from '@site/src/component/BrandName';


<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/system-and-custom-fields/"
    },
    "headline": "System and Custom Fields",
    "description": "Learn about TestMu AI's system and custom Fields feature for test project organization. Explore System Fields and create Custom Fields to enhance your testing workflows.",
    "url": "https://www.testmuai.com/support/docs/system-and-custom-fields/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Test Manager",
    "keywords": [
      "test manager",
      "fields and values",
      "system fields"
    ],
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
    "dateModified": "2026-10-14T12:00:00+05:30"
  }) }}
/>

# System and Custom Fields

Select **Settings** in the AI Test Factory sidebar to manage fields for your organization.

- Select **System Fields** to manage the built-in fields for **Test Cases** or **Test Runs**.
- Select **Custom Fields** to manage fields your team defines.

<img loading="lazy" src={require('../assets/images/test-manager/ai-test-factory/fields.jpg').default} alt="Settings navigation with System Fields and Custom Fields" className="doc_img"/>

### System Fields
Are default fields present in the Test Manager. These fields help organize and track your test cases, test runs or instances. They can be seamlessly integrated into your test management process and customized by adding values. Test Cases & Test Runs have their separate System Fields. 

- Test Cases have these pre defined fields: **Priority**, **Status**, and **Type**. 
- Test Runs can have only one System Field that is the `Status`. 

To manage these fields, navigate to the System Fields tab, where you'll see dedicated sections for both Test Case and Test Runs fields.

<img loading="lazy" src={require('../assets/images/test-manager/test-factory/system.jpg').default} alt="Priority under Settings, System Fields, Test Cases" className="doc_img"/>

These System Fields can have Custom Values which can be added by simply selecting any field and clicking on **Add Value**.

<img loading="lazy" src={require('../assets/images/test-manager/test-factory/priority.png').default} alt="Add Value on the Priority field page" className="doc_img"/>

:::tip
 Every new Status value of Test Runs will have a unique random color defined to it on creation. 
:::

Custom Status values of Test Runs also take part in deriving the status of a manual test instance from its step results. Once every step of an instance is executed, a step carrying a custom status makes that the status of the instance, and it is never resolved into **Passed**. See [How the Test Instance Status Is Derived](/support/docs/test-run-creation-and-management/#how-the-test-instance-status-is-derived).

:::warning Deleting a Status value changes recorded results
Deleting a Status value of Test Runs, or unlinking a project from it, resets every test instance holding that status to **Not Started** and leaves the steps that carried it unmarked. This runs in the background and lands shortly after the delete completes, so refresh the test run if you do not see it straight away. Renaming a value instead applies the new name wherever it is in use, on instances and on steps, and resets nothing.
:::

### Custom Fields 
Custom fields store information beyond the built-in fields. Select **Custom Fields**, then **New Field**. Open **Type** to choose String, Textarea, Number, Dropdown - Single select, Dropdown - Multi select, Boolean (Checkbox), Date, User, or URL.

The type also decides how you can filter test cases by the field. Dropdown (Single Select), Dropdown (Multi Select), and User fields can be used to include or exclude values in filters. See [Include or Exclude Values](/support/docs/manual-test-case-creation/#include-or-exclude-values).

<img loading="lazy" src={require('../assets/images/test-manager/test-factory/types.png').default} alt="Type menu in New Field showing the nine available field types" className="doc_img"/>

For either dropdown type, select **Add Value** under **Dropdown Values** to add an option.

<img loading="lazy" src={require('../assets/images/test-manager/test-factory/dropdown.png').default} alt="Add Value under Dropdown Values for a single-select field" className="doc_img"/>

Enter a **Name**. For a string field, you can also enter a **Placeholder**. Turn on **Mark as Required** or **Apply to all future projects** if needed.

<img loading="lazy" src={require('../assets/images/test-manager/test-factory/field.jpg').default} alt="New Field with Name, Placeholder and the two project and requirement switches" className="doc_img"/>

To assign the field to existing projects, select **Link Projects**, choose the projects, and select **Save changes**.

<img loading="lazy" src={require('../assets/images/test-manager/test-factory/project.png').default} alt="Link Projects button below Apply to all future projects" className="doc_img"/>

Select **Create** to finish.

