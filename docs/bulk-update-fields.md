---
id: update-fields
title: Bulk Update Fields
hide_title: true
sidebar_label: Bulk Update Test Case Fields
description: Learn how to Bulk update system & custom fields.
keywords:
  - bulk action
  - bulk update
  - bulk update fields
url: https://www.testmuai.com/support/docs/bulk-update-fields/
site_name: TestMu AI
slug: bulk-update-fields/
canonical: https://www.testmuai.com/support/docs/bulk-update-fields/
---


import BrandName, { BRAND_URL } from '@site/src/component/BrandName';


# Bulk Update System & Custom Fields

You can give several test cases the same priority, status, automation status, type, or custom field value in one update. Before you begin, open the project that contains the test cases in AI Test Factory.

## Steps to Bulk Update Fields

1. In the sidebar, under **Test Manager**, select **Test cases**.
2. Select the checkbox next to each test case you want to change. The toolbar shows how many cases you selected.
3. In the toolbar above the selected cases, open **More**.
4. Select **Update Fields...**. The **Update Fields** drawer opens.

   <img loading="lazy" src={require('../assets/images/test-manager/bulk-fields/more.png').default} alt="More menu above the selected test cases with Update Fields highlighted" className="doc_img"/>

5. Select the checkbox next to each field you want to change. You can now set its value.
6. Choose or enter the new value for each selected field. For example, set **Priority** to **High**.

   <img loading="lazy" src={require('../assets/images/test-manager/bulk-fields/priority.jpg').default} alt="Update Fields drawer with Priority selected and set to High while the other fields remain unchecked" className="doc_img"/>

7. Check that you want the same values for every selected case, then select **Update fields**. The drawer closes and you see **Test cases updated successfully**.

To verify the change, check the updated test cases in the list. For the priority example, hover over each priority icon to confirm it shows **High**.

To find other cases to update, [filter your test cases](/support/docs/manual-test-case-creation/#filter-test-cases).
