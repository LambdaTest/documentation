# Getting started with Mobile App Real Time Testing

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Real-Time Mobile App Testing allows you to test mobile applications directly on real devices in real time. It ensures that your app functions as intended, performs optimally, and provides a seamless user experience across various mobile operating systems such as Android and iOS. With TestMu AI, developers, testers, and QA professionals can interact with their mobile applications as end users would, on actual devices, without needing to manage an in-house device lab.

**Plan requirement**

The free plan includes 1 parallel session, limited 2-minute live sessions that renew each month, and 2 sessions of native app testing on emulators and simulators. Real devices, opened from **Switch to Real Devices**, are not part of the free plan or the Virtual Live plan: they need the Real Device Plus Live plan or an Enterprise plan. See [pricing](https://www.testmuai.com/pricing/) for the current plans.

## Launch the Virtual Machine

- From the left sidebar, open **Real Time**.
- Under **App Testing**, select **Virtual Mobile**.
- To test your application, enter its URL or upload your application from your local machine and select your **Device** - Android, iOS, or [ChromeOS](https://www.testmuai.com/support/docs/chrome-os-testing/), and its version.
- Afterwards click on the **Start** button to initiate the testing process.

## Dashboard Walkthrough
The Real-Time Testing dashboard provides an intuitive interface for managing your testing sessions:

- **Operating System Tabs :** Located at the top, this section allows you to toggle between different operating systems (Android, and iOS).

- **Device Selection Panel :** Allows you to filter devices by operating system (Android or iOS), manufacturer, and model. Lists popular devices, including the latest models, to test on.

- **Upload Apps :** In the dashboard, there is a section for uploading your mobile application. You can either:
  - **Provide a URL :** Use this if the app is hosted online or accessible via a direct link.
  - **Upload from Local System :** Use this option to upload the application file (APK/IPA) from your computer.

- **Tunnel :** For testing on environments that are not publicly accessible, configure the Tunnel settings to enable testing on staging or local sites.

- **Switch to Real Devices :** If you need to perform tests on physical devices, click on the Switch to Real Devices link to access TestMu AI's real device cloud.

- **Start Button :** Located on the right side of the URL field, this button initializes the testing session once you have chosen your device and browser configuration.

- Only the app owner (the user who uploaded the app to TestMu AI) can change its visibility settings. However, the app name can be changed by either the app owner or an organization admin.
- Only organization admins have permission to delete applications uploaded by any member of the organization. Members with the User or Guest role can only delete their own uploaded applications.
- Apps unused for 30 days are automatically removed from the dashboard. Using an app in any test resets its 30 days inactivity period.
