---
id: perform-selenium-automation-on-headless-browsers
title: How to Run Headless Selenium Tests on TestMu AI
toc_max_heading_level: 2
hide_title: true
sidebar_label: "Test in Headless Mode"
description: Run headless Selenium tests on the TestMu AI cloud grid for faster automated browser testing without a visible UI.
keywords:
  - headless browser testing selenium
  - run headless chrome selenium
  - headless firefox selenium tests
  - enable headless mode selenium grid
  - headless browser automation cloud
image: /assets/images/og-images/automation-testing-og.png
url: https://www.testmuai.com/support/docs/perform-selenium-automation-on-headless-browsers/
site_name: TestMu AI
slug: perform-selenium-automation-on-headless-browsers/
canonical: https://www.testmuai.com/support/docs/perform-selenium-automation-on-headless-browsers/
---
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
      "@id": "https://www.testmuai.com/support/docs/perform-selenium-automation-on-headless-browsers/"
    },
    "headline": "How to Run Headless Selenium Tests on TestMu AI",
    "description": "Run headless Selenium tests on the TestMu AI cloud grid for faster automated browser testing without a visible UI.",
    "url": "https://www.testmuai.com/support/docs/perform-selenium-automation-on-headless-browsers/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Web Automation",
    "keywords": [
      "headless browser testing selenium",
      "run headless chrome selenium",
      "headless firefox selenium tests",
      "enable headless mode selenium grid",
      "headless browser automation cloud"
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
        "name": "Enable Headless Browser Testing via Code (Java)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Java",
        "text": "DesiredCapabilities capabilities = new DesiredCapabilities();\ncapabilities.setCapability(\"browserName\", \"Chrome\");\ncapabilities.setCapability(\"version\", \"86\");\ncapabilities.setCapability(\"platform\", \"MacOS Catalina\");\ncapabilities.setCapability(\"build\", \"your build name\");\ncapabilities.setCapability(\"name\", \"your test name\");\n\n// Capability setting to enable Headless browser testing\ncapabilities.setCapability(\"headless\",true);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Enable Headless Browser Testing via Code (C#)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "C#",
        "text": "var options = new ChromeOptions();\noptions.BrowserVersion = \"86.0\";\noptions.PlatformName = \"MacOS Catalina\";\n\nvar ltOptions = new Dictionary<string, object>\n{\n    { \"username\", \"YOUR_LT_USERNAME\" },\n    { \"accessKey\", \"YOUR_LT_ACCESS_KEY\" },\n    { \"build\", \"your build name\" },\n    { \"name\", \"your test name\" },\n    { \"headless\", true } // Capability setting to enable headless browser testing\n};\noptions.AddAdditionalOption(\"LT:Options\", ltOptions);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Enable Headless Browser Testing via Code (PHP)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "PHP",
        "text": "$capabilities = array(\n\t\t\"build\" => \"your build name\",\n\t\t\"name\" => \"your test name\",\n\t\t\"platform\" => \"MacOS Catalina\",\n\t\t\"browserName\" => \"Chrome\",\n\t\t\"version\" => \"86.0\",\n\n\t\t\"headless\" => true\n);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Enable Headless Browser Testing via Code (Ruby)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Ruby",
        "text": "capabilities = Selenium::WebDriver::Remote::Capabilities.new\ncapabilities[\"build\"] = \"your build name\"\ncapabilities[\"name\"] = \"your test name\"\ncapabilities[\"platform\"] = \"MacOS Catalina\"\ncapabilities[\"browserName\"] = \"Chrome\"\ncapabilities[\"version\"] = \"86.0\"\n\ncapabilities[\"headless\"] = true"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Enable Headless Browser Testing via Code (JavaScript)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "var capabilities = {\n\t\t\"build\" : \"your build name\",\n\t\t\"name\" : \"your test name\",\n\t\t\"platform\" : \"MacOS Catalina\",\n\t\t\"browserName\" : \"Chrome\",\n\t\t\"version\" : \"86.0\",\n\n\t\t\"headless\" : true\n\t}"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Enable Headless Browser Testing via Code (Python)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Python",
        "text": "capabilities = {\n\t\t\"build\" : \"your build name\",\n\t\t\"name\" : \"your test name\",\n\t\t\"platform\" : \"MacOS Catalina\",\n\t\t\"browserName\" : \"Chrome\",\n\t\t\"version\" : \"86.0\",\n\n\t\t\"headless\" : True\n\t}"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Perform Headless Browser Testing on TestMu AI",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Java",
        "text": "package com.lambdatest;\n\nimport java.net.MalformedURLException;\nimport java.net.URL;\nimport org.openqa.selenium.By;\nimport org.openqa.selenium.remote.DesiredCapabilities;\nimport org.openqa.selenium.remote.RemoteWebDriver;\nimport org.testng.Assert;\nimport org.testng.annotations.AfterSuite;\nimport org.testng.annotations.BeforeSuite;\nimport org.testng.annotations.Test;\n\npublic class HeadlessAutomation {\n\n\tprivate static RemoteWebDriver driver;\n\tprivate static String Status=\"failed\";\n\n\t@BeforeSuite\n\tpublic void setup() throws MalformedURLException {\n\n\t\ttry {\n\t\t\tString username = System.getenv(\"LT_USERNAME\");\n\t\t\tString authkey = System.getenv(\"LT_ACCESS_KEY\");\n\t\t\tString hub = \"@hub.lambdatest.com/wd/hub\";\n\n\t\t\tDesiredCapabilities caps = new DesiredCapabilities();\n\t\t\tcaps.setCapability(\"browserName\", \"Chrome\");\n\t\t\tcaps.setCapability(\"version\", \"86\");\n\t\t\tcaps.setCapability(\"platform\", \"MacOS Catalina\");\n\t\t\tcaps.setCapability(\"build\", \"Headless Automation\");\n\t\t\tcaps.setCapability(\"name\", \"Headless Automation\");\n\t\t\tcaps.setCapability(\"network\", true);\n\t\t\tcaps.setCapability(\"visual\", true); \n\t\t\tcaps.setCapability(\"video\", true);\n\t\t\tcaps.setCapability(\"console\", true);\n\n\t\t\t// Capability setting to enable Headless browsing\n\t\t\tcaps.setCapability(\"headless\",true);\n\n\n\t\t\tSystem.out.println(\"Desired Caps: \" + caps);\n\t\t\tdriver = new RemoteWebDriver(new URL(\"https://\" + username + \":\" + authkey + hub), caps);\n\t\t}\n\t\tcatch(Exception e)\n\t\t{\n\t\t\tSystem.out.println(e);\n\t\t}\n\t}\n\n\n\t@Test\n\tpublic static void testAssertion() {\n\n\t\ttry {\n\t\t\tdriver.get(\"https://www.testmuai.com/selenium-playground/todo-app/\");\n\n\t\t\tString pageTitle = driver.getTitle();\n\t\t\tSystem.out.println(\"The title of this page is ===> \" + pageTitle);\n\t\t\tAssert.assertEquals(pageTitle, \"Selenium Grid Online | Run Selenium Test On Cloud\");\n\n\t\t\tdriver.findElement(By.name(\"li1\")).click(); // mark the first item as done\n\t\t\tdriver.findElement(By.id(\"sampletodotext\")).sendKeys(\"Headless test\"); // type a new item\n\t\t\tdriver.findElement(By.id(\"addbutton\")).click(); // add the item\n\t\t\tSystem.out.println(\"Added an item to the list\");\n\t\t\tStatus = \"passed\";\n\t\t}\n\t\tcatch(Exception e)\n\t\t{\n\t\t\tStatus = \"failed\";\n\t\t}\n\t}\n\n\t@AfterSuite\n\tpublic void tearDown() {\n\t\tdriver.executeScript(\"lambda-status=\" + Status);\n\t\tdriver.quit();\n\t}\n\n}"
      }
    ],
    "dateModified": "2026-09-09T19:13:32+05:30"
  }) }}
/>

# How to Run Headless Selenium Tests on TestMu AI
---
TestMu AI lets you run headless browser tests on its cloud-based Selenium Grid. This page shows how to enable and run headless browser testing on the TestMu AI platform.

## Enabling Headless Browser Testing on TestMu AI
---
Set the headless capability to run tests without a graphical user interface.

For headless browser testing on TestMu AI, enable the capability for headless browsing. Headless is one of many toggles you can set through the [Selenium automation capabilities](/support/docs/selenium-automation-capabilities/) supported by the platform. You can enable this capability using either of the two methods below:

### Enable Headless Browser Testing on Capabilities Generator
---
Visit the [Capabilities Generator](https://www.testmuai.com/capabilities-generator/). Under the **Browser Specific Capabilities**, find the toggle button to enable **Headless** browsing. Switch the button to true.

### Enable Headless Browser Testing via Code
---
Add the headless capability directly in your test script code.

While writing the capabilities in your code, enable headless browser testing by adding the below syntax:

`capabilities.setCapability("headless",true);`

Below is the complete code for sample capabilities in various languages:

**Java**

<VerifiedTag value="Verified" />

```java
DesiredCapabilities capabilities = new DesiredCapabilities();
capabilities.setCapability("browserName", "Chrome");
capabilities.setCapability("version", "86");
capabilities.setCapability("platform", "MacOS Catalina");
capabilities.setCapability("build", "your build name");
capabilities.setCapability("name", "your test name");

// Capability setting to enable Headless browser testing
capabilities.setCapability("headless",true);
```

With Selenium 4.9 or later, put non-W3C names, such as `build` and `headless`, in an `LT:Options` map. The Java client rejects them at the top level, and the JavaScript client drops them. See [Selenium 4 capabilities](/support/docs/selenium-automation-capabilities/#selenium-4-capabilities-and-above).

**C#**

<VerifiedTag value="Verified" />

```csharp
var options = new ChromeOptions();
options.BrowserVersion = "86.0";
options.PlatformName = "MacOS Catalina";

var ltOptions = new Dictionary<string, object>
{
    { "username", "YOUR_LT_USERNAME" },
    { "accessKey", "YOUR_LT_ACCESS_KEY" },
    { "build", "your build name" },
    { "name", "your test name" },
    { "headless", true } // Capability setting to enable headless browser testing
};
options.AddAdditionalOption("LT:Options", ltOptions);
```

**PHP**

<VerifiedTag value="Verified" />

```php
$capabilities = array(
		"build" => "your build name",
		"name" => "your test name",
		"platform" => "MacOS Catalina",
		"browserName" => "Chrome",
		"version" => "86.0",

		"headless" => true
);
```

**Ruby**

<VerifiedTag value="Verified" />

```ruby
capabilities = Selenium::WebDriver::Remote::Capabilities.new
capabilities["build"] = "your build name"
capabilities["name"] = "your test name"
capabilities["platform"] = "MacOS Catalina"
capabilities["browserName"] = "Chrome"
capabilities["version"] = "86.0"

capabilities["headless"] = true
```

**JavaScript**

<VerifiedTag value="Verified" />

```javascript
var capabilities = {
		"build" : "your build name",
		"name" : "your test name",
		"platform" : "MacOS Catalina",
		"browserName" : "Chrome",
		"version" : "86.0",

		"headless" : true
	}
```

**Python**

<VerifiedTag value="Verified" />

```py
capabilities = {
		"build" : "your build name",
		"name" : "your test name",
		"platform" : "MacOS Catalina",
		"browserName" : "Chrome",
		"version" : "86.0",

		"headless" : True
	}
```

## Perform Headless Browser Testing on TestMu AI
---
Run a headless browser test using the TestNG framework in Java.

Below is an example to perform headless browser testing. For demo purposes, this uses the TestNG framework with Java.

<VerifiedTag value="Verified" />

```java
package com.lambdatest;

import java.net.MalformedURLException;
import java.net.URL;
import org.openqa.selenium.By;
import org.openqa.selenium.remote.DesiredCapabilities;
import org.openqa.selenium.remote.RemoteWebDriver;
import org.testng.Assert;
import org.testng.annotations.AfterSuite;
import org.testng.annotations.BeforeSuite;
import org.testng.annotations.Test;

public class HeadlessAutomation {

	private static RemoteWebDriver driver;
	private static String Status="failed";

	@BeforeSuite
	public void setup() throws MalformedURLException {

		try {
			String username = System.getenv("LT_USERNAME");
			String authkey = System.getenv("LT_ACCESS_KEY");
			String hub = "@hub.lambdatest.com/wd/hub";

			DesiredCapabilities caps = new DesiredCapabilities();
			caps.setCapability("browserName", "Chrome");
			caps.setCapability("version", "86");
			caps.setCapability("platform", "MacOS Catalina");
			caps.setCapability("build", "Headless Automation");
			caps.setCapability("name", "Headless Automation");
			caps.setCapability("network", true);
			caps.setCapability("visual", true); 
			caps.setCapability("video", true);
			caps.setCapability("console", true);

			// Capability setting to enable Headless browsing
			caps.setCapability("headless",true);


			System.out.println("Desired Caps: " + caps);
			driver = new RemoteWebDriver(new URL("https://" + username + ":" + authkey + hub), caps);
		}
		catch(Exception e)
		{
			System.out.println(e);
		}
	}


	@Test
	public static void testAssertion() {

		try {
			driver.get("https://www.testmuai.com/selenium-playground/todo-app/");

			String pageTitle = driver.getTitle();
			System.out.println("The title of this page is ===> " + pageTitle);
			Assert.assertEquals(pageTitle, "Selenium Grid Online | Run Selenium Test On Cloud");

			driver.findElement(By.name("li1")).click(); // mark the first item as done
			driver.findElement(By.id("sampletodotext")).sendKeys("Headless test"); // type a new item
			driver.findElement(By.id("addbutton")).click(); // add the item
			System.out.println("Added an item to the list");
			Status = "passed";
		}
		catch(Exception e)
		{
			Status = "failed";
		}
	}

	@AfterSuite
	public void tearDown() {
		driver.executeScript("lambda-status=" + Status);
		driver.quit();
	}

}
```

After you execute the above code, the test runs on TestMu AI successfully. View the status of the test on your [Automation dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/timeline). To reproduce a real-user session in headless runs, you can also upload a custom Chrome profile with your preferred browser settings.

<img loading="lazy" src={require('../assets/images/headless-browser-testing/headless-automation-testing.png').default} alt="TestMu AI Automation dashboard showing a passed headless test, with video not captured in headless mode" className="doc_img" width="1595" height="895"/>

* * *

That's it folks! If you have any doubt or questions, feel free to contact our experts at <span className="doc__lt" onClick={() => window.openLTChatWidget()}>**24/7 Customer chat support**</span> or mail us at [support@testmuai.com](mailto:support@testmuai.com). Happy testing! 🙂

## Next Steps
---

Continue with these related guides:

- [Upload Custom Chrome Profile](/support/docs/upload-custom-chrome-profile/)
- [Selenium Automation Capabilities](/support/docs/selenium-automation-capabilities/)

