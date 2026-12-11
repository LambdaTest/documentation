# iOS Entitlements

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Entitlements are permissions included in an iOS app's signature that give the app access to specific Apple services and system features, such as Push Notifications, App Groups, Keychain Sharing and Associated Domains (universal links). Each entitlement must be authorized by the provisioning profile used to sign the app. For the complete list, refer to [Apple's entitlements documentation](https://developer.apple.com/documentation/bundleresources/entitlements).

We support all `.ipa` files, irrespective of the certificate and provisioning profile used to build them. To install these apps on our devices, we re-sign them with our wildcard provisioning profile.

## Re-signing iOS Apps

Apple allows an app to be installed on a physical iPhone or iPad only if the app's provisioning profile includes that device's UDID. The UDIDs of LambdaTest cloud devices aren't part of your provisioning profile, so the app can't be installed unless we re-sign it with our wildcard provisioning profile.

Re-signing is enabled by default. Apps signed with an Enterprise certificate can be installed without re-signing.

## Entitlements after re-signing

A re-signed app can use only the entitlements that the signing provisioning profile supports. The entitlements listed under [Supported entitlements](#supported-entitlements) are retained. Others, such as Push Notifications or Associated Domains, may not be available during your test.

This matters if your test covers features that depend on these entitlements, such as receiving push notifications or opening universal links. To test them, run your app with its original signature, as described in [Testing with your original signature](#testing-with-your-original-signature).

## Build types and re-signing

How your app was signed decides whether it needs to be re-signed to install on a LambdaTest device:

| Build type | How Apple limits installation | Can it run without re-signing? |
|--|--|--|
| **Development** | Only on devices whose UDIDs are added to the provisioning profile | Yes, on private devices whose UDIDs are added to the provisioning profile |
| **Ad Hoc** | Only on devices whose UDIDs are added to the provisioning profile | Yes, on private devices whose UDIDs are added to the provisioning profile |
| **App Store** | Delivered only through the App Store or TestFlight | No, it must be re-signed |
| **Enterprise** (In-House) | It can be installed on any device | Yes, on any public or private device |

## Supported entitlements

Apple retains a defined set of entitlements when your app is re-signed. Some entitlements can be enabled by turning on the matching option when you upload your app.

| Entitlement | Purpose | How to enable |
|--|--|--|
| `application-identifier` | Identifies your app on the device | Included automatically |
| `com.apple.developer.team-identifier` | Identifies the signing team | Included automatically |
| `keychain-access-groups` | Lets your app and its extensions share keychain items | Enable **Keychain Access Groups support** at upload |

For setup steps and requirements, refer to [Keychain Access Groups support](https://www.testmuai.com/support/docs/ios-keychain-cleanup/).

### Features that may be affected

| Feature | What you may notice |
|---|---|
| Push notifications | Notifications are not delivered, or the app is unable to register for notifications |
| Universal links (`https://` deep links) | The link opens in Safari rather than in your app |

## Testing with your original signature

You can skip re-signing when iOS is already able to trust your app on the device. There are two ways to set this up.

### Private devices: add their UDIDs to your provisioning profile

If you use private devices (available under a separate paid plan), their UDIDs belong to your organization. Add them to your app's provisioning profile, and your build can install with your own signature:

1. You can find the UDIDs of your private devices in the App Live dashboard. For more details, refer to this(/support/docs/public-cloud-vs-private-cloud/).
2. Add these UDIDs to your Development or Ad Hoc provisioning profile in your Apple Developer account. See Apple's guide to [registering devices](https://developer.apple.com/help/account/devices/devices-overview/).
3. Export a new `.ipa` with the updated provisioning profile and upload it.
4. Turn off re-signing for your test.

### Any public device: use an Enterprise-signed build

Apps signed through the [Apple Developer Enterprise Program](https://developer.apple.com/programs/enterprise/) (In-House distribution) aren't limited to a device list. iOS accepts them on any device, public or private, so no re-signing is required and every entitlement stays intact. Upload your Enterprise build and turn off re-signing for your test.

Choosing the right setup
- **For general functional and UI testing:** Keep re-signing on and upload any build.
- **For push notifications, universal links or in-app purchases:** Use your original signature, either with UDIDs on private devices or with an Enterprise build on any device.

## Disabling Re-Signing In Manual App Testing

Your application must be an Enterprise Application.

When you upload an application that is generated through an Enterprise Account, you have the option at the beginning of your test to disable re-signing by toggling **Disable App Resigning**.

Once you toggle the **Disable App Resigning** option, your application's certificates will be preserved.

## Disabling Re-Signing In App Automation

You can prevent re-signing your application with the `resignApp` capability. Upload your enterprise application & specify the capability as "false" to prevent it from being re-signed.

KEY|VALUE|DESCRIPTION
--|--|--
| resignApp            | TYPE: BOOLEAN  DEFAULT: True  `resignApp = true` | 1. By default, if this capability is not passed, your app will be re-signed. 2. You can pass "false" as a value to prevent your apps from being re-signed. |

>If you still have any questions for us, please feel free to let us know via our **24X7 Chat Portal** or mail us to support@testmuai.com
