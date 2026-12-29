---
id: appium-app-performance
title: Application Performance Analytics
hide_title: true
sidebar_label: App Performance Analytics
description: Track CPU, memory, network, and startup metrics with App Profiling during Appium tests on TestMu AI real Android and iOS devices.
keywords:
- regular expression testmu ai
- regular expression app automation

url: https://www.testmuai.com/support/docs/appium-app-performance-analytics/
site_name: TestMu AI
slug: appium-app-performance-analytics/
canonical: https://www.testmuai.com/support/docs/appium-app-performance-analytics/
toc_max_heading_level: 2
---

import CodeBlock from '@theme/CodeBlock';
import {YOUR_LAMBDATEST_USERNAME, YOUR_LAMBDATEST_ACCESS_KEY} from "@site/src/component/keys";
import BrandName, { BRAND_URL } from '@site/src/component/BrandName';
import RealDeviceTag from '@site/src/component/realDevice';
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
      "@id": "https://www.testmuai.com/support/docs/appium-app-performance-analytics/"
    },
    "headline": "Application Performance Analytics",
    "description": "Learn more about the metrics that are crucial in tracking the performance of your app.",
    "url": "https://www.testmuai.com/support/docs/appium-app-performance-analytics/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "App Automation",
    "keywords": [
      "regular expression testmu ai",
      "regular expression app automation"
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
        "name": "You can enable performance tracking in your existing automation tests with the following capability",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "\"appProfiling\" : true;"
      }
    ],
    "dateModified": "2026-09-10T15:46:57+05:30"
  }) }}
/>

<RealDeviceTag value="Real Device" />

# Application Performance Analytics

App performance analytics on TestMu AI surface CPU, memory, network, and frame-rate metrics captured during Appium runs on real Android and iOS devices, helping you detect bottlenecks, startup delays, and resource leaks early so you can optimize apps before release.

App performance is critical factor for user satisfaction and adoption. Identifying and resolving bottlenecks early is essential for delivering a high-quality experience but it requires constant monitoring and optimization across various device metrics. <BrandName />’s App Profiling feature helps you to detect and optimize performance issues before release by providing real-time insights into key metrics like CPU usage, memory consumption, and network activity on real devices.

You can enable performance tracking in your existing automation tests with the following capability:

<VerifiedTag value="Verified" />

```javascript
"appProfiling" : true;
```

> This feature is available for Appium tests on **iOS and Android (version 9+)**. For full functionality, ensure the `resignApp` capability is set to `true`.

:::tip Need deeper metrics?
[Advanced App Profiling](/support/docs/advanced-app-profiling/) adds janky and frozen frames, Time to Initial Display, video-measured page load times, disk read and write, battery power and thermal state. Use `advancedProfiling: true` in place of `appProfiling: true`. It needs a separate plan: reach out to our support team to get it enabled.
:::

App Profiling records metrics during Appium runs on cloud devices; for call-stack profiling on a local device, see our [Xcode Instruments guide](https://www.testmuai.com/blog/xcode-instruments/) for iOS or our [Android Profiler guide](https://www.testmuai.com/blog/android-profiler/) for Android.

<img loading="lazy" src={require('../assets/images/appium-app/app-profiling.png').default} alt="cmd" width="768" height="373" className="doc_img"/>

## App Performance Metrics and Units

The table lists each metric App Profiling records during an Appium session on a real device and the unit the dashboard shows it in.

| Metric | Unit | What it shows |
|---|---|---|
| App CPU Usage | % | CPU used by your app, with its maximum and average in the summary |
| System CPU Usage | % | Total CPU usage across the system |
| App Memory Usage | MB | Memory consumed by your app, with its maximum and average in the summary |
| System Memory Usage | MB | Overall memory consumption during the session |
| Available Memory | MB | Remaining memory available for use |
| App Disk | MB | Disk space consumed by your app, with its maximum and average in the summary |
| System Disk | MB | Disk space used by the entire system, including the operating system and background processes |
| Frame Rate | fps | Frames per second across the session; a rate close to 60 fps or higher is typically desired |
| Network Download and Upload | KB or MB | Data the app downloaded and uploaded during the session |
| Battery Consumption | mAh | Battery consumed while using the app (Android only) |
| Temperature | °C | Temperature of the device battery during app usage |
| Cold Startup Time | ms | Time the app takes to launch from a complete shutdown (Android) |
| Hot Startup Time | ms | Time the app takes to resume from the background (Android) |
| ANR Count | Count | Times the app stopped responding, with a log dump for each event (Android only) |
| App Crashes | Count | Times the app crashed during the session |

## Basic Summary
Here is a description of each metric from the App Profiling summary:

- **Cold Startup Time :** Time taken by the app to launch from a complete shutdown or a non-running state. A lower cold startup time improves user experience, as it reduces wait time when the app is opened for the first time.
- **Hot Startup Time :** Time taken by the app to resume from a background state. A fast hot startup ensures that users can quickly switch between apps without delays.
- **Maximum CPU Utilisation :** It indicates the peak percentage of CPU consumed by the app during its execution. High CPU utilization can affect other processes and contribute to battery drain, so it's important to keep it optimized.
- **Average CPU :** Average CPU utilization gives a more balanced view of the app’s typical CPU usage during a session. This value helps assess the app’s efficiency in resource usage over time.
- **Maximum Memory Usage :** It refers to the highest amount of RAM consumed by the app during the session. Monitoring this metric helps developers ensure that their app doesn't consume excessive memory, which can lead to slower performance or crashes on low-memory devices.
- **Average Memory Usage :** Average memory usage shows the typical amount of memory used by the app. This value is useful for identifying memory leaks and optimizing the overall resource consumption of the application.
- **Maximum Disk Usage :** Highest amount of storage consumed by the app on the device. Keeping disk usage minimal helps improve app performance and ensures better storage management for end users.
- **Average Disk Usage :** It reflects the typical amount of storage space used by the app over time. This metric is important for identifying opportunities to reduce the app’s footprint on the device's storage.
- **Average Frame Rate :** The frame rate measures the smoothness of the app’s graphical rendering. A higher frame rate (measured in frames per second or fps) indicates smoother animations and a better visual experience. A rate close to 60 fps or higher is typically desired for smooth app performance.
- **Network Download/Upload :** This metric tracks the amount of data downloaded and uploaded by the app during the session. Monitoring network usage helps developers optimize how the app handles data transmission to ensure it uses bandwidth efficiently.
- **Application Not Responding :** ANR events occur when the app becomes unresponsive and prompts the user to wait or close the app. A value of zero indicates the app has not faced any ANR issues, which is crucial for maintaining a stable and responsive app. You can also ANR Dumps, and Data logs.
- **App Crashes :** This metric tracks the number of times the app has crashed during the session. Zero crashes indicate that the app is stable, ensuring a reliable user experience.

## Key Performance Metrics

### 1. CPU Consumption
The CPU handles all operations within a mobile device. High CPU usage impacts overall system performance and drains the battery faster. By monitoring CPU consumption, you can pinpoint which features are resource-heavy and optimize them for better performance. <BrandName /> provides two CPU metrics in a time-series format:

- **System CPU Usage (%):** Total CPU usage across the system.
- **App CPU Usage (%):** CPU usage specific to your app.

Using these insights, you can minimize CPU-intensive operations, delivering a smoother user experience and enhancing device efficiency.

<img loading="lazy" src={require('../assets/images/appium-app/cpu.png').default} alt="cmd" width="768" height="373" className="doc_img"/>

### 2. Memory Consumption
RAM is a critical resource for mobile apps. Excessive memory consumption can lead to memory leaks, degraded performance, and application crashes.

<BrandName /> offers three memory metrics:
- **System Memory Usage (MB):** Overall memory consumption during the session.
- **App Memory Usage (MB):** Memory consumed by your application.
- **Available Memory (MB):** Remaining memory available for use.

By tracking these, you can optimize memory utilization and prevent crashes caused by memory leaks.
<img loading="lazy" src={require('../assets/images/appium-app/memory.png').default} alt="cmd" width="768" height="373" className="doc_img"/>

### 3. Disk Usage
The Disk Usage metric provides insights into how much disk space is being utilized by both the system and the application during a session. Monitoring disk usage is crucial for optimizing storage consumption and ensuring efficient app performance, especially on devices with limited storage capacity.

- **System Disk (MB):** Indicates the total amount of disk space used by the entire system, including the operating system and other background processes, displayed in megabytes (MB).
- **App Disk (MB):** Shows the disk space specifically consumed by your application (App Under Test) during the session, helping you track how much space your app is utilizing and whether it might cause storage-related issues.

<img loading="lazy" src={require('../assets/images/appium-app/disk.png').default} alt="cmd" width="768" height="373" className="doc_img"/>

### 4. Rendering (Frame Rate)
Smooth rendering directly affects how responsive your app feels to users. Rendering performance is a typical performance issue that any app faces. It is measured at different stages in the app’s lifecycle to ensure that users do not have a bad experience with the app. 

<BrandName /> measures your app's Frames Per Second (FPS) across its lifecycle, which helps you identify performance bottlenecks in rendering and improve user experience.

- **Frames Per Second (FPS):** Real-time measurement of rendering performance throughout the session.

<img loading="lazy" src={require('../assets/images/appium-app/rendering.png').default} alt="cmd" width="768" height="373" className="doc_img"/>

### 5. Network Usage
Understanding how your app utilizes network resources is essential for optimizing data transfer and ensuring efficient performance.

<BrandName /> tracks:
- **Download Size (MB):** Amount of data downloaded during the session.
- **Upload Size (MB):** Amount of data uploaded during the session.

This helps you to monitor:

- **Data Efficiency:** Optimize data usage to enhance performance and reduce costs.
- **Performance Optimization:** Identify and mitigate high network usage areas that may affect app responsiveness.

<img loading="lazy" src={require('../assets/images/appium-app/network.png').default} alt="cmd" width="768" height="373" className="doc_img"/>

### 6. Battery Consumption
Apps that consume excessive battery negatively affect user experience. With <BrandName />, you can monitor how your app impacts battery drain, identify features that are energy hogs, and optimize them. This will help extend battery life for devices running your app.

- **Battery Drain Rate:** Amount of battery consumed while using the app.

<img loading="lazy" src={require('../assets/images/appium-app/battery.png').default} alt="cmd" width="768" height="373" className="doc_img"/>

:::note
Battery consumption data is only displayed for Android applications. This feature is not available for iOS applications. 
:::

### 7. Temperature Monitoring
High device temperature can degrade performance and harm the user experience. <BrandName /> lets you monitor battery temperature during app usage, helping you optimize features causing excessive heat generation and reducing the risk of device overheating.

- **Temperature:** Temperature of the device battery during app usage.

<img loading="lazy" src={require('../assets/images/appium-app/temperature.png').default} alt="cmd" width="768" height="373" className="doc_img"/>

### 8. ANR (Application Not Responding)

Sometimes, your application stops responding, and you receive a pop-up to wait or close the app. Application freezes and crashes are frustrating for users. <BrandName /> provides detailed logs on ANR events, that helps you diagnose the root causes and eliminate them.

> Currently, ANR monitoring is available for **Android devices** only.

Metrics Provided:

- **ANR Count:** Number of times the app encountered ANR during the session.
- **Log Dumps:** Detailed logs for each ANR event to aid in troubleshooting.

To find out why an ANR happens, see [Android ANR: causes, thresholds and fixes](https://www.testmuai.com/blog/android-anr/).

### 9. Application Start-up Time
Application start-up time significantly impacts the first impression and overall user experience. Slow startup times create a poor first impression. <BrandName /> tracks both cold and hot startup times for Android devices, giving you the data needed to reduce delays and deliver a faster app launch.

## Fetch your App Profiling details via API
<BrandName /> provides an API that allows you to programmatically access detailed app profiling metrics captured during your test sessions. By integrating this API into your CI/CD pipelines or automation frameworks, you can fetch real-time data such as CPU usage, memory consumption, disk usage, and network activity for deeper analysis. This enables continuous monitoring and performance optimization without manual intervention.

To retrieve profiling details, simply make a request to the <BrandName /> API using your **authentication token (username and access key)** and the relevant **session ID**. The response will include comprehensive metrics in JSON format, allowing easy integration with other tools or reporting systems for further insights.

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
  <CodeBlock className="language-bash">
    {`https://${ YOUR_LAMBDATEST_USERNAME()}:${ YOUR_LAMBDATEST_ACCESS_KEY()}@mobile-api.lambdatest.com/mobile-automation/api/v1/sessions/SESSION_ID/log/appmetrics`}
  </CodeBlock>
</div>

**Step 1:** Run your app automation test on the Real Device Cloud.

**Step 2:** Get your **SESSION_ID** from the **Meta Data** section. 
<img loading="lazy" src={require('../assets/images/appium-app/meta-data.png').default} alt="cmd" width="768" height="373" className="doc_img"/>

**Step 3:** Replace the `YOUR_SESSION_ID` parameter in the given API with your actual session id.

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
  <CodeBlock className="language-bash">
    {`https://${ YOUR_LAMBDATEST_USERNAME()}:${ YOUR_LAMBDATEST_ACCESS_KEY()}@mobile-api.lambdatest.com/mobile-automation/api/v1/sessions/YOUR_SESSION_ID/log/appmetrics`}
  </CodeBlock>
</div>

**Step 4:** Now go to any API testing platform, and pass the above URL (GET Method) to fetch the relevant results.

<img loading="lazy" src={require('../assets/images/appium-app/app-profiling-api-result.png').default} alt="cmd" width="768" height="373" className="doc_img"/>



> Got any questions?<br/>
> Please reach out at our <span className="doc__lt" onClick={() => window.openLTChatWidget()}>**24x7 Chat Support**</span> or you could also mail us at [support@testmuai.com](mailto:support@testmuai.com).


