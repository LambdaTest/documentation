---
id: supported-appium-versions
title: Supported Appium Versions - Real Devices
hide_title: false
sidebar_label: Supported Appium Versions
description: This document provides information about configuring Appium versions for tests on the TestMu AI platform and also provides list of supported versions.
keywords:
 - appium
 - appium languages
 - appium framework 
 - configuration
 - supported platforms
 - automation testing framework
 - test automation frameworks
 - app testing
 - testmu ai 
 - appium version selection
url: https://www.testmuai.com/support/docs/supported-appium-versions/
site_name: TestMu AI
slug: supported-appium-versions/
canonical: https://www.testmuai.com/support/docs/supported-appium-versions/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import NewTag from '../src/component/newTag';
import RealDeviceTag from '../src/component/realDevice';
import VirtualDeviceTag from '../src/component/virtualDevice';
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
      "@id": "https://www.testmuai.com/support/docs/supported-appium-versions/"
    },
    "headline": "Supported Appium Versions - Real Devices",
    "description": "This document provides information about configuring Appium versions for tests on the TestMu AI platform and also provides list of supported versions.",
    "url": "https://www.testmuai.com/support/docs/supported-appium-versions/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "App Automation",
    "keywords": [
      "appium",
      "appium languages",
      "appium framework"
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
        "name": "Below is a table of supported Appium versions for different platforms",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Java",
        "text": "// Java code for configuring Appium version in tests on LambdaTest\nDesiredCapabilities capabilities = new DesiredCapabilities();\ncapabilities.setCapability(\"appiumVersion\", \"2.2.1\");\ncapabilities.setCapability(\"platformName\", \"ios\");\n// Add other capabilities as needed"
      }
    ],
    "dateModified": "2026-11-26T12:00:00+05:30"
  }) }}
/>
# Supported Appium Versions
<RealDeviceTag value="Real Device" /> 
<VirtualDeviceTag value="Virtual Device" />

To pick an Appium version on <BrandName /> real devices, set the `appiumVersion` capability to one of the versions below, for example `"appiumVersion": "3.9.0"`. If you leave it out, <BrandName /> picks a version based on the device's operating system.

Set the exact number when you want a recent version. On Android and iOS 15 and above, `latest` selects 2.3.0, not the newest version in the list. Virtual devices support [a different set of versions](#appium-version-configuration-for-virtual-devices).

## Appium Version Configuration for Real Devices
To configure the Appium version for your tests on <BrandName />, use the `appiumVersion` capability in your test scripts. Below is a table of supported Appium versions for different platforms:

| Platform Versions | Supported Versions | Default Version | Latest Version |
|-------------------|--------------------|-----------------|----------------|
| Android (All) | 1.21.0, 1.22.0, 1.22.3, 2.0.0, 2.1.3, 2.2.1, 2.3.0, 2.4.1, 2.5.4, 2.6.0, 2.10.3, 2.11.2, 2.11.4, 2.12.1, 3.0.2, 3.5.2, 3.9.0 | 2.2.1 | 2.3.0 |
| iOS (12, 13, 14) | 1.22.3, 2.0.0, 2.1.3, 2.2.1 | 2.2.1 | 2.2.1 |
| iOS (15, 16, 17, 18, 26, 27) | 1.22.3, 2.0.0, 2.1.3, 2.2.1, 2.3.0, 2.4.1, 2.5.4, 2.6.0, 2.10.3, 2.11.2, 2.11.4, 2.12.1, 3.0.2, 3.5.2, 3.9.0 | 2.2.1 | 2.3.0 |
| fireos | 1.21.0, 1.22.0, 1.22.3, 2.0.0, 2.1.3, 2.2.1, 2.3.0 | 2.2.1 | 2.3.0 |
| tvos | 1.22.3, 2.2.1 | 1.22.3 | 1.22.3 |

**Java Example:** 

<VerifiedTag value="Verified" />

```java
// Java code for configuring Appium version in tests on LambdaTest
DesiredCapabilities capabilities = new DesiredCapabilities();
capabilities.setCapability("appiumVersion", "2.2.1");
capabilities.setCapability("platformName", "ios");
// Add other capabilities as needed
```
:::note
- **Default and Latest Versions:** The table above lists the **Default** Version and **Latest** Version supported for each platform. The corresponding version will be selected when you explicitly set the `appiumVersion` capability to `default` or `latest`, respectively. These versions apply to the OS versions listed under the respective platform.

For example, for **Android**, setting `appiumVersion: default` selects version `2.2.1`, while setting `appiumVersion: latest` selects version `2.3.0`, as listed in the table above.

- To use a specific **Appium version**, set the `appiumVersion` capability to your preferred version. For example, `appiumVersion: 3.0.2`.

:::


## Supported Driver Versions 

| Appium Version | iOS Driver                     | Android Driver                        |
|----------------|--------------------------------|---------------------------------------|
| 1.22.0         | -                              | appium-uiautomator2-driver@1.69.0     |
| 1.21.0         | -                              | appium-uiautomator2-driver@1.65.0     |
| 1.22.3         | appium-xcuitest-driver@3.59.0  | appium-uiautomator2-driver@1.70.1     |
| 2.0.0          | appium-xcuitest-driver@4.32.9  | appium-uiautomator2-driver@2.27.0     |
| 2.1.3          | appium-xcuitest-driver@5.7.0   | appium-uiautomator2-driver@2.32.3     |
| 2.2.1          | appium-xcuitest-driver@5.7.0   | appium-uiautomator2-driver@2.32.3     |
| 2.3.0          | appium-xcuitest-driver@5.12.2  | appium-uiautomator2-driver@2.35.0     |
| 2.4.1          | appium-xcuitest-driver@5.12.2  | appium-uiautomator2-driver@2.35.0     |
| 2.5.4          | appium-xcuitest-driver@7.13.0  | appium-uiautomator2-driver@3.5.1      |
| 2.6.0          | appium-xcuitest-driver@7.13.0  | appium-uiautomator2-driver@3.5.1      |
| 2.10.3         | appium-xcuitest-driver@7.17.4  | appium-uiautomator2-driver@3.5.3      |
| 2.11.2         | appium-xcuitest-driver@7.23.1  | appium-uiautomator2-driver@3.7.2      |
| 2.11.4         | appium-xcuitest-driver@7.26.4  | appium-uiautomator2-driver@3.7.11     |
| 2.12.1         | appium-xcuitest-driver@7.28.3  | appium-uiautomator2-driver@3.8.0      |
| 3.0.2          | appium-xcuitest-driver@7.28.3  | appium-uiautomator2-driver@3.8.0      |
| 3.5.2          | appium-xcuitest-driver@12.22.2 | appium-uiautomator2-driver@8.7.0      |
| 3.9.0          | appium-xcuitest-driver@12.22.8 | appium-uiautomator2-driver@8.7.2      |

:::note 
- If a user passes any Appium version other than the mentioned versions, appropriate error will be thrown.
- For devices running iOS 17 and newer, it is recommended to use Appium versions `2.2.1` and `above` to ensure the best compatibility and performance.
:::


## Appium Version Configuration for Virtual Devices

| Platform Versions | Supported Versions | 
|-------------------|--------------------|
| Android | 1.21.0, 1.22.3, 2.0.0, 2.1.3, 2.16.2 |
| iOS |1.22.3, 2.0.0, 2.1.3, 2.16.2 |


