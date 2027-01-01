---
id: run-selenium-test-behind-the-proxy
title: How to Run Selenium Tests Behind a Proxy on TestMu AI
toc_max_heading_level: 2
hide_title: true
sidebar_label: "Run Tests Behind a Proxy"
description: Run Selenium tests behind a proxy or firewall on TestMu AI, including proxy configuration and domain whitelisting.
keywords:
  - run selenium tests through proxy
  - selenium c# proxy configuration
  - selenium tests behind firewall
  - proxy settings selenium grid
  - HttpCommandExecutor proxy setup
image: /assets/images/og-images/automation-testing-og.png
url: https://www.testmuai.com/support/docs/selenium-tests-behind-proxy/
site_name: TestMu AI
slug: selenium-tests-behind-proxy/
canonical: https://www.testmuai.com/support/docs/selenium-tests-behind-proxy/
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
      "@id": "https://www.testmuai.com/support/docs/selenium-tests-behind-proxy/"
    },
    "headline": "How to Run Selenium Tests Behind a Proxy on TestMu AI",
    "description": "Run Selenium tests behind a proxy or firewall on TestMu AI, including proxy configuration and domain whitelisting.",
    "url": "https://www.testmuai.com/support/docs/selenium-tests-behind-proxy/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Documentation",
    "keywords": [
      "run selenium tests through proxy",
      "selenium c# proxy configuration",
      "selenium tests behind firewall",
      "proxy settings selenium grid",
      "HttpCommandExecutor proxy setup"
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
        "name": "Define proxy programmatically by adding the below snippet in your code",
        "codeSampleType": "code snippet",
        "programmingLanguage": "C#",
        "text": "HttpCommandExecutor commandExecutor = new HttpCommandExecutor(new Uri(\"https://username:accesskey@hub.lambdatest.com/wd/hub\"), TimeSpan.FromSeconds(60));\ncommandExecutor.Proxy = new WebProxy(\"proxy_host:proxy_port\", false);\nIWebDriver driver = new RemoteWebDriver(commandExecutor, options.ToCapabilities());"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "NUnit code that shows the insertion of the above code snippet to define proxy settings",
        "codeSampleType": "code snippet",
        "programmingLanguage": "C#",
        "text": "using System;\nusing System.Collections.Generic;\n\nusing OpenQA.Selenium;\nusing OpenQA.Selenium.Chrome;\nusing OpenQA.Selenium.Remote;\n\nusing System.Net;\nnamespace TestSelenium3\n{\n    public class Program\n    {\n        static void setProxy()\n        {\n            /* HttpWebRequest myWebRequest = (HttpWebRequest)WebRequest.Create(\"http://proxy_host:proxy_port\");\n             // Obtain the 'Proxy' of the  Default browser.  \n             IWebProxy proxy = myWebRequest.Proxy;\n             // Print the Proxy Url to the console.\n             if (proxy != null)\n             {\n                 Console.WriteLine(\"Proxy: {0}\", proxy.GetProxy(myWebRequest.RequestUri));\n             }\n             else\n             {\n                 Console.WriteLine(\"Proxy is null; no proxy will be used\");\n             }\n             */\n        }\n        public static void Main(String[] args)\n        {\n            // Init\n            setProxy();\n            HttpCommandExecutor commandExecutor = new HttpCommandExecutor(new Uri(\"https://username:accesskey@hub.lambdatest.com/wd/hub\"), TimeSpan.FromSeconds(60));\n            commandExecutor.Proxy = new WebProxy(\"proxy_host:proxy_port\", false);\n            IWebDriver driver;\n            ChromeOptions options = new ChromeOptions();\n            options.BrowserVersion = \"89.0\";\n            options.PlatformName = \"Windows 10\";\n            options.AddAdditionalOption(\"LT:Options\", new Dictionary<string, object>\n            {\n                { \"build\", \"your build name\" },\n                { \"name\", \"your test name\" }\n            });\n            driver = new RemoteWebDriver(commandExecutor, options.ToCapabilities());\n            \n            Console.WriteLine(\"----------------------------\" + options.ToCapabilities() + \"#####################################\");\n            try\n            {\n                /*\n                                driver = new RemoteWebDriver(new Uri(\"https://username:accesskey@hub.lambdatest.com/wd/hub\"), capability);\n                                    Console.WriteLine(\"----------------------------\" + driver + \"#####################################\");\n                */\n                driver.Navigate().GoToUrl(\"https://www.google.com\");\n            }\n            catch (Exception e)\n            {\n                Console.WriteLine(e);\n            }\n            finally\n            {\n                driver.Quit();\n            }\n        }\n    }\n}\n"
      }
    ],
    "dateModified": "2026-09-09T19:13:32+05:30"
  }) }}
/>

# How to Run Selenium Tests Behind a Proxy on TestMu AI
---

If your system is behind a proxy or protected by a firewall, you cannot run Selenium test scripts directly on the TestMu AI Selenium grid. You need to define your proxy settings so the connection goes through as usual.

This document shows you how to run your Selenium tests behind a proxy server.

## How to Define Proxy Settings in Selenium C#
---
Add the host and port of your [web proxy](https://www.testmuai.com/software-testing-questions/what-is-a-web-proxy/) to the HttpCommandExecutor in your test code.

You can define proxy programmatically by adding the below snippet in your code.

<VerifiedTag value="Verified" />

```csharp
HttpCommandExecutor commandExecutor = new HttpCommandExecutor(new Uri("https://username:accesskey@hub.lambdatest.com/wd/hub"), TimeSpan.FromSeconds(60));
commandExecutor.Proxy = new WebProxy("proxy_host:proxy_port", false);
IWebDriver driver = new RemoteWebDriver(commandExecutor, options.ToCapabilities());
```

Below is a C# console program with the proxy settings in place.

<VerifiedTag value="Verified" />

```csharp
using System;
using System.Collections.Generic;
using OpenQA.Selenium;
using OpenQA.Selenium.Chrome;
using OpenQA.Selenium.Remote;

using System.Net;
namespace TestSelenium3
{
    public class Program
    {
        static void setProxy()
        {
            /* HttpWebRequest myWebRequest = (HttpWebRequest)WebRequest.Create("http://proxy_host:proxy_port");
             // Obtain the 'Proxy' of the  Default browser.  
             IWebProxy proxy = myWebRequest.Proxy;
             // Print the Proxy Url to the console.
             if (proxy != null)
             {
                 Console.WriteLine("Proxy: {0}", proxy.GetProxy(myWebRequest.RequestUri));
             }
             else
             {
                 Console.WriteLine("Proxy is null; no proxy will be used");
             }
             */
        }
        public static void Main(String[] args)
        {
            // Init
            setProxy();
            HttpCommandExecutor commandExecutor = new HttpCommandExecutor(new Uri("https://username:accesskey@hub.lambdatest.com/wd/hub"), TimeSpan.FromSeconds(60));
            commandExecutor.Proxy = new WebProxy("proxy_host:proxy_port", false);
            IWebDriver driver;
            ChromeOptions options = new ChromeOptions();
            options.BrowserVersion = "89.0";
            options.PlatformName = "Windows 10";
            options.AddAdditionalOption("LT:Options", new Dictionary<string, object>
            {
                { "build", "your build name" },
                { "name", "your test name" }
            });
            driver = new RemoteWebDriver(commandExecutor, options.ToCapabilities());
            
            Console.WriteLine("----------------------------" + options.ToCapabilities() + "#####################################");
            try
            {
                /*
                                driver = new RemoteWebDriver(new Uri("https://username:accesskey@hub.lambdatest.com/wd/hub"), capability);
                                    Console.WriteLine("----------------------------" + driver + "#####################################");
                */
                driver.Navigate().GoToUrl("https://www.google.com");
            }
            catch (Exception e)
            {
                Console.WriteLine(e);
            }
            finally
            {
                driver.Quit();
            }
        }
    }
}
```

Run the program with `dotnet run`. Your Selenium session then reaches the TestMu AI Selenium grid through the proxy. Proxy configuration is one of several network-level options; explore the full range of [Selenium automation capabilities](/support/docs/selenium-automation-capabilities/) to tune the rest of your session.

## Whitelist the Proxy
---

Beyond configuring proxy settings, a firewall-protected network may still block the connection to TestMu AI, and you may encounter error messages. In such scenarios, you need to whitelist the TestMu AI domain. Whitelisting tells your firewall-protected network to allow access for a set of IP addresses, IP range, or an entire domain that you trust. It is a security procedure to help users access a website or web-app that their network security team considers non-malicious.

Relay the below domain to your network security team and ask them to whitelist it so you can connect with TestMu AI from your firewall-protected network. If your setup also needs to route traffic to internal hosts, you can configure custom DNS mapping alongside your proxy. To inject authentication or routing values into every request, you can also set custom HTTP headers for the session.

| PROTOCOL | PORTS       | SOURCE                 | DESTINATION      |
|----------|-------------|------------------------|------------------|
| TCP      | 80, 443, 22 | All TestMu AI Clients | *.lambdatest.com |

If you have any questions or require an additional information, you can contact us at our <span className="doc__lt" onClick={() => window.openLTChatWidget()}>**24/7 chat support**</span>. You can also drop us a mail at support@testmuai.com.

## Next Steps
---

Continue with these related guides:

- [Custom DNS Map](/support/docs/custom-dns-map/)
- [Custom Headers](/support/docs/custom-headers/)
- [Selenium Automation Capabilities](/support/docs/selenium-automation-capabilities/)

