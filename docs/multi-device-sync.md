---
id: multi-device-sync
title: Multi Device Sync on Real Devices
sidebar_label: Multi Device Sync
description: Mirror taps, typing, scrolls and swipes from one real device to every other device in a multi-device App Live session, and re-sync devices that fall out of step.
keywords:
  - multi device sync
  - interaction sync
  - sync devices
  - multi-device testing
  - mirror gestures across devices
  - manual app testing
  - cross-device testing
  - app live
  - testmu ai real devices
url: https://www.testmuai.com/support/docs/multi-device-sync/
site_name: TestMu AI
slug: multi-device-sync/
canonical: https://www.testmuai.com/support/docs/multi-device-sync/
---
import BrandName, { BRAND_URL } from '@site/src/component/BrandName';
import FAQ, { FAQItem } from '@site/src/component/FAQ';

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/multi-device-sync/"
    },
    "headline": "Multi Device Sync on Real Devices",
    "description": "Mirror taps, typing, scrolls and swipes from one real device to every other device in a multi-device App Live session, and re-sync devices that fall out of step.",
    "url": "https://www.testmuai.com/support/docs/multi-device-sync/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Real Device",
    "keywords": [
      "multi device sync",
      "interaction sync",
      "real device testing"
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
    "dateModified": "2026-12-18T12:00:00+05:30"
  }) }}
/>

<BrandName />'s **Multi Device Sync** lets you control all the devices in a [Multi-Device Testing](/support/docs/multi-device-testing/) session by interacting with just one of them. Tap, type, scroll or swipe on any one device, and the same action is performed on every other synced device, so you run a flow once instead of repeating it on each device.

:::info Currently in BETA

Multi Device Sync is currently in **Beta**. If you don't see the option in your session, or want to share feedback or report an issue, contact our <span className="doc__lt" onClick={() => window.openLTChatWidget()}>support team</span> or email us at **support@testmuai.com**.

:::

---

## How Multi Device Sync Fits into Multi-Device Testing

| Feature | What It Does |
|---------|--------------|
| [Multi-Device Testing](/support/docs/multi-device-testing/) | Opens up to 6 real devices in a single session. You interact with each device separately. |
| [Multi Device Control](/support/docs/multi-device-testing/#step-3-apply-multi-device-control-settings) | Applies **toolbar actions**, such as Home, GPS Location and Network Throttling, to all devices. |
| **Multi Device Sync** | Mirrors **interactions inside your app**, such as taps, typing, scrolls and swipes, to all devices. |

## Use Cases

- Run one regression flow on several devices at the same time.
- Compare how the same screen renders on phones and tablets as you move through the app.
- Check app behavior across different OS versions without repeating each step.
- Fill in long forms or login flows once for all devices.

## Supported Devices

| Platform | Devices You Can Sync Together |
|----------|-------------------------------|
| iOS      | iPhones and iPads             |
| Android  | Android phones and tablets    |

> Android and iOS devices cannot be synced with each other. All devices in a synced session must run the same platform.

## Supported Interactions

| Interaction | What Is Mirrored |
|-------------|------------------|
| **Tap** | Taps on buttons, links, tabs and other elements in your app. |
| **Type** | Text entered in input fields. |
| **Scroll** | Scrolling through lists and pages. |
| **Swipe** | Horizontal and vertical swipe gestures. |
| **Navigation** | Moving between the screens of your app. |

## Before You Begin

- Multi Device Sync runs inside a [Multi-Device Testing](/support/docs/multi-device-testing/) session, which requires the **Real Device Plus Live** plan.
- Upload your app to <BrandName />. Apps installed from the Play Store, App Store or TestFlight cannot be synced.
- Use the **same app and the same app version** on every device.
- If your app is built with Flutter, use Flutter 2.2 or above.

## Using Multi Device Sync in Manual Testing

**Step 1:** Start a manual **App Testing** session on a real device and add more devices with the **Add Device** option. For details, see [Multi-Device Testing](/support/docs/multi-device-testing/). You can run up to 6 devices in a session, depending on your plan's parallel limit.

<img loading="lazy" src={require('../assets/images/real-device-app-testing/multi-device-sync-toolbar.webp').default} alt="Multi-device session with Sync Multi Devices in the left toolbar and the Sync off status" className="doc_img" width="1244" height="744"/>

**Step 2:** Click **Sync Multi Devices** in the left toolbar. The status changes to **Syncing…** while the devices are prepared.

**Step 3:** Wait until the status changes to **Synced** on all devices.

<img loading="lazy" src={require('../assets/images/real-device-app-testing/multi-device-sync-synced.webp').default} alt="Two iPhones showing the Synced status and the same app screen" className="doc_img" width="1244" height="744"/>

**Step 4:** Interact with your app on any device. Your actions are mirrored on all the other devices.

**Step 5:** To control the devices individually again, click **Sync Multi Devices** again to turn sync off.

:::tip
Turn on **Multi Device Control** along with Multi Device Sync, so that both your in-app interactions and your toolbar actions apply to all devices.
:::

## Sync Status

| Status | Meaning |
|--------|---------|
| **Sync off** | Devices work independently. |
| **Syncing…** | Devices are being prepared or re-synced. Wait for this to finish before you interact. |
| **Synced** | Actions on one device are mirrored on the others. |
| **Sync broken** | One or more devices could not follow an action. Use **Auto sync** to recover. |
| **Sync unavailable** | The same app is not available on all devices, for example because it was uninstalled from one of them. |

## Re-sync a Device

A device falls out of sync when it cannot perform an action that was done on the others, for example when an element is not found on its screen. The affected device is marked **Sync broken**.

**Step 1:** Click the **Auto sync** icon next to the **Sync broken** status of the affected device. Your app is relaunched on that device, and the actions you performed earlier are replayed to bring it to the same point as the other devices.

<img loading="lazy" src={require('../assets/images/real-device-app-testing/multi-device-sync-broken.webp').default} alt="One device marked Sync broken with the Auto sync icon next to the status" className="doc_img" width="1244" height="744"/>

**Step 2:** Wait until the device shows **Synced** again.

**Step 3:** If Auto sync fails, dismiss any popup or keyboard on the affected device, bring it to the same screen as the other devices, and try again. If it still does not recover, turn **Sync Multi Devices** off and on, then restart your flow.

:::warning
Because Auto sync replays your earlier actions, steps such as submitting a form or placing an order may run again on that device.
:::

## Adding a Different Device or App

To stay in sync, all devices must run the same platform, with the same version of the same app. You can still add a device that doesn't match, but Multi Device Sync will not work in that session.

**If sync is on:** A **Stop Multi Device Sync?** prompt appears before the device is added.

- **Change Selection:** Go back and pick a compatible device or app. Sync stays on.
- **Proceed:** Add the device anyway. Sync stops for all devices, and the session continues with each device working independently.

<img loading="lazy" src={require('../assets/images/real-device-app-testing/multi-device-sync-stop-prompt.webp').default} alt="Stop Multi Device Sync prompt with Change Selection and Proceed buttons" className="doc_img" width="1244" height="744"/>

**If sync is off:** The device is added without a prompt. **Sync Multi Devices** stays disabled while the devices do not match. Hover over it to see the reason.

## Things to Know

- **Web content is not supported:** Multi Device Sync works inside native app screens. Browsers, web apps and web pages opened inside your app can break sync.
- **System popups need manual action:** Permission prompts, device keyboards and other system-level popups are outside your app, so Auto sync cannot handle them. Dismiss them on each device.
- **Leaving the app breaks sync:** Pressing **Home** on a single device takes it out of sync. Use **Multi Device Control** to send all devices to the Home screen together.
- **Keep device settings the same:** Use the same language and orientation on all devices. Differences can stop an action from matching on another device.
- **Manual sessions only:** Multi Device Sync is part of manual App Testing sessions on real devices.

---

## FAQs

<FAQ>
<FAQItem question="What is the difference between Multi-Device Testing and Multi Device Sync?">

Multi-Device Testing opens several real devices in one session, and you interact with each device separately. Multi Device Sync works inside that session and mirrors your in-app interactions from one device to all the others.

</FAQItem>
<FAQItem question="Can I sync Android and iOS devices together?">

No. All synced devices must run the same platform. You can sync iPhones with iPads, or Android phones with Android tablets.

</FAQItem>
<FAQItem question="How many devices can I sync at once?">

You can sync all the devices in your session. A session supports up to 6 devices, depending on your plan's parallel limit.

</FAQItem>
<FAQItem question="Do I need to choose a main device to control the others?">

No. You can interact with any synced device, and your actions are mirrored on the rest.

</FAQItem>
<FAQItem question="Can I stop sync for only one device?">

No. Multi Device Sync applies to every device in the session. To work on one device separately, turn off **Sync Multi Devices** in the left toolbar.

</FAQItem>
<FAQItem question="Why can't I turn on Multi Device Sync?">

Check that every device runs the same platform and has the same version of the same app installed. The app must be uploaded to <BrandName />. Apps installed from the Play Store, App Store or TestFlight cannot be synced.

</FAQItem>
<FAQItem question="What should I do when a device shows Sync broken?">

Click the **Auto sync** icon next to the device's **Sync broken** status. Your app is relaunched and your earlier actions are replayed. If this fails, follow the steps in [Re-sync a Device](#re-sync-a-device).

</FAQItem>
<FAQItem question="Does Multi Device Sync work with websites or web pages inside my app?">

No. It works only inside native app screens. Browsers, web apps and web pages opened inside your app can break sync.

</FAQItem>
<FAQItem question="Does Multi Device Sync also mirror toolbar actions such as Home or GPS Location?">

No. Use [Multi Device Control](/support/docs/multi-device-testing/#step-3-apply-multi-device-control-settings) to apply toolbar actions to all devices. You can keep both turned on together.

</FAQItem>
</FAQ>

---

## Additional Links

- [Multi-Device Testing](/support/docs/multi-device-testing/)
- [App Testing on Real Devices](/support/docs/app-testing-on-real-devices/)
- [How to Use Testing Tools in a Session](/support/docs/how-to-use-testing-tools-in-session/)
