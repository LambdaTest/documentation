# App Automation Using Emulators and Simulators on TestMu AI

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

\n<!DOCTYPE suite SYSTEM \"http://testng.org/testng-1.0.dtd\">\n\n\n\n    \n        \n        \n        \n        \n            \n        <\/classes>\n    <\/test>\n\n    \n        \n        \n        \n        \n            \n        <\/classes>\n    <\/test>\n<\/suite>"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "iOS",
        "codeSampleType": "code snippet",
        "programmingLanguage": "XML",
        "text": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!DOCTYPE suite SYSTEM \"http://testng.org/testng-1.0.dtd\">\n\n\n\n    \n        \n        \n        \n        \n            \n        \n    \n\n    \n        \n        \n        \n        \n            \n        \n    \n"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "More About Desired Capabilities (Android)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Java",
        "text": "{\n    \"deviceName\": \"Galaxy Tab S4\",\n    \"platformName\": \"android\",\n    \"platformVersion\": \"10\",\n    \"app\": \"App_url\",\n    \"visual\": true,\n    \"console\": true,\n    \"deviceOrientation\": \"PORTRAIT\",\n    \"build\": \"new-12\",\n    \"isRealMobile\": false\n}"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "More About Desired Capabilities (iOS)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Java",
        "text": "{\n    \"deviceName\": \"iPhone 12 Mini\",\n    \"platformName\": \"ios\",\n    \"platformVersion\": \"14\",\n    \"app\": \"App_url\",\n    \"isRealMobile\": false,\n    \"visual\": true,\n    \"console\": true,\n    \"build\": \"lt-web-4\",\n    \"network\": false,\n}"
      }
    ],
    "dateModified": "2026-09-09T19:10:37+05:30"
  }) }}
/>

TestMu AI enables developers and testers to run End-to-End (E2E) testing of mobile apps on cloud-based emulators and simulators. This eliminates the need for physical devices, streamlining the process of validating app functionality across a wide range of configurations.

To run an Appium test on an emulator or simulator, upload the app to the virtual device endpoint, set `isRealMobile` to `false`, and run the script.

## Prerequisites

Before you get started with App Automation, make sure you have the following prerequisites in place:

1. Sign up for a TestMu AI account if you haven't already.

2. Install Python 3 and Appium Python Client 2: `pip install "Appium-Python-Client<3"`.

3. A TestMu AI Username and Access Key.

4. Ensure you have an access to an **Android** app (*.apk* or *.aab* file) or an **iOS** *zip* file (containing *.app* file).

Don't have **.apk** or **.app** files? You can still run your sample tests using our sample Android and iOS applications, accessible through the following links:

* [Sample Android App](https://prod-mobile-artefacts.lambdatest.com/assets/docs/proverbial_android.apk)
* [Sample iOS App](https://prod-mobile-artefacts.lambdatest.com/assets/docs/firefox.zip)

## Run Your First Test

Here are the following steps to run your first app automated test on Emulators and Simulators.

### Step 1: Upload Your Application

Upload your **iOS** application (*.app* file) or **Android** application (*.apk* file) to the TestMu AI servers using our **REST API**. You need to provide your **Username** and **AccessKey** in the format `Username:AccessKey` in the **cURL** command for authentication. Make sure to add the path of the **appFile** in the cURL request. Here is an example cURL request to upload your app using our REST API:

{`curl -u ":" \
--location --request POST 'https://manual-api.lambdatest.com/app/upload/virtualDevice' \
--form 'name="Android_App"' \
--form 'appFile=@"/Users/macuser/Downloads/proverbial_android.apk"'
`}

{`curl -u ":" --location --request POST "https://manual-api.lambdatest.com/app/upload/virtualDevice" --form "name=Android_App" --form "appFile=@C:/Users/winuser/Downloads/proverbial_android.apk"`}

{`curl -u "${ YOUR_LAMBDATEST_USERNAME()}:${ YOUR_LAMBDATEST_ACCESS_KEY()}" \\
--location --request POST 'https://manual-api.lambdatest.com/app/upload/virtualDevice' \\
--form 'name="Android_App"' \\
--form 'url="https://prod-mobile-artefacts.lambdatest.com/assets/docs/proverbial_android.apk"'`}

{`curl -u "${ YOUR_LAMBDATEST_USERNAME()}:${ YOUR_LAMBDATEST_ACCESS_KEY()}" --location --request POST "https://manual-api.lambdatest.com/app/upload/virtualDevice" --header "Content-Type: application/x-www-form-urlencoded" --data-urlencode "url=https://prod-mobile-artefacts.lambdatest.com/assets/docs/proverbial_android.apk" --data-urlencode "name=Proverbial_App"`}

**Note**

Response of above cURL will be a **JSON** object containing the `App URL` of the format - ``lt://APP123456789123456789`` and will be used in the Step 2.

### Step 2: Write Your Automation Script

1. Write your automation script in your preferred language that Appium framework supports.

The script reads your credentials from `LT_USERNAME` and `LT_ACCESS_KEY`. Set both first, then put the app URL from Step 1 in `app`.

{`export LT_USERNAME="${ YOUR_LAMBDATEST_USERNAME()}"
export LT_ACCESS_KEY="${ YOUR_LAMBDATEST_ACCESS_KEY()}"`}

{`set LT_USERNAME=${ YOUR_LAMBDATEST_USERNAME()}
set LT_ACCESS_KEY=${ YOUR_LAMBDATEST_ACCESS_KEY()}`}

**Set the Capability**
To run the test on Emulator/Simulator, set the `isRealMobile` capability to `false`.

This sample passes `desired_capabilities`, which needs Appium Python Client 2: `pip install "Appium-Python-Client<3"`.

```python
# Tested on python3, Selenium 4.9.0, Appium-Python-Client 2.2.0

import os
from appium import webdriver
from selenium.webdriver.common.by import By
import time

def startingTest():
print(f"Starting test")
desiredCap = caps[0].copy()

print(
f"deviceName {desiredCap['lt:options'].get('deviceName')}, platformVersion {desiredCap['lt:options'].get('platformVersion')}"
)

try:
driver = webdriver.Remote(command_executor=url, desired_capabilities=desiredCap)
except Exception as e:
print("err", e)
return

try:
print(f"driver created")
time.sleep(10)

ctx = driver.current_context
print("ctx", ctx)
sessionId = driver.session_id
print("sessionId", sessionId)
isKeyBoardShown = driver.is_keyboard_shown()
print(f"isKeyboardShown {isKeyBoardShown}")
isLocked = driver.is_locked()
print("isLocked", isLocked)
isInstalled = driver.is_app_installed("com.lambdatest.proverbial")
print("isInstalled", isInstalled)

# Buttons of the Proverbial sample app
for name in ("color", "Text", "toast", "notification"):
driver.find_element(By.ID, f"com.lambdatest.proverbial:id/{name}").click()
time.sleep(2)

driver.orientation = "LANDSCAPE"

print("Quitting test")
driver.quit()
except Exception as e:
print(e)
driver.quit()

url = f"https://{os.environ['LT_USERNAME']}:{os.environ['LT_ACCESS_KEY']}@mobile-hub.lambdatest.com/wd/hub"

buildName = "Testing build"
numTests = 1

caps = [
{
"lt:options": {
"w3c": True,
"platformName": "Android",
"allowInvisibleElements": True,
"deviceName": "Galaxy A33 5G",
"platformVersion": "13",
"app": "YOUR_APP_URL",
"devicelog": True,
"build": buildName,
"visual": True,
"network": True,
"tunnel": False,
"video": True,
"isRealMobile": False,
},
}
]
startingTest()
```

```python
import os
from appium import webdriver
from selenium.webdriver.common.by import By
import time

def simulatorTest():
print(f"Starting test")
try:
driver = webdriver.Remote(command_executor=url, desired_capabilities=caps)
except Exception as e:
print(f"Error creating driver", e)
return

try:
print(f"driver created")
time.sleep(10)
for i in range(0, 1):
ctx = driver.current_context
print("ctx", ctx)

sshot = driver.get_screenshot_as_base64()
print("sshot", sshot[:100])

print("Getting page source")
print("page_src1", driver.page_source)

sessionId = driver.session_id
print("sessionId", sessionId)
driver.is_keyboard_shown()
isLocked = driver.is_locked()
print("isLocked", isLocked)
element = driver.switch_to.active_element
print(f"element", element)
element.send_keys("https://google.com\n")
time.sleep(5)

if caps["lt:options"].get("tunnel"):
driver.find_element(By.NAME, "url").send_keys(
"http://localhost.lambdatest.com:8001\n"
)
time.sleep(5)

driver.find_element(By.NAME, "url").send_keys("https://mylocationnow.io/\n")
time.sleep(5)

driver.find_element(By.NAME, "url").send_keys("http://www.fast.com\n")
time.sleep(2)

print(f"Quitting")
driver.quit()
except Exception as e:
print(f', error platformVersion {caps["lt:options"]["platformVersion"]} :: {e}')
driver.execute_script("lambda-status=failed")
driver.quit()

# prod
url = f"https://{os.environ['LT_USERNAME']}:{os.environ['LT_ACCESS_KEY']}@mobile-hub.lambdatest.com/wd/hub"

buildName = "Testing build"
numTests = 1

caps = {
"lt:options": {
"w3c": True,
"platformName": "ios",
"deviceName": "iPhone 12",
"platformVersion": "14.5",
"app": "YOUR_APP_URL",
"devicelog": True,
"build": buildName,
"visual": True,
"network": True,
"video": True,
"isRealMobile": False,
},
}

simulatorTest()
```

2. If you run your tests with TestNG in Java, set the devices in a `testng.xml` file instead. The Python samples above do not need this file. Here is a sample:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE suite SYSTEM "http://testng.org/testng-1.0.dtd">
<suite thread-count="100" name="Mobile" parallel="tests">

<test name="AppTest 1">
<parameter name="version" value="11"/>
<parameter name="platform" value="Android"/>
<parameter name="device" value="Galaxy S21 Ultra 5G"/>
<classes>
<class name="AndroidApp"/>
</classes>
</test>

<test name="AppTest 2">
<parameter name="version" value="11"/>
<parameter name="platform" value="Android"/>
<parameter name="device" value="Galaxy S21"/>
<classes>
<class name="AndroidApp"/>
</classes>
</test>
</suite>
```

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE suite SYSTEM "http://testng.org/testng-1.0.dtd">
<suite thread-count="100" name="Mobile" parallel="tests">

<test name="iOSApp 1">
<parameter name="version" value="14"/>
<parameter name="platform" value="iOS"/>
<parameter name="device" value="iPhone 11"/>
<classes>
<class name="iOSApp"/>
</classes>
</test>

<test name="iOSApp 2">
<parameter name="version" value="14"/>
<parameter name="platform" value="iOS"/>
<parameter name="device" value="iPhone 12 Pro"/>
<classes>
<class name="iOSApp"/>
</classes>
</test>
</suite>
```

### Step 3: Execute Your Test Case

Save the script as `app_test.py` and run it with `python3 app_test.py`.

### Step 4: View Test Execution

Once you have run your tests, you can view the test execution along with logs. You will be able to see the test cases passing or failing. You can view the same at TestMu AI [App Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://appautomation.lambdatest.com/build).

## More About Desired Capabilities

Sample Capabilities for both Android and iOS are mentioned below -

```java
{
"deviceName": "Galaxy Tab S4",
"platformName": "android",
"platformVersion": "10",
"app": "App_url",
"visual": true,
"console": true,
"deviceOrientation": "PORTRAIT",
"build": "new-12",
"isRealMobile": false
}
```

```java
{
"deviceName": "iPhone 12 Mini",
"platformName": "ios",
"platformVersion": "14",
"app": "App_url",
"isRealMobile": false,
"visual": true,
"console": true,
"build": "lt-web-4",
"network": false
}
```
