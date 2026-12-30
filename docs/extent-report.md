---
id: extent-report
title: Extent Report
hide_title: false
sidebar_label: Extent
description: Learn how to generate Extent Report on TestMu AI and download the reports from the dashboard
keywords:
  - extent testing reports
  - extent testing testmu ai 
  
url: https://www.testmuai.com/support/docs/extent-report/
site_name: TestMu AI
slug: extent-report/
canonical: https://www.testmuai.com/support/docs/extent-report/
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
      "@id": "https://www.testmuai.com/support/docs/extent-report/"
    },
    "headline": "Extent Report",
    "description": "Learn how to generate Extent Report on TestMu AI and download the reports from the dashboard",
    "url": "https://www.testmuai.com/support/docs/extent-report/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Documentation",
    "keywords": [
      "extent testing reports",
      "extent testing testmu ai"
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
        "name": "Step 1: Add Dependency",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "\n### Step 2: Create an Extent Report Listener\nCreate a class, e.g., `ExtentReportListenerV2.java`, to initialize and flush Extent Reports during test execution. This listener will log each test case’s status to the report.\n\n```java title=\"ExtentReportListenerV2.java\"\nimport com.relevantcodes.extentreports.ExtentReports;\nimport com.relevantcodes.extentreports.ExtentTest;\nimport com.relevantcodes.extentreports.LogStatus;\nimport org.testng.ITestContext;\nimport org.testng.ITestListener;\nimport org.testng.ITestResult;\n\npublic class ExtentReportListenerV2 implements ITestListener {\n    private static ExtentReports extent;\n    private static ThreadLocal<ExtentTest> test = new ThreadLocal<>();\n\n    @Override\n    public void onStart(ITestContext context) {\n        // Folder that partialReports.location points to\n        new java.io.File(\"target/extent\").mkdirs();\n        extent = new ExtentReports(\"target/extent/extent-report.html\", true);\n        extent.addSystemInfo(\"Environment\", \"QA\").addSystemInfo(\"User\", \"Tester\");\n    }"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Step 1: Add Dependency",
        "codeSampleType": "code snippet",
        "programmingLanguage": "text",
        "text": "\n### Step 2: Create an Extent Report Listener\nFor Extent Reports > 2, use `ExtentSparkReporter` to generate and customize the HTML report. Create `ExtentReportListener.java`:\n\n```java title=\"ExtentReportListener.java\"\nimport com.aventstack.extentreports.ExtentReports;\nimport com.aventstack.extentreports.ExtentTest;\nimport com.aventstack.extentreports.reporter.ExtentSparkReporter;\nimport com.aventstack.extentreports.reporter.configuration.Theme;\nimport org.testng.ITestContext;\nimport org.testng.ITestListener;\nimport org.testng.ITestResult;\n\npublic class ExtentReportListener implements ITestListener {\n    private static ExtentReports extent;\n    private static ThreadLocal<ExtentTest> test = new ThreadLocal<>();\n\n    @Override\n    public void onStart(ITestContext context) {\n        // Folder that partialReports.location points to\n        ExtentSparkReporter sparkReporter = new ExtentSparkReporter(\"target/extent/extent-report.html\");\n        sparkReporter.config().setTheme(Theme.STANDARD);\n        sparkReporter.config().setDocumentTitle(\"Test Report\");\n        sparkReporter.config().setReportName(\"Automation Test Results\");\n\n        extent = new ExtentReports();\n        extent.attachReporter(sparkReporter);\n    }"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "In your HyperExecute YAML configuration, define the report parameters like this",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "report: true\npartialReports:\n    type: html\n    location: target/extent\n    frameworkName: extent"
      }
    ],
    "dateModified": "2026-09-09T19:10:37+05:30"
  }) }}
/>

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Steps to Generate Extent Reports (Version <= 2) on HyperExecute",
      "description": "Follow these steps to enable Extent Reports for your HyperExecute job:",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Step 1: Add Dependency",
          "text": "If using Maven, add the following dependency to your pom.xml file:",
          "url": "https://www.testmuai.com/support/docs/extent-report/#step-1-add-dependency"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Step 2: Create an Extent Report Listener",
          "text": "Create a class, e.g., ExtentReportListenerV2.java, to initialize and flush Extent Reports during test execution. This listener will log each test case\u2019s status to the report.",
          "url": "https://www.testmuai.com/support/docs/extent-report/#step-2-create-an-extent-report-listener"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Steps to Generate Extent Reports (Version > 2) on HyperExecute",
      "description": "Follow these steps to enable Extent Reports for your HyperExecute job:",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Step 1: Add Dependency",
          "text": "If using Maven, add the latest extentreports dependency to pom.xml file:",
          "url": "https://www.testmuai.com/support/docs/extent-report/#step-1-add-dependency-1"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Step 2: Create an Extent Report Listener",
          "text": "For Extent Reports > 2, use ExtentSparkReporter to generate and customize the HTML report. Create ExtentReportListener.java:",
          "url": "https://www.testmuai.com/support/docs/extent-report/#step-2-create-an-extent-report-listener-1"
        }
      ]
    }
  ]) }}
/>
Extent Reports is a powerful reporting library used in test automation frameworks to generate visually appealing and detailed test reports. It provides insights into the status of each test case, including whether they passed, failed, or were skipped, along with additional information such as logs, screenshots, and system/environment details. This makes it especially popular in Selenium, Appium, and API testing frameworks.

## Steps to Generate Extent Reports `(Version <= 2)` on HyperExecute 
Follow these steps to enable Extent Reports for your HyperExecute job:

### Step 1: Add Dependency
If using Maven, add the following dependency to your `pom.xml` file:

<VerifiedTag value="Verified" />

```xml title="pom.xml"
<dependency>
  <groupId>com.relevantcodes</groupId>
  <artifactId>extentreports</artifactId>
  <version>2.41.2</version>
</dependency>
```

### Step 2: Create an Extent Report Listener
Create a class, e.g., `ExtentReportListenerV2.java`, to initialize and flush Extent Reports during test execution. This listener will log each test case’s status to the report.

<VerifiedTag value="Verified" />

```java title="ExtentReportListenerV2.java"
import com.relevantcodes.extentreports.ExtentReports;
import com.relevantcodes.extentreports.ExtentTest;
import com.relevantcodes.extentreports.LogStatus;
import org.testng.ITestContext;
import org.testng.ITestListener;
import org.testng.ITestResult;

public class ExtentReportListenerV2 implements ITestListener {
    private static ExtentReports extent;
    private static ThreadLocal<ExtentTest> test = new ThreadLocal<>();

    @Override
    public void onStart(ITestContext context) {
        // Folder that partialReports.location points to
        new java.io.File("target/extent").mkdirs();
        extent = new ExtentReports("target/extent/extent-report.html", true);
        extent.addSystemInfo("Environment", "QA").addSystemInfo("User", "Tester");
    }
    @Override
    public void onTestStart(ITestResult result) {
        test.set(extent.startTest(result.getMethod().getMethodName()));
    }

    @Override
    public void onTestSuccess(ITestResult result) {
        test.get().log(LogStatus.PASS, "Test passed");
        extent.endTest(test.get());
    }

    @Override
    public void onTestFailure(ITestResult result) {
        test.get().log(LogStatus.FAIL, result.getThrowable());
        extent.endTest(test.get());
    }

    @Override
    public void onTestSkipped(ITestResult result) {
        test.get().log(LogStatus.SKIP, "Test skipped");
        extent.endTest(test.get());
    }

    @Override
    public void onFinish(ITestContext context) {
        extent.flush();
    }
}
```
---
## Steps to Generate Extent Reports `(Version > 2)` on HyperExecute 
Follow these steps to enable Extent Reports for your HyperExecute job:

### Step 1: Add Dependency
If using Maven, add the latest extentreports dependency to `pom.xml` file:

<VerifiedTag value="Verified" />

```xml title="pom.xml"
<dependency>
  <groupId>com.aventstack</groupId>
  <artifactId>extentreports</artifactId>
  <version>5.0.9</version> <!-- Use latest version available -->
</dependency>
```

### Step 2: Create an Extent Report Listener
For Extent Reports > 2, use `ExtentSparkReporter` to generate and customize the HTML report. Create `ExtentReportListener.java`:

<VerifiedTag value="Verified" />

```java title="ExtentReportListener.java"
import com.aventstack.extentreports.ExtentReports;
import com.aventstack.extentreports.ExtentTest;
import com.aventstack.extentreports.reporter.ExtentSparkReporter;
import com.aventstack.extentreports.reporter.configuration.Theme;
import org.testng.ITestContext;
import org.testng.ITestListener;
import org.testng.ITestResult;

public class ExtentReportListener implements ITestListener {
    private static ExtentReports extent;
    private static ThreadLocal<ExtentTest> test = new ThreadLocal<>();

    @Override
    public void onStart(ITestContext context) {
        // Folder that partialReports.location points to
        ExtentSparkReporter sparkReporter = new ExtentSparkReporter("target/extent/extent-report.html");
        sparkReporter.config().setTheme(Theme.STANDARD);
        sparkReporter.config().setDocumentTitle("Test Report");
        sparkReporter.config().setReportName("Automation Test Results");

        extent = new ExtentReports();
        extent.attachReporter(sparkReporter);
    }

    @Override
    public void onTestStart(ITestResult result) {
        test.set(extent.createTest(result.getMethod().getMethodName()));
    }

    @Override
    public void onTestSuccess(ITestResult result) {
        test.get().pass("Test passed");
    }

    @Override
    public void onTestFailure(ITestResult result) {
        test.get().fail(result.getThrowable());
    }

    @Override
    public void onTestSkipped(ITestResult result) {
        test.get().skip("Test skipped");
    }

    @Override
    public void onFinish(ITestContext context) {
        extent.flush();
    }
}
```

## Configure the HyperExecute YAML File
In your HyperExecute YAML configuration, define the [`report`](/support/docs/deep-dive-into-hyperexecute-yaml/#report) parameters like this:

<VerifiedTag value="Verified" />

```yaml
report: true
partialReports:
    type: html
    location: target/extent
    frameworkName: extent
```

<img loading="lazy" src={require('../assets/images/hyperexecute/knowledge-base/reports/extent.png').default} alt="Image"  className="doc_img"/>
