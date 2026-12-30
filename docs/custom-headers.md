---
id: custom-header
title: How to Set Custom HTTP Headers in Selenium on TestMu AI
toc_max_heading_level: 2
hide_title: true
sidebar_label: "Custom HTTP Headers"
description: Add custom HTTP headers to Selenium tests on TestMu AI using the customHeaders capability to bypass firewalls and control requests.
keywords:
  - custom headers bypass firewall selenium
  - customUrlFilters selective header injection
  - add custom HTTP headers selenium tests
image: /assets/images/og-images/automation-testing-og.png
url: https://www.testmuai.com/support/docs/custom-headers/
site_name: TestMu AI
slug: custom-headers/
canonical: https://www.testmuai.com/support/docs/custom-headers/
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
      "@id": "https://www.testmuai.com/support/docs/custom-headers/"
    },
    "headline": "How to Set Custom HTTP Headers in Selenium on TestMu AI",
    "description": "Add custom HTTP headers to Selenium tests on TestMu AI using the customHeaders capability to bypass firewalls and control requests.",
    "url": "https://www.testmuai.com/support/docs/custom-headers/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Documentation",
    "keywords": [
      "custom headers bypass firewall selenium",
      "customUrlFilters selective header injection",
      "add custom HTTP headers selenium tests"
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
        "name": "How to Use CustomHeaders Capability on TestMu AI",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Java",
        "text": "DesiredCapabilities capabilities = new DesiredCapabilities();\ncapabilities.setCapability(\"customHeaders\", new HashMap<String, String>() {{\n    put(\"headerName\", \"headerValue\");\n}});"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Implementation Example",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Java",
        "text": "DesiredCapabilities capabilities = new DesiredCapabilities();\n\nMap<String, String> headers = new HashMap<>();\nheaders.put(\"WebView\", \"Enable\");\nheaders.put(\"X-Custom-Token\", \"secure-token-123\");\n\nList<String> urlFilters = Arrays.asList(\n    \"https://www.xhaus.com/headers\",\n    \"https://.*\\\\.example\\\\.com/.*\"\n);\n\ncapabilities.setCapability(\"customHeaders\", headers);\ncapabilities.setCapability(\"customUrlFilters\", urlFilters);"
      }
    ],
    "dateModified": "2026-09-09T19:13:32+05:30"
  }) }}
/>

# How to Set Custom HTTP Headers in Selenium on TestMu AI
---

To send extra HTTP headers with every request in a Selenium test, set the `customHeaders` capability to a map of header names and values. Add `customUrlFilters` to send them only to the URLs you name. The usual reason is to let your test traffic through a firewall that your team controls.

## About CustomHeaders
---

`customHeaders` is one of many network controls available on the platform; see the full list of [Selenium automation capabilities](/support/docs/selenium-automation-capabilities/) for related options.

## How to Use CustomHeaders Capability on TestMu AI
---

Add custom headers using the Capabilities class.

1. Create an instance of the Capabilities class.

2. Use the customHeaders capability to add your custom headers.

<VerifiedTag value="Verified" />

```java
DesiredCapabilities capabilities = new DesiredCapabilities();
capabilities.setCapability("customHeaders", new HashMap<String, String>() {{
    put("headerName", "headerValue");
}});
```

With Selenium 4.9 or later, put `customHeaders` and `customUrlFilters` in an `LT:Options` map. The Java client rejects such names at the top level. See [Selenium 4 capabilities](/support/docs/selenium-automation-capabilities/#selenium-4-capabilities-and-above).

In the above code snippet, replace "headerName" and "headerValue" with the actual name and value of the header. You can add multiple headers based on your requirements.

## Targeted Control with customUrlFilters
---

The customUrlFilters capability, used together with customHeaders, lets you specify exactly which URLs should receive the custom headers. This ensures that headers are only applied to requests matching your defined filters.

### Key Behavior
---

- If customHeaders are defined without customUrlFilters, the headers apply globally to all outgoing network requests.
- If customUrlFilters are provided, the customHeaders only apply to requests matching the filter criteria.
- Filters can be exact URLs or regular expressions, providing flexible targeting.

### Implementation Example
---

<VerifiedTag value="Verified" />

```java
DesiredCapabilities capabilities = new DesiredCapabilities();

Map<String, String> headers = new HashMap<>();
headers.put("WebView", "Enable");
headers.put("X-Custom-Token", "secure-token-123");

List<String> urlFilters = Arrays.asList(
    "https://www.xhaus.com/headers",
    "https://.*\\.example\\.com/.*"
);

capabilities.setCapability("customHeaders", headers);
capabilities.setCapability("customUrlFilters", urlFilters);
```

### Behavior of This Example
---

The headers `WebView: Enable` and `X-Custom-Token: secure-token-123` are only applied to:

- `https://www.xhaus.com/headers`
- Any subpaths of domains like `https://api.example.com/`, etc.

A request to `https://lambdatest.github.io/sample-todo-app/` will not contain any of the custom headers since it is not listed in customUrlFilters.

## A Responsible Approach to Bypassing Firewalls
---

While the ability to add and control custom headers is useful, always follow your organization's security and compliance policies. These capabilities are designed to facilitate secure, realistic testing - not to bypass security controls inappropriately. For related network configuration, you can also apply custom DNS mapping to redirect domains or run tests behind a proxy for restricted environments.

## Use Cases
---

`customHeaders` adds **request** headers. These are common ones to send from a test:

| What you want | Header to send |
|---|---|
| Get past a firewall or bot rule that your team controls | A secret header your firewall checks, for example `X-Test-Token: <token>` |
| Sign in without the login page | `Authorization: Bearer <token>` |
| Ask an API for a format | `Accept: application/json` |
| Pick an app version or feature | `X-App-Version: v2.3.1` |
| Force one side of an A/B test | `X-Experiment-ID: variant_b` |

Headers such as `Access-Control-Allow-Origin` or `X-RateLimit-Remaining` are set by the server in its response, so you cannot set them with this capability. To keep tokens out of the logs, turn on [network data masking](/support/docs/selenium-mask-your-data/#network-data-masking).

## Next Steps
---

Continue with these related guides:

- [Custom DNS Map](/support/docs/custom-dns-map/)
- [Run Selenium Tests Behind the Proxy](/support/docs/selenium-tests-behind-proxy/)
- [Selenium Automation Capabilities](/support/docs/selenium-automation-capabilities/)

