# Getting Started With Visual Regression Testing Using Selenium On SmartUI

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

\n\n\n\n```python title=\"Please replace your capabilities in your Remote Webdriver DesiredCapabilities configuration\"\noptions = ChromeOptions()\noptions.browser_version = \"120.0\"\noptions.platform_name = \"Windows 10\"\nlt_options = {};\nlt_options[\"username\"] = \"USERNAME\";\nlt_options[\"accessKey\"] = \"ACCESS_KEY\";\nlt_options[\"project\"] = \"Untitled\";\n#highlight-start\nlt_options[\"smartUI.project\"] = \"\";\n#highlight-end\nlt_options[\"w3c\"] = True;\nlt_options[\"plugin\"] = \"python-python\";\noptions.set_capability('LT:Options', lt_options);\n\n\noptions.set_capability('LT:Options', lt_options);\n\n#Connecting to the Lambdatest Selenium Cloud Grid with SmartUI\nself.driver = webdriver.Remote(\ncommand_executor=\"https://\" + \"\" + \":\" + \"\" + \"@hub.lambdatest.com/wd/hub\", options=options)"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Ruby",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "\n<\/TabItem>\n\n\n```csharp title=\"Please replace your capabilities in your Remote Webdriver DesiredCapabilities configuration\"\nString LT_USERNAME = GetEnvironmentVariable(\"LT_USERNAME\");\nString LT_ACCESS_KEY =  GetEnvironmentVariable(\"LT_ACCESS_KEY\");\nIWebDriver driver;\nChromeOptions capabilities = new ChromeOptions();\ncapabilities.BrowserVersion = \"latest\";\nDictionary ltOptions = new Dictionary();\nltOptions.Add(\"username\", LT_USERNAME);\nltOptions.Add(\"accessKey\", LT_ACCESS_KEY);\nltOptions.Add(\"platformName\", \"Windows 10\");\nltOptions.Add(\"project\", \"Demo LT\");\nltOptions.Add(\"build\", \"C# Build\");\nltOptions.Add(\"sessionName\", \"C# Single Test\");\n//highlight-start\nltOptions.Add(\"smartUI.project\", \"\");\n//highlight-end\nltOptions.Add(\"w3c\", true);\nltOptions.Add(\"plugin\", \"c#-c#\");\ncapabilities.AddAdditionalOption(\"LT:Options\", ltOptions);\n\n// Connecting to the Lambdatest Selenium Cloud Grid with SmartUI\ndriver = new RemoteWebDriver(new Uri(\"https://hub.lambdatest.com/wd/hub/\"), capabilities);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Java",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "\n<\/TabItem>\n<\/Tabs>\n\n- Installing dependency and for executing the test.\n\n\n\n"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "NodeJS",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "<\/TabItem>\n\n\n"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Python",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "<\/TabItem>\n\n"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Ruby",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "<\/TabItem>\n\n\n"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "C#",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "\n<\/TabItem>\n\n"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Java",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "\n<\/TabItem>\n<\/Tabs>\n\n\n\nHere you can explore multiple features and execute more such builds.\n\n## Step 3: Configure your Screenshot Capturing Options\n---\n\n### For taking viewport screenshot\n\nThis part of the code needs to be attached below the required segment of selenium script of which we would like to take the screenshot to test on.\n\n\n\n```javascript\nlet config = {\n  screenshotName: ''\n};\nawait driver.executeScript(\"smartui.takeScreenshot\", config);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "For taking viewport screenshot (Python)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Python",
        "text": "config = {\n  'screenshotName': ''\n}\ndriver.execute_script(\"smartui.takeScreenshot\", config)"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "For taking viewport screenshot (Ruby)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Ruby",
        "text": "config = {\n  'screenshotName' => ''\n}\ndriver.execute_script(\"smartui.takeScreenshot\", config)"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "C#",
        "codeSampleType": "code snippet",
        "programmingLanguage": "C#",
        "text": "var config = new Dictionary {\n  {\"screenshotName\", \"\"}\n};\ndriver.ExecuteScript(\"smartui.takeScreenshot\", config);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Java",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Java",
        "text": "Map config = new HashMap<>();\nconfig.put(\"screenshotName\", \"\");\n((JavascriptExecutor)driver).executeScript(\"smartui.takeScreenshot\", config);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "For capturing full page screenshot (NodeJS)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "await driver.executeScript(\"smartui.takeScreenshot\", { screenshotName: \"\", fullPage: true });"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "For capturing full page screenshot (Python)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Python",
        "text": "driver.execute_script(\"smartui.takeScreenshot\", {\"screenshotName\": \"\", \"fullPage\": True})"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "For capturing full page screenshot (Ruby)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Ruby",
        "text": "driver.execute_script(\"smartui.takeScreenshot\", {\"screenshotName\" => \"\", \"fullPage\" => true})"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "C#",
        "codeSampleType": "code snippet",
        "programmingLanguage": "C#",
        "text": "driver.ExecuteScript(\"smartui.takeScreenshot\", new Dictionary { { \"screenshotName\", \"\" }, { \"fullPage\", true } });"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Java",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Java",
        "text": "Map config = new HashMap<>();\nconfig.put(\"screenshotName\", \"\");\nconfig.put(\"fullPage\", true);\n((JavascriptExecutor)driver).executeScript(\"smartui.takeScreenshot\", config);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "SmartScroll (For browsers other than Chrome) (NodeJS)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "await driver.executeScript(\"smartui.takeScreenshot\", { screenshotName: \"\", fullPage: true, smartScroll: true });"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "SmartScroll (For browsers other than Chrome) (Python)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Python",
        "text": "driver.execute_script(\"smartui.takeScreenshot\", {\"screenshotName\": \"\", \"fullPage\": True, \"smartScroll\": True})"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "SmartScroll (For browsers other than Chrome) (Ruby)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Ruby",
        "text": "driver.execute_script(\"smartui.takeScreenshot\", {\"screenshotName\" => \"\", \"fullPage\" => true, \"smartScroll\" => true})"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "SmartScroll (For browsers other than Chrome) (C#)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "C#",
        "text": "driver.ExecuteScript(\"smartui.takeScreenshot\", new Dictionary { { \"screenshotName\", \"\" }, { \"fullPage\", true }, { \"smartScroll\", true } });"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Java",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Java",
        "text": "Map config = new HashMap<>();\nconfig.put(\"screenshotName\", \"\");\nconfig.put(\"fullPage\", true);\nconfig.put(\"smartScroll\", true);\n((JavascriptExecutor)driver).executeScript(\"smartui.takeScreenshot\", config);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "For capturing the screenshot of a specific element (NodeJS)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "let config = {\n      screenshotName: '',\n      elementType: 'xpath',   //Choose one of: xpath, css_selector, id, class\n      element: ''\n};\nawait driver.executeScript(\"smartui.takeScreenshot\", config);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "For capturing the screenshot of a specific element (Python)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Python",
        "text": "config = {\n  'screenshotName': '',\n   'elementType': 'xpath'/'css_selector'/'id'/'class', #Choose one from the following options - xpath, css_selector, id or class\n    'element': ''                    #Add your required element here\n}\ndriver.execute_script(\"smartui.takeScreenshot\", config)"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Ruby",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Ruby",
        "text": "config = {\n  'screenshotName' => '',\n    'elementType'=> 'xpath'/'css_selector'/'id'/'class', #Choose one from the following options - xpath, css_selector, id or class\n    'element'=> ''                     #Add your required element here\n}\ndriver.execute_script(\"smartui.takeScreenshot\", config)"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "C#",
        "codeSampleType": "code snippet",
        "programmingLanguage": "C#",
        "text": "var config = new Dictionary {\n  {\"screenshotName\", \"\"},\n  {\"elementType\",\"xpath\"/\"css_selector\"/\"id\"/\"class\"},       //Choose one from the following options - xpath, css_selector, id or class\n    {\"element\", \"\"}                        //Add your required element here\n};\ndriver.ExecuteScript(\"smartui.takeScreenshot\", config);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Java",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Java",
        "text": "Map config = new HashMap<>();\nconfig.put(\"screenshotName\", \"\");\nconfig.put(\"elementType\", \"xpath\"/\"css_selector\"/\"id\"/\"class\"); //Choose one from the following options - xpath, css_selector, id or class\nconfig.put(\"element\", \"\");                    //Add your required element here\n((JavascriptExecutor)driver).executeScript(\"smartui.takeScreenshot\", config);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Fetching Screenshot Status and Results using WebHook (NodeJS)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "driver.executeScript(\"smartui.fetchScreenshotStatus\")"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Fetching Screenshot Status and Results using WebHook (Python)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Python",
        "text": "driver.execute_script(\"smartui.fetchScreenshotStatus\")"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Fetching Screenshot Status and Results using WebHook (Ruby)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Ruby",
        "text": "driver.execute_script(\"smartui.fetchScreenshotStatus=\")"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Fetching Screenshot Status and Results using WebHook (C#)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "C#",
        "text": "driver.ExecuteScript(\"smartui.fetchScreenshotStatus\");"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Java",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Java",
        "text": "((JavascriptExecutor)driver).executeScript(\"smartui.fetchScreenshotStatus\");"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "NodeJS",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "driver.executeScript(\"smartui.fetchScreenshotStatus=\")"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Python",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Python",
        "text": "driver.execute_script(\"smartui.fetchScreenshotStatus=\")"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Ruby",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Ruby",
        "text": "driver.execute_script(\"smartui.fetchScreenshotStatus=\")"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "C#",
        "codeSampleType": "code snippet",
        "programmingLanguage": "C#",
        "text": "driver.ExecuteScript(\"smartui.fetchScreenshotStatus=\");"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Java",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Java",
        "text": "((JavascriptExecutor)driver).executeScript(\"smartui.fetchScreenshotStatus=\");"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "The status can be one of the following",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JSON",
        "text": "{\n  screenshotsData: [\n    {\n      screenshotName: '',\n      screenshotURL: '',\n      screenshotStatus: 'Changes found', // Status of the screenshot\n      misMatchPercentage: 10.04, // Percentage of mismatch in the screenshot\n      threshold: 100,            // Threshold set for the screenshot\n      browserName: 'chrome',     // Browser used for capturing the screenshot\n      resolution: '1920x1080'    // Resolution of the screenshot\n    }\n\n    ../Other Screenshots\n  ],\n  buildId: '',\n  buildName: '',\n  projectName: ''\n}"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Capability Configuration",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "let capabilities = {\n  visual: true,\n  name: \"Homepage Visual Test\",\n  build: \"Release 1.0\",\n  \"smartUI.project\": \"MyProject\",\n  \"smartUI.build\": \"Build-1.0\"\n};"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Verify visual: true is set in capabilities",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "   let capabilities = {\n     visual: true, // Must be set\n     // ... other capabilities\n   };"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Check project name matches exactly (case-sensitive)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "   \"smartUI.project\": \"ExactProjectName\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Verify credentials are set",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   echo $LT_USERNAME\n   echo $LT_ACCESS_KEY"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Add explicit waits before screenshot",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "   await driver.wait(until.elementLocated(By.id('content')), 10000);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Wait for specific elements to be visible",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "   await driver.wait(until.elementIsVisible(By.css('.main-content')), 10000);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Set build name in capabilities",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "   \"smartUI.build\": \"ConsistentBuildName\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Add sufficient delay before fetching results",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "   await new Promise(resolve => setTimeout(resolve, 10000)); // Wait 10 seconds"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Use ignoreDOM for dynamic content",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "   \"smartUI.options\": {\n     \"ignoreDOM\": {\n       \"id\": [\"timestamp\", \"user-id\"]\n     }\n   }"
      }
    ],
    "dateModified": "2026-09-09T19:10:37+05:30"
  }) }}
/>

",
          "url": "https://www.testmuai.com/support/docs/selenium-visual-regression/#step-1-create-a-smartui-project"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Step 2: Configure your test with Selenium Desired Capabilities",
          "text": "Once you have created a SmartUI Project, you can generate screenshots by running automation scripts. Follow the below steps to successfully generate screenshots - Please clone the following sample Github repo (https://github.com/LambdaTest/smartui-node-sample). Set up the TestMu AI credentials by following the instructions mentioned in the README.md file. Edit the required capabilities for your test suite. Installing dependency and for executing the test. --> Here you can explore multiple features and execute more such builds.",
          "url": "https://www.testmuai.com/support/docs/selenium-visual-regression/#step-2-configure-your-test-with-selenium-desired-capabilities"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Getting Started With Visual Regression Testing Using Selenium On SmartUI",
      "description": "Master Selenium Visual Regression testing with TestMu AI. Detect visual deviations early in your web applications to ensure a seamless user experience.",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Step 3: Configure your Screenshot Capturing Options",
          "text": "This part of the code needs to be attached below the required segment of selenium script of which we would like to take the screenshot to test on. You can capture the full page screenshot for all different websites which have a scrolling functionality on their application user interface for your Selenium functional testing. Add the following Webhook to your test cases where we need to capture the screenshot of your application. The following feature is applicable for Selenium >= 4.0.0 with Chrome versions only. Please ensure that the Lambdatest Capabilities are updated in your project for executing full page screenshot(s). For browsers other than chrome (Mozilla, Safari etc.) and for websites Full Page Screenshot fails, you can use smartscroll to take a full page screenshot of your web page by adding this hook in your test script. You can capture screenshots of targeted elements by leveraging various locator mechanisms such as XPath, CSS ID, class, and selectors. This precision-driven approach ensures accurate and specific visual regression testing for your web application. Add the following Webhook to your test cases where you need to capture the screenshot of a particular element on your UI.",
          "url": "https://www.testmuai.com/support/docs/selenium-visual-regression/#step-3-configure-your-screenshot-capturing-options"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Step 4: View SmartUI Results",
          "text": "You have successfully integrated SmartUI with your Selenium tests. Visit your SmartUI project to view builds and compare snapshots between different test runs. You can see the SmartUI dashboard to view the results. This will help you identify the Mismatches from the existing Baseline build and do the required visual testing.",
          "url": "https://www.testmuai.com/support/docs/selenium-visual-regression/#step-4-view-smartui-results"
        }
      ]
    }
  ]) }}
/>

Using the TestMu AI platform, perform regression testing in just one click and find Visual UI Regression bugs easily with the help of Smart Testing. This documentation will act as your step-by-step guide in performing successful Visual Regression tests.

- Basic understanding of Selenium and WebDriver is required.
- Go to [`LambdaTest SmartUI`](https://www.testmuai.com/login/?redirectTo=https://smartui.lambdatest.com/) and login along with your credentials.
- Access your Hub for your selenium **remote connection** instance at `hub.lambdatest.com/wd/hub`.
- Copy `LT_USERNAME` and `LT_ACCESS_KEY` credentials from `Access Key` button on the top right of the dashboard.

```bash
export LT_USERNAME="YOUR_USERNAME"
export LT_ACCESS_KEY="YOUR ACCESS KEY"
```

```bash
set LT_USERNAME="YOUR_USERNAME"
set LT_ACCESS_KEY="YOUR ACCESS KEY"
```

```powershell
$env:LT_USERNAME="YOUR_USERNAME"
$env:LT_ACCESS_KEY="YOUR ACCESS KEY"
```

The following steps will guide you in running your first Visual Regression test on TestMu AI platform -

## Step 1: Create a SmartUI Project

The first step is to create a project with the application in which we will combine all your **builds** run on the project.
To create a SmartUI Project, follow these steps:

1. Go to [Projects page](https://www.testmuai.com/login/?redirectTo=https://smartui.lambdatest.com/)
2. Click on the `new project` button
3. Select the platform as Web for executing your `Selenium` tests.
4. Add name of the project, approvers for the changes found, tags for any filter or easy navigation.
5. Click on the **Submit**.

## Step 2: Configure your test with Selenium Desired Capabilities

Once you have created a SmartUI Project, you can generate screenshots by running automation scripts. Follow the below steps to successfully generate screenshots -

1. Please clone the following sample Github repo (`https://github.com/LambdaTest/smartui-node-sample`).

```bash
git clone https://github.com/LambdaTest/smartui-node-sample
```

2. Set up the TestMu AI credentials by following the instructions mentioned in the `README.md` file.
3. Edit the required capabilities for your test suite.

```javascript title="Please replace your capabilities in your Remote Webdriver DesiredCapabilities configuration"
let capabilities = {
  platform: "Windows 10", // Configure your OS for Selenium test
  browserName: "chrome", // Configure your Browser for Selenium test
  version: "latest", // Configure your Browser Version for Selenium test
  visual: true, // Configure your Capture screenshot  for Selenium test
  name: "test session", // name of the test for Selenium
  build: "Automation Build", // name of the build for Selenium
  //highlight-start
  "smartUI.project": "<Your Project Name>", // Replace the name of project with the new project name
  "smartUI.build": "<Your Build Name>", // Replace the name of Build with the new Build name
  "smartUI.baseline": false, // Enable if you want to update to a new baseline build
  //highlight-end
};

// Connecting to the Lambdatest Selenium Cloud Grid with SmartUI
let gridUrl =
  "https://" +
  "<Your Username>" +
  ":" +
  "<Your Access Key>" +
  `hub.lambdatest.com/wd/hub`;

// Here is your Remote WebDrive Connection
let driver = await new webdriver.Builder()
  .usingServer(gridUrl)
  .withCapabilities(capabilities)
  .build();
```

```python title="Please replace your capabilities in your Remote Webdriver DesiredCapabilities configuration"
options = ChromeOptions()
options.browser_version = "120.0"
options.platform_name = "Windows 10"
lt_options = {};
lt_options["username"] = "USERNAME";
lt_options["accessKey"] = "ACCESS_KEY";
lt_options["project"] = "Untitled";
#highlight-start
lt_options["smartUI.project"] = "<Project Name>";
#highlight-end
lt_options["w3c"] = True;
lt_options["plugin"] = "python-python";
options.set_capability('LT:Options', lt_options);

options.set_capability('LT:Options', lt_options);

#Connecting to the Lambdatest Selenium Cloud Grid with SmartUI
self.driver = webdriver.Remote(
command_executor="https://" + "<Your Username>" + ":" + "<Your Access Key>" + "@hub.lambdatest.com/wd/hub", options=options)
```

```ruby title="Please replace your capabilities in your Remote Webdriver DesiredCapabilities configuration"
options = Selenium::WebDriver::Options.chrome
options.browser_version = "120.0"
options.platform_name = "Windows 10"
lt_options = {};
lt_options[:username] = "USERNAME";
lt_options[:accessKey] = "ACCESS_KEY";
lt_options[:project] = "Untitled";
lt_options[:w3c] = true;
lt_options[:plugin] = "ruby-ruby";
options.set_capability('LT:Options', lt_options);
#highlight-start
lt_options[:'smartUI.project']="SmartUI_Project_Name"
#highlight-end

options.set_capability('LT:Options', lt_options);

#Connecting to the Lambdatest Selenium Cloud Grid with SmartUI
self.driver = webdriver.Remote(
command_executor="https://" + "<Your Username>" + ":" + "<Your Access Key>" + "@hub.lambdatest.com/wd/hub", options=options)
```

```csharp title="Please replace your capabilities in your Remote Webdriver DesiredCapabilities configuration"
String LT_USERNAME = GetEnvironmentVariable("LT_USERNAME");
String LT_ACCESS_KEY =  GetEnvironmentVariable("LT_ACCESS_KEY");
IWebDriver driver;
ChromeOptions capabilities = new ChromeOptions();
capabilities.BrowserVersion = "latest";
Dictionary<string, object> ltOptions = new Dictionary<string, object>();
ltOptions.Add("username", LT_USERNAME);
ltOptions.Add("accessKey", LT_ACCESS_KEY);
ltOptions.Add("platformName", "Windows 10");
ltOptions.Add("project", "Demo LT");
ltOptions.Add("build", "C# Build");
ltOptions.Add("sessionName", "C# Single Test");
//highlight-start
ltOptions.Add("smartUI.project", "<SMARTUI PROJECT NAME>");
//highlight-end
ltOptions.Add("w3c", true);
ltOptions.Add("plugin", "c#-c#");
capabilities.AddAdditionalOption("LT:Options", ltOptions);

// Connecting to the Lambdatest Selenium Cloud Grid with SmartUI
driver = new RemoteWebDriver(new Uri("https://hub.lambdatest.com/wd/hub/"), capabilities);
```

```java title="Please replace your capabilities in your Remote Webdriver DesiredCapabilities configuration"
ChromeOptions browserOptions = new ChromeOptions();
browserOptions.setPlatformName("Windows 10");
browserOptions.setBrowserVersion("120.0");
HashMap<String, Object> ltOptions = new HashMap<String, Object>();
ltOptions.put("username", "<USERNAME>");
ltOptions.put("accessKey", "<ACCESS_KEY>");
ltOptions.put("project", "Untitled");
//highlight-start
ltOptions.put("smartUI.project", "<SmartUI Project Name>");
//highlight-end
ltOptions.put("w3c", true);
ltOptions.put("plugin", "java-java");
browserOptions.setCapability("LT:Options", ltOptions);

// Connecting to the Lambdatest Selenium Cloud Grid with SmartUI
driver = new RemoteWebDriver(new URL("https://" + username + ":" + accesskey + gridURL), capabilities);
```

- Installing dependency and for executing the test.

```
npm i && node <file_name>
```

```
pip install -r requirements.txt && python3 <file_name>
```

```
sudo gem install selenium-webdriver && ruby <file_name>
```

```
cd Packages nuget.exe install ..NUnitSeleniumpackages.config nmake clean build make <file_name>
```

```
mvn clean install && mvn test -P <file_name>
```

Here you can explore multiple features and execute more such builds.

## Step 3: Configure your Screenshot Capturing Options

### For taking viewport screenshot

This part of the code needs to be attached below the required segment of selenium script of which we would like to take the screenshot to test on.

```javascript
let config = {
  screenshotName: '<Name of your screenshot>'
};
await driver.executeScript("smartui.takeScreenshot", config);
```

```python
config = {
  'screenshotName': '<Your Screenshot Name>'
}
driver.execute_script("smartui.takeScreenshot", config)
```

```ruby
config = {
  'screenshotName' => '<Your Screenshot Name>'
}
driver.execute_script("smartui.takeScreenshot", config)
```

```csharp
var config = new Dictionary<string, string> {
  {"screenshotName", "<Your Screenshot Name>"}
};
driver.ExecuteScript("smartui.takeScreenshot", config);
```

```java
Map<String, Object> config = new HashMap<>();
config.put("screenshotName", "<Your Screenshot Name>");
((JavascriptExecutor)driver).executeScript("smartui.takeScreenshot", config);
```

### For capturing full page screenshot

You can capture the full page screenshot for all different websites which have a scrolling functionality on their application user interface for your **Selenium** functional testing.

Add the following **Webhook** to your test cases where we need to capture the screenshot of your application.

```javascript
await driver.executeScript("smartui.takeScreenshot", { screenshotName: "<Your Screenshot Name>", fullPage: true });
```

```python
driver.execute_script("smartui.takeScreenshot", {"screenshotName": "<Your Screenshot Name>", "fullPage": True})
```

```ruby
driver.execute_script("smartui.takeScreenshot", {"screenshotName" => "<Your Screenshot Name>", "fullPage" => true})
```

```csharp
driver.ExecuteScript("smartui.takeScreenshot", new Dictionary<string, object> { { "screenshotName", "<Your Screenshot Name>" }, { "fullPage", true } });
```

```java
Map<String, Object> config = new HashMap<>();
config.put("screenshotName", "<Your Screenshot Name>");
config.put("fullPage", true);
((JavascriptExecutor)driver).executeScript("smartui.takeScreenshot", config);
```

The following feature is applicable for `Selenium >= 4.0.0 with Chrome` versions only. Please ensure that the `Lambdatest Capabilities` are updated in your project for executing full page screenshot(s).

#### SmartScroll (For browsers other than Chrome)
For browsers other than chrome (Mozilla, Safari etc.) and for websites `Full Page Screenshot` fails, you can use smartscroll to take a full page screenshot of your web page by adding this hook in your test script.

```javascript
await driver.executeScript("smartui.takeScreenshot", { screenshotName: "<screenshot-name>", fullPage: true, smartScroll: true });
```

```python
driver.execute_script("smartui.takeScreenshot", {"screenshotName": "<screenshot-name>", "fullPage": True, "smartScroll": True})
```

```ruby
driver.execute_script("smartui.takeScreenshot", {"screenshotName" => "<screenshot-name>", "fullPage" => true, "smartScroll" => true})
```

```csharp
driver.ExecuteScript("smartui.takeScreenshot", new Dictionary<string, object> { { "screenshotName", "<screenshot-name>" }, { "fullPage", true }, { "smartScroll", true } });
```

```java
Map<String, Object> config = new HashMap<>();
config.put("screenshotName", "<screenshot-name>");
config.put("fullPage", true);
config.put("smartScroll", true);
((JavascriptExecutor)driver).executeScript("smartui.takeScreenshot", config);
```

### For capturing the screenshot of a specific element

You can capture screenshots of targeted elements by leveraging various locator mechanisms such as XPath, CSS ID, class, and selectors. This precision-driven approach ensures accurate and specific visual regression testing for your web application.

Add the following **Webhook** to your test cases where you need to capture the screenshot of a particular element on your UI.

```javascript
let config = {
      screenshotName: '<Screenshot Name>',
      elementType: 'xpath',   //Choose one of: xpath, css_selector, id, class
      element: '<Required Element>'
};
await driver.executeScript("smartui.takeScreenshot", config);
```

```python
config = {
  'screenshotName': '<Your Screenshot Name>',
   'elementType': 'xpath'/'css_selector'/'id'/'class', #Choose one from the following options - xpath, css_selector, id or class
    'element': '<Required Element>'                    #Add your required element here
}
driver.execute_script("smartui.takeScreenshot", config)
```

```ruby
config = {
  'screenshotName' => '<Your Screenshot Name>',
    'elementType'=> 'xpath'/'css_selector'/'id'/'class', #Choose one from the following options - xpath, css_selector, id or class
    'element'=> '<Required Element>'                     #Add your required element here
}
driver.execute_script("smartui.takeScreenshot", config)
```

```csharp
var config = new Dictionary<string, string> {
  {"screenshotName", "<Your Screenshot Name>"},
  {"elementType","xpath"/"css_selector"/"id"/"class"},       //Choose one from the following options - xpath, css_selector, id or class
    {"element", "<Required Element>"}                        //Add your required element here
};
driver.ExecuteScript("smartui.takeScreenshot", config);
```

```java
Map<String, Object> config = new HashMap<>();
config.put("screenshotName", "<Your Screenshot Name>");
config.put("elementType", "xpath"/"css_selector"/"id"/"class"); //Choose one from the following options - xpath, css_selector, id or class
config.put("element", "<Required Element>");                    //Add your required element here
((JavascriptExecutor)driver).executeScript("smartui.takeScreenshot", config);
```

## Step 4: View SmartUI Results

You have successfully integrated SmartUI with your Selenium tests. Visit your [SmartUI project](https://www.testmuai.com/login/?redirectTo=https://smartui.lambdatest.com/projects) to view builds and compare snapshots between different test runs.

You can see the SmartUI dashboard to view the results. This will help you identify the Mismatches from the existing `Baseline` build and do the required visual testing.

## Fetching Screenshot Status and Results using WebHook

You can fetch the status of the screenshot captured and the results of the screenshot captured using the following webhook.

```javascript
driver.executeScript("smartui.fetchScreenshotStatus")
```

```python
driver.execute_script("smartui.fetchScreenshotStatus")
```

```ruby
driver.execute_script("smartui.fetchScreenshotStatus=<Your Screenshot Name>")
```

```csharp
driver.ExecuteScript("smartui.fetchScreenshotStatus");
```

```java
((JavascriptExecutor)driver).executeScript("smartui.fetchScreenshotStatus");
```

For fetching results specific to a screenshot, you can use the following webhook by adding the `Screenshot Name` to the WebHook.

```javascript
driver.executeScript("smartui.fetchScreenshotStatus=<Your Screenshot Name>")
```

```python
driver.execute_script("smartui.fetchScreenshotStatus=<Your Screenshot Name>")
```

```ruby
driver.execute_script("smartui.fetchScreenshotStatus=<Your Screenshot Name>")
```

```csharp
driver.ExecuteScript("smartui.fetchScreenshotStatus=<Your Screenshot Name>");
```

```java
((JavascriptExecutor)driver).executeScript("smartui.fetchScreenshotStatus=<Your Screenshot Name>");
```

The following webhook will return the status of the screenshot captured. The status can be one of the following:

```json
{
  screenshotsData: [
    {
      screenshotName: '<Your Screenshot Name>',
      screenshotURL: '<Link to the screenshot captured>',
      screenshotStatus: 'Changes found', // Status of the screenshot
      misMatchPercentage: 10.04, // Percentage of mismatch in the screenshot
      threshold: 100,            // Threshold set for the screenshot
      browserName: 'chrome',     // Browser used for capturing the screenshot
      resolution: '1920x1080'    // Resolution of the screenshot
    }

    ../Other Screenshots
  ],
  buildId: '<Your Build ID>',
  buildName: '<Your Build Name>',
  projectName: '<Name of the Project>'
}
```

The following are the description of the parameters:

| Parameter            | Description                                                   |
| -------------------- | ------------------------------------------------------------- |
| `screenshotName`     | Name of the screenshot for which the result is to be fetched. |
| `screenshotURL`      | URL of the screenshot captured.                               |
| `screenshotStatus`   | Status of the screenshot captured.                            |
| `misMatchPercentage` | Percentage of mismatch in the screenshot captured.            |
| `threshold`          | Threshold set for the screenshot captured.                    |
| `browserName`        | Browser used for capturing the screenshot.                    |
| `resolution`         | Resolution of the screenshot captured.                        |
| `buildId`            | ID of the build in which the screenshot was captured.         |
| `buildName`          | Name of the build in which the screenshot was captured.       |
| `projectName`        | Name of the project in which the screenshot was captured.     |

**Please Note**

The webhook will return the result of the screenshot captured only if the screenshot is processed and the result is available.

This may take a few seconds to process the screenshot. Please ensure that you have added a delay before fetching the result of the screenshot.

## Advanced Options for Screenshot Comparison

  **Build Configuration** - If you have multiple screenshots running the same test suite and want to run the comparison for the same test suite, want to add a build as a baseline from your test suite or need to access more SmartUI Build Config Options, click [here](/support/docs/smart-ui-build-options/).

  **Advanced Test Settings** - We offer multiple options for comparing the **Baseline** and the **Test Output** screenshots captured during your automation testing suites. To know more about our advanced P2P comparison options, click [here](/support/docs/test-settings-options/).

  **Handling Dynamic Data** - In case if you have any dynamic elements that are not in the same position across test runs, you can ignore or select a specific area to be removed from the comparison. For accessing such HTML DOM Config and Options, see [Handling Dynamic Data with DOM Configuration](/support/docs/html-dom-smartui-options).

## Best Practices

### Capability Configuration

- Always set `visual: true` in your capabilities to enable SmartUI
- Use consistent project and build names across test runs
- Set meaningful test names for better organization

**Example:**
```javascript
let capabilities = {
  visual: true,
  name: "Homepage Visual Test",
  build: "Release 1.0",
  "smartUI.project": "MyProject",
  "smartUI.build": "Build-1.0"
};
```

### Screenshot Timing

- Wait for page elements to load before capturing screenshots
- Use explicit waits for dynamic content
- Consider page load time when setting up tests

### Screenshot Naming

- Use descriptive, consistent names
- Include context (page, component, state) in names
- Avoid special characters

### Baseline Management

- Establish baselines from stable builds
- Review and approve baselines before using
- Update baselines when intentional changes are made

### Viewport Selection

- Test on viewports that match your user base
- Include mobile, tablet, and desktop viewports
- Consider both portrait and landscape orientations

### Viewport Selection

- Test on viewports that match your user base
- Include mobile, tablet, and desktop viewports
- Consider both portrait and landscape orientations

## Troubleshooting

### Issue: Screenshots Not Captured

**Symptoms**: Tests run but no screenshots appear in SmartUI dashboard

**Possible Causes**:
- `visual: true` not set in capabilities
- Incorrect project name
- Network connectivity issues
- Credentials not set correctly

**Solutions**:
1. Verify `visual: true` is set in capabilities:
```javascript
let capabilities = {
  visual: true, // Must be set
  // ... other capabilities
};
```

2. Check project name matches exactly (case-sensitive):
```javascript
"smartUI.project": "ExactProjectName"
```

3. Verify credentials are set:
```bash
echo $LT_USERNAME
echo $LT_ACCESS_KEY
```

4. Check network connectivity to TestMu AI

### Issue: "Project Not Found" Error

**Symptoms**: Error indicating SmartUI project cannot be found

**Possible Causes**:
- Project name typo or mismatch
- Project deleted
- Wrong account credentials

**Solutions**:
1. Verify project exists in SmartUI dashboard
2. Copy project name directly from dashboard
3. Check credentials match the account with the project
4. Ensure project name is in capabilities, not just in dashboard

### Issue: Screenshots Show Blank Pages

**Symptoms**: Screenshots captured but show blank or incomplete content

**Possible Causes**:
- Page not fully loaded
- JavaScript not executed
- Timing issues
- Viewport issues

**Solutions**:
1. Add explicit waits before screenshot:
```javascript
await driver.wait(until.elementLocated(By.id('content')), 10000);
```

2. Wait for specific elements to be visible:
```javascript
await driver.wait(until.elementIsVisible(By.css('.main-content')), 10000);
```

3. Increase wait time for slow-loading pages

4. Check viewport size matches expected dimensions

### Issue: Build Name Conflicts

**Symptoms**: Screenshots appear in wrong build or build name issues

**Possible Causes**:
- Build name not set consistently
- Special characters in build name
- Build name conflicts

**Solutions**:
1. Set build name in capabilities:
```javascript
"smartUI.build": "ConsistentBuildName"
```

2. Avoid special characters in build names

3. Use consistent naming convention across team

### Issue: Webhook Not Receiving Results

**Symptoms**: Webhook configured but not receiving screenshot results

**Possible Causes**:
- Webhook URL incorrect
- Screenshot not processed yet
- Network/firewall blocking webhook
- Delay too short

**Solutions**:
1. Verify webhook URL is correct and accessible

2. Add sufficient delay before fetching results:
```javascript
await new Promise(resolve => setTimeout(resolve, 10000)); // Wait 10 seconds
```

3. Check webhook endpoint is publicly accessible

4. Verify webhook is receiving requests (check server logs)

### Issue: Mismatch Percentage Unexpected

**Symptoms**: Mismatch percentage higher or lower than expected

**Possible Causes**:
- Threshold settings
- Dynamic content not ignored
- Rendering differences
- Baseline issues

**Solutions**:
1. Review threshold settings in project settings

2. Use `ignoreDOM` for dynamic content:
```javascript
"smartUI.options": {
  "ignoreDOM": {
    "id": ["timestamp", "user-id"]
  }
}
```

3. Check baseline is correct and up-to-date

4. Review comparison settings in project

### Getting Help

If you encounter issues not covered here:

- Review [SmartUI Build Options](/support/docs/smart-ui-build-options) documentation
- Check [Advanced Test Settings](/support/docs/test-settings-options/) for comparison options
- Visit [TestMu AI Support](https://www.testmuai.com/support/docs/) for additional resources
- Contact support at support@testmuai.com or use [24/7 Chat Support](https://www.testmuai.com/support/docs/)

## Additional Resources

- [SmartUI Build Options](/support/docs/smart-ui-build-options)
- [Advanced Test Settings](/support/docs/test-settings-options/)
- [Handling Dynamic Data](/support/docs/smartui-handle-dynamic-data)
- [Project Settings](/support/docs/smartui-project-settings)
