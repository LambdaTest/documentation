# How to Simulate Network Conditions in Selenium on TestMu AI

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

();\n        throttleParams.put(\"download\", 500); // Maximum download speed in kbps\n        throttleParams.put(\"upload\", 100);   // Maximum upload speed in kbps\n        throttleParams.put(\"latency\", 30);   // Latency in ms\n        \n        // Use executeScript with the provided payload\n        driver.executeScript(\"lambda-throttle-network\", throttleParams);\n\t\n\t}\n}"
      }
    ],
    "dateModified": "2026-09-27T00:00:00+05:30"
  }) }}
/>

# How to Simulate Network Conditions in Selenium on TestMu AI

To see how your site behaves on a slow network or with no network, set the `networkThrottling` capability to a preset such as `Regular 3G` or `Offline` before the test starts. You can also change the speed during the test with the JavaScript Executor.

| KEY | VALUES |CAPABILITY |
|-----|--------|-----------|
| networkThrottling | Regular 4G, Regular 3G, Regular 2G, Good 3G, Good 2G, Offline, Reset, GPRS, DSL | Based on the user-provided input, this capability starts the test suite with the specified default network. For example, if the user selects **Regular 4G**, the capability looks like this: |

```java
ltOptions.put("networkThrottling", "Regular 4G"); // inside LT:Options
```

## List of Network Profiles

The following table lists all available preset network profiles with their speed and latency values. To mirror how users in a specific region experience your app, pair these profiles with Selenium geolocation testing, and use custom DNS mapping when the test must resolve a hostname to a particular IP.

| CONDITION  | MAX DOWNLOAD SPEED (KBPS) | MAX UPLOAD SPEED (KBPS) | LATENCY (MS)     |
| ------------ | --------------------------- | ------------------------- | ------------------ |
| Offline    | 0                         | 0                       | 0                |
| Reset      | Reset to default          | Reset to default        | Reset to default |
| GPRS       | 50                        | 20                      | 500              |
| Regular 2G | 250                       | 50                      | 300              |
| Good 2G    | 450                       | 150                     | 150              |
| Regular 3G | 750                       | 250                     | 100              |
| Good 3G    | 1 Mbps                    | 750                     | 20               |
| Regular 4G | 4 Mbps                    | 3 Mbps                  | 20               |
| DSL        | 2 Mbps                    | 1 Mbps                  | 5                |

**Custom Network Profile**: Create custom network conditions using objects. Define the upload speed, max download speed, and latency for the custom condition, as shown in the table above.

## Configuring Network Profile

Use the Selenium JavaScript Executor to apply custom network throttling during tests.

```java
// Using executeScript to apply custom network throttling
Map<String, Object> throttleParams = Map.of(
"download", 500,  // Maximum download speed in kbps
"upload", 100,    // Maximum upload speed in kbps
"latency", 30     // Latency in ms
);

driver.executeScript("lambda-throttle-network", throttleParams);

```
TestMu AI allows you to select a network profile before running automation tests. This lets you conduct functional tests on low/high latency networks and offline. Set the `networkThrottling` capability to do this. To change the network while the test runs, call `lambda-throttle-network` with a profile name or your own values.

| JAVASCRIPT EXECUTOR COMMAND | REQUEST PARAMETERS | EXAMPLE |
| ----------------------- | ------------------------------------------ | -------------------- |
| lambda-throttle-network | A profile name from the table above, or an object with `download`, `upload` and `latency` | driver.execute_script("lambda-throttle-network", &lbrace;"download": 500, "upload": 100, "latency": 30&rbrace;) |

## Configuring Network Throttling in Test Automation

Define network throttle capabilities in your automation scripts to configure network throttling. You can set these together with the other [Selenium automation capabilities](/support/docs/selenium-automation-capabilities/) that control your test environment.

To configure network throttling in automation, use the [TestMu AI TestNG GitHub repository](https://github.com/LambdaTest/Java-TestNG-Selenium) to run automation tests.

### Configuring Capabilities for Pre-Defined Network Settings

```java
ChromeOptions browserOptions = new ChromeOptions();
HashMap<String, Object> ltOptions = new HashMap<>();
ltOptions.put("build", "Demo-TestNG");
ltOptions.put("name", "TestNG-Todo-Script-1");
ltOptions.put("networkThrottling", "Regular 4G");  //Set Network Speed to Regular 4G
browserOptions.setCapability("LT:Options", ltOptions);
```

The following TestNG code validates your TestMu AI credentials for authentication. The code selects basic capabilities such as OS, browser, browser version, and network.

### Configuring Custom Network Settings

```java
package com.lambdatest;

import java.net.MalformedURLException;
import java.net.URL;
import java.util.HashMap;
import java.util.Map;

import org.openqa.selenium.By;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.remote.RemoteWebDriver;
import org.testng.Assert;
import org.testng.annotations.AfterSuite;
import org.testng.annotations.BeforeSuite;
import org.testng.annotations.Test;

public class TestNGTodo1 {

private RemoteWebDriver driver;
private String Status="failed";

@BeforeSuite
public void setup() throws MalformedURLException {
String username = System.getenv("LT_USERNAME");
String authkey = System.getenv("LT_ACCESS_KEY");
String hub = "@hub.lambdatest.com/wd/hub";

ChromeOptions browserOptions = new ChromeOptions();
HashMap<String, Object> ltOptions = new HashMap<>();
ltOptions.put("build", "Demo-TestNG");
ltOptions.put("name", "TestNG-Todo-Script-1");
ltOptions.put("networkThrottling", true);  //To enable network throttling
browserOptions.setCapability("LT:Options", ltOptions);

driver = new RemoteWebDriver(new URL("https://" + username + ":" + authkey + hub), browserOptions);

// Custom network throttling using executeScript
Map<String, Object> throttleParams = new HashMap<>();
throttleParams.put("download", 500); // Maximum download speed in kbps
throttleParams.put("upload", 100);   // Maximum upload speed in kbps
throttleParams.put("latency", 30);   // Latency in ms

// Use executeScript with the provided payload
driver.executeScript("lambda-throttle-network", throttleParams);

}

@Test
public void basicTest() throws InterruptedException {
String spanText;
System.out.println("Loading Url");
Thread.sleep(100);
driver.get("https://4dvanceboy.github.io/lambdatest/todo.html");
Thread.sleep(100);

System.out.println("Checking Box");
driver.findElement(By.name("todo-1")).click();
Thread.sleep(400);

System.out.println("Checking Another Box");
driver.findElement(By.name("todo-2")).click();
Thread.sleep(400);

System.out.println("Checking Box");
driver.findElement(By.name("todo-3")).click();
Thread.sleep(400);

System.out.println("Checking Another Box");
driver.findElement(By.name("todo-4")).click();
Thread.sleep(400);

driver.findElement(By.id("todotext")).sendKeys(" List Item 6");
driver.findElement(By.id("addbutton")).click();
Thread.sleep(200);

driver.findElement(By.id("todotext")).sendKeys(" List Item 7");
driver.findElement(By.id("addbutton")).click();
Thread.sleep(200);

driver.findElement(By.id("todotext")).sendKeys(" List Item 8");
driver.findElement(By.id("addbutton")).click();
Thread.sleep(200);

System.out.println("Checking Another Box");
driver.findElement(By.name("todo-1")).click();
Thread.sleep(300);

System.out.println("Checking Another Box");
driver.findElement(By.name("todo-3")).click();
Thread.sleep(300);

System.out.println("Checking Another Box");
driver.findElement(By.name("todo-7")).click();
Thread.sleep(300);

System.out.println("Checking Another Box");
driver.findElement(By.name("todo-8")).click();
Thread.sleep(300);

System.out.println("Entering Text");
driver.findElement(By.id("todotext")).sendKeys("Get Taste of Lambda and Stick to It");
Thread.sleep(300);

driver.findElement(By.id("addbutton")).click();

System.out.println("Checking Another Box");
driver.findElement(By.name("todo-9")).click();
Thread.sleep(300);
// Let's also assert that the todo we added is present in the list.

spanText = driver.findElement(By.xpath("/html/body/div/div/div/ul/li[9]/span")).getText();
Assert.assertEquals("Get Taste of Lambda and Stick to It", spanText);
Status="passed";
Thread.sleep(150);

System.out.println("TestFinished");

}

@AfterSuite
public void tearDown() {
driver.executeScript("lambda-status=" + Status);
driver.quit();
}

}
```

 Find your defined network capabilities under the section 'Input Config' by navigating to the 'METADATA' section of your automation build-logs.

> In case you have any questions, feel free to share them with us.Our experts are available on **24/7 Customer chat support**. You can also drop us a mail at support@testmuai.com. Happy testing! 🙂

## Next Steps

Continue with these related guides:

- [Selenium Geolocation Capabilities](/support/docs/selenium-geolocation-capabilities/)
- [Custom DNS Map](/support/docs/custom-dns-map/)
- [Selenium Automation Capabilities](/support/docs/selenium-automation-capabilities/)
