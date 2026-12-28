---
id: chrome-os-web-browser-testing
title: ChromeOS (Chromebook) Web Browser Testing
hide_title: false
sidebar_label: ChromeOS Web Browser Testing
description: Chromebook (ChromeOS) web browser testing with features like bug marking, IP geolocation, device controls, session recording, network throttling, and more for seamless testing.
keywords:
    - ChromeOS
    - ChromeOS webapp
    - TestMu AI
    - Virtual Testing
    - Emulator
    - Simulator
    - realtime
    - web browser
url: https://www.testmuai.com/support/docs/chrome-os-web-browser-testing/
site_name: TestMu AI
slug: chrome-os-web-browser-testing/
canonical: https://www.testmuai.com/support/docs/chrome-os-web-browser-testing/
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
      "@id": "https://www.testmuai.com/support/docs/chrome-os-web-browser-testing/"
    },
    "headline": "ChromeOS (Chromebook) Web Browser Testing",
    "description": "Chromebook (ChromeOS) web browser testing with features like bug marking, IP geolocation, device controls, session recording, network throttling, and more for seamless testing.",
    "url": "https://www.testmuai.com/support/docs/chrome-os-web-browser-testing/",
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
      "ChromeOS webapp",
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
    "dateModified": "2026-07-14T19:15:31+05:30"
  }) }}
/>
Test your website on a Chromebook (ChromeOS) browser in a Real Time session on <BrandName />. This document outlines how to leverage features like mark as bug, changing IP geolocation, in-depth device logs and network logs, etc. for your ChromeOS web browser testing.

To test an app instead, see [ChromeOS App Testing](/support/docs/chrome-os-app-testing/). For an overview of all ChromeOS options, see [ChromeOS (Chromebook) Testing](/support/docs/chrome-os-testing/).


## Steps to start your ChromeOS Web Browser Testing

**Step 1:** Click on the Real Time option from your <BrandName /> dashboard. <br />
**Step 2:** Click on the **Virtual Mobile** option in **Web Browser Testing** section. <br />
**Step 3:** Select the **ChromeOS** option, and enter your URL in the space provided. (We are using the <BrandName /> website for the demo purpose) <br />
**Step 4:** Select your screen resolution and click on **Start** button.

<video class="right-side" width="80%" controls id="vid">
<source src= {require('../assets/videos/real-time/chromeos/launch-chromos-web.mp4').default} style={{ height: '300px' }} type="video/mp4" />
</video>

## Device Controls
The Device Control feature allows you to perform certain actions with your device within your current test session:

- **Home:** Use this option to navigate to the device's home screen during a manual session.
- **Volume:** Adjust the device volume directly within your testing session, ensuring optimal audio levels for your tests.
- **Lock Device:** Lock or unlock your device seamlessly during testing sessions without interrupting your workflow.

<video class="right-side" width="80%" controls id="vid">
<source src= {require('../assets/videos/real-time/chromeos/device-control.mp4').default} style={{ height: '300px' }} type="video/mp4" />
</video>

## Screenshot
Capture clear screenshots of the current screen on your test device. Easily access and download these screenshots for future reference or bug reporting.
 
<img loading="lazy" src={require('../assets/videos/real-time/chromeos/screenshot.png').default} style={{ height: '350px' }} alt="Screenshot option in a ChromeOS browser testing session" className="doc_img"/>

## Record Session
Record your entire test session for detailed playback. A timer keeps track of recording duration, allowing you to pinpoint specific moments for review. You can click on the stop button to stop the video recording.

<video class="right-side" width="80%" controls id="vid">
<source src= {require('../assets/videos/real-time/chromeos/recording.mp4').default} style={{ height: '300px' }} type="video/mp4" />
</video> 

## Gallery
All screenshots and video recordings from test sessions are stored in the Gallery. To access, select Gallery from the left toolbar and you'll find the saved screenshots and videos. To download the screenshots or videos to your local machine, click on the Download icon. You can also mark them as bug by clicking on the Bug icon. To mark multiple screenshots as bugs, select the screenshots using the checkbox option, then click "Mark as Bug."

<img loading="lazy" src={require('../assets/videos/real-time/chromeos/gallery.png').default} style={{ height: '350px' }} alt="Gallery with saved screenshots and videos in a ChromeOS browser testing session" className="doc_img"/> 

## Mark as Bug
This feature allows you to mark any bug in your UI during the session. You can mark the bug in your UI via different shapes, texts and of different colors. You can also configure different project management tools with your session to create a ticket for the same.

You can also share that bug, save the image to the gallery or download that screenshot.
 
<video class="right-side" width="80%" controls id="vid">
<source src= {require('../assets/videos/real-time/chromeos/mark-bug.mp4').default} style={{ height: '300px' }} type="video/mp4" />
</video>
 
## IP Geolocation
The IP Geolocation feature enables you to simulate website and mobile experiences from 180+ countries by using local IP addresses. This allows you to test localized features such as pricing, languages, and product offerings. With IP Geolocation enabled, you can verify that your app's traffic is coming from a specific country, allowing for comprehensive global testing.
 
<img loading="lazy" src={require('../assets/videos/real-time/chromeos/ip.png').default} style={{ height: '350px' }} alt="IP Geolocation country selection in a ChromeOS browser testing session" className="doc_img"/>

## Files and Media
The [Upload and Download Files](/support/docs/real-time-upload-and-download-files/) feature allows to manage files directly within remote testing environments. This functionality streamlines the testing process by allowing seamless file transfers between local and remote environments across desktop and mobile platforms.
 
## Network Throttling
<BrandName />'s network throttling feature empowers you to simulate real-world network conditions (Offline, Slow 3G, Fast 3G, 4G, 5G and Custom) during testing. This allows you to assess your application performance under varying internet speeds, ensuring a seamless user experience across different network environments. You can leverage predefined network profiles or craft custom settings for comprehensive testing.

<img loading="lazy" src={require('../assets/videos/real-time/chromeos/network.png').default} style={{ height: '350px' }} alt="Network Throttling options in a ChromeOS browser testing session" className="doc_img"/>
 

<!-- ## Projects
The projects feature allows you to track your existing test session in an existing project.

 
<img loading="lazy" src={require('../assets/videos/real-time/chromeos/project.png').default} style={{ height: '350px' }} className="doc_img"/>
  -->

## Settings
The settings section offer the following features:
- **Idle Timeout :** This feature allows you to set the idle timeout for your test session. The default Idle Timeout is 5 minutes and the maximum limit is 60 minutes.
- **Time Zone :** With this feature, you can select the time zone of your preferred region that align with your testing needs.
- **Keyboard Input :** With this feature, you can change the language in your test session for a more localized testing experience.

<video class="right-side" width="80%" controls id="vid">
<source src= {require('../assets/videos/real-time/chromeos/settings.mp4').default} style={{ height: '300px' }} type="video/mp4" />
</video>
 

## Switch
This feature allows you to switch between devices, browser and their OS versions without exiting your current test session.

<img loading="lazy" src={require('../assets/videos/real-time/chromeos/switch.png').default} style={{ height: '350px' }} alt="Switch option for changing device, browser and OS version in a ChromeOS browser testing session" className="doc_img"/>

## End Session
By clicking on the end session button, you can close your current test session.

<img loading="lazy" src={require('../assets/videos/real-time/chromeos/end-session.png').default} style={{ height: '350px' }} alt="End Session button in a ChromeOS browser testing session" className="doc_img"/>

## Advance Tools

### Chrome DevTools
Chrome DevTools offer a comprehensive suite of features to inspect and debug web pages. Here's how DevTools can help you with styles, event listeners, DOM breakpoints, properties, and accessibility:

- **Styles:** Inspect and modify CSS styles directly on the webpage. See applied, inherited, and final computed styles.
- **Event Listeners:** View, disable, and set breakpoints on event listeners associated with elements to debug event handling.
- **DOM Breakpoints:**  Pause script execution when specific changes occur in the DOM tree for efficient debugging of dynamic content.
- **Inspect & Modify Element Properties:**  View detailed information about each element, including type, class names, IDs, attributes, and JavaScript variable values. Modify properties for testing or temporary adjustments.
- **Accessibility Tools:**  Identify and address potential accessibility issues with the built-in audit tool, color contrast checker, and vision deficiency simulator.

<img loading="lazy" src={require('../assets/videos/real-time/chromeos/dev-tools.png').default} style={{ height: '350px' }} alt="Developer tools in a ChromeOS browser testing session" className="doc_img"/>
