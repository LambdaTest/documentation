# Mobile Web Automation Testing on Real Devices

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

To run a website test in a phone browser, point Appium at `mobile-hub.lambdatest.com`, set `browserName` to Chrome or Safari and `isRealMobile` to `true`, and run your script. Tests run in Chrome on real Android devices and in Safari on real iPhones and iPads. To test by hand instead, see [test on mobile devices](https://www.testmuai.com/test-on-mobile-devices/).

## Prerequisites

Install Python and the Appium client library before running mobile web tests.

1. Download the latest version of [Python](https://www.python.org/downloads/).
2. Install the Appium dependency by running the following command from the CMD terminal.

```
pip install Appium-Python-Client
```

The above code installs the latest Python client library for Appium which only supports `w3c : True` capability. Currently, we provide support for Chrome on Android and Safari on iOS for real device browser automation.

## Performing Mobile Web Automation on Real Devices

Pass the isRealMobile capability in your test scripts to run on a real device.

To test on a real mobile device, pass the below capability in your test scripts.

`'isRealMobile': True`

You can also add the capability using the [Desired Capabilities Generator](https://www.testmuai.com/capabilities-generator/).

This first script uses the `desired_capabilities` argument, which needs Appium Python Client 2 (`pip install "Appium-Python-Client<3"`). With version 3 or later, use [the second sample](#mobile-web-automation-sample-for-appium-python-client-3-and-later). In the below Python test script, we take an example of our sample ToDo app. We check two checkboxes of the list and add another item to the list. The test runs on iPhone 11 with platform version iOS 13.

```python
# todo.py

#!/usr/local/bin/python
# -*- coding: utf-8 -*-
import time
from appium import webdriver
from selenium.webdriver.common.by import By

desired_cap = {
'w3c': True,
'platformName': 'iOS',
'browserName': 'Safari',
'platformVersion': '13',
'deviceName':"iPhone 11",
'nativeWebScreenshot':True,
'build': 'Demo',
'isRealMobile' : True, # real mobile device capability
'console': True,
'visual': True,
'network': True,
'tunnel' : False,
"newCommandTimeout": 300
}

url = "https://LT_USERNAME:LT_ACCESS_KEY@mobile-hub.lambdatest.com/wd/hub"
driver = webdriver.Remote(desired_capabilities = desired_cap, command_executor = url)

driver.get("https://lambdatest.github.io/sample-todo-app/")
time.sleep(2)

list1 = driver.find_element(By.XPATH, "//input[@name='li1']")
list1.click()
time.sleep(1)

list2 = driver.find_element(By.XPATH, "//input[@name='li2']")
list2.click()
time.sleep(1)

inputfield = driver.find_element(By.ID, "sampletodotext")
inputfield.click()
inputfield.send_keys("item 1")
driver.hide_keyboard()
time.sleep(1)

driver.execute_script("document.getElementById('addbutton').click();")
time.sleep(1)

inputfield = driver.find_element(By.ID, "sampletodotext")
inputfield.click()
inputfield.send_keys("item 2")
driver.hide_keyboard()
time.sleep(1)

driver.execute_script("document.getElementById('addbutton').click();")
time.sleep(5)

driver.quit()
```

In the below test snippet, add your TestMu AI Username and TestMu AI Access Key. Get them from the [TestMu AI dashboard](https://www.testmuai.com/login/?redirectTo=https://accounts.lambdatest.com/dashboard). The hub for real devices is `mobile-hub.lambdatest.com/wd/hub`.

```
url = "https://LT_USERNAME:LT_ACCESS_KEY@mobile-hub.lambdatest.com/wd/hub"
```

Execute the below command in the terminal to run the test.

```
python todo.py
```

Visit the [TestMu AI Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/) to find the mobile web automation test details along with the `REAL DEVICE (BETA)` label as highlighted below.

## Mobile Web Automation Sample for Appium Python Client 3 and Later

Appium Python Client 3 removed the `desired_capabilities` argument, so the latest client that the prerequisites install passes capabilities through an options object. The sample below opens the Selenium Playground ToDo app in Chrome on a real Android device, checks two items and adds a new one. Set your TestMu AI Username and Access Key as the `LT_USERNAME` and `LT_ACCESS_KEY` environment variables before you run it.

```python
# todo_real_android.py
import os

from appium import webdriver
from appium.options.common import AppiumOptions
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait

username = os.environ["LT_USERNAME"]
access_key = os.environ["LT_ACCESS_KEY"]

options = AppiumOptions()
options.set_capability("platformName", "android")
options.set_capability("browserName", "Chrome")
options.set_capability("lt:options", {
"deviceName": "Galaxy S24",
"platformVersion": "14",
"isRealMobile": True,  # real mobile device capability
"build": "Mobile Web Automation Demo",
"name": "ToDo app in Chrome on a real Android device",
})

driver = webdriver.Remote(
command_executor=f"https://{username}:{access_key}@mobile-hub.lambdatest.com/wd/hub",
options=options,
)

try:
driver.get("https://www.testmuai.com/selenium-playground/todo-app/")
driver.find_element(By.NAME, "li1").click()
driver.find_element(By.NAME, "li2").click()
driver.find_element(By.ID, "sampletodotext").send_keys("item 1")
driver.execute_script("document.getElementById('addbutton').click();")
WebDriverWait(driver, 10).until(
lambda d: d.find_elements(By.XPATH, "//li/span[text()='item 1']")
)
finally:
driver.quit()
```

To run the same test in Safari on a real iPhone, set `platformName` to `ios` and `browserName` to `Safari`, and choose an iOS device in `lt:options`, for example `"deviceName": "iPhone 15"` with `"platformVersion": "18"`. Run the file with `python todo_real_android.py` and find the session in the Automation Dashboard as described above.

>That’s all! you have successfully executed the mobile web automation test on real devices. In case you have any questions or need any additional information, you could reach out at our **24X7 Chat Support** or mail us directly at support@testmuai.com.
