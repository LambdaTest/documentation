---
id: advanced-app-profiling
title: Advanced App Performance Analytics
hide_title: true
sidebar_label: Advanced Performance Analytics
description: Profile native Android and iOS apps on real devices with Advanced App Profiling - janky and frozen frames, TTID, video-measured page loads, disk I/O, battery power and thermal state, synced to the session video.
keywords:
  - advanced app profiling
  - app performance analytics
  - advancedProfiling capability
  - page load time mobile app
  - janky frames
  - time to initial display
  - real device performance testing
  - appium performance testing
url: https://www.testmuai.com/support/docs/advanced-app-profiling/
site_name: TestMu AI
slug: advanced-app-profiling/
canonical: https://www.testmuai.com/support/docs/advanced-app-profiling/
toc_max_heading_level: 3
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import BrandName, { BRAND_URL } from '@site/src/component/BrandName';
import RealDeviceTag from '@site/src/component/realDevice';
import NewTag from '../src/component/newTag';

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/advanced-app-profiling/"
    },
    "headline": "Advanced App Performance Analytics",
    "description": "Profile native Android and iOS apps on real devices with Advanced App Profiling - janky and frozen frames, TTID, video-measured page loads, disk I/O, battery power and thermal state, synced to the session video.",
    "url": "https://www.testmuai.com/support/docs/advanced-app-profiling/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "App Automation",
    "keywords": [
      "advanced app profiling",
      "app performance analytics",
      "advancedProfiling capability",
      "page load time mobile app",
      "janky frames"
    ],
    "proficiencyLevel": "Intermediate",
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
        "name": "Enable Advanced App Profiling in an Appium test",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JSON",
        "text": "\"advancedProfiling\": true"
      }
    ],
    "dateModified": "2026-12-28T10:00:00+05:30"
  }) }}
/>

<RealDeviceTag value="Real Device" />

# Advanced App Performance Analytics <NewTag value="New" />

Advanced App Profiling records everything [App Profiling](/support/docs/appium-app-performance-analytics/) records, plus the metrics that explain why a screen feels slow. These are janky and frozen frames, Time to Initial Display, page load times measured from the session video, disk reads and writes, battery power and thermal state. It runs on real Android and iOS devices, in Appium automation and in App Live manual sessions. You need no SDK, no change to your app and no change to your test code.

Turn it on with one capability:

```json
"advancedProfiling": true
```

:::info Separate plan required
Advanced App Profiling is not included in the standard Real Device plans. It needs a separate plan on top of your Real Device plan and is then enabled for your whole organization.

- **To get it enabled:** reach out to our <span className="doc__lt" onClick={() => window.openLTChatWidget()}>**24x7 Chat Support**</span> or mail us at [support@testmuai.com](mailto:support@testmuai.com) with your organization name. The team shares the plan details, enables the feature and helps you set up your first profiled run.
- **Until it is enabled:** `advancedProfiling: true` has no effect, the **Advance App Profiling** toggle stays hidden in App Live, and the report shows the standard App Profiling metrics only.
- **Standard App Profiling keeps working.** You can keep using `appProfiling: true` on your current plan while you wait.
:::

<img loading="lazy" src={require('../assets/images/appium-app/advanced-app-profiling-comparison.webp').default} alt="App Profiling compared with Advanced App Profiling: the advanced tier adds janky and frozen frames, TTID, video-measured page loads, network rates, disk I/O, battery power and thermal state" width="768" height="324" className="doc_img"/>

The left card is what `appProfiling: true` records today. The right card is what `advancedProfiling: true` records in the same session report: everything on the left, plus the rows marked **New**. You change one capability and keep the same report, the same dashboard and the same Insights widgets.

## What Advanced App Profiling Adds

Standard App Profiling tells you that the app used 40% CPU or rendered 48 fps on average. Advanced App Profiling tells you which screen caused it, how long that screen took to appear for the user, and how many frames stuttered while it loaded.

| Question you need answered | App Profiling | Advanced App Profiling |
|---|---|---|
| How much CPU and memory did the app use? | Yes | Yes |
| Did scrolling stutter, and how badly? | Average FPS only | FPS plus janky and frozen frame counts |
| How long until the first screen appeared? | Cold and hot startup | Plus Time to Initial Display (TTID) on Android |
| How long did the Login or Checkout screen take to load? | No | Yes, measured from the video for each label |
| Is the app writing to storage too often? | Disk usage | Plus disk read and write |
| Is the app draining the battery or heating the device? | Battery mAh and temperature (Android) | Plus battery power in watts (Android and iOS) and thermal state (iOS) |
| Which requests did the app make? | Upload and download totals | Plus network rates over time and a HAR file when network logs are on |

## How It Works

<img loading="lazy" src={require('../assets/images/appium-app/advanced-app-profiling-how-it-works.webp').default} alt="Four steps: enable the capability, capture metrics on the real device, mark screens with labels, analyze in the session report and Insights" width="768" height="258" className="doc_img"/>

1. **Enable.** Pass `advancedProfiling: true` in an Appium test, or turn on **Advance App Profiling** for the app in App Live.
2. **Capture.** A profiler samples the app process on the real device for the whole session, alongside the session video.
3. **Mark screens (optional).** Wrap a flow such as login or checkout in start and end labels from your test code, or add a label after the run. <BrandName /> measures each labelled page load from the video frames.
4. **Analyze.** Read the session report, track trends across runs in [App Profiling Insights](/support/docs/insights-app-profiling/), and get alerts when a run breaches your SLA thresholds.

Steps 1, 2 and 4 need no change to your test. Step 3 is the only one that touches test code, and you can skip it and add labels from the report after the run instead.

## Enable Advanced App Profiling in Appium Tests

Add `advancedProfiling` to the capabilities of any Appium test that runs on a real device:

```json
{
  "platformName": "android",
  "deviceName": "Galaxy S24",
  "platformVersion": "14",
  "app": "lt://APP_ID",
  "isRealMobile": true,
  "advancedProfiling": true,
  "network": true,
  "devicelog": true,
  "video": true,
  "build": "Checkout performance",
  "name": "Checkout flow - Galaxy S24"
}
```

- **Use `advancedProfiling` in place of `appProfiling`, not alongside it.** Advanced App Profiling already includes every App Profiling metric.
- **Keep the session video on.** Page load times are measured from the video, so a session recorded with `video: false` has no page load data.
- **Turn on `network: true` for request-level data.** The HAR file and the Network tab are added only when network logs are captured.
- **Turn on `devicelog: true` for launch and activity data.** Time to Initial Display and activity timings come from the device logs.
- **Leave app resigning on.** Profiling needs a resigned app, so do not set `resignApp: false`.

The results appear in the **App Profiling** tab of the test on the App Automation dashboard, beside **All Commands**, **Logs**, **Network** and **Meta Data**. The metrics are processed after the session ends, so the tab fills in a few minutes after the test finishes.

## Enable Advanced App Profiling in App Live

<img loading="lazy" src={require('../assets/images/appium-app/advanced-app-profiling-app-live-toggle.webp').default} alt="App Settings dialog in App Live with the Advance App Profiling toggle switched on" width="768" height="362" className="doc_img"/>

1. Go to **Real Devices > App Testing** and open the **App Settings** of your uploaded app.
2. Switch on **Advance App Profiling**, then click **Save Changes**. The setting is stored with the app, so every App Live session on it is profiled.
3. Start the session, then start profiling from the session toolbar. You can start and stop profiling several times; each run becomes its own profiling segment.
4. End the session. The report is saved to the [Manual Tests Sessions Dashboard](/support/docs/manual-tests-dashboard/).

The toggle sits in the right-hand column of **App Settings**, below **Video Injection**, with the hint "Enable to monitor CPU, memory, network, and other performance metrics during the session". The three callouts in the image map to steps 1 and 2:

| Callout | What it shows |
|---|---|
| 1 | The **Advance App Profiling** row. It appears only after the plan is enabled for your organization. |
| 2 | The toggle. Switch it on once per app; the setting is saved with the app, not with the session. |
| 3 | **Save Changes**. The setting applies to sessions started after you save, not to a session that is already running. |

App resigning stays on while profiling is enabled, because profiling needs a resigned app.

Profiling must be switched on before the session starts. For the full manual workflow, including profiling segments and log capture, see [Manual App Profiling](/support/docs/manual-app-profiling/).

## Measure Page Load Time with Labels

<img loading="lazy" src={require('../assets/images/appium-app/advanced-app-profiling-page-labels.webp').default} alt="Timeline with start and end labels around a Login flow and a Checkout flow, each with its measured load time against the SLA" width="768" height="351" className="doc_img"/>

In the image, each dark marker is one hook call from the test (`start "Login"`, `end "Login"`), and each coloured bar is the load time measured between a pair of markers. The **Login** bar is inside the SLA. The **Checkout** bar is red because its 3.42 s is over the default Label Page Load SLA: green under 2.5 s, amber from 2.5 s to 3.0 s, red over 3.0 s. An admin can change these thresholds for the organization.

A label marks a window of the session, such as the time from tapping **Log in** until the home screen appears. <BrandName /> analyzes the video frames inside that window and reports the real on-screen load time for the label. Because it is measured from the video, the result reflects what the user saw, including slow images, spinners and layout shifts that a log line would miss.

### Add Labels from Your Test Code

Send `lambda-performance-label` with `action: "start"` before the step that triggers the load, and with `action: "end"` and the same `name` after the screen is ready:

<Tabs className="docs__val" groupId="language">
<TabItem value="python" label="Python" default>

```python
driver.execute_script("lambda-performance-label", {
    "action": "start",
    "name": "Checkout",
    "label_type": "page-load"
})

driver.find_element(AppiumBy.ACCESSIBILITY_ID, "Place order").click()

driver.execute_script("lambda-performance-label", {
    "action": "end",
    "name": "Checkout",
    "label_type": "page-load"
})
```

</TabItem>
<TabItem value="java" label="Java">

```java
Map<String, Object> start = new HashMap<>();
start.put("action", "start");
start.put("name", "Checkout");
start.put("label_type", "page-load");
((JavascriptExecutor) driver).executeScript("lambda-performance-label", start);

driver.findElement(AppiumBy.accessibilityId("Place order")).click();

Map<String, Object> end = new HashMap<>(start);
end.put("action", "end");
((JavascriptExecutor) driver).executeScript("lambda-performance-label", end);
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
await driver.execute("lambda-performance-label", {
  action: "start",
  name: "Checkout",
  label_type: "page-load"
});

await (await driver.$("~Place order")).click();

await driver.execute("lambda-performance-label", {
  action: "end",
  name: "Checkout",
  label_type: "page-load"
});
```

</TabItem>
</Tabs>

| Argument | Required | Description |
|---|---|---|
| `action` | Yes | `start` opens the label window and `end` closes it. |
| `name` | Yes | The label name shown in the report and in the **Page Label** filter in Insights. Use the same name for the start and end calls. |
| `label_type` | Yes | `page-load`. |
| `data.startSensitivity`, `data.endSensitivity` | No | How sensitive the video analysis is when it detects the start and the end of the load, from `0` to `1`. Leave them out to use the default of `0.9`. |

### Add Labels after the Run

You do not need a hook in your test to measure a page load. On a finished session you can add the label by hand from the report, without rerunning the test. This is useful when you spot a slow transition in the video that your test did not label, or when you cannot change the test code.

<img loading="lazy" src={require('../assets/images/appium-app/advanced-app-profiling-add-label.webp').default} alt="Add Label form in the App Profiling tab with Label Name, Start and End Time, Detection Sensitivity and the Add Label button" width="768" height="387" className="doc_img"/>

1. Open the **App Profiling** tab of the session and play the video to find the screen change you want to measure. Note the time where it starts and where it ends.
2. In **Analysis Labels**, click **+ Add Label**. To pick the window visually, drag across a graph instead.
3. Fill in the **Add Label** form:

   | Field | What to enter |
   |---|---|
   | **Label Name** | Required. The name shown on the timeline, in the label details and in the **Page Label** filter in Insights, for example `page_load` or `Checkout`. |
   | **Start & End Time** | The window to analyze, as `hh:mm:ss` on the session video. It opens with the full session, `00:00:00` to the end of the video, so narrow it until it brackets the load: start just before the tap and end after the new screen has settled. |
   | **Detection Sensitivity** | How easily a change on screen counts as a screen change, from `0` to `1`. The default is `0.90`. Hover the info icon for the definition. |

4. Click **Add Label**. The label appears as a chip in **Analysis Labels**, and the count beside the heading goes up by one.

<BrandName /> then analyzes the video frames inside the window. While it runs, the label shows in grey on the **Page Load** track. When it completes, the measured load is drawn in blue. Click the label to read its results: see [Page Label Details](#page-label-details).

A label added from the report is measured the same way as a label from test code, and it shows up under the same name in the **Page Label** filter in Insights. Its **Source** in the details reads **Manual**.

:::tip
Keep the window tight. A window that spans several screens measures all of them as one load: in the example further down, a 92 second window reports a page load of 91.11 s. Add one label per screen instead.
:::

### Label Limits

- Up to 50 labels per test, counting labels from code and labels added after the run.
- A label added after the run spans at most 30 minutes and must fall inside the video.
- A label name is up to 64 characters.
- Labels sent from test code cannot be edited or deleted from the report.

## Read the Session Report

<img loading="lazy" src={require('../assets/images/appium-app/advanced-app-profiling-session-report.webp').default} alt="App Profiling tab of a test report with callouts for the report tabs, Summary, Timeline toolbar, Analysis Labels, metric graphs, max avg and p90 values, and the synced video" width="768" height="454" className="doc_img"/>

Open the test on the App Automation dashboard and select the **App Profiling** tab, or open the session from the Manual Tests Sessions Dashboard. The report has the graphs on the left and the session video on the right. The numbers below match the callouts in the image:

| Callout | Area | What you do there |
|---|---|---|
| 1 | **Report tabs** | **App Profiling** sits beside **All Commands**, **Logs**, **Network** and **Meta Data**. The session ID for the API is on **Meta Data**. |
| 2 | **Summary** | **Cold Startup Time** and **Hot Startup Time** for the session. Hover the info icon beside a value for its definition. |
| 3 | **Timeline** | The whole session on one bar. Drag the two handles to select a time range. The red line is the current video position, with its timestamp below. The toolbar on the right controls every graph at once. |
| 4 | **Analysis Labels** | The labels on this session, with their count. Click **Add Label**, or drag across a graph, to measure a page load after the run. |
| 5 | **Metric graphs** | One section per metric, each with its own legend. The dashed line marks the peak, and the value beside the playhead is the reading at that moment. |
| 6 | **Max, avg and p90** | The statistics for each series under its graph. The underlined **max** is a link: click it to jump to the moment of the peak. |
| 7 | **Synced video** | The video and the red playhead move together, in both directions. Play the video and the playhead moves across every graph; click a graph and the video jumps to that moment. You can also [pop the video out](#pop-out-the-video). |

Read the report from top to bottom: check the **Summary** and the **max** values for a number that looks wrong, click that **max** to jump to the peak, then watch the video to see which screen the user was on at that moment.

### Key Actions in the Report

These are the controls you use most. The first four sit on the **Timeline** toolbar and apply to the whole report; the rest sit on each graph.

| Control | Where | What it does |
|---|---|---|
| **Customize** | Timeline toolbar | Choose which graphs the report shows. Untick the metrics you do not need, for example to keep only **CPU**, **Frame Stats** and **Activity Load** on screen. |
| **Reset zoom and selection** | Timeline toolbar | Returns every graph to the full session after you zoom. |
| **Download** | Timeline toolbar | Download the data for **All** metrics, for one metric, or the **Command** list, for your own analysis or to attach to a bug. |
| **Collapse all graphs** | Timeline toolbar | Folds every graph so you can open only the ones you need. |
| **Add Label** | Analysis Labels | Marks a window of the session and measures its page load from the video. See [Add Labels after the Run](#add-labels-after-the-run). |
| **Label chip** | Analysis Labels | Opens the label in the **Details** panel and moves the video to it. See [Page Label Details](#page-label-details). |
| **Info icon** | Beside every metric name | Shows the definition of the metric, such as what counts as a janky frame. |
| **Legend** | Top right of each graph | Names each series and its colour, for example **Application CPU** and **Device CPU**. |
| **Reset graph view** | Top right of each graph | Resets that one graph. |
| **Download this data** | Top right of each graph | Downloads the data of that one metric. |
| **Collapse arrow** | Top right of each graph | Folds or opens that one graph. |
| **Underlined max value** | Under each graph | Moves the playhead and the video to the peak of that series. |
| **Video controls** | Under the video | Play, seek, change the playback speed, download or rotate the video, or go full screen. |
| **Pop out video** | Top right of the video panel | Floats the video over the report. See [Pop Out the Video](#pop-out-the-video). The button above it hides the video panel to give the graphs the full width. |

### Zoom into a Time Range

<img loading="lazy" src={require('../assets/images/appium-app/advanced-app-profiling-zoom.webp').default} alt="CPU graph zoomed into a selected time range, with the Zoomed-in view rows under the whole-session max, avg and p90" width="768" height="284" className="doc_img"/>

Drag across any graph, or drag the handles on the **Timeline**, to zoom into a time range. Every graph redraws for that range, so a spike in CPU lines up with the frames, memory and network at the same moment. Under each graph, a **Zoomed-in view** block adds the **max** and **avg** for the selected range below the whole-session values, so you can compare one screen against the full run. Click **Reset zoom and selection** to return to the full session.

### Graphs in the Report

The report shows these sections, in this order. A section appears only when the session recorded its data, and you can hide any of them from **Customize**.

| Section | Series shown | Statistics |
|---|---|---|
| **Page Load** | One bar per label. Shown when the session has at least one label. | Bars on the timeline |
| **Page Transitions** | Screen-to-screen navigation events detected during the session. Shown when the session has at least one label. | Markers on the timeline |
| **CPU** | Application CPU, Device CPU | max, avg, p90 |
| **Memory** | Application Memory, System Memory | max, avg, p90 |
| **Storage** | App Storage, System Storage | max, avg, p90 |
| **Disk I/O** | Disk Read, Disk Write | total, p90 |
| **Network** | App and System download and upload, in bytes and in packets | total, p90 |
| **Battery Stats** | Battery Voltage, App and System Consumption (mAh), Battery Temperature (°C) | Peak |
| **Frame Stats** | Frames per Second, Janky Frames, Slow UI, Slow Draw Commands, Missed Vsync, Deadline Missed, Total Views, Screen Orientation | avg, p90 |
| **Video Stats** | Video Entropy, a measure of how much the screen content changes. A drop usually marks a blank or loading screen. | Peak |
| **Runtime Metrics** | Appium Commands, Foreground Activity, Foreground Package, App Launch TTID, Activity Load | Markers on the timeline |

### Page Label Details

<img loading="lazy" src={require('../assets/images/appium-app/advanced-app-profiling-page-label-details.webp').default} alt="App Profiling tab with two labels in Analysis Labels, the Page Load and Page Transitions tracks, and the Details panel showing status, page load, request, response, sensitivity, source and screen changes for each label" width="768" height="531" className="doc_img"/>

Once a session has a label, from test code or added from the report, three things appear above the metric graphs:

| Area | What it shows |
|---|---|
| **Analysis Labels** | One chip per label, placed at its window on the session timeline, with the label count beside the heading. A long name is shortened on a narrow chip. |
| **Page Load** | One bar per label. The grey bar is the window you asked to measure, and the blue bar is the page-load response measured inside it. A label that is still processing shows grey only. Hover a bar to see the label name. |
| **Page Transitions** | One marker for each screen-to-screen navigation detected in the session. Hover a marker to see which label it belongs to. |

Click a label chip, or its bar on **Page Load**, to open its card in the **Details** panel between the graphs and the video. The video and the red playhead jump to the label at the same moment. Each label you click adds its own card, so you can compare two labels side by side.

| Field | What it tells you |
|---|---|
| **Name and time range** | The label name, with the start and end of its window on the session video, such as `6:08 – 6:47`. |
| **Status** | **Completed** when the video analysis has finished. Until then the other values are not final. |
| **Page load** | The measured page load for the label, in seconds. This is the number to compare with your Label Page Load SLA. |
| **Label** | The ID of the label, such as `label-de36134b`. Quote it when you contact support about a label. |
| **Request** | The window you asked to measure: the times from the form, or between the `start` and `end` calls in your test. |
| **Response** | The window in which the page load was detected, inside the request. In the image, a request of `6:08 – 6:47` has a response of `6:09 – 6:45`. |
| **Sensitivity** | The detection sensitivity used for the label, `0.90` unless you changed it. |
| **Source** | Where the label came from. **Manual** is a label added from the report. |
| **Screen changes** | A strip of the window with a tick wherever the screen changed. Hover it for the number of screen changes. Many ticks spread across the strip mean the window covers more than one screen. |

The controls on the panel and on each card:

| Control | What it does |
|---|---|
| **Pin card to top** | Shown when you hover a card. Keeps that label first in the panel while you open others. |
| **View video frame** | Shown when you hover a card. Moves the video and the playhead to the start of the label. |
| **More options (•••)** | The menu of actions for the label, shown when you are signed in. |
| **Close (✕)** | Closes that card. The label itself stays on the session. |
| **Move details below the video** | In the panel header. Moves the panel under the video so the graphs get more width. |
| **Clear** | In the panel header. Closes every card. |

Read a label in this order:

1. Check that **Status** is **Completed**, then read **Page load**.
2. Compare **Request** and **Response** to see where inside your window the load was detected.
3. Look at **Screen changes**. One cluster of ticks is one screen loading. Several clusters mean you measured several screens as one.
4. With the playhead on the label, scroll down to **CPU**, **Memory** and **Frame Stats** to see what the load cost, or drag across the window on a graph to [zoom into it](#zoom-into-a-time-range).
5. To follow the same screen across runs, devices and app builds, select the label name in the **Page Label** filter of [App Profiling Insights](/support/docs/insights-app-profiling/).

If the detected window looks too short or too long, change the sensitivity: in the form for a label added from the report, or with `data.startSensitivity` and `data.endSensitivity` for a label from test code.

### Pop Out the Video

<img loading="lazy" src={require('../assets/images/appium-app/advanced-app-profiling-popout-video.webp').default} alt="Session video popped out as a floating player over the App Profiling tab, with a drag handle, a close button and the video controls" width="768" height="467" className="doc_img"/>

The video normally sits in a panel on the right. When the **Details** panel is open, or on a small screen, that leaves little room for the graphs. Click **Pop out video**, the second button at the top right of the video panel, to float the player over the report.

| Control | What it does |
|---|---|
| **Drag handle** | Drag the player to any part of the report, or focus the handle and move it with the arrow keys. Place it over an area you are not reading. |
| **Dock video (✕)** | Closes the floating player and returns the video to the side panel. |
| **Play and seek** | Plays the video, with the current time and the total length on either side of the seek bar. |
| **Playback Speed** | Slows the video down to step through a fast transition. |
| **Download** | Downloads the session video. |
| **Rotate** | Rotates the video, for a session recorded in landscape. |
| **Full screen** | Opens the video full screen. |

The floating player stays in sync with the report. The red playhead on the **Timeline** and on every graph follows the video, and clicking a label, a marker or a graph still moves the video to that moment. A typical use: open two label cards, pop the video out, and play through each label while you watch the **Page Transitions** markers and the CPU graph underneath.

### Transition Details in Runtime Metrics

<img loading="lazy" src={require('../assets/images/appium-app/advanced-app-profiling-runtime-metrics.webp').default} alt="Runtime Metrics section with tracks for Appium Commands, Foreground Activity, Foreground Package, App Launch TTID and Activity Load, and a tooltip naming the activity" width="768" height="380" className="doc_img"/>

On Android, the **Runtime Metrics** section at the end of the report records every screen change the app makes on its own, without a label. It shows what the app and the test were doing over time, on five tracks that share the session timeline:

| Track | What each marker is | Hover shows |
|---|---|---|
| **Appium Commands** | One tick for each command your test sent. | The request path of the command, such as `terminate_app`. |
| **Foreground Activity** | A bar for as long as one activity stays on screen. A gap marks a change of activity. | The activity name, such as `MainActivity` or a system permission dialog. |
| **Foreground Package** | A bar for as long as one app package stays in the foreground. | The package name, which shows when a system dialog or another app covered yours. |
| **App Launch TTID** | One marker for each app launch. | The Time to Initial Display of that launch. |
| **Activity Load** | One marker each time an activity loads. | The activity that loaded. |

To inspect a transition:

1. Hover a marker on **Activity Load** or **Foreground Activity** to see which screen it is.
2. Click the marker. The red playhead and the video move to that moment, and every graph above shows its reading there.
3. Scroll up to **CPU** and **Frame Stats** to see what the transition cost, or drag across the graphs around the marker to zoom in.

Use the tracks together: an **Appium Commands** tick followed by a late **Activity Load** marker is a slow screen. Wrap the slowest ones in a `page-load` label to get their on-screen load time from the video and track them in Insights.

:::note
Runtime Metrics need `devicelog: true`, because activity and launch timings are read from the device logs. Foreground Activity, App Launch TTID and Activity Load are available on Android only. On iOS, use labels to measure each screen.
:::

## Metrics Reference

Every App Profiling metric is included. The table lists what each metric shows and where it is available. A metric a session did not record is left out of the report rather than shown as 0.

| Category | Metric | Unit | Android | iOS | Tier |
|---|---|---|---|---|---|
| CPU | App CPU, System CPU | % | Yes | Yes | Both |
| CPU | App kernel CPU, whole-device CPU | % | Yes | Yes | Advanced |
| Memory | App memory, system memory, available memory | MB | Yes | Yes | Both |
| Rendering | Frame rate | fps | Yes | Yes | Both |
| Rendering | Janky frames, frozen frames | Count | Yes | Yes | Advanced |
| Launch | Cold startup, hot startup | ms | Yes | Yes | Both |
| Launch | Time to Initial Display (TTID) | ms | Yes | No | Advanced |
| Page loads | Load time per label, measured from video | s | Yes | Yes | Advanced |
| Page loads | Activity load and transition time | ms | Yes | No | Advanced |
| Network | Download and upload totals | KB or MB | Yes | Yes | Both |
| Network | Bytes in and out per second | KB/s | Yes | Yes | Advanced |
| Network | Request-level HAR file | File | Yes | Yes | Advanced, with `network: true` |
| Storage | App disk usage, system disk usage | MB | Yes | Yes | Both |
| Storage | Disk read, disk write | MB | Yes | Yes | Advanced |
| Battery | Battery drain | mAh | Yes | No | Both |
| Battery | Battery power | W | Yes | Yes | Advanced |
| Thermal | Battery temperature | °C | Yes | No | Both |
| Thermal | Thermal state, from 0 (nominal) to 3 (critical) | State | No | Yes | Advanced |
| Stability | ANR count and dumps | Count | Yes | No | Both |
| Stability | App crashes | Count | Yes | Yes | Both |

### How to Read the Advanced Metrics

- **Janky and frozen frames:** A janky frame misses its display deadline, which the user sees as stutter. A frozen frame takes long enough to look like the app hung. Read them with FPS: an average of 58 fps can still hide a burst of frozen frames during a transition.
- **Time to Initial Display:** The time until the app draws its first frame, including process start and activity creation. Use it with cold startup to separate slow initialization from slow first render.
- **Page load time:** The on-screen time for a labelled flow, from the video. It is the number closest to what a user waits through, so it is the right one to set an SLA on.
- **Battery power:** The average power the device drew, in watts. Because it is a rate, you can compare sessions of different lengths and across platforms.
- **Thermal state:** The worst state an iOS device reached: 0 nominal, 1 fair, 2 serious (the system may begin to throttle), 3 critical.
- **Disk read and write:** Frequent small writes on the main thread are a common cause of jank. A rise in writes between builds is worth investigating even when disk usage is flat.

## Track Performance across Runs

<img loading="lazy" src={require('../assets/images/appium-app/advanced-app-profiling-insights.webp').default} alt="App Profiling Insights dashboard with CPU, frame rate, network and startup trends across runs" width="768" height="433" className="doc_img"/>

Every profiled session feeds [App Profiling Insights](/support/docs/insights-app-profiling/). From there you can:

- Follow CPU, frame rate with janky and frozen frames, memory, network, startup, battery power and thermal state across every run of a test.
- Filter by OS, device, app build version and page label, and switch between average and p90 views.
- Compare up to five devices, OS versions, app builds or labels on one chart.
- Compare runs side by side in [App Profiling Comparison](/support/docs/insights-app-profiling-comparison/).
- Set organization-level SLA thresholds and get email and Slack alerts when a run breaches one, including per-label page load SLAs.

The dashboard in the image is scoped to one test. Each widget plots one metric across that test's runs, with the SLA bands behind the line, so a regression shows up as the line crossing from green into amber or red. The **Label Page Load Time** widget is where the labels from your test code and from the report appear, one bar per label.

## Fetch Profiling Data with the API

Retrieve the metrics of a session with your username, access key and the session ID from the **Meta Data** tab:

```bash
curl -u "YOUR_USERNAME:YOUR_ACCESS_KEY" \
  "https://mobile-api.lambdatest.com/mobile-automation/api/v1/sessions/SESSION_ID/log/appmetrics"
```

Metrics are processed after the session ends, so request them a few minutes after the test finishes.

## Best Practices

- **Profile the same flow on several devices.** Performance problems are often device-specific. Run the same labelled test on a low-end and a flagship device and compare them in Insights.
- **Label the flows your users care about.** Login, search, product page and checkout labels turn the dashboard into a per-screen performance budget.
- **Set SLAs on page load and frame health, not only on averages.** A p90 page load or a frozen-frame count catches regressions that an average CPU number hides.
- **Compare builds, not single runs.** Use the **App Build Version** filter to see whether a release made a screen slower before your users notice.
- **Keep the run realistic.** Use a production-like build, the real network path and the same test data, so the numbers match what users see.

## Limitations

- Advanced App Profiling needs a separate plan and is enabled per organization by our support team. It is not switched on by the capability alone.
- Advanced App Profiling runs on real devices only. Emulators and simulators are not supported.
- On iOS, network totals count the app's own traffic; WebView traffic is not included.
- In App Live, page load labels are not available yet. Profiling must be switched on before the session starts.
- Foreground Activity, App Launch TTID and Activity Load in Runtime Metrics are Android only.
- On a shared test link, the report is read-only. Viewers can zoom, download, play the video and open the details of existing labels from the **Page Load** track, but **Analysis Labels** and **Add Label** are not shown.
- Advanced metrics are not shown when a build is opened through a public share link.
- Disk read and write metrics are rolled out per organization. On Android, the app must be debuggable (`android:debuggable="true"`) for disk I/O to be measured.

> Got any questions?<br/>
> Please reach out at our <span className="doc__lt" onClick={() => window.openLTChatWidget()}>**24x7 Chat Support**</span> or you could also mail us at [support@testmuai.com](mailto:support@testmuai.com).
