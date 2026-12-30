---
id: error-messages
title: How to Fix Common Selenium Errors on TestMu AI
toc_max_heading_level: 2
hide_title: true
sidebar_label: "Error Messages"
description: Identify and fix common Selenium error messages on TestMu AI, from authentication and timeout errors to element and session failures.
keywords:
  - selenium test execution errors
  - authentication error fix
  - max duration exceeded
  - element click intercepted
  - stale element reference fix
  - session not created error
image: /assets/images/og-images/automation-testing-og.png
url: https://www.testmuai.com/support/docs/error-messages/
site_name: TestMu AI
slug: error-messages/
canonical: https://www.testmuai.com/support/docs/error-messages/
---
import CodeBlock from '@theme/CodeBlock';
import {YOUR_LAMBDATEST_USERNAME, YOUR_LAMBDATEST_ACCESS_KEY} from "@site/src/component/keys";
import BrandName, { BRAND_URL } from '@site/src/component/BrandName';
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
      "@id": "https://www.testmuai.com/support/docs/error-messages/"
    },
    "headline": "How to Fix Common Selenium Errors on TestMu AI",
    "description": "Identify and fix common Selenium error messages on TestMu AI, from authentication and timeout errors to element and session failures.",
    "url": "https://www.testmuai.com/support/docs/error-messages/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Web Automation",
    "keywords": [
      "selenium test execution errors",
      "authentication error fix",
      "max duration exceeded",
      "element click intercepted",
      "stale element reference fix",
      "session not created error"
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
    "dateModified": "2026-09-09T19:13:32+05:30"
  }) }}
/>

# How to Fix Common Selenium Errors on TestMu AI
---
Below is a list of error messages that may occur during test execution, along with their causes and solutions.

## Quick Lookup {#quick-lookup}

Find your error by what your test printed. The **W3C error code** is the string the WebDriver protocol returns, and the **Selenium exception** is what your test code raises.

### WebDriver Errors {#webdriver-errors}

<!-- Verified 2026-09-11: W3C error codes and HTTP statuses from the W3C WebDriver spec; exception names from Selenium source (ErrorCodec.java, errorhandler.py). -->

| Error | W3C error code | HTTP status | Selenium exception |
|---|---|---|---|
| [Element Click Intercepted](#element-click-intercepted---400) | `element click intercepted` | 400 | `ElementClickInterceptedException` |
| [Element Not Interactable](#element-not-interactable---400) | `element not interactable` | 400 | `ElementNotInteractableException` |
| [Insecure Certificate](#insecure-certificate---400) | `insecure certificate` | 400 | `InsecureCertificateException` |
| [Invalid Argument](#invalid-argument---400) | `invalid argument` | 400 | `InvalidArgumentException` |
| [Invalid Cookie Domain](#invalid-cookie-domain---400) | `invalid cookie domain` | 400 | `InvalidCookieDomainException` |
| [Invalid Element State](#invalid-element-state---400) | `invalid element state` | 400 | `InvalidElementStateException` |
| [Invalid Selector](#invalid-selector---400) | `invalid selector` | 400 | `InvalidSelectorException` |
| [Invalid Session ID](#session-not-generated---invalid-session-id-404--session-not-created-500) | `invalid session id` | 404 | `NoSuchSessionException` (Java) · `InvalidSessionIdException` (Python) |
| [Session Not Created](#session-not-generated---invalid-session-id-404--session-not-created-500) | `session not created` | 500 | `SessionNotCreatedException` |
| [JavaScript Error](#javascript-error---500) | `javascript error` | 500 | `JavascriptException` |
| [Move Target Out of Bounds](#move-target-out-of-bounds---500) | `move target out of bounds` | 500 | `MoveTargetOutOfBoundsException` |
| [No Such Alert](#no-such-alert---404) | `no such alert` | 404 | `NoAlertPresentException` |
| [No Such Cookie](#no-such-cookie---404) | `no such cookie` | 404 | `NoSuchCookieException` |
| [No Such Element](#no-such-element---404) | `no such element` | 404 | `NoSuchElementException` |
| [No Such Frame](#no-such-frame---404) | `no such frame` | 404 | `NoSuchFrameException` |
| [No Such Window](#no-such-window---404) | `no such window` | 404 | `NoSuchWindowException` |
| [No Such Shadow Root](#no-such-shadow-root---404) | `no such shadow root` | 404 | `NoSuchShadowRootException` |
| [Stale Element Reference](#stale-element-reference---404) | `stale element reference` | 404 | `StaleElementReferenceException` |
| [Unsupported Operation](#unsupported-operation---500) | `unsupported operation` | 500 | `UnsupportedCommandException` (Java) |
| [Unknown Method](#unknown-method---405) | `unknown method` | 405 | `UnsupportedCommandException` (Java) |
| [Unknown Error](#unknown-error---500) | `unknown error` | 500 | `WebDriverException` |
| [Unknown Command](#unknown-command---404) | `unknown command` | 404 | `UnsupportedCommandException` (Java) |
| [Script Timeout](#script-timeout---500) | `script timeout error` | 500 | `ScriptTimeoutException` (Java) · `TimeoutException` (Python) |
| [Unable to Set Cookie](#unable-to-set-cookies---500) | `unable to set cookie` | 500 | `UnableToSetCookieException` |
| [Unable to Capture Screen](#unable-to-capture-screen---500) | `unable to capture screen` | 500 | `ScreenshotException` |
| [Unexpected Alert Open](#unexpected-alert-open---500) | `unexpected alert open` | 500 | `UnhandledAlertException` (Java) · `UnexpectedAlertPresentException` (Python) |

### TestMu AI Platform Errors {#platform-errors}

[Authentication Error](#authentication-error-at-the-time-of-test-execution) · [Max Duration Exceeded](#max-duration-exceeded-error) · [Test Cancellation](#test-cancellation---status-error) · [Exceeded Queue Limit](#exceeded-queue-limit-error) · [Lambda Error](#lambda-error)

### Timeouts {#timeouts}

| Timeout | Explained in |
|---|---|
| Idle timeout | [Idle Timeout](/support/docs/timeouts-issues-and-resolutions/#1-idle-timeout) |
| Queuing timeout | [Queuing Timeout](/support/docs/timeouts-issues-and-resolutions/#4-queuing-timeout) |
| Script timeout | [Script Timeout](#script-timeout---500) |
| Maximum session duration | [Max Duration Exceeded](#max-duration-exceeded-error) |
| Network latency | [Network Latency](/support/docs/timeouts-issues-and-resolutions/#3-network-latency) |
| Firewall-protected network | [Firewall Protected Network](/support/docs/timeouts-issues-and-resolutions/#5-firewall-protected-network) |

### Errors From a Specific Product {#product-errors}

| Product | Reference |
|---|---|
| HyperExecute CLI | [HyperExecute CLI Errors](/support/docs/hyperexecute-how-to-debug-job/#error-codes) |
| Kane CLI | [Kane CLI Error Codes](https://www.testmuai.com/docs/kane-cli-error-codes) |
| KaneAI | [KaneAI Errors](/support/docs/error-handling-kaneai/) |
| Tunnel | [Tunnel Error Messages](/support/docs/troubleshooting-lambda-tunnel/#error-messages) |
| SmartUI CLI | [SmartUI Error Message Reference](/support/docs/smartui-troubleshooting-guide/#error-message-reference) |
| Espresso and iOS app tests | [Troubleshoot Espresso Tests](/support/docs/debugging-espresso-tests/#troubleshooting-espresso-tests) · [Troubleshooting iOS App Testing](/support/docs/troubleshooting-ios-app-testing/) |


## Authentication Error at the Time of Test Execution
---
This error occurs when your Username or Access Key is missing or invalid.

This happens when the Username or Access Key you passed is missing or invalid.

### How to Resolve
---
1. Go to the TestMu AI [Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://accounts.lambdatest.com/dashboard).
2. Click the key icon at the top-right of the dashboard.
3. Copy your username and access key.

## Max Duration Exceeded Error
---
The test was terminated because it exceeded the maximum allowed duration.

The test was terminated because it exceeded the maximum duration allowed (default is 1800 seconds).

### Possible Cause
---

This might result from several issues: 

* Your test is too long. A single test case may contain multiple tests.
* The test gets stuck in an endless loop, continuously sending commands.

### Possible Solution
---

* Break your test into smaller, atomic tests.
* Use the maxDuration capability option to set how long you want to wait for your test to complete.
* Check your test for endless loops.

If tests routinely run close to the duration limit, apply these tips to speed up your Selenium tests and cut execution time.

## Test Cancellation - Status: Error
---
A queued test gets cancelled before execution starts.

When a test is placed in a queue but gets cancelled before execution.

### Possible Cause
---

This might occur due to various reasons:

* The connection between your local machine and the TestMu AI cloud server is aborted.
* High latency may also cause your test script to get cancelled.
* You cancel the test manually after placing it in the queue.

If a corporate firewall or proxy is interrupting the connection, follow the steps to run Selenium tests behind a proxy.

## Exceeded Queue Limit Error
---
Your test runner closed the connection before a new session became available.

Your test runner started a new test on TestMu AI, but then closed the connection before a new test session became available.

### Possible Cause
---

This might occur due to several things:

* Client timeout with browser tests. Make sure to set the connection timeout in your test runner or framework high enough, as older browsers take a while to start up. Wait for at least a couple of minutes.
* You might be running too many tests at once. If you exceed the total concurrent test limit, tests are queued per your plan. If this queueing takes too long, your test runner might disconnect before the test starts.

### Possible Solutions
---

* Increase the connection timeout setting in your test runner or framework. For example, for WebdriverIO, set `connectionRetryTimeout: 210000`.
* Make sure you are not exceeding the total allowed concurrent test limit for your TestMu AI Automation plan.

## Lambda Error
---
The grid failed to recognize your test input.

You may encounter a Lambda Error with the below message.

> **Lambda Error:** Uh Oh! Looks like our Grid failed to recognize your test input.

### Possible Cause
---

There could be several reasons behind this error. The most common ones include:

* Infrastructure Unavailability: With too many incoming requests, the cloud server may fail to allocate a VM for your request.
* Incorrect Data Type for Capabilities: Sending a string input for an integer data type capability triggers a Lambda Error.
* Excessive web-traffic spikes may also cause Lambda Error.

To inspect the exact input the grid received, debug your Selenium tests using the command logs, network logs, and video for the failed session.

## Element Click Intercepted - 400
---
Another element is obscuring the element you want to click.

The Element Click command could not complete because another element is obscuring the target element.

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
<CodeBlock className="language-bash">
{`org.openqa.selenium.ElementClickInterceptedException: element click intercepted: Element <label _ngcontent-yrc-c26="" formcontrolname="reportingDealPermission" nz-checkbox="" class="ant-checkbox-wrapper ng-untouched ng-pristine ng-valid" ng-reflect-name="reportingDealPermission">...</label> is not clickable at point (161, 562). Other element would receive the click: <div _ngcontent-yrc-c26="" class="footer">...</div>
`}
</CodeBlock>
</div>

### Possible Cause
---

* This usually occurs when the target element is overlaid by another element in the web page.


### Possible Solutions
---

* There are multiple ways to solve this issue. Check <a href="https://stackoverflow.com/questions/62260511/org-openqa-selenium-elementclickinterceptedexception-element-click-intercepted">StackOverflow for more information</a>.


## Element Not Interactable - 400
---
The element is not ready for pointer or keyboard interaction.

A command could not complete because the element is not pointer- or keyboard interactable.

### Possible Cause
---

1. The element has not rendered yet.

2. The element has rendered but is not in the visible part of the screen.


### Possible Solutions
---

For 1. -> Use implicit or explicit wait:
  - Implicit wait:

    <VerifiedTag value="Verified" />

    <div className="lambdatest__codeblock">
    <CodeBlock className="language-bash">
    {`driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(50));`}
    </CodeBlock>
    </div>
      

  - Explicit wait:

    <VerifiedTag value="Verified" />

    <div className="lambdatest__codeblock">
    <CodeBlock className="language-bash">
    {`WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(20)); WebElement element1 = wait.until(ExpectedConditions.elementToBeClickable(By.className("fa-stack-1x")));`}
    </CodeBlock>
    </div>

For 2. -> Scroll to the element. Based on the Selenium version, this can be handled in different ways. For more information, refer to this <a href= "https://stackoverflow.com/questions/45183797/element-not-interactable-exception-in-selenium-web-automation">link.</a>



## Insecure Certificate - 400
---
Navigation triggered a certificate warning due to an expired or invalid TLS certificate.

Navigation caused the user agent to hit a certificate warning, usually resulting from an expired or invalid TLS certificate.

### Possible Cause
---

* SSL works through a combination of programs and encryption/decryption routines on the web server and browser.
* When a secure connection is not established between the server and client due to the certificate, an SSL certificate error appears.
* If you send an HTTPS request in the browser and get a prompt such as "This connection is untrusted" or "The site's security certificate is not trusted" (which varies by browser), this indicates an SSL certificate error.


### Possible Solutions
---

You can adjust your script to handle the SSL exception automatically using Selenium WebDriver.

* For understanding and handling SSL errors, check <a href="https://www.toolsqa.com/selenium-webdriver/ssl-certificate-in-selenium/">this site</a> for more information.


## Invalid Argument - 400
---
The arguments passed to a command are invalid or malformed.

The arguments passed to a command are either invalid or malformed.
Example:

You cannot set a window size to a negative value:

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
<CodeBlock className="language-bash">
{`from selenium import webdriver
from selenium.common import exceptions
session = webdriver.Firefox()
try:
    session.set_window_size(-10, 0)
except exceptions.InvalidArgumentException as e:
    print(e.msg)
`}
</CodeBlock>
</div>

Output:

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
<CodeBlock className="language-bash">
{`InvalidArgumentException: Expected -10 to be >= 0`}
</CodeBlock>
</div>

### Possible Cause
---

* The invalid argument error is a WebDriver error that occurs when the arguments passed to a command are invalid or malformed.
* Invalid argument errors are similar to TypeErrors in JavaScript. They can occur for many APIs when the input value is not the expected type or is malformed.


### Possible Solutions
---

* Check the values in your input and verify they are valid.


## Invalid Cookie Domain - 400
---
You attempted to set a cookie under a domain different from the current page.

An illegal attempt was made to set a cookie under a different domain than the current page.

### Possible Cause
---

* The invalid cookie domain error occurs when you attempt to set a cookie under a different domain than the current browsing context. WebDriver does not permit setting cookies for other domains.
Example:
If the current domain is 'example.com', you cannot add a cookie for 'example.org':

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
<CodeBlock className="language-bash">
{`from selenium import webdriver
from selenium.common import exceptions

session = webdriver.Firefox()
session.get("https://example.com/")
try:
    cookie = {"name": "foo",
              "value": "bar",
              "domain": "example.org"}
    session.add_cookie(cookie)
except exceptions.InvalidCookieDomainException as e:
    print(e.msg)
`}
</CodeBlock>
</div>

Output: 

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
<CodeBlock className="language-bash">
{`InvalidCookieDomainException: https://example.org/
`}
</CodeBlock>
</div>

## Invalid Element State - 400
---
The element is in a state that does not support the requested operation.

A command could not complete because the element is in an invalid state, e.g. attempting to clear an element that is not both editable and resettable.


### Possible Cause
---

* When you try to perform an operation that does not apply to the element, it throws InvalidElementStateException.
* If a textbox is disabled and you try to type into it, it throws an exception.
* If a radio button, checkbox, or other web element is disabled and you try to click it, it throws an exception.
* If an element supports only click events and you try to perform type events, it throws an exception.


### Possible Solutions
---

* Verify you are performing the correct operation based on the element state.
* If the element is clickable, perform a click. If it supports type events, use sendkeys.
* If the element is disabled, enable it first before performing operations.

For more, refer to this <a href = "https://learn-automation.com/invalidelementstateexception-in-selenium-webdriver/">link (learn-automation.com)</a>.

## Invalid Selector - 400
---
The provided selector strategy is unknown or incorrect.

Argument was an invalid selector.

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
<CodeBlock className="language-bash">
{`org.openqa.selenium.InvalidSelectorException: invalid selector
`}
</CodeBlock>
</div>

### Possible Cause
---

* The invalid selector error occurs when an element retrieval command uses an unknown web element selector strategy.

* The available selector strategies are CSS, link text, partial link text, tag name, and XPath. Any other selector strategy triggers this error.

### Possible Solutions
---

* Check punctuation such as @, ', and [].
* Make sure there is only one field name with that path. Otherwise, use the contains() method.


## Session Not Generated - Invalid Session ID 404 / Session Not Created 500
---
The session either does not exist, is not active, or could not be created.

### Invalid Session ID - 404
---
Occurs if the given session ID is not in the list of active sessions, meaning the session either does not exist or is not active.

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
<CodeBlock className="language-bash">
{`ERROR webdriver: Request failed with status 404 due to invalid session id: invalid session
`}
</CodeBlock>
</div>

### Possible Cause
---

* The script sent a command after `driver.quit()`.
* The session ended on its own, for example at the [idle timeout](/support/docs/timeouts-issues-and-resolutions/#1-idle-timeout) or the [maximum duration](#max-duration-exceeded-error).
* In WebdriverIO, an `await` is missing, so commands run after the session has closed. WebdriverIO no longer has a [sync mode](https://webdriver.io/blog/2021/07/28/sync-api-deprecation).

### Possible Solutions
---

* Start a new session, and call `quit()` only after the last command.

### Session Not Created - 500
---
A new session could not be created.

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
<CodeBlock className="language-bash">
{`org.openqa.selenium.SessionNotCreatedException: Message:  Could not start a new session. Response code 500. Message: session not created
`}
</CodeBlock>
</div>

### Possible Cause
---

* Incompatibility between the versions of binaries being used.

### Possible Solutions
---

* Ensure the Chrome version and the JDK/driver versions are compatible. Refer to this link: <a href = "https://stackoverflow.com/questions/71571616/org-openqa-selenium-sessionnotcreatedexception-message-could-not-start-a-new-s">stackoverflow</a>


## JavaScript Error - 500
---
A user-supplied script failed to execute in the browser.

The JavaScript error occurs when a script supplied by the user fails to execute.

Example: 

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
<CodeBlock className="language-bash">
{`from selenium import webdriver
from selenium.common import exceptions

session = webdriver.Firefox()
try:
    session.execute_script("return foo")
except exceptions.JavascriptException as e:
    print(e.msg)
`}
</CodeBlock>
</div>

Output:

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
<CodeBlock className="language-bash">
{`JavascriptException: ReferenceError: foo is not defined
`}
</CodeBlock>
</div>

### Possible Cause
---

* The underlying cause of the execution error is often supplied in the error message, along with a stacktrace from the JavaScript engine in the browser.

### Possible Solutions
---

* Check for invalid declarations and definitions in your code.

## Move Target Out of Bounds - 500
---
The target for mouse interaction is outside the browser viewport.

The target for mouse interaction is not in the browser's viewport and cannot be brought into view.

Example:

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
<CodeBlock className="language-bash">
{`MoveTargetOutOfBoundsException: Element cannot be scrolled into view
`}
</CodeBlock>
</div>

### Possible Cause
---

* Selenium replicates exact human behavior, so if code failure indicates an element is not visible, the element is actually not visible.

### Possible Solutions
---

* For a detailed explanation, <a href = "https://sqa.stackexchange.com/questions/45719/selenium-throws-movetargetoutofboundsexception-while-using-negative-value-in-the">refer here.</a>


## No Such Alert - 404
---
Your script tried to read, accept or dismiss an alert when none was open.

### Possible Cause
---

* The alert had not opened yet.
* The alert was already closed, by an earlier step or by the browser.

### Possible Solutions
---

* Wait for the alert before you use it, for example `wait.until(ExpectedConditions.alertIsPresent())` in Java or `WebDriverWait(driver, 10).until(EC.alert_is_present())` in Python.

## No Such Cookie - 404
---
No cookie with the name you asked for exists on the current page.

### Possible Cause
---

* The cookie was set for another domain or path, or has expired.
* The name is spelled differently. Cookie names are case-sensitive.
* The script asked for the cookie before the page had set it.

### Possible Solutions
---

* Open the page that sets the cookie first, then list what is there with `driver.manage().getCookies()` in Java or `driver.get_cookies()` in Python.

## No Such Element - 404
---
Selenium found nothing on the page that matches your locator.

### Possible Cause
---

* The page or the element had not loaded yet.
* The locator is wrong, or the page changed.
* The element is inside an iframe, a shadow root or another window.

### Possible Solutions
---

* Wait for the element, for example `WebDriverWait(driver, 10).until(EC.presence_of_element_located((By.ID, "username")))`.
* Test the locator in the browser's DevTools on the same page.
* Switch first, with `driver.switch_to.frame(...)`, `element.shadow_root` or `driver.switch_to.window(...)`.

In Selenium 4 for Python, use `driver.find_element(By.XPATH, "...")`. The old `find_element_by_*` methods were removed.

## No Such Frame - 404
---
The command to switch to a frame could not find the specified frame.

A command to switch to a frame could not be satisfied because the frame could not be found.

Example:

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
<CodeBlock className="language-bash">
{`selenium.common.exceptions.NoSuchFrameException: Message: no such frame
`}
</CodeBlock>
</div>

### Possible Cause
---

* To switch to the desired frame, use WebDriverWait for the frame to become available and then switch to it.

### Possible Solutions
---
Implement suitable edits to either CSS selector or XPATH:

* `CSS Selector`: `WebDriverWait(driver, 10).until(EC.frame_to_be_available_and_switch_to_it((By.CSS_SELECTOR,"iframe[id^='layui-layer-iframe'][src^='fangyuan']")))`
* `XPATH`: `WebDriverWait(driver, 10).until(EC.frame_to_be_available_and_switch_to_it((By.XPATH,"//iframe[starts-with(@id,'layui-layer-iframe') and starts-with(@src,'fangyuan')]")))`

## No Such Window - 404
---
The command to switch to a window could not find the specified window.

A command to switch to a window could not be satisfied because the window could not be found.

Example:

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
<CodeBlock className="language-bash">
{`webdriver: Request failed with status 404 due to no such window: Currently focused window has been closed.
`}
</CodeBlock>
</div>

### Possible Cause
---

* The window or tab was closed, by the script or by the site, and the script still points at it.
* The window handle was saved in an earlier session.

### Possible Solution
---

* Switch to a window that is still open before the next command: read `driver.window_handles` (Python) or `driver.getWindowHandles()` (Java) and pass one of those handles to the switch call.


## No Such Shadow Root - 404
---
The element does not have a shadow root attached.

The element does not have a shadow root.


### Explanation
---
For a `GET` request of Element Shadow Root with URI template `/session/{session id}/element/{element id}/shadow`, if `shadow root` is null, the error code `no such shadow root` is returned.

For an explanation on locator strategy, refer to this <a href= "https://stackoverflow.com/questions/65044870/how-to-extract-info-within-a-shadow-root-open-using-selenium-python/65055114#65055114">link</a>.


## Stale Element Reference - 404
---
The referenced element is no longer attached to the DOM.

A command failed because the referenced element is no longer attached to the DOM.
Example:

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
<CodeBlock className="language-bash">
{`StaleElementReferenceException: The element reference of e75a1764-ff73-40fa-93c1-08cb90394b65 is stale either the element is no longer attached to the DOM, it is not in the current frame context, or the document has been refreshed
`}
</CodeBlock>
</div>

### Possible Cause
---

* The stale element reference error occurs because the referenced web element is no longer attached to the DOM.

* Every DOM element is represented in WebDriver by a unique identifying reference, known as a web element. The web element reference is a UUID used to execute commands targeting specific elements, such as getting an element's tag name and retrieving a property off an element.

* When an element is no longer attached to the DOM (it has been removed from the document or the document has changed), it is said to be stale. Staleness occurs, for example, when you have a web element reference and the document it was retrieved from navigates.

### Possible Solutions
---
Common solutions include: 

* Refreshing the webpage:
`driver.navigate().refresh();
 driver.findElement(By.xpath("xpath here")).click();`

* Using 'try-catch' block within 'for loop':

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
<CodeBlock className="language-bash">
{`for(int i=0; i<=2;i++){
  try{
     driver.findElement(By.xpath("xpath here")).click();
     break;
  }
  catch(Exception e){
     System.out.println(e.getMessage());
  }
}`}
</CodeBlock>
</div>

* Using ExpectedConditions.refreshed:

Wait for the element until it is available. Use ExpectedConditions.refreshed to avoid StaleElementReferenceException and retrieve the element again. This method updates the element by redrawing it so you can access the referenced element.

`wait.until(ExpectedConditions.refreshed(ExpectedConditions.elementToBeClickable(By.id("table"))));`

* Using POM (lazy initialization):
In POM, use initElements() which loads the element but does not initialize elements. initElements() takes the latest address.

For a detailed explanation:
* <a href= "http://darrellgrainger.blogspot.com/2012/06/staleelementexception.html">Link 1</a>
* <a href = "https://www.softwaretestingmaterial.com/stale-element-reference-exception-selenium-webdriver/">Link 2</a>


## Unsupported Operation - 500
---
The driver knows the command but cannot carry it out in this browser or session.

### Possible Cause
---

* The browser or driver version does not support the command.
* A mobile-only or browser-specific command was sent to a session that has no support for it.

### Possible Solutions
---

* Check that the browser version in your capabilities supports the command, or move to a newer version.
* Use another command that gives the same result.

This is not the same as `java.lang.UnsupportedOperationException`, which Java raises when, for example, you call `add()` on a list made with `Arrays.asList()`.


## Unknown Method - 405
---
The request matched a known URL but used an unsupported HTTP method.

The requested command matched a known URL but did not match any method for that URL.

Example:

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
<CodeBlock className="language-bash">
{`{"value":{"error":"unknown method","message":"...","stacktrace":""}}
`}
</CodeBlock>
</div>

### Possible Cause
---

The unknown method error occurs when the driver does not recognize the HTTP request method used for the endpoint.

* WebDriver provides a largely REST-ish API and not all endpoints have `GET`, `POST`, and `DELETE` methods. This error occurs when you call an endpoint with an HTTP request method it does not support.

Refer to this example: <a href = "https://developer.mozilla.org/en-US/docs/Web/WebDriver/Errors/UnknownMethod">Unknown Method error</a>

## Unknown Error - 500
---
An unspecified error occurred in the driver while processing a command.


An unknown error is usually specific to a particular driver, so read the error message for an indication of what happened.

## Unknown Command - 404
---
The driver does not recognize the command or HTTP endpoint.

The unknown command error occurs when the driver does not recognize the command or HTTP endpoint.

Example:
The /session/&lbrace;session id&rbrace;/foo endpoint does not exist, and returns an unknown command error with a 404 Not Found HTTP status code.

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
<CodeBlock className="language-bash">
{`% curl -i -d '{}' http://localhost:4444/session/foo
HTTP/1.1 404 Not Found
Connection: close
Content-Type: application/json; charset=utf-8
Cache-Control: no-cache
Content-Length: 113
Date: Fri, 30 Mar 2018 15:30:51 GMT
{"value":{"error":"unknown command","message":"POST /session/asd did not match a known command","stacktrace":""}}
`}
</CodeBlock>
</div>

## Script Timeout - 500
---
A user-provided script did not complete before the session's script timeout expired.

An operation did not complete before its timeout expired.

The script timeout error occurs when a script you provided did not complete before the session's script timeout duration expired.

The script timeout duration is a configurable capability. You can change how long the driver waits before interrupting an injected script. The driver waits 30 seconds by default before interrupting the script and returning a script timeout error, but you can extend, limit, or set this to indefinite.

If you set the session script timeout duration to indefinite by using a `null` value, you risk putting the session into a non-recoverable state. Use this with caution.

Example:

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
<CodeBlock className="language-bash">
{`from selenium import webdriver
from selenium.common import exceptions
session = webdriver.Firefox()
try:
    session.execute_async_script("""
        let [resolve] = arguments;
        window.setTimeout(resolve, 35000);
        """)
except exceptions.TimeoutException as e:
    print(e.msg)
`}
</CodeBlock>
</div>

Output:

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
<CodeBlock className="language-bash">

{`TimeoutException: Timed out after 30000 ms`}
</CodeBlock>
</div>

* A workaround is to use capabilities to extend the session's default script timeout.


## Unable to Set Cookies - 500
---
A command to set a cookie's value could not be satisfied.

`org.openqa.selenium.UnableToSetCookieException: Unable to set cookie (WARNING: The server did not provide any stacktrace information)`

Example:

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
<CodeBlock className="language-bash">
{`System.setProperty("webdriver.edge.driver","C:\\Program Files\\Latest Webdriver\\msedgedriver.exe" );
WebDriver driver = new EdgeDriver();
Thread.sleep(2000);
Cookie cookie = new Cookie("Testing", "11111");
driver.manage().addCookie(cookie);
driver.get("https://www.google.ca/?gws_rd=ssl"); // The link is an example
`}
</CodeBlock>
</div>

### Explanation
---
This error results from creating a cookie before navigating to the site.

If you need to create a cookie on the domain `www.example.com`, first navigate to some page on that domain, create the cookie, and then start your test.

Navigate to a page you know will not exist on the domain, e.g. `www.example.com/this404page`, then create the cookie. It loads faster since it is an error page with minimal content. After creating the cookie on the 404 page, start the test.

## Unable to Capture Screen - 500
---
The browser or device could not take the screenshot.

### Possible Cause
---

* The page was still loading, or the window had closed.
* On a real device, the app blocks screenshots.

### Possible Solutions
---

* Wait for the page to finish loading, then take the screenshot again.
* For apps that block screenshots, see [application setup](/support/docs/application-setup-via-api/#processing-check-for-your-application) for the screenshot unblock check.


## Unexpected Alert Open - 500
---
A command could not execute because the remote end encountered an unexpected alert.

`org.openqa.selenium.UnhandledAlertException: unexpected alert open`

Example:

<VerifiedTag value="Verified" />

<div className="lambdatest__codeblock">
<CodeBlock className="language-bash">
{`org.openqa.selenium.UnhandledAlertException: unexpected alert open
 (Session info: chrome=38.0.2125.111)
 (Driver info: chromedriver=2.9.248315,platform=Windows NT 6.1 x86) (WARNING: The server did not  provide any stacktrace information)
 Command duration or timeout: 16 milliseconds: null
 Build info: version: '2.42.2', revision: '6a6995d', time: '2014-06-03 17:42:30'
 System info: host: 'Casper-PC', ip: '10.0.0.4', os.name: 'Windows 7', os.arch: 'x86', os.version:  '6.1', java.version: '1.8.0_25'
 Driver info: org.openqa.selenium.chrome.ChromeDriver
`}
</CodeBlock>
</div>

### Explanation
---
An alert opened while your script was sending another command. By default the driver dismisses the alert and reports this error.

Handle the alert in your script when you expect it. If you want the driver to leave alerts open or accept them, set the `unhandledPromptBehavior` capability, for example to `ignore` or `accept`.


* * *
  

## Next Steps
---

Continue with these related guides:

- [Debugging Options](/support/docs/debugging-options/)
- [Performance Tips](/support/docs/performance-tips/)

