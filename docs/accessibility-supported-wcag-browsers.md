---
id: accessibility-supported-wcag-browsers
title: Supported WCAG Versions & Browsers
sidebar_label: Supported WCAG Versions & Browsers
description: Reference page for supported WCAG versions, browser scope, and high-level environment considerations in Accessibility Testing.
slug: accessibility-supported-wcag-browsers/
---
import { BRAND_URL } from '@site/src/component/BrandName';


<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/accessibility-supported-wcag-browsers/"
    },
    "headline": "Supported WCAG Versions & Browsers",
    "description": "Reference page for supported WCAG versions, browser scope, and high-level environment considerations in Accessibility Testing.",
    "url": "https://www.testmuai.com/support/docs/accessibility-supported-wcag-browsers/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Accessibility Testing",
    "keywords": [],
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
    "dateModified": "2026-09-09T19:10:37+05:30"
  }) }}
/>

# Supported WCAG Versions & Browsers

Use this page as a reference for supported WCAG version selection and browser-related considerations across Accessibility workflows.

## Supported WCAG coverage

Current Accessibility docs reference support for these WCAG targets:

- WCAG 2.0 A
- WCAG 2.0 AA
- WCAG 2.1 A
- WCAG 2.1 AA
- WCAG 2.1 AAA
- WCAG 2.2 A
- WCAG 2.2 AA

Accessibility Automation also takes WCAG 2.0 AAA (`wcag2aaa`) and WCAG 2.2 AAA (`wcag22aaa`). See [scan configurations](/support/docs/accessibility-automation-scan-configurations/).

## Browser considerations

Accessibility web workflows are optimized for Chromium-based browsers. Using current supported browser versions improves compatibility for DevTools and automation-related scans.

## Important caveat

For Playwright Accessibility Automation, Chrome should be used instead of `pw-chromium` because the required extension does not load reliably in bundled Chromium sessions.

## Related docs

- [Accessibility Automation (Overview)](/support/docs/accessibility-automation/)
- [Accessibility FAQ](/support/docs/accessibility-faq/)
- [1.3.1 Info and Relationships](/support/docs/accessibility-web-rule-1-3-1-info-and-relationships/)
- [1.4.3 Contrast (Minimum)](/support/docs/accessibility-web-rule-1-4-3-contrast-minimum/)
- [2.1.4 Character Key Shortcuts](/support/docs/accessibility-web-rule-2-1-4-character-key-shortcuts/)
- [2.2.2 Pause, Stop, Hide](/support/docs/accessibility-web-rule-2-2-2-pause-stop-hide/)
- [3.3.2 Labels or Instructions](/support/docs/accessibility-web-rule-3-3-2-labels-or-instructions/)
