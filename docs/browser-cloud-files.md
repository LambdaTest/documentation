---
id: browser-cloud-files
title: Files - TestMu AI Browser Cloud
hide_title: true
sidebar_label: Upload and Download Files
description: Upload, download, and manage files within cloud browser sessions in TestMu AI Browser Cloud.
keywords:
  - browser cloud files
  - file upload cloud browser
  - file download cloud browser
  - file transfer automation
  - browser file service
url: https://www.testmuai.com/support/docs/browser-cloud-files/
site_name: TestMu AI
slug: browser-cloud-files/
canonical: https://www.testmuai.com/support/docs/browser-cloud-files/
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
      "@id": "https://www.testmuai.com/support/docs/browser-cloud-files/"
    },
    "headline": "Files - TestMu AI Browser Cloud",
    "description": "Upload, download, and manage files within cloud browser sessions in TestMu AI Browser Cloud.",
    "url": "https://www.testmuai.com/support/docs/browser-cloud-files/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Browser Cloud",
    "keywords": [
      "browser cloud files",
      "file upload cloud browser",
      "file download cloud browser"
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
        "name": "Upload a File to the Cloud Browser",
        "codeSampleType": "code snippet",
        "programmingLanguage": "TypeScript",
        "text": "const fileBuffer = fs.readFileSync('document.pdf');\nawait client.files.uploadToSession(session.id, fileBuffer, 'document.pdf');"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Download a File from the Cloud Browser",
        "codeSampleType": "code snippet",
        "programmingLanguage": "TypeScript",
        "text": "const result = await client.files.downloadFromSession(\n    session.id,\n    'https://example.com/report.csv'\n);\nfs.writeFileSync('report.csv', result);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "All file operations are also available under client.sessions.files",
        "codeSampleType": "code snippet",
        "programmingLanguage": "TypeScript",
        "text": "await client.sessions.files.upload(session.id, buffer, 'file.txt');\n\nconst files = await client.sessions.files.list(session.id);\n\nconst data = await client.sessions.files.download(session.id, '/path/to/file');\n\nconst archive = await client.sessions.files.downloadArchive(session.id);\n\nawait client.sessions.files.delete(session.id, '/path/to/file');\n\nawait client.sessions.files.deleteAll(session.id);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "File Info",
        "codeSampleType": "code snippet",
        "programmingLanguage": "TypeScript",
        "text": "interface FileInfo {\n    path: string;\n    name: string;\n    size: number;\n    createdAt: string;\n    mimeType?: string;\n}"
      }
    ],
    "dateModified": "2026-03-26T15:05:31+05:30"
  }) }}
/>

# Upload and Download Files

Transfer files between your local machine and [cloud browser sessions](/support/docs/browser-cloud-sessions-overview/). Handle document uploads, file exports, and downloads without external storage services.


## Why You Need This

Your agent is filling out a government form that requires a document upload. The
form is running in a cloud browser, but the document is on your local machine.
Or your agent triggers a CSV download inside the cloud browser - a report, an
export, a receipt - and you need that file locally. If the site itself runs on your machine, connect it with a [Browser Cloud tunnel](/support/docs/browser-cloud-tunnel/).

The File Service bridges the gap. It transfers files between your local machine
and a remote cloud browser on <BrandName /> [Browser Cloud](https://www.testmuai.com/browser-cloud/) - without needing
external storage services like S3 or GCS. Files are sent directly through the
browser's page context using Base64 encoding.


## Upload a File to the Cloud Browser

<VerifiedTag value="Verified" />

```typescript
const fileBuffer = fs.readFileSync('document.pdf');
await client.files.uploadToSession(session.id, fileBuffer, 'document.pdf');
```

**How it works:** The buffer is Base64-encoded, sent to the cloud browser via
`page.evaluate()`, decoded in the browser, and set on the file input element. The code above assumes that the [Browser Cloud SDK is set up](/support/docs/browser-cloud-sdk-setup/).


## Download a File from the Cloud Browser

**By URL:**

<VerifiedTag value="Verified" />

```typescript
const result = await client.files.downloadFromSession(
    session.id,
    'https://example.com/report.csv'
);
fs.writeFileSync('report.csv', result);
```

**How it works:** The cloud browser fetches the URL, reads the response with
`FileReader`, converts to Base64, and returns the data back to Node.js. To save the page itself instead of a file, use the [screenshot and PDF quick actions](/support/docs/browser-cloud-quick-actions/).

For files triggered by button clicks (not direct URLs), the service uses [CDP](https://www.testmuai.com/blog/chrome-devtools-protocol/)'s
`Fetch.enable` to intercept the download.


## Session-Scoped File API

All file operations are also available under `client.sessions.files`:

<VerifiedTag value="Verified" />

```typescript
await client.sessions.files.upload(session.id, buffer, 'file.txt');

const files = await client.sessions.files.list(session.id);

const data = await client.sessions.files.download(session.id, '/path/to/file');

const archive = await client.sessions.files.downloadArchive(session.id);

await client.sessions.files.delete(session.id, '/path/to/file');

await client.sessions.files.deleteAll(session.id);
```


## File Info

<VerifiedTag value="Verified" />

```typescript
interface FileInfo {
    path: string;
    name: string;
    size: number;
    createdAt: string;
    mimeType?: string;
}
```

Files are stored locally in a `.files/` directory organized by session ID. The [session lifecycle](/support/docs/browser-cloud-session-lifecycle/) explains when a session starts and ends. To keep cookies and logins between sessions, use [browser profiles](/support/docs/browser-cloud-profiles/).

If a transfer fails, inspect the run with the [Browser Cloud debugging tools](/support/docs/browser-cloud-debugging/). For the client methods, see the [API reference](/support/docs/browser-cloud-api-reference/).




