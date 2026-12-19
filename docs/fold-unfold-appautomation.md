---
id: fold-unfold-appautomation
title: Appium Foldable Device Testing on Android and iOS
hide_title: true
sidebar_label: Foldable Devices
description: Fold and unfold Android and iOS foldable devices during Appium tests on real and virtual devices using the devicePosture capability and Lambda hooks.
keywords:
  - foldable device testing
  - fold unfold appium
  - devicePosture capability
  - setDevicePosture hook
  - getDevicePosture hook
  - android foldable testing
  - ios foldable testing
  - foldable app automation
  - appium real devices
  - appium virtual devices
  - testmu ai app automation
url: https://www.testmuai.com/support/docs/fold-unfold-appautomation/
site_name: TestMu AI
slug: fold-unfold-appautomation/
canonical: https://www.testmuai.com/support/docs/fold-unfold-appautomation/
toc_max_heading_level: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import RealDeviceTag from '@site/src/component/realDevice';
import VirtualDeviceTag from '@site/src/component/virtualDevice';
import BrandName, { BRAND_URL } from '@site/src/component/BrandName';

<script type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({
       "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [{
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": BRAND_URL
        },{
          "@type": "ListItem",
          "position": 2,
          "name": "Support",
          "item": `${BRAND_URL}/support/docs/`
        },{
          "@type": "ListItem",
          "position": 3,
          "name": "Appium Foldable Device Testing on Android and iOS",
          "item": `${BRAND_URL}/support/docs/fold-unfold-appautomation/`
        }]
      })
    }}
></script>

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/fold-unfold-appautomation/"
    },
    "headline": "Appium Foldable Device Testing on Android and iOS",
    "description": "Fold and unfold Android and iOS foldable devices during Appium tests on real and virtual devices using the devicePosture capability and Lambda hooks.",
    "url": "https://www.testmuai.com/support/docs/fold-unfold-appautomation/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "App Automation",
    "keywords": [
      "foldable device testing",
      "devicePosture capability",
      "setDevicePosture hook"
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
        "name": "Setting Device Posture via Capabilities",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JSON",
        "text": "{\n  \"lt:options\": {\n    \"platformName\": \"android\",\n    \"deviceName\": \"Galaxy Z Fold7\",\n    \"platformVersion\": \"16\",\n    \"isRealMobile\": true,\n    \"app\": \"YOUR_APP_URL\",\n    \"devicePosture\": \"closed\"\n  }\n}"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Changing Device Posture via Hooks",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Python",
        "text": "driver.execute_script('lambda_executor: {\"action\": \"setDevicePosture\", \"arguments\": {\"posture\": \"closed\"}}')"
      }
    ],
    "dateModified": "2026-12-19T12:00:00+05:30"
  }) }}
/>
# Appium Foldable Device Testing on Android and iOS

<div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
  <RealDeviceTag value="Real Device" solid />
  <VirtualDeviceTag value="Virtual Device" solid />
</div>

<BrandName /> lets you fold and unfold Android and iOS foldable devices in your Appium tests. You can start a session with the device folded or unfolded, and change its position at any point during the test, to check how your app or website responds.

## Use Cases

- Check layouts on both the cover screen and the inner screen.
- Verify that your app keeps its state, such as the open screen and entered data, when the device is folded or unfolded.
- Catch cut-off, stretched, or overlapping elements when the screen size changes.

## Supported Platforms

| Platform | Real devices | Virtual devices |
|----------|--------------|-----------------|
| Android | Supported | Supported |
| iOS | Supported | Supported |

## Setting Device Posture via Capabilities

Use the `devicePosture` capability to choose the fold position, or **posture**, that the session starts in. If you leave it out, the device starts in the `open` posture.

| Capability | Type | Accepted values | Default |
|------------|------|-----------------|---------|
| `devicePosture` | String | `open`, `closed`, `book` (iOS only) | `open` |

The table below explains each posture. The same values work in the [hooks](#changing-device-posture-via-hooks).

| Posture | Device position | Available on |
|---------|-----------------|--------------|
| `open` | Fully unfolded, inner screen in use | Android and iOS |
| `closed` | Folded, cover screen in use | Android and iOS |
| `book` | Half folded, inner screen in use | iOS only |

Add the capability inside `lt:options`:

<Tabs className="docs__val">
<TabItem value="android" label="Android" default>

```json
{
  "lt:options": {
    "platformName": "android",
    "deviceName": "Galaxy Z Fold7",
    "platformVersion": "16",
    "isRealMobile": true,
    "app": "YOUR_APP_URL",
    // highlight-next-line
    "devicePosture": "closed"
  }
}
```

</TabItem>
<TabItem value="ios" label="iOS">

```json
{
  "lt:options": {
    "platformName": "ios",
    "deviceName": "iPhone Duo",
    "platformVersion": "27",
    "isRealMobile": true,
    "app": "YOUR_APP_URL",
    // highlight-next-line
    "devicePosture": "closed"
  }
}
```

</TabItem>
</Tabs>

:::info

- To run on a virtual device, set `isRealMobile` to `false` and use a foldable virtual device and its OS version.
- For browser automation, replace the `app` capability with `browserName`.
- You can generate capabilities for your test requirements with the help of our inbuilt [**Capabilities Generator tool**](https://www.testmuai.com/capabilities-generator/). For more details, please refer to our guide on [**Desired Capabilities in Appium**](/support/docs/desired-capabilities-in-appium/).

:::

## Changing Device Posture via Hooks

To fold or unfold the device during test execution, use the `lambda_executor` hooks below. They work the same way on Android and iOS, and you can call them as many times as you need in a session.

### Set the posture

Use the `setDevicePosture` action with the posture you want:

<Tabs className="docs__val">
<TabItem value="python" label="Python" default>

```python
response = driver.execute_script(
  'lambda_executor: {"action":"setDevicePosture","arguments":{"posture":"closed"}}'
)
# response → "posture set to closed"
```

</TabItem>
<TabItem value="java" label="Java">

```java
String response = (String) ((JavascriptExecutor) driver).executeScript(
  "lambda_executor: {\"action\":\"setDevicePosture\",\"arguments\":{\"posture\":\"closed\"}}"
);
// response → "posture set to closed"
```

</TabItem>
<TabItem value="javascript" label="JavaScript (WebdriverIO)">

```javascript
const response = await driver.execute(
  'lambda_executor: {"action":"setDevicePosture","arguments":{"posture":"closed"}}'
);
// response → "posture set to closed"
```

</TabItem>
</Tabs>

### Get the current posture

Use the `getDevicePosture` action to check which posture the device is in:

<Tabs className="docs__val">
<TabItem value="python" label="Python" default>

```python
posture = driver.execute_script(
  'lambda_executor: {"action":"getDevicePosture"}'
)
# posture → "closed"
```

</TabItem>
<TabItem value="java" label="Java">

```java
String posture = (String) ((JavascriptExecutor) driver).executeScript(
  "lambda_executor: {\"action\":\"getDevicePosture\"}"
);
// posture → "closed"
```

</TabItem>
<TabItem value="javascript" label="JavaScript (WebdriverIO)">

```javascript
const posture = await driver.execute(
  'lambda_executor: {"action":"getDevicePosture"}'
);
// posture → "closed"
```

</TabItem>
</Tabs>

:::tip

- A posture change can take a few seconds. Add an explicit wait before you interact with the screen.
- The screen size changes with the posture. Find elements again after each change, and do not reuse saved coordinates.

:::
