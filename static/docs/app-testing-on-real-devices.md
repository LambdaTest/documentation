# Getting Started with Real Device App Testing

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Real device app testing is the process of testing a mobile application to ensure that their functionality and usability is not compromised when installed across multiple Android and iOS devices. With TestMu AI, you can test mobile applications manually to ensure they perform seamlessly across 50,000+ real Android and iOS devices.

For the basics, see our guide on [how to test on real devices](https://www.testmuai.com/blog/real-device-testing/).

**Plan requirement**

Real devices are not part of the free plan or the Virtual Live plan. Manual app testing on real devices needs the Real Device Plus Live plan or an Enterprise plan. See [pricing](https://www.testmuai.com/pricing/) for the current plans.

**Step 1:** Login to your TestMu AI account. Go to **App Testing** under **Real Device** from the left sidebar.

**Step 2**: Choose the OS version of your choice. ( Android or iOS )

**Step 3**: You can upload an application directly from your system or by entering a valid public URL. Once the app gets uploaded you can select the app from the **applist** or use the search bar to find a specific application. The uploading time may vary depending on the size of the application.

In the case of **Android**, you can install from Play Store or App Center.

In the case of **iOS**, you can install from the App Store, Test Flight or from App Center.

**Step 4**: You can select your preferred region from the **Region** dropdown. Choose from the available regions i.e., North America, Europe, Asia, or select All. If you would like to choose devices from specific regions, please reach out to [support@testmuai.com](mailto:support@testmuai.com) to get the option enabled.

**Step 5**: Select the **Tunnel** option in the top right corner (optional) to test your locally hosted and privately hosted websites.

Check out our detailed [support documentation](https://www.testmuai.com/support/docs/testing-locally-hosted-pages/) to learn how to activate the LT Tunnel.

**Step 6**: Select the preferred **Brand**, **Device Name** and **OS Version** to easily navigate to your required device. You can also use the search bar to select your devices.

**Step 7**: Click on **Start** to run your test session.

## Automate Your App on Real Devices With Appium

When a manual check should become a repeatable test, run the same app on real Android and iOS devices with Appium. Connect your test to the TestMu AI hub at `mobile-hub.lambdatest.com/wd/hub` with your `LT_USERNAME` and `LT_ACCESS_KEY`, and pass capabilities like these. `isRealMobile` set to `True` runs the session on a real device.

```python title="android_caps.py"
desired_caps = {
    "deviceName": "Galaxy S20",
    "platformName": "Android",
    "platformVersion": "10",
    # highlight-next-line
    "app": "APP_URL",  # Enter app (.apk) url
    "isRealMobile": True,
    "build": "Python Vanilla Android",
    "name": "Sample Test - Python",
    "network": False,
    "visual": True,
    "video": True
}
```

```python title="ios_caps.py"
desired_caps = {
    "deviceName": "iPhone 12",
    "platformName": "ios",
    "platformVersion": "14",
    "isRealMobile": True,
    # highlight-next-line
    "app": "APP_URL",  # Enter app (.ipa) url
    "build": "Python Vanilla iOS",
    "name": "Sample Test - Python",
    "network": False,
    "visual": True,
    "video": True
}
```

- Set `app` to your app's `app_url`, of the form `lt://APP123456789123456789`, which the [app upload API](https://www.testmuai.com/support/docs/application-setup-via-api/) returns. For an app you uploaded on the Real Device dashboard, copy the App ID from the app's **Settings**, as shown in [uploading apps from the dashboard](https://www.testmuai.com/support/docs/application-setup-via-gui/).
- Set `isRealMobile` to `False` to run on virtual devices instead of real ones.
- Generate a capabilities set for any device and OS with the [Capabilities Generator](https://www.testmuai.com/capabilities-generator/). For every supported key, see [Appium automation capabilities](https://www.testmuai.com/support/docs/desired-capabilities-in-appium/), and for the full test that uses these capabilities, see how to [run your first Appium test](https://www.testmuai.com/support/docs/getting-started-with-appium-testing/).
