---
id: kaneai-database
title: Database Connection in KaneAI
hide_title: true
sidebar_label: Database
description: Guide for usage of Database connection in KaneAI
keywords:
  - database
  - sql
  - nosql
  - gcp spanner
url: https://www.testmuai.com/support/docs/kaneai-database/
site_name: TestMu AI
slug: kaneai-database/
canonical: https://www.testmuai.com/support/docs/kaneai-database/
---

import CodeBlock from '@theme/CodeBlock';
import {YOUR_LAMBDATEST_USERNAME, YOUR_LAMBDATEST_ACCESS_KEY} from "@site/src/component/keys";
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
      "@id": "https://www.testmuai.com/support/docs/kaneai-database/"
    },
    "headline": "Database Connection in KaneAI",
    "description": "Guide for usage of Database connection in KaneAI",
    "url": "https://www.testmuai.com/support/docs/kaneai-database/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "KaneAI",
    "keywords": [
      "database",
      "sql",
      "nosql"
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
    "dateModified": "2026-12-17T20:30:00+05:30"
  }) }}
/>

# Database Connection in KaneAI

Managing test data in isolation or manually updating it across different test cases can lead to inconsistencies, increased maintenance efforts, and slower test execution. Integrating database connections within KaneAI allows teams to access and manipulate real-time data directly during test creation and execution. This capability ensures that tests are always aligned with the latest data, reducing manual data management, improving test accuracy, and enabling more efficient and scalable test automation workflows.

:::note
This document provides a step-by-step process to connect databases within the KaneAI platform. It covers the creation of a new connection, selecting database types, entering necessary details, and performing operations like queries and assertions. The guide ensures a smooth setup and usage experience for users looking to integrate their databases seamlessly with KaneAI.
:::

## Creating a database connection

To begin, you need to access the [database connections](https://www.testmuai.com/login/?redirectTo=https://kaneai.lambdatest.com/databases "database connections") page within KaneAI and initiate the creation of a new connection by clicking on **Create New Connection**.

<img loading="lazy" src={require('../assets/images/kane-ai/features/create_database.png').default} alt="create-database" className="doc_img"/>


### Add connection details

Select the connection type as either TCP/IP or over SSH. Enter the database name and choose from available database types, including MySQL, PostgreSQL, MSSQL, Oracle, Mongo DB, and GCP Spanner.

Provide a description and input your host name, port, username, and other relevant details. You can enter the password using an **organisation-level secret** or directly entering the password. For PostgreSQL, ensure you select the database name.

<img loading="lazy" src={require('../assets/images/kane-ai/features/create_database_list.png').default} alt="create-database-list" className="doc_img"/>

**Special Connection Types (GCP Spanner):**
Unlike traditional databases, GCP Spanner does not use standard hostnames, ports, usernames, or passwords. To connect to a Spanner instance, you will instead need to provide:
*   **Instance ID** (The Spanner instance name)
*   **Database ID** (The database name within the instance)
*   **Credentials JSON** (The service account credentials file used for authentication)

<img loading="lazy" src={require('../assets/images/kane-ai/features/create_database_gcp_spanner.png').default} alt="create-database-list" className="doc_img"/>

:::tip
KaneAI supports SQL, NoSQL, and Cloud-native (GCP Spanner) database connections.
:::



### Connecting local databases

For local or private databases, select a tunnel if your tunnel is active. The tunnel can be activated easily by following the details available [here](/support/docs/kane-ai-geolocation-tunnel-proxy/#tunnel-support). Test the connection and create it to see the sample database added.

*Note: GCP Spanner does not support SSH tunneling since it utilizes Google Cloud's native built-in security and networking.*

Following flag will be additionally required for database connections: `--expose database_type:host:port`. 

So, your command will look like:

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
<CodeBlock className="language-bash">
{`./LT --user ${YOUR_LAMBDATEST_USERNAME()} --key ${YOUR_LAMBDATEST_ACCESS_KEY()} --expose mysql:0.0.0.0:3306 --verbose --env ht-prod`}
</CodeBlock>
</div>


## Using Database queries within KaneAI session

Navigate within your KaneAI session. Use the slash command to add a database query. All connected databases will be visible, allowing you to view the schema or directly enter a query. For instances like GCP Spanner, the schema discovery will automatically show all user-created tables and column data types for the configured database.

<img loading="lazy" src={require('../assets/images/kane-ai/features/database-slash-command.jpg').default} alt="create-database" className="doc_img"/>

To perform a query, you can select any connected database and input your query to execute. You can leverage variables or parameters as well within the query to make your tests even more robust.

:::tip Safe Queries Only
For safety and data integrity, KaneAI only allows `SELECT`, `INSERT`, and `UPDATE` operations. Altering or destructive queries such as `ALTER`, `CREATE`, `DELETE`, or `DROP` commands are not supported and will return an error.
:::

<img loading="lazy" src={require('../assets/images/kane-ai/features/database-modal.jpg').default} alt="create-database" className="doc_img"/>

:::info Spanner Row Limit
For **GCP Spanner** queries, a **100-row limit** is enforced on all `SELECT` queries to ensure fast performance and prevent excessive data transfer. It is recommended to use `WHERE` clauses to filter your data.
:::

Once you Run or Add query, your query will be recorded as a test step within KaneAI, and a JSON variable containing the table response will be generated if the query is successful. This JSON variable can be used to perform various assertions on the data. You can continue adding multiple database queries and validate responses easily.

## Video explanation

<iframe src="https://app.trupeer.ai/embed?slug=sMHMyK6dl" width="640" height="360" frameborder="0" allowfullscreen="true"></iframe>

## Database groups

:::note Availability
Database groups are available only for organizations that have the feature enabled. To request access, reach out to [support@testmuai.com](mailto:support@testmuai.com).
:::

A database group lets you run the same tests against different databases without changing your queries. A group lists the connections to replace and the connection that replaces each one. When you pick the group for a test run, only those connections change. Every other query runs on the connection it was written with.

### Create a database group

Go to the **Database Connections** page and open the **Database groups** tab. If you haven't created a group yet, the tab shows how a group swaps connections. Click **Create database group** to start.

<img loading="lazy" src={require('../assets/images/kane-ai/features/database-groups/kaneai-database-groups-empty-state.webp').default} alt="Database groups tab with no groups yet, showing how a query written with one connection runs on another connection when a group is picked, and the Create database group button" className="doc_img"/>

In the **Create database group** panel, enter the group's details.

1. Enter a **Name**. This name is shown in the **Database group** list when you start a test run.
2. Under **Connections to swap**, pick the connection to **Replace** and the connection to run its queries **With**.
3. To swap more connections, click **Add connection** and repeat the previous step.
4. Click **Create group**.

<img loading="lazy" src={require('../assets/images/kane-ai/features/database-groups/kaneai-create-database-group-panel.webp').default} alt="Create database group panel with the name Database group 1 and one connection swap, where division-a-human is replaced with division-b-mouse" className="doc_img"/>

To change a group later, open it from the list. The same panel opens as **Edit database group**; make your changes and click **Save changes**.

The group now appears in the **Database groups** tab, with the connections it replaces.

<img loading="lazy" src={require('../assets/images/kane-ai/features/database-groups/kaneai-database-groups-list.webp').default} alt="Database groups tab listing Database group 1, which replaces one connection" className="doc_img"/>

### Run a test run with a database group

1. Open the test run in Test Manager and click **Run on HyperExecute**.

    <img loading="lazy" src={require('../assets/images/kane-ai/features/database-groups/kaneai-test-run-run-on-hyperexecute.webp').default} alt="Test run page in Test Manager with the Run on HyperExecute button" className="doc_img"/>

2. In the **Run with HyperExecute** panel, click **Advanced Configurations**.

    <img loading="lazy" src={require('../assets/images/kane-ai/features/database-groups/kaneai-run-with-hyperexecute-advanced-configurations.webp').default} alt="Run with HyperExecute panel with the Advanced Configurations button under Set Advanced Configurations" className="doc_img"/>

3. Open the **Database Groups** tab. This tab appears only when database groups are enabled for your organization.
4. In the **Database group** list, pick the group you created. **None** runs every query on the connection it was written with.

    <img loading="lazy" src={require('../assets/images/kane-ai/features/database-groups/kaneai-advanced-configurations-database-group-list.webp').default} alt="Database Groups tab in Advanced Configurations with the Database group list open, showing None and Database group 1" className="doc_img"/>

5. Check which connections change. For each connection in your tests, the table shows the connection its queries run on.

    <img loading="lazy" src={require('../assets/images/kane-ai/features/database-groups/kaneai-database-group-connection-swap-preview.webp').default} alt="Database group 1 selected, with a table showing that queries on division-a-human run on division-b-mouse" className="doc_img"/>

6. Click **Execute** to start the test run.

Have any feedback or request? Reach out to us via [support@testmuai.com](mailto:support@testmuai.com) and we would be happy to hear from you.
