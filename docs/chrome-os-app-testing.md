---
id: chrome-os-app-testing
title: ChromeOS App Testing
hide_title: false
sidebar_label: ChromeOS App Testing
description: "Upload your app and test it live on a virtual ChromeOS device with device controls, screenshots, session recording, IP geolocation and network throttling."
keywords:
    - ChromeOS
    - ChromeOS App
    - TestMu AI
    - Virtual Testing
    - Emulator
    - Simulator
    - real time
    - application
url: https://www.testmuai.com/support/docs/chrome-os-app-testing/
site_name: TestMu AI
slug: chrome-os-app-testing/
canonical: https://www.testmuai.com/support/docs/chrome-os-app-testing/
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
      "@id": "https://www.testmuai.com/support/docs/chrome-os-app-testing/"
    },
    "headline": "ChromeOS App Testing",
    "description": "Upload your app and test it live on a virtual ChromeOS device with device controls, screenshots, session recording, IP geolocation and network throttling.",
    "url": "https://www.testmuai.com/support/docs/chrome-os-app-testing/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Real Time",
    "keywords": [
      "ChromeOS",
      "ChromeOS App",
      "TestMu AI"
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
    "dateModified": "2026-07-15T17:08:19+05:30"
  }) }}
/>
You can test an app on ChromeOS online, without owning a Chromebook. Open **Real Time** > **Virtual Mobile** under **App Testing**, select **ChromeOS**, upload your app and click **Start**. During the session you can take screenshots, record, log bugs, change the IP location, throttle the network and read device, network and app logs.

Testing a website instead? See [ChromeOS web browser testing](/support/docs/chrome-os-web-browser-testing/).

To test a website instead, see [ChromeOS Web Browser Testing](/support/docs/chrome-os-web-browser-testing/). For an overview of all ChromeOS options, see [ChromeOS (Chromebook) Testing](/support/docs/chrome-os-testing/).

## Steps to start your ChromeOS App Testing

**Step 1:** Click on the Real Time option from your <BrandName /> dashboard.<br />
**Step 2:** Click on the **Virtual Mobile** option in **App Testing** section.<br />
**Step 3:** Select the **ChromeOS** option, and upload your application to the <BrandName />. (We are using the sample application for the demo purpose)<br />
**Step 4:** Select your screen resolution and click on **Start** button.

<video class="right-side" width="80%" controls id="vid">
<source src= {require('../assets/videos/real-time/chromeos-app/launch-chrome-app.mp4').default} style={{ height: '300px' }} type="video/mp4" />
</video>

## Device Controls
The Device Control feature allows you to perform certain actions with your device within your current test session:

- **Home:** Use this option to navigate to the device's home screen during a manual session.
- **Volume:** Adjust the device volume directly within your testing session, ensuring optimal audio levels for your tests.
- **Lock Device:** Lock or unlock your device seamlessly during testing sessions without interrupting your workflow.

<video class="right-side" width="80%" controls id="vid">
<source src= {require('../assets/videos/real-time/chromeos-app/device-control.mp4').default} style={{ height: '300px' }} type="video/mp4" />
</video>

## App Controls
This provide programmatic control over the applications installed within the emulator (e.g., install new app, kill the existing app, or uninstall the app).  App Controls give you the power to do it all programmatically. This streamlines your testing process by eliminating the need for manual app manipulation within the emulator.
  
<img loading="lazy" src={require('../assets/videos/real-time/chromeos-app/app-control.png').default} style={{ height: '350px' }} alt="App Controls panel in a ChromeOS app testing session" className="doc_img"/>

## Screenshot
Screenshots remain a cornerstone for capturing static images of the current emulator screen.  These screenshots serve as invaluable visual references throughout the testing process, aiding in bug reporting, test case documentation, and visual regression testing.

<video class="right-side" width="80%" controls id="vid">
<source src= {require('../assets/videos/real-time/chromeos-app/screenshot.mp4').default} style={{ height: '300px' }} type="video/mp4" />
</video>
 
## Record Session
This allows you to record a video of your testing session, providing a detailed playback for in-depth bug analysis, test case demonstrations, and comprehensive test case documentation.

<video class="right-side" width="80%" controls id="vid">
<source src= {require('../assets/videos/real-time/chromeos-app/record-session.mp4').default} style={{ height: '300px' }} type="video/mp4" />
</video>
 
## Gallery
All screenshots and video recordings from test sessions are stored in the Gallery. To access, select Gallery from the left toolbar and you'll find the saved screenshots and videos. To download the screenshots or videos to your local machine, click on the Download icon. You can also mark them as bug by clicking on the Bug icon. To mark multiple screenshots as bugs, select the screenshots using the checkbox option, then click "Mark as Bug."
 
<video class="right-side" width="80%" controls id="vid">
<source src= {require('../assets/videos/real-time/chromeos-app/gallery.mp4').default} style={{ height: '300px' }} type="video/mp4" />
</video>
 
## Mark as Bug
It empowers you to streamline bug reporting within the testing environment itself. Encounter a UI glitch? Simply capture a screenshot, optionally annotate it with relevant details using shapes, text, and color coding, and seamlessly report the bug via your preferred integrated project management tool. This integration eliminates the need for context switching and facilitates efficient bug reporting.
  
<video class="right-side" width="80%" controls id="vid">
<source src= {require('../assets/videos/real-time/chromeos-app/mark-bug.mp4').default} style={{ height: '300px' }} type="video/mp4" />
</video>
 

## IP Geolocation
This transcends basic location selection. It allows you to spoof the IP address of your emulated device, simulating various geographical locations across 180+ countries. This enables you to test geo-restricted features, localized content delivery, and the overall user experience for a global audience.
  
<img loading="lazy" src={require('../assets/videos/real-time/chromeos-app/ip-location.png').default} style={{ height: '350px' }} alt="IP Geolocation country selection in a ChromeOS app testing session" className="doc_img"/>

## Files and Media
The [Upload and Download Files](/support/docs/real-time-upload-and-download-files/) feature allows to manage files directly within remote testing environments. This functionality streamlines the testing process by allowing seamless file transfers between local and remote environments across desktop and mobile platforms.
 
## Network Throttling
<BrandName />'s network throttling feature empowers you to simulate real-world network conditions (Offline, Slow 3G, Fast 3G, 4G, 5G and Custom) during testing. This allows you to assess your application performance under varying internet speeds, ensuring a seamless user experience across different network environments. You can leverage predefined network profiles or craft custom settings for comprehensive testing.  
<img loading="lazy" src={require('../assets/videos/real-time/chromeos-app/network.png').default} style={{ height: '350px' }} alt="Network Throttling options in a ChromeOS app testing session" className="doc_img"/>
 

<!-- ## Projects
Organizes your testing sessions within the <BrandName /> platform by grouping them into projects for better manageability and collaboration.

  
<img loading="lazy" src={require('../assets/videos/real-time/chromeos-app/projects.png').default} style={{ height: '350px' }} className="doc_img"/>
  -->

## Settings
The settings section offer the following features:
- **Idle Timeout :** This feature allows you to set the idle timeout for your test session. The default Idle Timeout is 5 minutes and the maximum limit is 60 minutes.
- **Time Zone :** With this feature, you can select the time zone of your preferred region that align with your testing needs.
- **Keyboard Input :** With this feature, you can change the language in your test session for a more localized testing experience.

<img loading="lazy" src={require('../assets/videos/real-time/chromeos-app/setting.png').default} style={{ height: '350px' }} alt="Settings panel with time zone and keyboard input options in a ChromeOS app testing session" className="doc_img"/>
 

## Switch
Switch allows you to seamlessly switch between multiple emulated devices within the same project.  This eliminates the need to tear down and rebuild individual emulators, streamlining your testing workflow and enabling you to compare app behavior across different ChromeOS device configurations.

<img loading="lazy" src={require('../assets/videos/real-time/chromeos-app/switch-app.png').default} style={{ height: '350px' }} alt="Switch option for changing devices in a ChromeOS app testing session" className="doc_img"/>

## End Session
Terminates the current emulator instance, freeing up resources and allowing you to start a fresh session with a clean slate.

<img loading="lazy" src={require('../assets/videos/real-time/chromeos-app/end-session-app.png').default} style={{ height: '350px' }} alt="End Session button in a ChromeOS app testing session" className="doc_img"/>

## Advance Tools

<video class="right-side" width="80%" controls id="vid">
<source src= {require('../assets/videos/real-time/chromeos-app/advance-tool.mp4').default} style={{ height: '300px' }} type="video/mp4" />
</video>

### UI Inspector
This is designed to examine and interact with the user interface (UI) elements of your mobile apps, or desktop applications. It acts like a behind-the-scenes detective, allowing you to delve into the inner workings of your app's interface.

### DevTools
This provide access to all types of logs (Device, Network, and App) and you can also sort them as per their status (Activity, Warning, Debug, Error). You can also download these logs.

### Adb Shell
It provides a Unix-like shell environment, allowing you to execute commands on the device itself. It is used for interacting with the Android operating system directly on a connected Android device or emulator.
