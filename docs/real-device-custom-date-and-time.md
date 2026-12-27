---
id: set-date-time-hour-format-real-devices
title: Set Custom Date, Time & Hour Format on Real Devices
sidebar_label: Date & Time Settings
description: Set custom date, time, and 12/24-hour format on real iOS and Android devices during manual app testing and Appium automation sessions on TestMu AI.

keywords:
  - set device time iOS
  - change date mobile automation
  - iOS 12-hour format testing
  - real device date time change
  - Appium date override
  - TestMu AI date configuration
  - real device time simulation
  - app testing on real device
  - simulate date time
  - iOS automation hooks
url: https://www.testmuai.com/support/docs/set-date-time-hour-format-real-devices/
site_name: TestMu AI
slug: set-date-time-hour-format-real-devices/
canonical: https://www.testmuai.com/support/docs/set-date-time-hour-format-real-devices/
---
import CodeBlock from '@theme/CodeBlock';
import {YOUR_LAMBDATEST_USERNAME, YOUR_LAMBDATEST_ACCESS_KEY} from "@site/src/component/keys";

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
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
      "@id": "https://www.testmuai.com/support/docs/set-date-time-hour-format-real-devices/"
    },
    "headline": "Set Custom Date, Time & Hour Format on Real Devices",
    "description": "Set custom date, time, and 12/24-hour format on real iOS and Android devices during manual app testing and Appium automation sessions on TestMu AI.",
    "url": "https://www.testmuai.com/support/docs/set-date-time-hour-format-real-devices/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Real Device",
    "keywords": [
      "set device time iOS",
      "change date mobile automation",
      "iOS 12-hour format testing"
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
    "dateModified": "2026-07-14T19:55:23+05:30"
  }) }}
/>


Testing applications often requires validation across different date, time, and format scenarios. <BrandName /> now supports dynamic configuration of **date, time, 12/24-hour format**, and **automatic time toggle** on real **iOS (14+)** and **Android (10+)** devices, both in **manual** sessions and via **Appium automation hooks**.

This enables use cases like testing scheduled alerts, AM/PM behaviors, time-bound features, and regional formatting validations.

---

## Access Date & Time Settings on <BrandName /> Real Devices

**Step 1:** Log into your <BrandName /> dashboard and navigate to **Real Devices** > **App Testing**.

**Step 2:** Select your desired app and a supported device (iOS 14+ or Android 10+), then click **Start** to launch your session.

**Step 3:** Once the session starts, open the **iOS Settings** or **Android Settings** tab in the left sidebar, based on the device platform.

**Step 4:** Click on **Set Date and Time** to open the configuration modal. 

<img loading="lazy" src={require('../assets/images/real-device-app-testing/set-date-and-time-pic1.png').default} alt="iOS Settings panel in the left sidebar of a real device session with the Set date and Time option highlighted" className="doc_img"/>

**Step 5:**  In the **modal**, configure the **date**, **time**, and **time format** as needed, then click **Update** to apply the changes to the device.

<img loading="lazy" src={require('../assets/images/real-device-app-testing/set-date-and-time-pic-last.png').default} alt="Set Date and Time modal with a custom date, time and 12-hour format filled in, ready to Update on the real device" className="doc_img"/>

:::note
On Android devices, certain models, particularly those from **Motorola, Xiaomi, Oppo, and other Chinese OEMs**, do not support custom date and time configuration. On such devices, the modal will display a **Not Supported** message.
:::


---

## Set Date and Time During a Browser Testing Session

The same settings are available when you test a website on a real device browser.

1. Go to **Real Time Testing** in your <BrandName /> dashboard and open the **Browser Testing** tab.
2. Pick a supported real device (iOS 14+ or Android 10+) with the browser and OS version you want, then click **Start**.
3. Open the **iOS Settings** or **Android Settings** panel in the left sidebar and select **Set Date and Time**.
4. Adjust the date, time and hour format, then click **Update**.

Use it to check scheduled banners, countdown timers, booking or checkout windows, calendar widgets and edge cases such as midnight rollover on your website.

---

## Date & Time Configuration Options

<img loading="lazy" src={require('../assets/images/real-device-app-testing/set-date-and-time-pic2.png').default} alt="Set Date and Time modal showing the automatic toggle, Date, Time and Time Format controls" className="doc_img"/>

The modal includes four options to simulate various datetime-related behaviors:

### 1. Set Date and Time Automatically
- **Toggle ON:** Syncs the device with network time.
- **Toggle OFF:** Unlocks manual controls for custom configuration.
- Disabling this is mandatory to manually edit date or time.

<img loading="lazy" src={require('../assets/images/real-device-app-testing/set-date-and-time-pic4.png').default} alt="Set Date and Time Automatically toggle switched on, with the manual date and time fields disabled" className="doc_img"/>


### 2. Date
- Opens a calendar picker with selectable dates up to **7 days ahead**.
- Selecting a date updates the system date on the device.
- Past dates and dates beyond 7 days are **grayed out** and unselectable.
- An **Apply** button appears only when a valid date is selected.

<img loading="lazy" src={require('../assets/images/real-device-app-testing/set-date-and-time-pic3.png').default} alt="Set Date calendar picker that allows only dates within the next seven days, with other days greyed out" className="doc_img"/>


### 3. Time
- Allows custom time entry in `HH:MM:SS` format.
- Picker adjusts based on selected hour-format (12 or 24-hour).
- Supports both **manual typing** and **arrow key navigation** for time input.

### 4. Time Format (12/24 Hour)
- Choose between **12-hour** (AM/PM toggle) and **24-hour** formats.
- 12-hour format shows AM/PM option in time picker.
- 24-hour format disables AM/PM selection automatically.

<img loading="lazy" src={require('../assets/images/real-device-app-testing/set-date-and-time-pic-5.png').default} alt="Set Date and Time modal with the Time Format set to 24 hrs and the time shown without AM/PM" className="doc_img"/>


## Supported Platforms: 

| Platform | Configuration Methods       | OS Versions Supported |
| -------- | --------------------------- | --------------------- |
| iOS      | Manual + Appium Executor    | iOS 14 and above      |
| Android  | Manual + Appium Executor    | Android 10 and above  |

:::warning
Custom date and time configuration is not supported on certain Android device models, particularly those from **Motorola, Xiaomi, Oppo, and other Chinese OEMs**. On these devices, the modal will display a **Not Supported** message during manual sessions, and the Appium hook will return the following error during automation:

`Custom date and time hook is not supported on this device. Please try on another device_id.`
:::

---

## Use Cases: 

- Test scheduled notifications and alerts
- Validate time-sensitive app flows
- Check 12/24-hour format compatibility
- Simulate future or custom dates
- Debug calendar and time-based modules
- Verify auto/manual time toggle behavior
- Test date/time edge cases (e.g., midnight, EOM)
