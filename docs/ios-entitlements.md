---
id: ios-entitlements
title: "iOS Entitlements and App Re-signing on Real Devices"
hide_title: true
sidebar_label: iOS Entitlements
description: Learn how app re-signing affects iOS entitlements on TestMu AI Real Devices, which entitlements are supported, and how to test with your original signature.
keywords:
- iOS entitlements
- entitlements for ios apps
- mobile app testing
- ios app testing
url: https://www.testmuai.com/support/docs/ios-entitlements/
site_name: TestMu AI
slug: ios-entitlements/
canonical: https://www.testmuai.com/support/docs/ios-entitlements/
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
      "@id": "https://www.testmuai.com/support/docs/ios-entitlements/"
    },
    "headline": "iOS Entitlements and App Re-signing on Real Devices",
    "description": "Learn how app re-signing affects iOS entitlements on TestMu AI Real Devices, which entitlements are supported, and how to test with your original signature.",
    "url": "https://www.testmuai.com/support/docs/ios-entitlements/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Real Device",
    "keywords": [
      "iOS entitlements",
      "entitlements for ios apps",
      "mobile app testing"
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
    "dateModified": "2026-04-07T12:50:21+05:30"
  }) }}
/>

# iOS Entitlements
***
Entitlements are permissions included in an iOS app's signature that give the app access to specific Apple services and system features, such as Push Notifications, App Groups, Keychain Sharing and Associated Domains (universal links). Each entitlement must be authorized by the provisioning profile used to sign the app. For the complete list, refer to [Apple's entitlements documentation](https://developer.apple.com/documentation/bundleresources/entitlements).

We support all `.ipa` files, irrespective of the certificate and provisioning profile used to build them. To install these apps on our devices, we re-sign them with our wildcard provisioning profile.


## Why we re-sign your app

Apple allows an app to be installed on a physical iPhone or iPad only if the app's provisioning profile includes that device's UDID. The UDIDs of our cloud devices aren't part of your provisioning profile, so the app can't be installed unless we re-sign it with our wildcard provisioning profile.

Re-signing is turned on by default for every iOS app you upload. This lets your app install on our real devices.

Apps signed with an Apple Enterprise (In-House) certificate are the exception. An Enterprise provisioning profile isn't tied to a list of device UDIDs, so iOS trusts the app on any device, public or private. You can turn off re-signing for these apps to keep your original signature and all of its entitlements. To learn how, refer to [Turning off re-signing in manual app testing](#in-manual-app-testing) and [Turning off re-signing in app automation](#in-app-automation).


## How re-signing affects your app's entitlements

Re-signing keeps only a limited set of entitlements and removes the rest. See [Common entitlements kept after re-signing](#common-entitlements-kept-after-re-signing) for details.

This matters if your test covers features that depend on these entitlements, such as receiving push notifications or opening universal links. To test them, run your app with its original signature, as described in [Testing with your original signature](#testing-with-your-original-signature).


## Does your build need re-signing?

Whether your app needs to be re-signed depends on the provisioning profile it was built with and the type of device you test on.

| Build type | Where Apple allows it to install | Public devices | Private devices |
|--|--|--|--|
| **Development** | Only on devices whose UDIDs are in the provisioning profile | Required | Not required if the device UDIDs are in your profile |
| **Ad Hoc** | Only on devices whose UDIDs are in the provisioning profile | Required | Not required if the device UDIDs are in your profile |
| **App Store distribution**<br/>(`.ipa` exported for App Store Connect upload) | This build is meant only for submission to App Store Connect | Required | Required |
| **Enterprise**<br/>(In-House) | On any device, with no UDID list | Not required | Not required |

:::note
This table applies only to `.ipa` files you upload to us. Apps you install during a session from the App Store or TestFlight are signed by Apple, so they're never re-signed and these settings don't apply to them.
:::


## Common entitlements kept after re-signing

Re-signing keeps a limited set of entitlements. The table below shows some common ones for reference. Other entitlements, such as Push Notifications, Associated Domains and App Groups, aren't supported.

| Entitlement | What it does | How to enable it |
|--|--|--|
| `application-identifier` | Identifies your app on the device | Kept automatically |
| `com.apple.developer.team-identifier` | Identifies the team that signed the app | Kept automatically |
| `keychain-access-groups` | Lets your app and its extensions share keychain items | Turn on **Keychain Access Groups support** at upload ([setup](/support/docs/ios-keychain-cleanup/)) |

### Features that don't work after re-signing

| Feature | What you'll notice | What to do |
|---|---|---|
| Push notifications | Notifications aren't delivered, or the app can't register for them | Test with your [original signature](#testing-with-your-original-signature) |
| Universal links | `https://` links open in Safari instead of your app | Test with your [original signature](#testing-with-your-original-signature) |
| App Groups | The shared App Group container can't be read or written, so screens that rely on it may be blank or unresponsive | Turn on **Group Folder Redirect** ([App Live](/support/docs/group-folder-redirect-on-real-device/), [Appium](/support/docs/group-folder-redirects/)) |


## Testing with your original signature

Re-signing removes the entitlements that features such as push notifications and universal links need. To test these features, install your app with its original signature. This works only when iOS already trusts your build on the test device:

| Option | Works on | Build you need |
|--|--|--|
| [Add device UDIDs to your provisioning profile](#private-devices-add-their-udids-to-your-provisioning-profile) | Your private devices only | Development or Ad Hoc |
| [Use an Enterprise-signed build](#any-public-device-use-an-enterprise-signed-build) | Any public or private device | Enterprise (In-House) |

:::tip Which setup should you use?
- **For general functional and UI testing:** Keep re-signing on and upload any build.
- **For push notifications or universal links:** Use your original signature, either with UDIDs on private devices or with an Enterprise build on any device.
:::

### Private devices: add their UDIDs to your provisioning profile

If you use private devices (available under a separate paid plan), their UDIDs belong to your organization. Add them to your app's provisioning profile, and your build can install with your own signature:

1. You can find the UDIDs of your private devices in the App Live dashboard.
2. Add these UDIDs to your Development or Ad Hoc provisioning profile in your Apple Developer account. See Apple's guide to [registering devices](https://developer.apple.com/help/account/devices/devices-overview/).
3. Export a new `.ipa` with the updated provisioning profile and upload it.
4. Turn off re-signing for your test. To learn how, refer to [Turning off re-signing in manual app testing](#in-manual-app-testing) and [Turning off re-signing in app automation](#in-app-automation).


### Any public device: use an Enterprise-signed build

Apps signed through the [Apple Developer Enterprise Program](https://developer.apple.com/programs/enterprise/) (In-House distribution) aren't limited to a device list. iOS accepts them on any device, public or private, so no re-signing is required and every entitlement stays intact. Upload your Enterprise build and turn off re-signing for your test. To learn how, refer to [Turning off re-signing in manual app testing](#in-manual-app-testing) and [Turning off re-signing in app automation](#in-app-automation).



## Turning off re-signing

:::info Requirements
- Your app must be an Enterprise (In-House) build, or a Development or Ad Hoc build whose provisioning profile includes the UDID of the private device you test on.
- Turning off re-signing isn't supported on Virtual Devices.
- These features need re-signing and don't work while it's off: [App Profiling](/support/docs/insights-app-profiling/) and [App Performance Analytics](/support/docs/appium-app-performance-analytics/).
:::

### In manual app testing

When you upload your app, turn on **Disable App Resigning** before you start your test. Your app installs with its original signature, and all of its entitlements are kept.

<img loading="lazy" src={require('../assets/images/entitlements/disableappresign.png').default} alt="Disable App Resigning toggle" width="626" height="439" className="doc_img"/>

### In app automation

Set the `resignApp` capability to `false`.

| Capability | Type | Default | Description |
|--|--|--|--|
| `resignApp` | Boolean | `true` | Set to `false` to install your app with its original signature. If you don't pass it, your app is re-signed. |

For Appium tests, add it to `lt:options`:

```json
"lt:options": {
  "resignApp": false
}
```

Set `resignApp` to `false` to keep entitlements that re-signing removes, such as Associated Domains (universal links). With re-signing on, Associated Domains isn't supported.

>If you still have any questions for us, please feel free to let us know via our <span className="doc__lt" onClick={() => window.openLTChatWidget()}>**24X7 Chat Portal**</span> or mail us at [support@testmuai.com](mailto:support@testmuai.com).





