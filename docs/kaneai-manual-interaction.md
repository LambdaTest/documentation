---
id: kaneai-manual-interaction
title: Manual Interaction in KaneAI
hide_title: false
sidebar_label: Manual Interaction
description: Learn how KaneAI captures what you do directly on your application as test steps during an authoring session, and how to use Pause Recording to stop capture.
keywords:
  - testmu ai automation
  - testmu ai kaneai
  - kaneai manual interaction
  - kaneai pause recording
  - kaneai authoring steps
  - record and playback testing
  - record user interactions
  - codeless test recording
  - manual to automated conversion
  - observe user interactions
  - record test steps
  - AI test recording
  - no-code test automation
  - capture user actions
  - hybrid test authoring
url: https://www.testmuai.com/support/docs/kaneai-manual-interaction/
site_name: TestMu AI
slug: kaneai-manual-interaction/
canonical: https://www.testmuai.com/support/docs/kaneai-manual-interaction/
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
      "@id": "https://www.testmuai.com/support/docs/kaneai-manual-interaction/"
    },
    "headline": "Manual Interaction in KaneAI",
    "description": "Learn how KaneAI captures what you do directly on your application as test steps during an authoring session, and how to use Pause Recording to stop capture.",
    "url": "https://www.testmuai.com/support/docs/kaneai-manual-interaction/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "KaneAI",
    "keywords": [
      "testmu ai automation",
      "testmu ai kaneai",
      "kaneai manual interaction"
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
    "dateModified": "2026-09-09T20:21:05+05:30"
  }) }}
/>

## Overview

Manual Interaction is how KaneAI turns what you do directly on your application into test steps. It supports desktop browsers, mobile browsers, and mobile apps. Instead of describing an action in words, you perform it — click, type, scroll, navigate — and the agent records it as a structured step.

This is especially useful when you need to reach a very specific UI state, handle a complex flow, or work with elements that are difficult to describe in words.

Manual Interaction is **always active while your session is in the Authoring Steps state**. There is nothing to switch on. Captured steps append to the end of the step list, exactly like instructions you type in Authoring Steps, because the cursor is pinned to the bottom in that state. When you want to interact with the application *without* those actions becoming steps, use [Pause Recording](#pause-recording).

For the full session model — the states, the cursor, and the run actions — see [Authoring Session](/support/docs/kaneai-authoring-session/).

### Supported platforms

| Platform | Capture support |
|---|---|
| Web browser on desktop | Supported |
| Mobile app on Android | Supported |
| Mobile app on iOS | Supported |
| Mobile browser | Supported; drag and drop and click and drag are not supported |

On platforms where capture is not supported, build the test using natural language instructions and slash commands.

### How Manual Interaction works

While your session is in Authoring Steps, every action you perform on the application — clicking, typing, scrolling, or navigating through screens — is automatically captured by the agent and converted into a natural language test step. You do not need to describe these actions in words.

You can freely mix the two ways of authoring in a single session. Type an instruction when typing is easier, interact with the application when interacting is easier, and use slash commands for structured inputs. This is Hybrid Authoring, and it needs no mode switching — the cursor controls where each new step lands regardless of how you created it.

Slash commands are unaffected by capture and continue to work as documented: `/api`, `/js`, `/db`, `/network`, `/totp`, `/upload`, `/download`, `/variable`, `/secret`, `/parameter`.

A *Manual interaction turned off* marker can still appear in the step list when the agent reclaims the click stream on its own. There is no corresponding *turned on* marker, since capture is the default in Authoring Steps.

### Pause Recording

Pausing the session is how you stop capture. Use it when you need to log in, navigate to a specific screen, dismiss an unrelated dialog, or explore the application without cluttering the step list.

**How to pause and resume in New Experience**

1. Wait for **Authoring Steps**. The application view shows **Recording steps**.
2. Select **Pause Test** above the step list.

<img loading="lazy" src={require('../assets/images/kane-ai/new-experience/pause.jpg').default} alt="Pause Test above the step list while the live browser shows Recording steps" className="doc_img"/>

3. Check that the session shows **Paused** and **Step recording paused**. You can now interact with the application without adding steps.
4. Select **Author** to resume capture. The application stays where you left it and the cursor returns to the end of the list.

<img loading="lazy" src={require('../assets/images/kane-ai/new-experience/author.jpg').default} alt="Author button in a paused session with Step recording paused above the browser" className="doc_img"/>

**What you can do while paused**

Paused is more than a capture switch — it is where you restructure a test. Alongside interacting with the application without being recorded, you can:

- Edit, duplicate, and delete steps.
- Select several steps at once to group them into a module or delete them together.
- Place the cursor anywhere and insert steps at that point.
- Run the whole test, a range of steps, or a single step.

The step list stays exactly as it was at the moment you paused, apart from changes you make deliberately. See the [state capability table](/support/docs/kaneai-authoring-session/#what-each-state-allows) for the full comparison.

### Limitations of Instructions

Manual Interaction captures real-time UI actions, so it cannot record instructions that involve logic, validation, or reusable test components. These need to be added as natural language instructions.

The following instruction types are not captured through Manual Interaction:

**Assertions**

You can't record checks or validations by interacting. Any "verify", "confirm", or "assert" step must be added as a written instruction.

**If–else logic**

Conditional flows and branching logic aren't captured during manual actions. These must be written out in natural language if your test needs conditional behavior.

**Modules and Reusable Blocks**

Manual Interaction can't insert or reference modules. You'll need to add them separately.

**Variables, Parameters, and Secrets**

These structured inputs aren't detected during manual steps. You must define or call them through natural language instructions or slash commands.

**Datasets or Dynamic Data**

Using dataset-driven values or any form of dynamic data requires a written instruction, since they can't be recorded through interactions.

In short, Manual Interaction is great for capturing what you do on the screen, but any logic, validation, or reusable component needs to be added through natural language instructions. Because captured steps are inserted at the [cursor](/support/docs/kaneai-authoring-session/#the-cursor) like any other step, you can position an assertion exactly where it belongs rather than only at the end.

### Visual indicators in test steps

Each step records how it was created — by natural language or by direct interaction — and the step list shows which. This helps you quickly understand and review how the test was authored.

### Editing Manual Interaction Steps

Editing steps is available while the session is **Paused**.

Once a step is recorded through Manual Interaction, editing options are intentionally limited to preserve the accuracy of the recorded action. Currently, only the locator name can be edited for manual interaction steps.

You cannot modify the action type, element behavior, or interaction flow after recording. If the recorded step does not match the intended behavior, delete the step and record it again, or recreate it using a natural language instruction.

Editing a step that had already run and passed returns it to the **Queued** status and marks it as edited, which means it needs to run again before the test can be saved as Ready. See [Step Statuses](/support/docs/kaneai-authoring-session/#step-statuses).

## Manual Interaction Limitations

### Web Browser on Desktop

- **Drag and drop on canvas based elements:** Canvas elements rely on custom rendering, which makes drag and drop actions unreliable to record accurately.

- **Hover:** Mouse hover actions that trigger tooltips or menus cannot be recorded.

:::info
Double click, right click, and press-and-hold (long press) **are now supported** in Manual Interaction. See [Click Interactions](/support/docs/kane-ai-click-interactions/) for capture rules and platform support.
:::

### Mobile Browsers

- **Drag and drop and click and drag:** Both gestures are unsupported through Manual Interaction on mobile browsers. You can author drag and drop using natural language. See [Drag and Drop](/support/docs/kane-ai-drag-drop/).

- **iOS keyboard accessory toolbar:** Actions performed on the keyboard accessory toolbar are not supported. KaneAI still attempts to record these actions when you perform them, but the recorded actions will not work.

### Mobile Apps

- **Two finger scroll:** Multi touch gestures are not captured during recording.

- **Copy and paste:** Clipboard based actions are not captured during recording.

- **Recent apps actions:** System navigation actions like opening or switching recent apps are not supported.

- **Mobile keyboard actions such as backspace:** Special keyboard keys and actions are not recorded accurately.

- **System level popups:** Popups controlled by the operating system, such as permission dialogs, cannot be captured.

**Important Note on Text Input Behavior**

Manual Interaction records all characters you attempt to type as part of the instruction, even if the application does not accept them.

For example, if an input field allows only numeric values and you try typing alphabets, those characters will still appear in the recorded instruction, even though they do not appear in the input field.

## Common use cases

### Use Case 1: Recording a complete workflow and converting it into a test

This is useful when you already know the exact flow and want KaneAI to capture it as an automated test.

**Steps:**

1. Open KaneAI and start a new test. In **New Experience**, check for **Recording steps** above the live browser.

   <img loading="lazy" src={require('../assets/images/kane-ai/new-experience/manual-recording.jpg').default} alt="Recording steps above the live browser in New Experience" className="doc_img img_center"/>

2. Launch the application under test in the browser or mobile device.

3. Perform the workflow in the live browser. For example, on [Selenium Playground](https://www.testmuai.com/selenium-playground/), click **Drag and Drop**.

   <img loading="lazy" src={require('../assets/images/kane-ai/new-experience/manual-link.jpg').default} alt="Drag and Drop link on Selenium Playground" className="doc_img img_center"/>

4. Look for **Manual Interaction** below the recorded step in **Authoring Steps**.

   <img loading="lazy" src={require('../assets/images/kane-ai/new-experience/manual-capture.jpg').default} alt="Manual Interaction label below the recorded click on Drag and Drop" className="doc_img img_center"/>

5. Review the steps. To check an outcome, type an assertion in natural language.

6. Save the test.

### Use Case 2: Working with dynamic or lazy loaded UI elements

Ideal for infinite scroll lists or carousels that load items on demand.

**Steps:**

1. Start an authoring session.

2. Scroll through the list or carousel until the desired element becomes visible.

3. Click or interact with the loaded element. The interaction is captured as a step.

4. Add assertions to verify the correct item or state using natural language.

### Use Case 3: Hybrid Authoring — combining typed instructions and direct interaction

This approach gives you the best of both worlds, in a single session with no mode switching.

**Steps:**

1. In a desktop browser session, type `Go to https://www.testmuai.com/selenium-playground/` and select the send arrow.

   <img loading="lazy" src={require('../assets/images/kane-ai/new-experience/manual-instruction.jpg').default} alt="Send arrow beside the instruction to open Selenium Playground" className="doc_img img_center"/>

2. In the live browser, click **Drag & Drop Sliders** and move the first slider. KaneAI inserts the steps at the cursor.

3. Check that both manual actions appear below the navigation step. You can continue typing in the same session.

   <img loading="lazy" src={require('../assets/images/kane-ai/new-experience/manual-hybrid.jpg').default} alt="Typed navigation followed by a manual click on Drag & Drop Sliders and a slider adjustment" className="doc_img img_center"/>

4. Add assertions at appropriate steps to validate outcomes. Assertions always need to be typed.

### Use Case 4: Click and drag to adjust UI elements

This use case applies when you need to move or adjust an element using a click and drag action, such as sliders, scrollbars, or draggable controls that are supported outside of canvas based elements.

**Steps:**

1. In a desktop browser session, open **Drag and Drop** on Selenium Playground and find **Drag and Drop (Demo 2)**.

2. Drag **Drag me to my target** over **Drop here**.

   <img loading="lazy" src={require('../assets/images/kane-ai/new-experience/manual-target.png').default} alt="Drag me to my target beside the Drop here area in Demo 2" className="doc_img img_center"/>

3. Release the mouse. Check that the item appears inside the teal target.

   <img loading="lazy" src={require('../assets/images/kane-ai/new-experience/manual-drop.png').default} alt="The dragged item inside the teal drop area in Demo 2" className="doc_img img_center"/>

4. KaneAI records the click and drag action as a test step.

5. Add an assertion in natural language to verify the final state.

### Use Case 5: Adjusting values using sliders (Only works on web)

This use case applies when you need to change a value using a slider, such as volume controls, range selectors, brightness settings, or price filters.

Sliders are often easier to handle by interacting directly rather than describing exact movements in natural language.

**Steps:**

1. In a desktop browser session, open **Drag & Drop Sliders** on Selenium Playground.

2. Click and hold the first slider handle.

3. Drag the slider to the required value or position.

4. Release the slider and check the value below it. In this example, the value changed from 5 to 43.

   <img loading="lazy" src={require('../assets/images/kane-ai/new-experience/manual-value.webp').default} alt="First slider with its displayed value changed from 5 to 43" className="doc_img img_center"/>

5. KaneAI records the slider movement as a test step.

6. Type an assertion using the value you expect. For example, `Assert that the first slider shows 43`. Check for **Assertion True** in the step list.

   <img loading="lazy" src={require('../assets/images/kane-ai/new-experience/manual-check.jpg').default} alt="Manual slider step followed by a passing assertion that the first slider shows 43" className="doc_img img_center"/>

**Notes specific to sliders**
- KaneAI may record the resulting value as a **Type in** step, even when you drag the handle.
- Exact pixel-level precision may vary depending on the UI implementation.
- Always validate the outcome using an assertion rather than relying only on the recorded movement.

### Use Case 6: Reaching a setup state without recording it

This use case applies when you need to navigate your app to a specific starting point (for example, logging in, accepting a cookie banner, or opening a particular screen), but you do not want any of those preparatory steps to appear in your test.

**Steps:**

1. Start an authoring session.

2. In **New Experience**, select **Pause Test**. The session moves to Paused.

3. Perform the setup actions you want to skip, such as logging in or navigating to the target screen.

4. Select **Author** once the application is in the desired starting state. Your device is not restarted, so the state you just set up is preserved.

5. Continue interacting with the app or typing instructions. From this point onward, your actions are recorded as test steps.

6. Add assertions in natural language as needed to validate behavior.

## Best practices

- Use Manual Interaction to reach complex UI states quickly.
- Use typed instructions for validations and assertions — they cannot be captured by interacting.
- Remember that captured steps append to the end of the step list. To move one elsewhere, pause afterwards and restructure.
- Review recorded steps to ensure they reflect the intended behavior.
- Avoid unsupported interactions to prevent incomplete steps.
- Use Pause Recording when you need to log in, navigate, or set up app state without those actions being captured as test steps.

## Troubleshooting

### My actions are not being recorded

Check the session state. Capture is active only in **Authoring Steps** — it stops in Paused and in Running. If the session is **Paused** in **New Experience**, select **Author**.

If the session is already in Authoring Steps, check the [Manual Interaction Limitations](#manual-interaction-limitations) for unsupported actions on your platform.

### I clicked on the application and nothing happened

The session is probably **Running**. While the agent executes steps, the application view is covered and interaction is disabled. Wait for the run to finish.

### Assertions are not getting recorded

This is expected behavior. Assertions cannot be captured by interacting and must be added using natural language instructions.

### Some interactions are missing or incomplete

Check whether the interaction you are trying to perform is currently supported. Actions like drag and drop on canvas elements, hover, or certain mobile gestures are not available yet and will not be recorded.

### Typed text does not appear in the input field

If the input field restricts certain characters, those characters may still appear in the recorded instruction even though they are not visible in the UI. This does not affect test execution.

### Unable to interact with system popups

System level popups are not supported through Manual Interaction. These flows need to be handled using alternative approaches or natural language instructions where possible.

### My actions stopped getting recorded mid-session

Check whether recording is paused. When Pause Recording is active the session is in the Paused state, so your interactions affect the application but are not captured as test steps. In **New Experience**, select **Author** to start capturing again.

## Related Guides

- [Authoring Session](/support/docs/kaneai-authoring-session/)
- [Click Interactions](/support/docs/kane-ai-click-interactions/)
- [Drag and Drop](/support/docs/kane-ai-drag-drop/)
- [Conditional Logic](/support/docs/kaneai-conditional-logic/)
- [Modules](/support/docs/kane-ai-modules/)

## Video Tutorial

:::note
This walkthrough was recorded before the Manual Interaction toggle was removed. The capture behaviour it demonstrates is unchanged, but the controls shown for turning Manual Interaction on and off no longer exist — capture is now always active in Authoring Steps.
:::

<iframe src="https://app.trupeer.ai/embed?slug=vrSqRvouk" width="640" height="360" frameborder="0" allowfullscreen="true" className="KaneIframe"></iframe>
