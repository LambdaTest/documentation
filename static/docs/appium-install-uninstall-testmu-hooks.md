# Ability to Install and Uninstall Apps in App Automation Scripts

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

## Introduction

TestMu AI now allows you to install and uninstall apps in the middle of your automated tests. This means you don’t need to restart the session every time you want to switch apps, upgrade them, or clean up the device.

## Installing and Uninstalling Apps

TestMu AI enables you to install and uninstall applications during automation test execution by using commands that can be run through WebDriver's script execution functionality.

### Install App

You can install apps uploaded to the TestMu AI platform directly within your automation scripts using the `lambda-install-app` command followed by the app’s ID. This ID can be either the TestMu AI-generated ID or a custom ID assigned during upload.

**Python example:**

```python
driver.execute_script("lambda-install-app=myApp")
driver.execute_script("lambda-install-app=lt://APP100000000123456789123456789")
driver.execute_script("lambda-install-app=filename=MyApp.apk")
```

You can also pass `filename=` to install the latest uploaded app with that File Name, as shown in App Manager. Installing by file name during a session is not available on iOS simulators. For details on how the app is selected, see [Use the File Name Instead of the App ID](/support/docs/test-setup-and-execution/#use-the-file-name-instead-of-the-app-id).

**JavaScript example:**

```javascript
await browser.execute("lambda-install-app", {
/* Change the App URL */
appUrl: "lt://APP1234567890ABCDEF1234567890",
/* Optional */
retainData: true
});
```

### Uninstall App

You can uninstall apps during the execution of an automation test using the command `lambda-uninstall-app` followed by the app's package name (for Android apps) or bundle ID (for iOS apps).

To remove an Android app from the command line instead, and to choose whether its data is kept, see [how adb uninstall works](https://www.testmuai.com/blog/adb-uninstall/).

**Python example:**

```python
driver.execute_script("lambda-uninstall-app=com.myApp.beta")
driver.execute_script("lambda-uninstall-app=com.apple.myApp")
```

**JavaScript example:**

```javascript
/* Change the App ID */
const APP_ID = "com.lambdatest.proverbial";
await browser.execute(`lambda-uninstall-app=${APP_ID}`);
```

### Test App Upgrades with Hooks

Testing app upgrades is important because users often update to the latest version instead of reinstalling the app. To ensure existing user data is preserved and the app continues to function properly after an upgrade, you can use the following hooks:

**Python example:**

```python
# Payload required to retain app data while uninstalling it
data = {
"appPackage": "sampleapp.android.app",
"retainData": True
}

driver.execute_script("lambda-uninstall-app", data)

# Payload required to reuse data of the old app while installing the new one
data = {
"appUrl": "lt://APPID",
"retainData": True
}
driver.execute_script("lambda-install-app", data)
```

```python
# Send the current app in background
driver.background_app(-1)

# Payload required while installing the new upgrade
data = {
"appUrl": "lt://APPID",
"retainData": True
}
driver.execute_script("lambda-install-app", data)

# Note : In case of enterprise app, user have to pass the below payload
data = {
"appUrl": "lt://APPID",
"resignApp": False,
"retainData": True
}

```

## Validation Errors

You might encounter some errors while using these features. The following are some common validation errors and their meaning:

| Error Message                                  | Meaning                                                        |
| --------------------------------------------------- | -------------------------------------------------------------- |
| `No app_url has been provided for lambda-install-app. Please check and try again.`| The install command is missing the app URL or ID.              |
| `The app provided for lambda-install-app is not accessible. Please check and try again.`| The app ID does not belong to your account or is inaccessible. |
| `Failed to fetch app details.`                      | The app ID is invalid or app is not found.                     |
| `Failed to install the app using lambda-install-app.`  | Installation failed due to compatibility or other issues.      |
| `No app package or app bundle id has been provided for lambda-uninstall-app. Please check and try again.` | The uninstall command is missing the app package or bundle ID. |
| `Failed to uninstall the app using lambda-uninstall-app.`| Uninstallation failed; app may not be installed or wrong ID.|

Multiple errors may occur based on the scenario. Understanding these errors will help you identify and resolve issues more efficiently, ensuring smooth test execution. Once the code snippets are added, the tests can be executed and will appear on the[TestMu AI App Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://appautomation.lambdatest.com/build).

> **Note:** If the user had enabled any of the following capabilities in the previously installed app, they will remain available and functional in the upgraded app as well : `EnableScreenshotUnblock`,`EnableImageInjection`,`EnableVideoInjection`,`Network`,`AppProfiling`,`EnableWebContentsDebugging`,`EnableBiometricInjection`.This ensures that key testing features continue to work seamlessly after the app is updated, without requiring additional configuration.
