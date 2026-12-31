# Foldable Device Testing on Android and iOS

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

TestMu AI lets you fold and unfold Android and iOS foldable devices in your Appium tests. You can start a session with the device folded or unfolded, and change its position at any point during the test, to check how your app or website responds.

## Use Cases

- Check layouts on both the cover screen and the inner screen.
- Verify that your app keeps its state, such as the open screen and entered data, when the device is folded or unfolded.
- Catch cut-off, stretched, or overlapping elements when the screen size changes.

## Supported Platforms

| Platform | Real devices | Virtual devices |
|----------|--------------|-----------------|
| Android | Supported | Supported |
| iOS | Supported | Supported |

## Setting Device Posture via Capabilities

Use the `devicePosture` capability to choose the fold position, or **posture**, that the session starts in. If you leave it out, the device starts in the `open` posture.

| Capability | Type | Accepted values | Default |
|------------|------|-----------------|---------|
| `devicePosture` | String | `open`, `closed`, `book` (iOS only) | `open` |

The table below explains each posture. The same values work in the [hooks](#changing-device-posture-via-hooks).

| Posture | Device position | Available on |
|---------|-----------------|--------------|
| `open` | Fully unfolded, inner screen in use | Android and iOS |
| `closed` | Folded, cover screen in use | Android and iOS |
| `book` | Half folded, inner screen in use | iOS only |

Add the capability inside `lt:options`:

```json
{
"lt:options": {
"platformName": "android",
"deviceName": "Galaxy Z Fold7",
"platformVersion": "16",
"isRealMobile": true,
"app": "YOUR_APP_URL",
// highlight-next-line
"devicePosture": "closed"
}
}
```

```json
{
"lt:options": {
"platformName": "ios",
"deviceName": "iPhone Duo",
"platformVersion": "27",
"isRealMobile": true,
"app": "YOUR_APP_URL",
// highlight-next-line
"devicePosture": "closed"
}
}
```

- To run on a virtual device, set `isRealMobile` to `false` and use a foldable virtual device and its OS version.
- For browser automation, replace the `app` capability with `browserName`.
- You can generate capabilities for your test requirements with the help of our inbuilt [**Capabilities Generator tool**](https://www.testmuai.com/capabilities-generator/). For more details, please refer to our guide on [**Desired Capabilities in Appium**](/support/docs/desired-capabilities-in-appium/).

## Changing Device Posture via Hooks

To fold or unfold the device during test execution, use the `lambda_executor` hooks below. They work the same way on Android and iOS, and you can call them as many times as you need in a session.

### Set the posture

Use the `setDevicePosture` action with the posture you want:

```python
response = driver.execute_script(
'lambda_executor: {"action":"setDevicePosture","arguments":{"posture":"closed"}}'
)
# response → "posture set to closed"
```

```java
String response = (String) ((JavascriptExecutor) driver).executeScript(
"lambda_executor: {\"action\":\"setDevicePosture\",\"arguments\":{\"posture\":\"closed\"}}"
);
// response → "posture set to closed"
```

```javascript
const response = await driver.execute(
'lambda_executor: {"action":"setDevicePosture","arguments":{"posture":"closed"}}'
);
// response → "posture set to closed"
```

### Get the current posture

Use the `getDevicePosture` action to check which posture the device is in:

```python
posture = driver.execute_script(
'lambda_executor: {"action":"getDevicePosture"}'
)
# posture → "closed"
```

```java
String posture = (String) ((JavascriptExecutor) driver).executeScript(
"lambda_executor: {\"action\":\"getDevicePosture\"}"
);
// posture → "closed"
```

```javascript
const posture = await driver.execute(
'lambda_executor: {"action":"getDevicePosture"}'
);
// posture → "closed"
```

- A posture change can take a few seconds. Add an explicit wait before you interact with the screen.
- The screen size changes with the posture. Find elements again after each change, and do not reuse saved coordinates.
