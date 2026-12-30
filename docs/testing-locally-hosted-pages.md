---
id: testing-locally-hosted-pages
title: "Test Locally Hosted Web Pages with TestMu Tunnel"
hide_title: false
sidebar_label: Testing Locally Hosted Pages
description: "Securely connect your local machine to TestMu AI (formerly LambdaTest) cloud browsers and real devices to test locally hosted web apps over TCP or WebSocket."
keywords:
  - test locally hosted web apps online
  - free cross browser testing tool
  - cross browser compatibility tools
  - testmu ai tunnel
  - TCP tunnel for windows
  - testing local web pages
  - secure-shell-tunnel
  - TCP tunnel
  - tcp
  - websocket
image: /resources/images/og-images/Testing-Locally-Hosted-Pages-min.jpg
url: https://www.testmuai.com/support/docs/testing-locally-hosted-pages/
site_name: TestMu AI
slug: testing-locally-hosted-pages/
canonical: https://www.testmuai.com/support/docs/testing-locally-hosted-pages/
---
import BrandName, { BRAND_URL } from '@site/src/component/BrandName';



<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/testing-locally-hosted-pages/"
    },
    "headline": "Test Locally Hosted Web Pages with TestMu Tunnel",
    "description": "Securely connect your local machine to TestMu AI (formerly LambdaTest) cloud browsers and real devices to test locally hosted web apps over TCP or WebSocket.",
    "url": "https://www.testmuai.com/support/docs/testing-locally-hosted-pages/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Testing Locally",
    "keywords": [
      "test locally hosted web apps online",
      "free cross browser testing tool",
      "cross browser compatibility tools"
    ],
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
    "dateModified": "2026-02-12T19:51:34+05:30"
  }) }}
/>

To test a locally hosted site on <BrandName />, download the tunnel binary for your operating system, run it with your username and access key, then open your localhost URL in a test session. **<BrandName /> Tunnel** gives cloud browsers and devices an encrypted path to your machine, so the site does not have to be public.

<img loading="lazy" src={require('../assets/images/tunnel/tunnel.png').default} alt="TestNG HyperExecute Terminal Logs"  width="1920" height="868" className="doc_img"/>

> All Tunnel credentials (access keys, API tokens, etc.) are private and confidential. A system compromise may result in their unauthorized disclosure; therefore, you must secure the machine running the <BrandName /> tunnel. Do not share or expose credentials in public code, repositories, or environments. In the event of a compromise, you are solely responsible for immediately revoking and regenerating the credentials. <BrandName /> assumes no liability for any losses arising from failure to comply. 

## Why to Use <BrandName /> Tunnel?

<BrandName /> Tunnel offers numerous benefits for web developers, testers, and QA professionals. These include secure and encrypted connection, cross-browser compatibility testing, localhost testing, etc.

- **Secured and Encrypted :** It provides a secure and encrypted connection between your local machine and the virtual machines in the cloud, thereby ensuring the privacy of your test data and online communications.
- **Cost Effective :** With <BrandName /> Tunnel, you can test your web applications or websites, local folder, and files across a wide range of browsers and operating systems without setting up complex and expensive local testing environments.
- **Test on Real Environment :** It lets you test your locally hosted web applications or websites on cloud-based real OS machines. You can even run accessibility tests on desktop browsers while testing locally hosted web applications and pages.

> Please note that the <BrandName /> tunnel client does not include any AI or ML capabilities, and none of the data it proxies is used for AI or ML training.

## Download the Tunnel Binary
You can download the Tunnel Binary as per your respective machine architecture from the links given below :

| Platform | Download Link |
|----------|---------------|
| Windows/AMD64 | https://downloads.lambdatest.com/tunnel/v3/windows/amd64/LT.exe |
| Windows/386 | https://downloads.lambdatest.com/tunnel/v3/windows/386/LT.exe | 
| Linux/AMD64 | https://downloads.lambdatest.com/tunnel/v3/linux/amd64/LT |
| Linux/ARM64 | https://downloads.lambdatest.com/tunnel/v3/linux/arm64/LT |
| Linux/386 | https://downloads.lambdatest.com/tunnel/v3/linux/386/LT |
| Darwin/AMD64 | https://downloads.lambdatest.com/tunnel/v3/mac/amd64/LT |
| Darwin/ARM64 | https://downloads.lambdatest.com/tunnel/v3/mac/arm64/LT |
| Darwin/386 | https://downloads.lambdatest.com/tunnel/v3/mac/386/LT |
| FreeBSD/AMD64 | https://downloads.lambdatest.com/tunnel/v3/freebsd/amd64/LT |
| FreeBSD/ARM64 | https://downloads.lambdatest.com/tunnel/v3/freebsd/arm64/LT| 
| FreeBSD/386 | https://downloads.lambdatest.com/tunnel/v3/freebsd/386/LT |
| Solaris/AMD64 | https://downloads.lambdatest.com/tunnel/v3/solaris/amd64/LT |

## Start the Tunnel

Open a terminal in the folder with the binary and run the command for your operating system.

On macOS, Linux, FreeBSD and Solaris, make the file executable first:

```bash
chmod +x LT
./LT --user YOUR_EMAIL --key YOUR_ACCESS_KEY --tunnelName YOUR_TUNNEL_NAME
```

On Windows (Command Prompt):

```batch
LT --user YOUR_EMAIL --key YOUR_ACCESS_KEY --tunnelName YOUR_TUNNEL_NAME
```

When the terminal shows **You can start testing now**, open **Real Time Testing**, enter your localhost URL, select your tunnel and start the session. If `http://localhost:{port}` does not load, use `http://localhost.lambdatest.com:{port}` or your machine's private IP address.

For screenshots of each step, see the guide for your system: [Windows](/support/docs/local-testing-windows/), [macOS](/support/docs/local-testing-macos/) or [Linux](/support/docs/local-testing-linux/). To use an app instead of the terminal, see [Underpass](/support/docs/underpass-tunnel-application/).

## Minimum System Requirements for <BrandName /> Tunnel


To ensure optimal performance and reliability when running <BrandName /> Tunnel, your system should meet or exceed the following requirements:

- **Operating System:** Windows 7 or later, macOS 10.12 or later, Linux (modern distributions), FreeBSD, Solaris
- **CPU Architecture:** x86_64 (AMD64), ARM64
- **CPU Cores:** 1 physical cores or higher
- **Memory (RAM):** 2 GB minimum
- **Disk Space:** 200 MB available
- **Network:** Stable broadband connection (100 Mbps or higher recommended); must allow outbound connections to <BrandName /> servers over port 443 (TCP/WebSocket)
- **Permissions:** User must have permission to execute the <BrandName /> Tunnel binary
