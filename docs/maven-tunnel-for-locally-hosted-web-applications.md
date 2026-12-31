---
id: maven-tunnel-for-locally-hosted-web-applications
title: Maven Tunnel For Locally Hosted Web Applications
hide_title: false
sidebar_label: Maven Tunnel For Locally Hosted Web Apps
description: Configure a secure TestMu AI Tunnel to execute your Selenium test automation scripts through your Maven project on our online Selenium Grid.
keywords:
  - local app testing
  - testmu ai local testing
  - testmu ai local tunnel
  - TestMu AI Tunnel
  - local app testing for maven
  - maven tunnel for testmu ai
url: https://www.testmuai.com/support/docs/maven-tunnel-for-locally-hosted-web-applications/
site_name: TestMu AI
slug: maven-tunnel-for-locally-hosted-web-applications/
canonical: https://www.testmuai.com/support/docs/maven-tunnel-for-locally-hosted-web-applications/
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
      "@id": "https://www.testmuai.com/support/docs/maven-tunnel-for-locally-hosted-web-applications/"
    },
    "headline": "Maven Tunnel For Locally Hosted Web Applications",
    "description": "Configure a secure TestMu AI Tunnel to execute your Selenium test automation scripts through your Maven project on our online Selenium Grid.",
    "url": "https://www.testmuai.com/support/docs/maven-tunnel-for-locally-hosted-web-applications/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Testing Locally",
    "keywords": [
      "local app testing",
      "testmu ai local testing",
      "testmu ai local tunnel"
    ],
    "proficiencyLevel": "Beginner",
    "dependencies": "Make sure you have Maven installed.; Install Java. The Maven Tunnel works with Java 17 and Java 20..",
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
        "name": "Prerequisites",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "export LT_USERNAME=\"YOUR_LAMBDATEST_USERNAME\"\nexport LT_ACCESS_KEY=\"YOUR_LAMBDATEST_ACCESS_KEY\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Prerequisites",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "set LT_USERNAME=YOUR_LAMBDATEST_USERNAME\nset LT_ACCESS_KEY=YOUR_LAMBDATEST_ACCESS_KEY"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Navigate to the cloned directory & compile maven dependencies using the command",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "<dependency>\n\t<groupId>com.github.lambdatest</groupId>\n\t<artifactId>lambdatest-tunnel-binary</artifactId>\n\t<version>4.0.2</version>\n</dependency>"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Running Maven Tunnel",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "package com.lambdatest.tunnel;\n\nimport java.net.URL;\nimport java.util.HashMap;\n\nimport org.openqa.selenium.JavascriptExecutor;\nimport org.openqa.selenium.WebDriver;\nimport org.openqa.selenium.chrome.ChromeOptions;\nimport org.openqa.selenium.remote.RemoteWebDriver;\nimport org.testng.IExecutionListener;\nimport org.testng.annotations.AfterTest;\nimport org.testng.annotations.BeforeTest;\nimport org.testng.annotations.Test;\n\npublic class MavenSingle implements IExecutionListener {\n  Tunnel t;\n\n  WebDriver driver = null;\n  public static String status = \"passed\";\n\n  String username = System.getenv(\"LT_USERNAME\");\n  String access_key = System.getenv(\"LT_ACCESS_KEY\");\n\n    @BeforeTest\n    @org.testng.annotations.Parameters(value = { \"browser\", \"version\", \"platform\", \"resolution\" })\n    public void setUp(String browser, String version, String platform, String resolution) throws Exception {\n        ChromeOptions options = new ChromeOptions();\n        HashMap<String, Object> ltOptions = new HashMap<>();\n        ltOptions.put(\"build\", \"Single Maven Tunnel\");\n        ltOptions.put(\"name\", \"Maven Tunnel\");\n        ltOptions.put(\"platform\", platform);\n        ltOptions.put(\"resolution\", resolution);\n        ltOptions.put(\"tunnel\", true);\n        ltOptions.put(\"network\", true);\n        ltOptions.put(\"console\", true);\n        ltOptions.put(\"visual\", true);\n        ltOptions.put(\"tunnelName\", \"MavenSingle\");\n        ltOptions.put(\"selenium_version\", \"4.0.0\");\n\n        options.setCapability(\"browserName\", browser);\n        options.setCapability(\"browserVersion\", version);\n        options.setCapability(\"LT:Options\", ltOptions);\n\n        // create tunnel instance\n        t = new Tunnel();\n        HashMap<String, String> tunnelOpts = new HashMap<String, String>();\n        tunnelOpts.put(\"user\", username);\n        tunnelOpts.put(\"key\", access_key);\n        tunnelOpts.put(\"tunnelName\", \"MavenSingle\");\n\n        // start tunnel\n        t.start(tunnelOpts);\n        driver = new RemoteWebDriver(new URL(\"https://\" + username + \":\" + access_key + \"@hub.lambdatest.com/wd/hub\"),\n                options);\n        System.out.println(\"Started session\");\n    }\n\n  @Test()\n  public void testTunnel() throws Exception {\n    // Check LocalHost on XAMPP\n    driver.get(\"http://localhost.lambdatest.com\");\n    // Let's check that the item we added is added in the list.\n    driver.get(\"https://google.com\");\n  }\n\n  @AfterTest\n  public void tearDown() throws Exception {\n    ((JavascriptExecutor) driver).executeScript(\"lambda-status=\" + status);\n    driver.quit();\n    // close tunnel\n    t.stop();\n  }\n}"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Parallel Testing With Maven Tunnel",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!DOCTYPE suite SYSTEM \"https://testng.org/testng-1.0.dtd\">\n<suite thread-count=\"10\" name=\"suiteXmlFile\" parallel=\"tests\">\n\n    <listeners>\n        <listener class-name=\"com.lambdatest.tunnel.MavenParallel\"/>\n    </listeners>\n\n    <test name=\"1 Chrome\">\n        <parameter name=\"browser\" value=\"Chrome\"/>\n        <parameter name=\"version\" value=\"latest\"/>\n        <parameter name=\"platform\" value=\"Windows 10\"/>\n        <parameter name=\"resolution\" value=\"1600x1200\"/>\n        <classes>\n            <class name=\"com.lambdatest.tunnel.MavenParallel\"/>\n        </classes>\n    </test>\n\n    <test name=\"2 Firefox\">\n        <parameter name=\"browser\" value=\"firefox\"/>\n        <parameter name=\"version\" value=\"latest\"/>\n        <parameter name=\"platform\" value=\"Windows 11\"/>\n        <parameter name=\"resolution\" value=\"1920x1080\"/>\n        <classes>\n            <class name=\"com.lambdatest.tunnel.MavenParallel\"/>\n        </classes>\n    </test>\n\n    <test name=\"3 Safari\">\n        <parameter name=\"browser\" value=\"Safari\"/>\n        <parameter name=\"version\" value=\"latest\"/>\n        <parameter name=\"platform\" value=\"Monterey\"/>\n        <parameter name=\"resolution\" value=\"2048x1536\"/>\n        <classes>\n            <class name=\"com.lambdatest.tunnel.MavenParallel\"/>\n        </classes>\n    </test>\n\n    <test name=\"4 Edge\">\n        <parameter name=\"browser\" value=\"edge\"/>\n        <parameter name=\"version\" value=\"latest\"/>\n        <parameter name=\"platform\" value=\"Windows 10\"/>\n        <parameter name=\"resolution\" value=\"2560x1440\"/>\n        <classes>\n            <class name=\"com.lambdatest.tunnel.MavenParallel\"/>\n        </classes>\n    </test>\n</suite>"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 6",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "package com.lambdatest.tunnel;\n\nimport java.net.MalformedURLException;\nimport java.net.URL;\nimport java.util.HashMap;\n\nimport org.openqa.selenium.JavascriptExecutor;\nimport org.openqa.selenium.chrome.ChromeOptions;\nimport org.openqa.selenium.remote.RemoteWebDriver;\nimport org.testng.IExecutionListener;\nimport org.testng.annotations.AfterTest;\nimport org.testng.annotations.BeforeTest;\nimport org.testng.annotations.Test;\n\npublic class MavenParallel implements IExecutionListener {\n\n  public RemoteWebDriver driver = null;\n  String status = \"passed\";\n  String username = System.getenv(\"LT_USERNAME\");\n  String accessKey = System.getenv(\"LT_ACCESS_KEY\");\n  Tunnel t;\n\n  @Override\n  public void onExecutionStart() {\n    try {\n      // start the tunnel\n      t = new Tunnel();\n      HashMap<String, String> options = new HashMap<String, String>();\n      options.put(\"user\", username);\n      options.put(\"key\", accessKey);\n      options.put(\"tunnelName\", \"MavenParallel\");\n      t.start(options);\n    } catch (Exception e) {\n      e.printStackTrace();\n    }\n  }\n\n    @BeforeTest\n    @org.testng.annotations.Parameters(value = { \"browser\", \"version\", \"platform\", \"resolution\" })\n    public void setUp(String browser, String version, String platform, String resolution) throws Exception {\n        ChromeOptions options = new ChromeOptions();\n        HashMap<String, Object> ltOptions = new HashMap<>();\n\n        ltOptions.put(\"build\", \"Parallel Maven Tunnel\");\n        ltOptions.put(\"name\", \"Maven Tunnel\");\n        ltOptions.put(\"platformName\", platform);    // W3C key\n        ltOptions.put(\"resolution\", resolution);\n        ltOptions.put(\"tunnel\", true);\n        ltOptions.put(\"network\", true);\n        ltOptions.put(\"console\", true);\n        ltOptions.put(\"visual\", true);\n        ltOptions.put(\"tunnelName\", \"MavenParallel\");\n\n        options.setCapability(\"browserName\", browser);\n        options.setCapability(\"browserVersion\", version);\n        options.setCapability(\"LT:Options\", ltOptions);\n\n        try {\n            driver = new RemoteWebDriver(new URL(\"https://\" + username + \":\" + accessKey + \"@hub.lambdatest.com/wd/hub\"),\n                    options);\n        } catch (MalformedURLException e) {\n            System.out.println(\"Invalid grid URL\");\n        }\n    }\n\n\n    @Test()\n  public void testTunnel() throws Exception {\n    // Check LocalHost on XAMPP\n    driver.get(\"http://localhost.lambdatest.com\");\n    // Let's check that the item we added is added in the list.\n    driver.get(\"https://google.com\");\n  }\n\n  @AfterTest\n  public void tearDown() throws Exception {\n    if (driver != null) {\n      ((JavascriptExecutor) driver).executeScript(\"lambda-status=\" + status);\n      driver.quit();\n    }\n  }\n\n  @Override\n  public void onExecutionFinish() {\n    try {\n      // stop the Tunnel;\n      t.stop();\n    } catch (Exception e) {\n      e.printStackTrace();\n    }\n  }\n}\n"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Enable Parallel Testing With Maven Tunnel using Serenity BDD",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "<dependency>\n   <groupId>com.github.lambdatest</groupId>\n   <artifactId>lambdatest-tunnel-binary</artifactId>\n   <version>4.0.2</version>\n   <exclusions>\n      <exclusion>\n         <groupId>org.testng</groupId>\n         <artifactId>testng</artifactId>\n      </exclusion>\n   </exclusions>\n</dependency>"
      }
    ],
    "dateModified": "2026-08-12T15:40:32+05:30"
  }) }}
/>

Maven is a renowned build automation tool for orchestrating project builds by automatically handling Selenium dependencies, compiling source code to binary & then packaging of the binary. <BrandName /> offers a secure tunnel which allows you to test your locally hosted websites over 3000 browsers for both mobile and desktop through <BrandName /> Selenium Grid.

This document will help you configure a secure <BrandName /> Tunnel to execute your [Selenium test automation](https://www.testmuai.com/selenium-automation/) scripts through your Maven project on our online Selenium Grid.

> <BrandName /> Maven Tunnel is now compatible with both **Java 17** and **Java 20**. Additionally, we also rolled out the latest **[Maven Tunnel](https://mvnrepository.com/artifact/com.github.lambdatest/lambdatest-tunnel-binary/4.0.2)**, with various enhancements and optimizations. 

## Prerequisites

**<BrandName /> Authentication Credentials:**
Be aware of your <BrandName /> authentication credentials i.e. your <BrandName /> username, access key and HubURL. You need to set them up as your environment variables. You can retrieve them from your <BrandName /> automation dashboard by clicking on the key icon near the help button.

**For Linux/Mac:**

<VerifiedTag value="Verified" />

```bash
export LT_USERNAME="YOUR_LAMBDATEST_USERNAME"
export LT_ACCESS_KEY="YOUR_LAMBDATEST_ACCESS_KEY"
```

**For Windows:**

<VerifiedTag value="Verified" />

```batch
set LT_USERNAME=YOUR_LAMBDATEST_USERNAME
set LT_ACCESS_KEY=YOUR_LAMBDATEST_ACCESS_KEY
```

* Make sure you have [Maven installed](https://maven.apache.org/install.html).
* Install [Java](https://www.oracle.com/java/technologies/downloads/). The Maven Tunnel works with Java 17 and Java 20.

## Set Up Maven Sample Project & Dependencies
* * *
> Note: Make sure you clone our [GitHub repository for Maven tunnel](https://github.com/LambdaTest/maven-tunnel-sample).

Navigate to the cloned directory & compile maven dependencies using the command:

`$ mvn compile`

Ensure that you have the Maven Tunnel dependency configured in your `pom.xml`.

<VerifiedTag value="Verified" />

```xml
<dependency>
	<groupId>com.github.lambdatest</groupId>
	<artifactId>lambdatest-tunnel-binary</artifactId>
	<version>4.0.2</version>
</dependency>
```

## Running Maven Tunnel
* * *

Here is the code that is present in the cloned [GitHub repository for Maven Tunnel](https://github.com/LambdaTest/maven-tunnel-sample).

<VerifiedTag value="Verified" />

```java
package com.lambdatest.tunnel;

import java.net.URL;
import java.util.HashMap;

import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.remote.RemoteWebDriver;
import org.testng.IExecutionListener;
import org.testng.annotations.AfterTest;
import org.testng.annotations.BeforeTest;
import org.testng.annotations.Test;

public class MavenSingle implements IExecutionListener {
  Tunnel t;

  WebDriver driver = null;
  public static String status = "passed";

  String username = System.getenv("LT_USERNAME");
  String access_key = System.getenv("LT_ACCESS_KEY");

    @BeforeTest
    @org.testng.annotations.Parameters(value = { "browser", "version", "platform", "resolution" })
    public void setUp(String browser, String version, String platform, String resolution) throws Exception {
        ChromeOptions options = new ChromeOptions();
        HashMap<String, Object> ltOptions = new HashMap<>();
        ltOptions.put("build", "Single Maven Tunnel");
        ltOptions.put("name", "Maven Tunnel");
        ltOptions.put("platform", platform);
        ltOptions.put("resolution", resolution);
        ltOptions.put("tunnel", true);
        ltOptions.put("network", true);
        ltOptions.put("console", true);
        ltOptions.put("visual", true);
        ltOptions.put("tunnelName", "MavenSingle");
        ltOptions.put("selenium_version", "4.0.0");

        options.setCapability("browserName", browser);
        options.setCapability("browserVersion", version);
        options.setCapability("LT:Options", ltOptions);

        // create tunnel instance
        t = new Tunnel();
        HashMap<String, String> tunnelOpts = new HashMap<String, String>();
        tunnelOpts.put("user", username);
        tunnelOpts.put("key", access_key);
        tunnelOpts.put("tunnelName", "MavenSingle");

        // start tunnel
        t.start(tunnelOpts);
        driver = new RemoteWebDriver(new URL("https://" + username + ":" + access_key + "@hub.lambdatest.com/wd/hub"),
                options);
        System.out.println("Started session");
    }

  @Test()
  public void testTunnel() throws Exception {
    // Check LocalHost on XAMPP
    driver.get("http://localhost.lambdatest.com");
    // Let's check that the item we added is added in the list.
    driver.get("https://google.com");
  }

  @AfterTest
  public void tearDown() throws Exception {
    ((JavascriptExecutor) driver).executeScript("lambda-status=" + status);
    driver.quit();
    // close tunnel
    t.stop();
  }
}
```

Run it with the `MavenSingle.xml` suite file, which holds the browser, version, platform and resolution:

<VerifiedTag value="Verified" />

```bash
mvn test -DsuiteXmlFile=MavenSingle.xml
```

## Parallel Testing With Maven Tunnel
* * *
In order to trigger parallel test execution you will need to specify the parameters inside an XML file, in our GitHub repository you will find the XML file named as `MavenParallel.xml` file.

<VerifiedTag value="Verified" />

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE suite SYSTEM "https://testng.org/testng-1.0.dtd">
<suite thread-count="10" name="suiteXmlFile" parallel="tests">

    <listeners>
        <listener class-name="com.lambdatest.tunnel.MavenParallel"/>
    </listeners>

    <test name="1 Chrome">
        <parameter name="browser" value="Chrome"/>
        <parameter name="version" value="latest"/>
        <parameter name="platform" value="Windows 10"/>
        <parameter name="resolution" value="1600x1200"/>
        <classes>
            <class name="com.lambdatest.tunnel.MavenParallel"/>
        </classes>
    </test>

    <test name="2 Firefox">
        <parameter name="browser" value="firefox"/>
        <parameter name="version" value="latest"/>
        <parameter name="platform" value="Windows 11"/>
        <parameter name="resolution" value="1920x1080"/>
        <classes>
            <class name="com.lambdatest.tunnel.MavenParallel"/>
        </classes>
    </test>

    <test name="3 Safari">
        <parameter name="browser" value="Safari"/>
        <parameter name="version" value="latest"/>
        <parameter name="platform" value="Monterey"/>
        <parameter name="resolution" value="2048x1536"/>
        <classes>
            <class name="com.lambdatest.tunnel.MavenParallel"/>
        </classes>
    </test>

    <test name="4 Edge">
        <parameter name="browser" value="edge"/>
        <parameter name="version" value="latest"/>
        <parameter name="platform" value="Windows 10"/>
        <parameter name="resolution" value="2560x1440"/>
        <classes>
            <class name="com.lambdatest.tunnel.MavenParallel"/>
        </classes>
    </test>
</suite>
```

Here is the final code to execute parallel testing with Maven tunnel.

<VerifiedTag value="Verified" />

```java
package com.lambdatest.tunnel;

import java.net.MalformedURLException;
import java.net.URL;
import java.util.HashMap;

import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.remote.RemoteWebDriver;
import org.testng.IExecutionListener;
import org.testng.annotations.AfterTest;
import org.testng.annotations.BeforeTest;
import org.testng.annotations.Test;

public class MavenParallel implements IExecutionListener {

  public RemoteWebDriver driver = null;
  String status = "passed";
  String username = System.getenv("LT_USERNAME");
  String accessKey = System.getenv("LT_ACCESS_KEY");
  Tunnel t;

  @Override
  public void onExecutionStart() {
    try {
      // start the tunnel
      t = new Tunnel();
      HashMap<String, String> options = new HashMap<String, String>();
      options.put("user", username);
      options.put("key", accessKey);
      options.put("tunnelName", "MavenParallel");
      t.start(options);
    } catch (Exception e) {
      e.printStackTrace();
    }
  }

    @BeforeTest
    @org.testng.annotations.Parameters(value = { "browser", "version", "platform", "resolution" })
    public void setUp(String browser, String version, String platform, String resolution) throws Exception {
        ChromeOptions options = new ChromeOptions();
        HashMap<String, Object> ltOptions = new HashMap<>();

        ltOptions.put("build", "Parallel Maven Tunnel");
        ltOptions.put("name", "Maven Tunnel");
        ltOptions.put("platformName", platform);    // W3C key
        ltOptions.put("resolution", resolution);
        ltOptions.put("tunnel", true);
        ltOptions.put("network", true);
        ltOptions.put("console", true);
        ltOptions.put("visual", true);
        ltOptions.put("tunnelName", "MavenParallel");

        options.setCapability("browserName", browser);
        options.setCapability("browserVersion", version);
        options.setCapability("LT:Options", ltOptions);

        try {
            driver = new RemoteWebDriver(new URL("https://" + username + ":" + accessKey + "@hub.lambdatest.com/wd/hub"),
                    options);
        } catch (MalformedURLException e) {
            System.out.println("Invalid grid URL");
        }
    }


    @Test()
  public void testTunnel() throws Exception {
    // Check LocalHost on XAMPP
    driver.get("http://localhost.lambdatest.com");
    // Let's check that the item we added is added in the list.
    driver.get("https://google.com");
  }

  @AfterTest
  public void tearDown() throws Exception {
    if (driver != null) {
      ((JavascriptExecutor) driver).executeScript("lambda-status=" + status);
      driver.quit();
    }
  }

  @Override
  public void onExecutionFinish() {
    try {
      // stop the Tunnel;
      t.stop();
    } catch (Exception e) {
      e.printStackTrace();
    }
  }
}
```
## Enable Parallel Testing With Maven Tunnel using Serenity BDD
* * *
In order to trigger parallel test execution with Maven Tunnel using Serenity BDD, you will need to specify the dependency of `lambdatest-tunnel-binary` with the exclusion of TestNG dependency in your `pom.xml` file.

<VerifiedTag value="Verified" />

```xml
<dependency>
   <groupId>com.github.lambdatest</groupId>
   <artifactId>lambdatest-tunnel-binary</artifactId>
   <version>4.0.2</version>
   <exclusions>
      <exclusion>
         <groupId>org.testng</groupId>
         <artifactId>testng</artifactId>
      </exclusion>
   </exclusions>
</dependency>
```

## Optional Arguments For <BrandName /> Tunnel
* * *
| ARGUMENT | SYNTAX | DESCRIPTION |
|---|---|---|
| tunnelName | `tunnelArgs.put("tunnelName","YourName");` | To change the name of the <BrandName /> Tunnel. |
| pidFile | `tunnelArgs.put("pidFile","Your/pid/path");` | To change the PID path. |
| dir | `tunnelArgs.put("dir","give/lambda/directory/path");` | To change the directory path. |
| logFile | `tunnelArgs.put("logFile","give/tunnel/log/directory/path");` | To change the path for Tunnel logs. |
| loadBalanced | `tunnelArgs.put("load-balanced","true");` | To start the tunnels in load balanced mode. |
| customBinaryPath | `tunnelArgs.put("binary", "<YOUR LT BINARY PATH>")` | To give custom binary path. |
| basicAuth | `tunnelArgs.put("basicAuth", "<YOUR BASIC AUTH>")` | Basic Auth. |
| mitm | `tunnelArgs.put("mitm", "true")` | MITM only if basicAuth is provided. |

> For more arguments, refer to our document of [<BrandName /> Tunnel Modifiers](/support/docs/lambda-tunnel-modifiers/).

