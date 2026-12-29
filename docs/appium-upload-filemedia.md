---
id: appium-upload-media
title: "Upload Files and Media to Real Devices (Appium)"
hide_title: true
sidebar_label: Upload Files and Media
description: Seamlessly upload media and files on Real Devices during app and browser automation to enhance your testing scenarios and ensure comprehensive validation of your application's functionalities.
keywords:
  - files upload
  - app test automation
  - browser test automation
  - media upload
  - upload automate
  - framework on testmu ai
  - app testing appium
  - app testing
  - browser testing
  - real devices
url: https://www.testmuai.com/support/docs/uploadMedia/
site_name: TestMu AI
slug: upload-media/
canonical: https://www.testmuai.com/support/docs/upload-media/
---

import CodeBlock from '@theme/CodeBlock';
import {YOUR_LAMBDATEST_USERNAME, YOUR_LAMBDATEST_ACCESS_KEY} from "@site/src/component/keys";

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import RealDeviceTag from '../src/component/realDevice';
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
      "@id": "https://www.testmuai.com/support/docs/uploadMedia/"
    },
    "headline": "Upload Files and Media to Real Devices (Appium)",
    "description": "Seamlessly upload media and files on Real Devices during app and browser automation to enhance your testing scenarios and ensure comprehensive validation of your application's functionalities.",
    "url": "https://www.testmuai.com/support/docs/uploadMedia/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "App Automation",
    "keywords": [
      "files upload",
      "app test automation",
      "browser test automation"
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
        "name": "Below is a sample response demonstrating the return of the media_url parameter value",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "{\n    \"media_url\": \"lt://MEDIAb48ab11c599944ee9dcd26b3e2978d3c\",\n    \"name\": \"sample.csv\",\n    \"status\": \"success\",\n    \"custom_id\": \"Sample\"\n}"
      }
    ],
    "dateModified": "2026-09-09T19:10:37+05:30"
  }) }}
/>

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Upload File and Media feature in App & Browser Automation",
      "description": "This section provides a comprehensive guide on leveraging this feature within automation tests. The steps are identical for app automation and browser (web) automation on real devices. It comprises two fundamental steps: Uploading the files and obtaining the media_url. Using media_url into your tests using uploadMedia capability.",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Step 1 : Uploading the files on TestMu AI Cloud",
<<<<<<< HEAD
          "text": "You can use the following curl command to upload any file media and non-media from your system to the TestMu AI cloud. {curl --user \"${YOURLAMBDATESTUSERNAME()}:${YOURLAMBDATESTACCESSKEY()}\" -X POST \"https://api.lambdatest.com/mfs/v1.0/media/upload\" -F \"media_file=@/Users/macuser/Downloads/image.jpeg\" -F \"type=image\" -F \"custom_id=SampleImage\" } Request Parameters media_file: This parameter denotes the media file to be uploaded from your local. type: This parameter denotes file type out of image,video and doc. custom_id: This parameter specifies a custom identifier for the media file. Below is a sample response demonstrating the return of the media_url parameter value: You can also utilize TestMu AI's user-friendly UI to upload the files on TestMu AI cloud and get the media_url using the upload button located at the top of the automation dashboard.",
=======
          "text": "You can use the following curl command to upload any file media and non-media from your system to the TestMu AI cloud. {curl --user \"${YOURLAMBDATESTUSERNAME()}:${YOURLAMBDATESTACCESSKEY()}\" -X POST \"https://api.lambdatest.com/mfs/v1.0/media/upload\" -F \"media_file=@\"/Users/macuser/Downloads/image.jpeg\"\" -F \"type=image\" -F \"custom_id=SampleImage\" } Request Parameters media_file: This parameter denotes the media file to be uploaded from your local. type: This parameter denotes file type out of image,video and doc. custom_id: This parameter specifies a custom identifier for the media file. Below is a sample response demonstrating the return of the media_url parameter value: You can also utilize TestMu AI's user-friendly UI to upload the files on TestMu AI cloud and get the media_url using the upload button located at the top of the automation dashboard.",
>>>>>>> origin/testmuCom
          "url": "https://www.testmuai.com/support/docs/uploadMedia/#step-1--uploading-the-files-on-testmu-ai-cloud"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Step 2 : Setting Capability in Your Test Script",
          "text": "Once the files are uploaded to TestMu AI's cloud, seamlessly integrate files into your automation tests via the capability. Set the uploadMedia capability to the mediaurl** parameter returned in the API response. {`DesiredCapabilities desiredCapabilities = new DesiredCapabilities(); desiredCapabilities.setCapability(\"uploadMedia\", Arrays.asList(\"lt://MEDIAfcdb39b9602d474f825d6002416a3969\", \"lt://MEDIA8d13e569b3e140c18e82b066022518bd\"));`} {`DesiredCapabilities desiredCapabilities = new DesiredCapabilities(); desiredCapabilities.setCapability(\"uploadMedia\", new String[]{\"lt://MEDIAfcdb39b9602d474f825d6002416a3969\", \"lt://MEDIA8d13e569b3e140c18e82b066022518bd\"});`} {`desired_capabilities = { \"uploadMedia\": [\"lt://MEDIAf446d4170cd946aa9ec307d10cb679b9\", \"lt://MEDIA8d13e569b3e140c18e82b066022518bd\"] }`} Each automation session permits a maximum of five file uploads. The uploadMedia capability is set the same way for app and browser (web) automation. In manual testing, the iOS app needs to be installed first to upload non-media files. For non-media files, make sure your iOS app's Info.plist file includes the UIFileSharingEnabled and LSSupportsOpeningDocumentsInPlace keys set to true. This configuration is necessary to enable your app's folder accessibility within the Files app. iOS documents uploaded in a browser session appear under Chrome in the Files app, even when testing in Safari. This is by design, as only Chrome on iOS exposes a browsable file container. Pick the file via Choose File \u2192 On...",
          "url": "https://www.testmuai.com/support/docs/uploadMedia/#step-2--setting-capability-in-your-test-script"
        }
      ]
    }
  ]) }}
/>

# Uploading Files and Media on Real Devices
<RealDeviceTag value="Real Device" />
<BrandName />'s file upload feature provides a convenient way to enhance your testing scenarios by allowing you to upload various media and non-media files directly to <BrandName />'s cloud devices. In this section, we'll guide you through the process of uploading files, highlight the supported file types, and explain how to use the `uploadMedia` capability while running your test scripts. The same capability works for both **App** and **Browser** (web) automation — no separate capability to learn.

## Objectives
By the end of this topic, you will be able to:

1. Use Upload File and Media feature in Manual App testing.
2. Use Upload File and Media feature in App Automation.
3. Use Upload File and Media feature in Browser (web) Automation.

-----

## File Storage Paths on Devices

Where an uploaded file lands on the device depends on whether it is an **App** or **Browser** session. Everything else about the upload flow is identical.

| Category        | Platform | App session location                             | Browser session location                                        | File Type         |
|-----------------|----------|--------------------------------------------------|-----------------------------------------------------------------|-------------------|
| Media Files     | Android  | Default gallery app, `/sdcard/Pictures` / `/sdcard/Movies` | Downloads (reachable from the browser file picker)     | Images, Videos    |
|                 | iOS      | Camera Roll, `/private/var/mobile/Media/DCIM/`   | Photo Library (reachable from the native *Photo Library* picker) | Images, Videos    |
| Non-Media Files | Android  | Default Downloads folder of the device           | Downloads (reachable from the browser file picker)              | Files             |
|                 | iOS      | App’s directory: Files app → On My iPhone → Your app's directory | Files app → On My iPhone → **Chrome** (even in Safari) | Files             |

### Supported File Types

<BrandName /> supports various file types for upload, ensuring flexibility in your testing scenarios. Below are the supported file types:

- **Images**: JPG, JPEG, PNG, GIF, BMP (Maximum size: 10 MB)
- **Videos**: MP4  (Maximum size: 50 MB)
- **Files**: XLS, XLSX, DOC, DOCX, PDF, CSV, TXT, CRT, CER, GED, GPX, XML, PBIX, ZIP, JSON (Maximum size: 15 MB)

## Upload File and Media feature in App & Browser Automation

This section provides a comprehensive guide on leveraging this feature within automation tests. The steps are identical for **app automation** and **browser (web) automation** on real devices. It comprises two fundamental steps:

- Uploading the files and obtaining the `media_url`.
- Using `media_url` into your tests using `uploadMedia` capability.

### Step 1 : Uploading the files on TestMu AI Cloud

#### Using REST API

You can use the following curl command to upload any file `media` and `non-media` from your system to the <BrandName /> cloud.

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
<CodeBlock className="language-bash">
{`curl --user "${YOUR_LAMBDATEST_USERNAME()}:${YOUR_LAMBDATEST_ACCESS_KEY()}" -X POST "https://api.lambdatest.com/mfs/v1.0/media/upload" -F "media_file=@/Users/macuser/Downloads/image.jpeg" -F "type=image" -F "custom_id=SampleImage"`
}
</CodeBlock>
</div>

**Request Parameters**
- `media_file`: This parameter denotes the media file to be uploaded from your local.
- `type`: This parameter denotes file type out of image,video and doc. 
- `custom_id`: This parameter specifies a custom identifier for the media file.

Below is a sample response demonstrating the return of the `media_url` parameter value:

<VerifiedTag value="Verified" />

```bash
{
    "media_url": "lt://MEDIAb48ab11c599944ee9dcd26b3e2978d3c",
    "name": "image.jpeg",
    "status": "success",
    "custom_id": "SampleImage"
}
```
#### Using App Automation Interface

You can also utilize <BrandName />'s user-friendly UI to upload the files on TestMu AI cloud and get the `media_url` using the upload button located at the top of the automation dashboard.

----

### Step 2 : Setting Capability in Your Test Script

Once the files are uploaded to <BrandName />'s cloud, seamlessly integrate files into your automation tests via the capability. Set the **uploadMedia** capability to the **media_url** parameter returned in the API response.

<Tabs className="docs__val">
  <TabItem value="Java" label="Java">

    <VerifiedTag value="Verified" />

    <div className="lambdatest__codeblock">
      <CodeBlock className="language-java">
        {`DesiredCapabilities desiredCapabilities = new DesiredCapabilities();
desiredCapabilities.setCapability("uploadMedia", Arrays.asList("lt://MEDIAfcdb39b9602d474f825d6002416a3969", "lt://MEDIA8d13e569b3e140c18e82b066022518bd"));`}
      </CodeBlock>
    </div>
  </TabItem>

  <TabItem value="JavaScript" label="Java">

    <VerifiedTag value="Verified" />

    <div className="lambdatest__codeblock">
      <CodeBlock className="language-java">
        {`DesiredCapabilities desiredCapabilities = new DesiredCapabilities();
desiredCapabilities.setCapability("uploadMedia", new String[]{"lt://MEDIAfcdb39b9602d474f825d6002416a3969", "lt://MEDIA8d13e569b3e140c18e82b066022518bd"});`}
      </CodeBlock>
    </div>
  </TabItem>
  
  <TabItem value="python" label="Python" default>

    <VerifiedTag value="Verified" />

    <div className="lambdatest__codeblock">
      <CodeBlock className="language-python">
        {`desired_capabilities = {
  "uploadMedia": ["lt://MEDIAf446d4170cd946aa9ec307d10cb679b9", "lt://MEDIA8d13e569b3e140c18e82b066022518bd"]
}`}
      </CodeBlock>
    </div>
  </TabItem>
</Tabs>

:::note

- Each automation session permits a maximum of 10 file uploads. Passing more than 10 media IDs in `uploadMedia` returns an error and the session does not start.
- The `uploadMedia` capability is set the same way for **app** and **browser (web)** automation.
- In manual testing, iOS app needs to installed first to upload non-media files.
- For non-media files, make sure your iOS app's Info.plist file includes the UIFileSharingEnabled and LSSupportsOpeningDocumentsInPlace keys set to true. This configuration is necessary to enable your app's folder accessibility within the Files app.

:::

:::info Browser automation — differences to note
- **iOS documents** uploaded in a browser session appear under **Chrome** in the Files app, even when testing in Safari. This is by design, as only Chrome on iOS exposes a browsable file container. Pick the file via *Choose File → On My iPhone → Chrome*.
- **iOS images and videos** appear in the **Photo Library** and are picked from the native *Photo Library* picker.
- On Android, all uploaded files land in **Downloads**, reachable from the browser file picker. Inputs using `accept="image/*"` may open the photo picker instead; the default file input works across the board.
:::

## Related Docs

- [Uploading and Retrieving Files on Real Devices](/support/docs/appium-uploading-retrieving-files/)
- [Camera Image Injection](/support/docs/camera-image-injection/)
- [Upload Apps on the Real Device Cloud](/support/docs/upload-apps-on-real-device-cloud/)
