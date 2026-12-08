# How to Upload Apps on TestMu AI

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Uploading apps on TestMu AI lets you push your Android (`.apk`, `.aab`) or iOS (`.ipa`) build to the Real Device Cloud four ways: from your local system, a public URL, the REST API, or Firebase, then test on real devices.

TestMu AI lets you upload your Android (`.apk`, `.aab`) or iOS (`.ipa`) application four ways (from your local system, a public URL, the REST API, or Firebase) so you can test on real Android and iOS devices and confirm your app performs across diverse user environments. Pick the method that fits your workflow below; the dashboard is quickest for one-off uploads, while the REST API is best for CI/CD pipelines.

## Upload via the Dashboard

The dashboard is the fastest way to upload an app: select a file (or paste a URL) and it is ready to test in seconds.

**From Your System:** Select the **Upload** button to add an application from your system.

**Via URL:** If your app is hosted online, you can also upload it by simply entering its public URL in the designated **Upload via URL** field.

**Via API:** Upload apps via API onto the real device dashboard. Check out our detailed [app testing APIs documentation](/support/docs/app-testing-apis/#uploading-your-application) to learn how to upload apps via API, or follow the [Upload via the REST API](#upload-via-the-rest-api) section below.

### Real Device Dashboard

Upload directly from the Real Device dashboard and copy the App ID for use in your tests.

- **Access the Dashboard :** Log in to your TestMu AI account and navigate to the [Real Device dashboard](https://applive.lambdatest.com/app).
- **Initiate the Upload :** Click the Upload button in the dashboard and select your application file from your local system:
  - **For Android :** Ensure the file is in `.apk` or `.aab` format.
  - **For iOS :** Use `.ipa` format.
Wait for the file to upload and process. A success message will indicate when your application is ready.
- **Open App Settings :** Once uploaded, find your application in the list and click on the Settings button.
- **Copy the App ID :** In the settings, locate the App ID field. Copy this ID, as it will be required to reference your app in automated tests or other configurations.

- You can access the [**Virtual Device Dashboard**](https://www.testmuai.com/login/?redirectTo=https://app.lambdatest.com/console/realtime/app).
- For **Virtual Devices**, the steps remain identical to those for Real Devices.
- The only difference is that for **iOS applications**, you must upload a **.zip** file instead of an `.ipa` file, as simulators accept `.zip` format.

### Automation Dashboard

Upload from the App Automation Dashboard and copy the generated `app_url` for your test scripts.

- **Access the App Automation Dashboard :** Log in to your TestMu AI account and navigate to the [App Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://appautomation.lambdatest.com/build).
- **Upload the Application :** Click the Browse File button in the App tab under the Real Device or Virtual Device section. Select your application file from your local system:
  - **Android :** Upload a `.aab` or `.apk` file.
  - **iOS :** Upload an `.ipa` file.
- **Copy the App URL :** After uploading, an `app_url` will be generated (format: `"lt://"`). Copy this app_url and use it in your test scripts to identify your application.

- The **App Automation Dashboard** supports both **Real** and **Virtual Devices**.
- To perform testing on Virtual Devices, simply select the **Virtual Device** option during upload. The rest of the flow remains identical.

## Upload via the REST API

To test your **iOS** (.ipa file) or **Android** (.apk or .aab file) application on TestMu AI, you can use our public REST APIs. In this section, we have listed all the operations you can perform with your application via APIs or cURL commands for both Virtual and Real Devices.

- The maximum size for application should not exceed 1GB.
- Apps unused for 30 days are automatically removed from the dashboard. Using an app in any test resets its 30 days inactivity period.
- Only organization admins have permission to delete applications uploaded by any member of the organization. Members with the User or Guest role can only delete their own uploaded applications.

- If you do not have any **.apk** or **.ipa** file, you can run your sample tests on TestMu AI by using our sample :link: [Android app](https://prod-mobile-artefacts.lambdatest.com/assets/docs/proverbial_android.apk) or sample :link: [iOS app](https://prod-mobile-artefacts.lambdatest.com/assets/docs/proverbial_ios.ipa).

### Upload your Application

Pass any of the optional parameters below to control how TestMu AI stores and shares your uploaded app.

| PARAMETER | EXAMPLE | DESCRIPTION |
|-----------------|-------------|------------|
| `custom_id` | `-F "custom_id="Proverbial_1.0"` | You do not have to remember the `app_URL` and only use the `custom_id` to run your automation on the same app. |
| `storage` | `-F "storage=file"`  DEFAULT: `url` | Used to change the way TestMu AI stores the link.  Used when we Upload using App URL |
| `visibility` | `-F "visibility=team"`  DEFAULT: `individual` | Used to change the visibility of the application being uploaded. Once the app is uploaded using the `team`, everyone in the organisation can use the same URL to run the tests. |

#### Using App File

Upload a local app file with the `appFile` field for either a real or virtual device.

{`curl -u "${ YOUR_LAMBDATEST_USERNAME()}:${ YOUR_LAMBDATEST_ACCESS_KEY()}" -X POST "https://manual-api.lambdatest.com/app/upload/realDevice" -F "appFile=@"/Users/macuser/Downloads/Appname.apk"" -F "name="appname""`}

{`curl -u "${ YOUR_LAMBDATEST_USERNAME()}:${ YOUR_LAMBDATEST_ACCESS_KEY()}" -X POST "https://manual-api.lambdatest.com/app/upload/virtualDevice" -F "appFile=@"/Users/macuser/Downloads/Appname.apk"" -F "name="appname""`}

#### Using App URL

Upload a publicly hosted app with the `url` field for either a real or virtual device.

{`curl -u "${ YOUR_LAMBDATEST_USERNAME()}:${ YOUR_LAMBDATEST_ACCESS_KEY()}" -X POST "https://manual-api.lambdatest.com/app/upload/realDevice" -F "url=https://prod-mobile-artefacts.lambdatest.com/assets/docs/proverbial_android.apk" -F "name=Proverbial_App" -F "custom_id=sampleName" -F "storage=url" -F "visibility=individual"`}

{`curl -u "${ YOUR_LAMBDATEST_USERNAME()}:${ YOUR_LAMBDATEST_ACCESS_KEY()}" -X POST "https://manual-api.lambdatest.com/app/upload/virtualDevice" -F "url=https://prod-mobile-artefacts.lambdatest.com/assets/docs/proverbial_android.apk" -F "name=Proverbial_App" -F "custom_id=sampleName" -F "storage=url" -F "visibility=individual"`}

- Response of above cURL will be a **JSON** object containing the `App URL` of the format - ``lt://APP123456789123456789``

**note**
The upload time of your application can range from a few seconds to a minute, depending on the size of your application. Therefore, do not interrupt the cURL command request until you receive the response.

### Run a test using the custom_id

If you set a `custom_id` when you upload an app, you can use it in your test in place of the `lt://APP…` URL. You do not need to copy the app URL from the upload response into your test.

**Step 1: Upload the app with a `custom_id`.**

{`curl -u "${ YOUR_LAMBDATEST_USERNAME()}:${ YOUR_LAMBDATEST_ACCESS_KEY()}" -X POST "https://manual-api.lambdatest.com/app/upload/realDevice" -F "appFile=@/Users/macuser/Downloads/proverbial_android.apk" -F "custom_id=Proverbial_1.0"`}

**Step 2: Read the app URL from the response.** The upload response is a **JSON** object. The app URL is returned in the `app_url` field, in the format `lt://APP123456789123456789`. {/* TODO(PM): confirm the exact name of the response field. */}

**Step 3: Use the `custom_id` in your test.** Set the `app` capability to your `custom_id` instead of the app URL.

```javascript
"lt:options": {
    "platformName": "Android",
    "deviceName": "Galaxy A33 5G",
    "platformVersion": "13",
    "app": "Proverbial_1.0",
    "isRealMobile": true,
}
```
{/* TODO(PM): confirm that the app capability accepts a custom_id value, and whether the custom_id points to the latest upload of that app. */}

Use the app URL from Step 2 if you want to pin a test to one specific upload.

### Fetch your Applications for Real Devices

Retrieve a list of the apps you have uploaded for real devices, by platform.

  {`curl --location --request GET "https://${ YOUR_LAMBDATEST_USERNAME()}:${ YOUR_LAMBDATEST_ACCESS_KEY()}@manual-api.lambdatest.com/app/data?type=android&level=user"`}

  {`curl --location --request GET "https://${ YOUR_LAMBDATEST_USERNAME()}:${ YOUR_LAMBDATEST_ACCESS_KEY()}@manual-api.lambdatest.com/app/data?type=ios&level=user"`}

Shown below is the response to the above cURL request.

```javascript
{
  "metaData": {
    "type": "ios",
    "total": 1
  },
  "data": [
    {
      "app_id": "APP100245789181570497850",
      "name": "proverbial_ios.ipa",
      "type": "ios",
      "updated_at": "2022-05-10T11:19:30.000Z",
      "shared": false,
      "source": "web-client"
    }
  ]
}
```

### Fetch your Applications for Virtual Devices

Retrieve a list of the apps you have uploaded for virtual devices, by platform.

  {`curl --location --request GET "https://${ YOUR_LAMBDATEST_USERNAME()}:${ YOUR_LAMBDATEST_ACCESS_KEY()}@manual-api.lambdatest.com/app/data?type=emulator&level=user"`}

  {`curl --location --request GET "https://${ YOUR_LAMBDATEST_USERNAME()}:${ YOUR_LAMBDATEST_ACCESS_KEY()}@manual-api.lambdatest.com/app/data?type=simulator&level=user"`}

### Deleting your Application

Delete one or more apps by passing their app IDs, for either a real or virtual device.

{`curl --location --request DELETE "https://${ YOUR_LAMBDATEST_USERNAME()}:${ YOUR_LAMBDATEST_ACCESS_KEY()}@manual-api.lambdatest.com/app/delete" \
--header 'Content-Type: application/json' \
--data-raw '{
    "appIds" : "APPID1,APPID2"
}'
`}

{`curl --location --request DELETE "https://${ YOUR_LAMBDATEST_USERNAME()}:${ YOUR_LAMBDATEST_ACCESS_KEY()}@manual-api.lambdatest.com/app/delete" \
--header 'Content-Type: application/json' \
--data-raw '{
    "appIds" : "APPID1,APPID2"
}'
`}

Shown below is the response to the above cURL request.

```javascript
{
  "message": "Deleted successfully."
}
```

### Processing check for your Application

Check whether app processing for network logs, image injection, or screenshot unblock is complete.

{`curl --location --request POST 'https://mobile-api.lambdatest.com/mobile-automation/api/v1/fetchpatchedapkurl' \
--header 'Authorization: Basic ' \
--header 'Content-Type: application/json' \
--data-raw '{
    "appId": "APP10160161171698993659206876",
    "networkLogsEnabled": true,
    "imageInjectionEnabled": true,
    "screenshotUnblockEnabled": true
}'`}

{`curl --location --request POST 'https://mobile-api.lambdatest.com/mobile-automation/api/v1/fetchpatchedapkurl/virtualDevice' \
--header 'Authorization: Basic ' \
--header 'Content-Type: application/json' \
--data-raw '{
    "appId": "APP10160161171698993659206876",
    "networkLogsEnabled": true,
    "imageInjectionEnabled": true,
    "screenshotUnblockEnabled": true
}'`}

The payload allows you to check the processing status for specific features. If the **patched_url** is empty, the processing is still in progress. To check if the processing for image injection or screenshot unblock is complete, pass either **imageInjectionEnabled** or **screenshotUnblockEnabled** as `true` based on the feature you are testing.

```javascript
{
    "data": {
        "imageinjection_ready": false, //current processing status
        "patched_url": "",
        "screenshotunblock_ready": false, //current processing status
        "status": "success"
    },
    "status": "success"
}
```

## Upload from Firebase
Firebase is a platform developed by Google for creating mobile and web applications. TestMu AI cloud platform provides you various methods to upload your files on a real device like from playstore and appstore. Firebase App Distribution is another way to upload and test your apps on real devices. To learn more, refer to [Test Apps Installed via Firebase App Distribution](/support/docs/install-apps-from-firebase/).

## Next Steps

Continue with these related guides:

- [Run your first Appium test](/support/docs/getting-started-with-appium-testing/)
- [App Automation Dashboard](/support/docs/app-automation-dashboard/)
- [Appium automation capabilities](/support/docs/desired-capabilities-in-appium/)
