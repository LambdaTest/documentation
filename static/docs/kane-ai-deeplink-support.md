# Deeplinks Support for Mobile App Authoring

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

## What are Deeplinks?

Deeplinks are URL-based mechanisms that allow you to directly access specific screens and functionalities within your mobile application, bypassing standard navigation flows. In the context of mobile app testing with KaneAI, deeplinks enable testers to quickly navigate to targeted screens and perform context-aware actions without manually navigating through the app interface.

## How Deeplinks Work in KaneAI

When you use deeplinks in KaneAI during mobile app test authoring, the system:

1. Accepts a deeplink URL from the user
2. Identifies the target application package (Android) or bundle ID (iOS)
3. Invokes the deeplink within the active app session
4. Navigates directly to the specified screen or performs the defined action

Check **App package for target** before you add the step. If the field is empty, enter the Android package name or iOS bundle ID.

## Adding Deeplinks in KaneAI

### Step 1: Access the Deeplink Feature

In your mobile app authoring session, type `/` in the step input and select **Add deeplink**.

### Step 2: Configure Deeplink Parameters

In **Add deeplink**, enter the URL and target app package.

1. **URL*** (Required)
   - Enter the complete deeplink URL
   - Example: `kaneai://settings` or `myapp://product/123`

2. **App package for target*** (Required)
   - For **Android**: Enter the application package name (e.g., `com.example.QAapp`)
   - For **iOS**: Enter the bundle ID (e.g., `com.example.QAapp`)
   - If this field is prefilled, check that it identifies the app you want to open.

### Step 3: Add to Test Steps

Click the **Add in steps** button to include the deeplink instruction in your test case. KaneAI will execute this step during test runs, invoking the specified deeplink within your target application.

## Best Practices

1. **Verify Deeplink Support:** Ensure your mobile application has proper deeplink handling implemented before using this feature in tests.

2. **Test Deeplink Validity:** Manually verify deeplinks work correctly in your app before adding them to automated test cases.

3. **Handle Edge Cases:** Consider scenarios where deeplinks might fail (e.g., user not logged in, invalid parameters) and add appropriate assertions.

4. **Combine with Assertions:** After invoking a deeplink, add assertion steps to verify the correct screen was loaded and displays expected content.

## Troubleshooting

### Deeplink Not Working

- Verify the deeplink URL format is correct
- Ensure the target app package/bundle ID matches the installed application
- Check if the app has proper deeplink handling configured
- Confirm the app is already running in the test session

### Wrong Screen Opens

- Double-check the deeplink path and parameters
- Verify your app's deeplink routing configuration
- Ensure no conflicting deeplink schemes exist

### App Crashes on Deeplink

- Validate the deeplink with your development team
- Check if required data or permissions are available
- Review app logs for specific error messages

> **Need Help?** If you have questions about deeplink implementation or encounter issues, contact our support team for assistance.
