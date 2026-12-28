---
id: disable-screenshot-block
title: "Disable Screenshot Block on Android Real Devices"
hide_title: true
sidebar_label: Disable Screenshot Block
description: Disable screenshot blocking on TestMu AI Real Device Cloud and test biometric and secure-screen features without limits on real Android and iOS devices.
keywords:
  - screenshot unblock
  - disable screenshot block
  - app test automation
  - Biometric security
  - testmu ai capture code
  - framework on testmu ai
  - screenshot disable
  - app testing appium
  - app testing
  - real devices
url: https://www.testmuai.com/support/docs/disable-screenshot-block/
site_name: TestMu AI
slug: disable-screenshot-block/
canonical: https://www.testmuai.com/support/docs/disable-screenshot-block/
toc_max_heading_level: 2
---

import CodeBlock from '@theme/CodeBlock';
import {YOUR_LAMBDATEST_USERNAME, YOUR_LAMBDATEST_ACCESS_KEY} from "@site/src/component/keys";

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import BrandName, { BRAND_URL } from '@site/src/component/BrandName';
import RealDeviceTag from '@site/src/component/realDevice';
import VirtualDeviceTag from '@site/src/component/virtualDevice';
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
      "@id": "https://www.testmuai.com/support/docs/disable-screenshot-block/"
    },
    "headline": "Disable Screenshot Block on Android Real Devices",
    "description": "Discover how to disable screenshot blocking on TestMu AI Real Device Cloud Platform. Test biometric authentication functionalities without limitations on 50,000+ real mobile devices.",
    "url": "https://www.testmuai.com/support/docs/disable-screenshot-block/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "App Automation",
    "keywords": [
      "screenshot unblock",
      "disable screenshot block",
      "app test automation"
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
        "name": "Using desired Capabilities",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Java",
        "text": "    DesiredCapabilities capabilities = new DesiredCapabilities();\n    capabilities.setCapability(\"build\",\"Java TestNG Android\");\n    capabilities.setCapability(\"name\",platform+\" \"+device+\" \"+version);\n    capabilities.setCapability(\"deviceName\", device);\n    capabilities.setCapability(\"platformVersion\",version);\n    capabilities.setCapability(\"platformName\", platform);\n    capabilities.setCapability(\"isRealMobile\", true);\n    capabilities.setCapability(\"app\", \"APP_URL\"); //Enter your app (.apk) url\n    capabilities.setCapability(\"deviceOrientation\", \"PORTRAIT\");\n    capabilities.setCapability(\"console\", true);\n    capabilities.setCapability(\"network\", false);\n    capabilities.setCapability(\"visual\", true);\n    capabilities.setCapability(\"devicelog\", true);\n    capabilities.setCapability(\"enableScreenshotUnblock\",true); // for screenshot unblock"
      }
    ],
    "dateModified": "2026-09-10T15:46:57+05:30"
  }) }}
/>

<RealDeviceTag value="Real Device" /> <VirtualDeviceTag value="Virtual Device" />

# Disable Screenshot Block for Android



Disabling screenshot block on TestMu AI lets you capture screenshots and video of apps that normally block them, so you can run App Live and app automation tests on real Android and iOS devices without black frames or missing captures.

## Introduction
---

If your app doesn't allow screenshot to be taken of the app and you want to test your app's performance without any hindrance, you can use this tool. You can test your apps with this tool in our app-live tests and app automation tests.

<BrandName /> now supports disable screenshot block for Android real devices. This new feature allows you to test your application on our platform without any issue of video coming black in between or screenshots of the app not getting captured(due to app's properties)

:::info
**OS Version:** Android Disable Screenshot Unblock is supported for all os versions.

This feature is in the **beta phase**. To enable it, please reach out to our 24x7 Chat Support by clicking on  <span className="doc__lt" onClick={() => window.openLTChatWidget()}>**24x7 Chat Support**</span> or you could also mail us at [support@testmuai.com](mailto:support@testmuai.com).

:::

## Why app screenshots and session video come out black
---

An Android app can mark a window as secure with the `FLAG_SECURE` window flag. Android then treats that window's content as secure and keeps it out of screenshots and off non-secure displays ([Android developer reference](https://developer.android.com/reference/android/view/WindowManager.LayoutParams#FLAG_SECURE)). When your test reaches a screen that sets this flag, the screenshot of that screen comes out black and the session video shows black frames, even though the app itself works.

Disable Screenshot Block lets <BrandName /> capture those screens on Android real devices. In app automation, add the `"enableScreenshotUnblock": true` capability to the capabilities you already pass:

<Tabs className="docs__val">

<TabItem value="java" label="Java" default>

```java
DesiredCapabilities capabilities = new DesiredCapabilities();
capabilities.setCapability("platformName", "Android");
capabilities.setCapability("deviceName", "Galaxy S20");
capabilities.setCapability("platformVersion", "10");
capabilities.setCapability("isRealMobile", true);
capabilities.setCapability("app", "YOUR_APP_URL");

// Capture screens that set FLAG_SECURE
capabilities.setCapability("enableScreenshotUnblock", true);
```

</TabItem>

<TabItem value="python" label="Python">

```python
desired_caps = {
    "platformName": "Android",
    "deviceName": "Galaxy S20",
    "platformVersion": "10",
    "isRealMobile": True,
    "app": "YOUR_APP_URL",

    # Capture screens that set FLAG_SECURE
    "enableScreenshotUnblock": True,
}
```

</TabItem>

</Tabs>

Before you rely on it, check these three points:

- The feature is in beta, so it has to be enabled for your account first. Ask <span className="doc__lt" onClick={() => window.openLTChatWidget()}>**24x7 Chat Support**</span> or write to [support@testmuai.com](mailto:support@testmuai.com).
- It works on Android real devices.
- It works only for apps uploaded after June 28, 2023.

## Disable Screenshot Block in Real Time App Testing

----
For manual testing, **disable screenshot block** toggle will be seen as soon as the user uploads any app.

<img loading="lazy" src={require('../assets/images/disable-screenshot-block/disable-toggle.png').default} alt="Image" width="100" height="100" className="doc_img"/>

:::tip
After uploading your application, please wait for 3-5 minutes(depends of app file size) for the application file patching process to complete.
:::


## Disable Screenshot Block in App Automation

----

For app automation also, **disable screenshot block** is enabled as soon as the user uploads any app.

### Using desired Capabilities 

You can use the appium capability to turn the **Disable Screenshot Block** on in your application. Just add `"enableScreenshotUnblock": true` in the desired capabilities while writing the automation script.

  <VerifiedTag value="Verified" />

  ```java
    DesiredCapabilities capabilities = new DesiredCapabilities();
    capabilities.setCapability("build","Java TestNG Android");
    capabilities.setCapability("name",platform+" "+device+" "+version);
    capabilities.setCapability("deviceName", device);
    capabilities.setCapability("platformVersion",version);
    capabilities.setCapability("platformName", platform);
    capabilities.setCapability("isRealMobile", true);
    capabilities.setCapability("app", "APP_URL"); //Enter your app (.apk) url
    capabilities.setCapability("deviceOrientation", "PORTRAIT");
    capabilities.setCapability("console", true);
    capabilities.setCapability("network", false);
    capabilities.setCapability("visual", true);
    capabilities.setCapability("devicelog", true);
    capabilities.setCapability("enableScreenshotUnblock",true); // for screenshot unblock
  ```


## Important Notes

**Disable Screenshot Block** will only work for applications that were uploaded after 28th June 2023.

> Got any questions?<br/>
> Please reach out at our <span className="doc__lt" onClick={() => window.openLTChatWidget()}>**24x7 Chat Support**</span> or you could also mail us at [support@testmuai.com](mailto:support@testmuai.com).

