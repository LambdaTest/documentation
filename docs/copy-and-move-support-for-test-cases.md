---
id: copy-and-move-support-for-test-cases
title: Copy and Move Support for Test Cases
hide_title: true
sidebar_label: Copy and Move Test Cases
description: Learn how to efficiently copy and move test cases within TestMu AI, streamlining your testing process and enhancing organization across multiple projects.
keywords:
  - copy test cases
  - move test cases
  - copy and move test cases to different folders
url: https://www.testmuai.com/support/docs/copy-and-move-support-for-test-cases/
site_name: TestMu AI
slug: copy-and-move-support-for-test-cases/
canonical: https://www.testmuai.com/support/docs/copy-and-move-support-for-test-cases/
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
      "@id": "https://www.testmuai.com/support/docs/copy-and-move-support-for-test-cases/"
    },
    "headline": "Copy and Move Support for Test Cases",
    "description": "Learn how to efficiently copy and move test cases within TestMu AI, streamlining your testing process and enhancing organization across multiple projects.",
    "url": "https://www.testmuai.com/support/docs/copy-and-move-support-for-test-cases/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Test Manager",
    "keywords": [
      "copy test cases",
      "move test cases",
      "copy and move test cases to different folders"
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
    "dateModified": "2026-07-02T15:36:03+05:30"
  }) }}
/>

# Copy and Move Support for Test Cases

The Copy and Move feature for test cases helps streamline the organization of test cases. It allows you to easily transfer test cases between different folders or projects, making it simple to keep everything organized. This feature enhances team collaboration and ensures that test cases are always accessible where needed.

:::note
Looking to move, copy, or delete test runs instead? See [Bulk Move, Copy, and Delete Test Runs](/support/docs/test-run-bulk-actions/).
:::

:::note
A copied test case keeps its linked requirements and starts without defects.
:::

:::tip
To copy or move whole folders, with their subfolders and test cases, see [Copy and Move Folders Across Projects](/support/docs/copy-and-move-folders/).
:::

:::tip
Need the same test case in several projects without creating copies? [Share it across projects](/support/docs/share-test-cases-across-projects/) instead. A shared test case keeps its ID, is maintained in one project, and every change reaches the projects it is shared with. Moving a shared test case to another project moves its shares with it. See [how moving affects shared test cases](/support/docs/share-test-cases-across-projects/#move).
:::

**How to Copy Multiple Test Cases to other Projects & Folders**

1. In **Test cases**, select the cases you want to copy.
2. Open **More** above the list and select **Copy**.

   <img loading="lazy" src={require('../assets/images/test-manager/ai-test-factory/copy.jpg').default} alt="More menu with Copy highlighted for the selected test cases" className="doc_img"/>

:::tip
You can also use the checkbox above the list to select all test cases on the page.
:::

3. Choose the destination **Project** and **Target Folder**.

:::note
 Test Cases can be Copied/Moved between Projects.
:::


4. You also have the option to create a new folder or a sub-folder within the main folder by clicking on **Add Folder**.

<img loading="lazy" src={require('../assets/images/test-manager/test-factory/tm-copy.jpg').default} alt="Add folder icon next to Search folders in Copy Test Cases" className="doc_img"/>

5. Add the Name of the Folder to be created.

<img loading="lazy" src={require('../assets/images/mobile-app-testing/add_folder_name_bulk_action.jpeg').default} alt="Real "  className="doc_img" width="1366" height="629"/>

6. After selecting or creating the target folder, click on the **Copy** button to complete the process.

<img loading="lazy" src={require('../assets/images/mobile-app-testing/added_folder_bulk_action.jpeg').default} alt="Real "  className="doc_img" width="1366" height="629"/>

7. A notification will appear at the top right of the screen confirming the test cases have been copied. Click **View Copied Test Cases** to go directly to the new folder and verify the copied test cases.

<img loading="lazy" src={require('../assets/images/mobile-app-testing/bulk_copy_ack.jpeg').default} alt="Real "  className="doc_img" width="1366" height="629"/>

8. The test cases will now be displayed in the selected folder. In this case, we have created a subfolder named **Register** under **Services page** folder, the test cases will be reflected in that location.

<img loading="lazy" src={require('../assets/images/mobile-app-testing/bulk_copy_res.jpeg').default} alt="Real "  className="doc_img" width="1366" height="629"/>

**How to Duplicate a Single Test Case**

You can also duplicate an individual test case directly from the test case list without selecting multiple cases.

1. Hover over the test case you want to duplicate and click the three-dot menu icon on the right.

2. Select **Duplicate Test Case** from the dropdown. The test case will be copied following the same flow as bulk copy.

<img loading="lazy" src={require('../assets/images/test-manager/test-cases/duplicate-test-case.png').default} alt=" " className="doc_img"/>

**How to Move Multiple Test Cases to other Projects & Folders**

1. In **Test cases**, select the cases you want to move.
2. Open **More** above the list and select **Move**.

   <img loading="lazy" src={require('../assets/images/test-manager/ai-test-factory/move.jpg').default} alt="More menu with Move highlighted for the selected test cases" className="doc_img"/>

3. Choose the destination **Project** and **Target Folder**.
4. Select **Move**.

<img loading="lazy" src={require('../assets/images/test-manager/test-factory/tm-target.jpg').default} alt="Move Test Cases with the destination project and Target Folder search" className="doc_img"/>

5. A notification will appear at the top right confirming the test cases have been moved. Click on **View Moved Test Cases** to navigate to the new folder.

<img loading="lazy" src={require('../assets/images/mobile-app-testing/bulk_move_ack.jpeg').default} alt="Real "  className="doc_img" width="1600" height="724"/>
