---
id: smartui-troubleshooting-guide
title: Comprehensive Troubleshooting Guide for SmartUI
sidebar_label: Troubleshooting Guide
description: Comprehensive troubleshooting guide for common SmartUI issues, including solutions, best practices, diagnostic steps, and a reference of SmartUI CLI error messages with fixes.
keywords:
  - troubleshooting
  - smartui issues
  - visual testing problems
  - error resolution
  - debugging smartui
  - common errors
  - smartui cli error messages
  - smartui build creation failed
url: https://www.testmuai.com/support/docs/smartui-troubleshooting-guide/
site_name: TestMu AI
slug: smartui-troubleshooting-guide/
canonical: https://www.testmuai.com/support/docs/smartui-troubleshooting-guide/

---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import NewTag from '../src/component/newTag';
import CodeBlock from '@theme/CodeBlock';
import {YOUR_LAMBDATEST_USERNAME, YOUR_LAMBDATEST_ACCESS_KEY} from "@site/src/component/keys";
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
      "@id": "https://www.testmuai.com/support/docs/smartui-troubleshooting-guide/"
    },
    "headline": "Comprehensive Troubleshooting Guide for SmartUI",
    "description": "Comprehensive troubleshooting guide for common SmartUI issues, including solutions, best practices, and diagnostic steps",
    "url": "https://www.testmuai.com/support/docs/smartui-troubleshooting-guide/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "SmartUI",
    "keywords": [
      "troubleshooting",
      "smartui issues",
      "visual testing problems"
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
        "name": "Verify Project Token",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   echo $PROJECT_TOKEN"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "If empty, set it",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   export PROJECT_TOKEN=\"123456#1234abcd-****-****-****-************\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 3",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   echo %PROJECT_TOKEN%"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "If empty, set it",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   set PROJECT_TOKEN=\"123456#1234abcd-****-****-****-************\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 5",
        "codeSampleType": "code snippet",
        "programmingLanguage": "PowerShell",
        "text": "   echo $env:PROJECT_TOKEN"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "If empty, set it",
        "codeSampleType": "code snippet",
        "programmingLanguage": "PowerShell",
        "text": "   $env:PROJECT_TOKEN=\"123456#1234abcd-****-****-****-************\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Verify SmartUI CLI Installation",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   npx smartui --version"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "If outdated, update",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   npm install -g @lambdatest/smartui-cli@latest"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Check Network Connectivity",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   curl -I https://smartui.lambdatest.com"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Verify Credentials Are Set",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   echo $LT_USERNAME\n   echo $LT_ACCESS_KEY"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Issue: Credentials Not Working (Hooks)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   echo %LT_USERNAME%\n   echo %LT_ACCESS_KEY%"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Issue: Credentials Not Working (Hooks)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "PowerShell",
        "text": "   echo $env:LT_USERNAME\n   echo $env:LT_ACCESS_KEY"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Set Credentials Correctly",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   export LT_USERNAME=\"your_username\"\n   export LT_ACCESS_KEY=\"your_access_key\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 14",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   set LT_USERNAME=\"your_username\"\n   set LT_ACCESS_KEY=\"your_access_key\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 15",
        "codeSampleType": "code snippet",
        "programmingLanguage": "PowerShell",
        "text": "   $env:LT_USERNAME=\"your_username\"\n   $env:LT_ACCESS_KEY=\"your_access_key\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Global Installation (-g flag)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   npm install -g @lambdatest/smartui-cli"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Local Installation (without -g)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   npm install @lambdatest/smartui-cli\n   npx smartui --version"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "SmartUI CLI",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   # Global installation (latest)\n   npm install -g @lambdatest/smartui-cli@latest\n\n   # Local installation (latest)\n   npm install @lambdatest/smartui-cli@latest\n\n   # Using npx (always uses latest)\n   npx @lambdatest/smartui-cli@latest --version"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "SmartUI Storybook CLI",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   # Global installation (latest)\n   npm install -g @lambdatest/smartui-storybook@latest\n\n   # Local installation (latest)\n   npm install @lambdatest/smartui-storybook@latest\n\n   # Using npx (always uses latest)\n   npx @lambdatest/smartui-storybook@latest --version"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Checking Current Version",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   # If installed globally\n   smartui --version\n\n   # If installed locally or using npx\n   npx smartui --version"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Updating to Latest Version",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   # Global update\n   npm update -g @lambdatest/smartui-cli\n\n   # Local update\n   npm update @lambdatest/smartui-cli\n\n   # Force reinstall latest\n   npm install -g @lambdatest/smartui-cli@latest --force"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "If installed globally",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "     echo $PATH | grep -i node\n     npm config get prefix"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Force reinstall latest",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "     # macOS/Linux - Add to ~/.bashrc or ~/.zshrc\n     export PATH=\"$PATH:$(npm config get prefix)/bin\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "If installed locally",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "     npx smartui --version\n     npx smartui exec -- <command>"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "macOS/Linux - Add to ~/.bashrc or ~/.zshrc",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "     ./node_modules/.bin/smartui --version"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Selenium (Java)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Java",
        "text": "   WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));\n   wait.until(ExpectedConditions.presenceOfElementLocated(By.id(\"content\")));\n   SmartUISnapshot.smartuiSnapshot(driver, \"Screenshot Name\");"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Playwright (JavaScript)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "   await page.goto('https://example.com');\n   await page.waitForSelector('#content', { state: 'visible' });\n   await page.waitForLoadState('networkidle');\n   await smartuiSnapshot.smartuiSnapshot(page, \"Screenshot Name\");"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Cypress",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "   cy.visit('https://example.com');\n   cy.get('#content').should('be.visible');\n   cy.wait(2000); // Wait for animations\n   cy.smartuiSnapshot('Screenshot Name');"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Enable JavaScript in Configuration",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JSON",
        "text": "   {\n     \"enableJavaScript\": true,\n     \"waitForTimeout\": 2000,\n     \"waitForPageRender\": 5000\n   }"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Increase Wait Timeouts",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JSON",
        "text": "   {\n     \"waitForTimeout\": 3000,\n     \"waitForPageRender\": 10000\n   }"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Use Meaningful Names",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "   // Good\n   cy.smartuiSnapshot('ProductPage-MainContent');\n   cy.smartuiSnapshot('CheckoutPage-PaymentForm');\n\n   // Bad\n   cy.smartuiSnapshot('screenshot1');\n   cy.smartuiSnapshot('test-' + Date.now());"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Use ignoreDOM for Dynamic Content",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "   let options = {\n     ignoreDOM: {\n       id: [\"timestamp\", \"user-id\", \"session-token\"],\n       class: [\"dynamic-content\", \"ad-banner\"],\n       cssSelector: [\"[data-testid='timestamp']\"]\n     }\n   };\n   smartuiSnapshot(driver, \"Screenshot Name\", options);"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Verify Configuration File Exists",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   ls -la .smartui.json"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "If missing, create it",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   npx smartui config:create .smartui.json"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Validate JSON Syntax",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   cat .smartui.json | python -m json.tool"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Check Port Availability",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   # Check if port 5000 is in use\n   lsof -i :5000"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Use different port",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   npx smartui exec -P 5001 -- <command>"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Check File Permissions",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   chmod 644 .smartui.json"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Update CLI",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   npm install -g @lambdatest/smartui-cli@latest"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Check CLI Help",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   npx smartui --help\n   npx smartui exec --help"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "npm packages",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   npm view @lambdatest/smartui-cli version\n   npm view @lambdatest/playwright-driver version"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "pip (Python)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   pip index versions lambdatest-selenium-driver"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "npm",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   npm cache clean --force"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Maven",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   mvn clean"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "pip",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   pip cache purge"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Verify Internet Connectivity",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   ping registry.npmjs.org"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Check Node Version (for npm)",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   node --version"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "GitHub Actions",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "   env:\n     PROJECT_TOKEN: ${{ secrets.PROJECT_TOKEN }}"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "GitLab",
        "codeSampleType": "code snippet",
        "programmingLanguage": "YAML",
        "text": "   variables:\n     PROJECT_TOKEN: $PROJECT_TOKEN"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Validate JSON Syntax",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   cat .smartui.json | python -m json.tool"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "To keep environment variables consistent across all terminals, configure them in your shell's startup file",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   # Edit ~/.bashrc\n   nano ~/.bashrc\n\n   # Add your environment variables\n   export PROJECT_TOKEN=\"123456#1234abcd-****-****-****-************\"\n   export LT_USERNAME=\"your_username\"\n   export LT_ACCESS_KEY=\"your_access_key\"\n\n   # Reload the configuration\n   source ~/.bashrc"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Reload the configuration",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   # Edit ~/.zshrc\n   nano ~/.zshrc\n\n   # Add your environment variables\n   export PROJECT_TOKEN=\"123456#1234abcd-****-****-****-************\"\n   export LT_USERNAME=\"your_username\"\n   export LT_ACCESS_KEY=\"your_access_key\"\n\n   # Reload the configuration\n   source ~/.zshrc"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Reload the configuration",
        "codeSampleType": "code snippet",
        "programmingLanguage": "PowerShell",
        "text": "   # Check if profile exists\n   Test-Path $PROFILE\n\n   # Create profile if it doesn't exist\n   if (!(Test-Path $PROFILE)) {\n       New-Item -Type File -Path $PROFILE -Force\n   }\n\n   # Edit profile\n   notepad $PROFILE\n\n   # Add your environment variables\n   $env:PROJECT_TOKEN=\"123456#1234abcd-****-****-****-************\"\n   $env:LT_USERNAME=\"your_username\"\n   $env:LT_ACCESS_KEY=\"your_access_key\"\n\n   # Reload the profile\n   . $PROFILE"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Open VS Code settings (Ctrl+, or Cmd+,) and add",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JSON",
        "text": "   {\n     \"terminal.integrated.env.linux\": {\n       \"PROJECT_TOKEN\": \"123456#1234abcd-****-****-****-************\",\n       \"LT_USERNAME\": \"your_username\",\n       \"LT_ACCESS_KEY\": \"your_access_key\"\n     },\n     \"terminal.integrated.env.osx\": {\n       \"PROJECT_TOKEN\": \"123456#1234abcd-****-****-****-************\",\n       \"LT_USERNAME\": \"your_username\",\n       \"LT_ACCESS_KEY\": \"your_access_key\"\n     },\n     \"terminal.integrated.env.windows\": {\n       \"PROJECT_TOKEN\": \"123456#1234abcd-****-****-****-************\",\n       \"LT_USERNAME\": \"your_username\",\n       \"LT_ACCESS_KEY\": \"your_access_key\"\n     }\n   }"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Create or edit .vscode/settings.json in your project root",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JSON",
        "text": "   {\n     \"terminal.integrated.env.linux\": {\n       \"PROJECT_TOKEN\": \"123456#1234abcd-****-****-****-************\"\n     },\n     \"terminal.integrated.env.osx\": {\n       \"PROJECT_TOKEN\": \"123456#1234abcd-****-****-****-************\"\n     },\n     \"terminal.integrated.env.windows\": {\n       \"PROJECT_TOKEN\": \"123456#1234abcd-****-****-****-************\"\n     }\n   }"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Create .env file in project root",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   PROJECT_TOKEN=123456#1234abcd-****-****-****-************\n   LT_USERNAME=your_username\n   LT_ACCESS_KEY=your_access_key"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "For Node.js projects",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "     npm install dotenv"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 58",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "     require('dotenv').config();"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 59",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "     npm install -g dotenv-cli\n     dotenv smartui exec -- <command>"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "For Python projects",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "     pip install python-dotenv"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Code sample 61",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Python",
        "text": "     from dotenv import load_dotenv\n     load_dotenv()"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Verifying Environment Variables",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   # Check if variable is set\n   echo $PROJECT_TOKEN\n   echo $LT_USERNAME\n   echo $LT_ACCESS_KEY\n\n   # List all SmartUI-related variables\n   env | grep -E \"PROJECT_TOKEN|LT_USERNAME|LT_ACCESS_KEY|SMARTUI\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "List all SmartUI-related variables",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   # Check if variable is set\n   echo %PROJECT_TOKEN%\n   echo %LT_USERNAME%\n   echo %LT_ACCESS_KEY%\n\n   # List all environment variables\n   set | findstr /i \"PROJECT_TOKEN LT_USERNAME LT_ACCESS_KEY SMARTUI\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "List all environment variables",
        "codeSampleType": "code snippet",
        "programmingLanguage": "PowerShell",
        "text": "   # Check if variable is set\n   echo $env:PROJECT_TOKEN\n   echo $env:LT_USERNAME\n   echo $env:LT_ACCESS_KEY\n\n   # List all SmartUI-related variables\n   Get-ChildItem Env: | Where-Object { $_.Name -like \"*PROJECT_TOKEN*\" -or $_.Name -like \"*LT_*\" -or $_.Name -like \"*SMARTUI*\" }"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Set Proxy Environment Variables",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   export HTTP_PROXY=\"http://proxy.example.com:8080\"\n   export HTTPS_PROXY=\"http://proxy.example.com:8080\"\n   export NO_PROXY=\"localhost,127.0.0.1\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Verify Proxy Settings",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   echo $HTTP_PROXY\n   echo $HTTPS_PROXY"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "Start Tunnel",
        "codeSampleType": "code snippet",
        "programmingLanguage": "Shell",
        "text": "   ./LT --user <username> --key <access_key>"
      }
    ],
    "dateModified": "2026-09-09T19:10:37+05:30"
  }) }}
/>

This comprehensive troubleshooting guide covers common issues you may encounter when using SmartUI for visual regression testing. Each issue includes symptoms, possible causes, and step-by-step solutions.

## Quick Diagnostic Checklist

Before diving into specific issues, run through this quick checklist:

- [ ] Project token is set correctly (`PROJECT_TOKEN` environment variable)
- [ ] SmartUI CLI is installed and up-to-date (`npx smartui --version`)
- [ ] Configuration file (`.smartui.json`) exists and is valid JSON
- [ ] Network connectivity to <BrandName /> servers
- [ ] Project exists in SmartUI dashboard
- [ ] Credentials (for Hooks) are set correctly (`LT_USERNAME`, `LT_ACCESS_KEY`)
- [ ] Project name matches exactly (case-sensitive)

---

## Troubleshooting by Category

<VerifiedTag value="Verified" />

<Tabs className='docs__val' groupId='troubleshooting-category'>
<TabItem value='authentication' label='Authentication & Setup' default>
**Issue: Screenshots Not Appearing in Dashboard**

**Symptoms**:
- Tests run successfully but no screenshots appear in SmartUI dashboard
- Build appears empty in dashboard
- No error messages in logs

**Possible Causes**:
- Project token not set or incorrect
- Project name mismatch
- Network connectivity issues
- CLI not installed or outdated
- Configuration file issues

**Solutions**:

1. **Verify Project Token**:
   <Tabs className='docs__val' groupId='platform'>
   <TabItem value='macos-linux' label='MacOS/Linux' default>
   ```bash
   echo $PROJECT_TOKEN
   ```
   If empty, set it:
   ```bash
   export PROJECT_TOKEN="123456#1234abcd-****-****-****-************"
   ```
   </TabItem>
   <TabItem value='windows-cmd' label='Windows CMD'>
   ```bash
   echo %PROJECT_TOKEN%
   ```
   If empty, set it:
   ```bash
   set PROJECT_TOKEN="123456#1234abcd-****-****-****-************"
   ```
   </TabItem>
   <TabItem value='powershell' label='PowerShell'>
   ```powershell
   echo $env:PROJECT_TOKEN
   ```
   If empty, set it:
   ```powershell
   $env:PROJECT_TOKEN="123456#1234abcd-****-****-****-************"
   ```
   </TabItem>
   </Tabs>

2. **Check Project Name**: Verify project name in dashboard matches exactly (case-sensitive)

3. **Verify SmartUI CLI Installation**:
   ```bash
   npx smartui --version
   ```
   If outdated, update:
   ```bash
   npm install -g @lambdatest/smartui-cli@latest
   ```
4. **Check Network Connectivity**:
   ```bash
   curl -I https://smartui.lambdatest.com
   ```
5. **Review Test Execution Logs**: Look for error messages or warnings in test output

**Related Documentation**: [Project Settings](/support/docs/smartui-project-settings), [Running Your First Project](/support/docs/smartui-running-your-first-project)

---

### Issue: "Project Not Found" Error

**Symptoms**:
- Error message: "Project not found" or "Invalid project token"
- Tests fail to start
- Authentication errors

**Possible Causes**:
- Incorrect project token
- Project deleted or renamed
- Token from wrong project
- Extra spaces or quotes in token
- Token format incorrect

**Solutions**:

1. **Verify Project Exists**:
   - Log into [SmartUI Dashboard](https://www.testmuai.com/login/?redirectTo=https://smartui.lambdatest.com/)
   - Check if project exists
   - Verify project name matches

2. **Copy Token Directly**:
   - Go to Project Settings in dashboard
   - Copy project token directly (don't type manually)
   - Ensure token includes project ID prefix (e.g., `123456#...`)

3. **Check Token Format**:
   - Token should be in format: `PROJECT_ID#TOKEN_VALUE`
   - No extra spaces before or after
   - No quotes needed when setting environment variable

4. **Verify Token Scope**:
   - Ensure token is from the correct project
   - Check if project was moved or renamed

**Related Documentation**: [Project Settings](/support/docs/smartui-project-settings)

---

### Issue: Credentials Not Working (Hooks)

**Symptoms**:
- Tests fail with authentication errors
- "Invalid credentials" message
- Connection refused errors

**Possible Causes**:
- `LT_USERNAME` or `LT_ACCESS_KEY` not set
- Incorrect credentials
- Credentials from wrong account
- Environment variables not exported

**Solutions**:

1. **Verify Credentials Are Set**:
   <Tabs className='docs__val' groupId='platform'>
   <TabItem value='macos-linux-1' label='MacOS/Linux' default>
   ```bash
   echo $LT_USERNAME
   echo $LT_ACCESS_KEY
   ```
   </TabItem>
   <TabItem value='windows-cmd-1' label='Windows CMD'>
   ```bash
   echo %LT_USERNAME%
   echo %LT_ACCESS_KEY%
   ```
   </TabItem>
   <TabItem value='powershell-1' label='PowerShell'>
   ```powershell
   echo $env:LT_USERNAME
   echo $env:LT_ACCESS_KEY
   ```
   </TabItem>
   </Tabs>

2. **Get Correct Credentials**:
   - Log into [<BrandName /> Dashboard](https://www.testmuai.com/login/?redirectTo=https://accounts.lambdatest.com/details/profile)
   - Click "Access Key" button
   - Copy username and access key

3. **Set Credentials Correctly**:
   <Tabs className='docs__val' groupId='platform'>
   <TabItem value='macos-linux-2' label='MacOS/Linux' default>
   ```bash
   export LT_USERNAME="your_username"
   export LT_ACCESS_KEY="your_access_key"
   ```
   </TabItem>
   <TabItem value="windows-cmd-2" label='Windows CMD'>
   ```bash
   set LT_USERNAME="your_username"
   set LT_ACCESS_KEY="your_access_key"
   ```
   </TabItem>
   <TabItem value='powershell-2' label='PowerShell'>
   ```powershell
   $env:LT_USERNAME="your_username"
   $env:LT_ACCESS_KEY="your_access_key"
   ```
   </TabItem>
   </Tabs>

**Related Documentation**: [Selenium Visual Regression](/support/docs/selenium-visual-regression), [Playwright Visual Regression](/support/docs/playwright-visual-regression)

---

### Issue: CLI Installation and Version Management

**Symptoms**:
- "command not found: smartui" error
- CLI commands not working
- Using outdated CLI version
- Inconsistent behavior between terminals

**Possible Causes**:
- CLI not installed globally
- CLI installed locally but not accessible
- Using outdated version
- Multiple versions installed
- PATH not configured correctly

**Solutions**:

1. **Understanding Global vs Local Installation**:

   **Global Installation (`-g` flag)**:
   - Installs CLI system-wide, accessible from any terminal
   - Command available as `smartui` directly
   - Requires administrator/sudo privileges
   - Best for: Single user, consistent environment
```bash
   npm install -g @lambdatest/smartui-cli
   ```
   **Local Installation (without `-g`)**:
   - Installs CLI in project's `node_modules`
   - Access via `npx smartui` or `./node_modules/.bin/smartui`
   - No admin privileges needed
   - Best for: Project-specific versions, CI/CD pipelines
```bash
   npm install @lambdatest/smartui-cli
   npx smartui --version
   ```
2. **Installing Latest Versions**:

   **SmartUI CLI**:
   ```bash
   # Global installation (latest)
   npm install -g @lambdatest/smartui-cli@latest

   # Local installation (latest)
   npm install @lambdatest/smartui-cli@latest

   # Using npx (always uses latest)
   npx @lambdatest/smartui-cli@latest --version
   ```
   **SmartUI Storybook CLI**:
   ```bash
   # Global installation (latest)
   npm install -g @lambdatest/smartui-storybook@latest

   # Local installation (latest)
   npm install @lambdatest/smartui-storybook@latest

   # Using npx (always uses latest)
   npx @lambdatest/smartui-storybook@latest --version
   ```
3. **Checking Current Version**:
   ```bash
   # If installed globally
   smartui --version

   # If installed locally or using npx
   npx smartui --version
   ```
4. **Updating to Latest Version**:
   ```bash
   # Global update
   npm update -g @lambdatest/smartui-cli

   # Local update
   npm update @lambdatest/smartui-cli

   # Force reinstall latest
   npm install -g @lambdatest/smartui-cli@latest --force
   ```
5. **Resolving "Command Not Found"**:

   **If installed globally**:
   - Verify npm global bin is in PATH:
     ```bash
     echo $PATH | grep -i node
     npm config get prefix
     ```
   - Add to PATH if missing:
     ```bash
     # macOS/Linux - Add to ~/.bashrc or ~/.zshrc
     export PATH="$PATH:$(npm config get prefix)/bin"
     ```
   **If installed locally**:
   - Always use `npx` prefix:
     ```bash
     npx smartui --version
     npx smartui exec -- <command>
     ```
   - Or use direct path:
     ```bash
     ./node_modules/.bin/smartui --version
     ```
6. **Best Practices**:
   - **For Development**: Use local installation with `npx` for project-specific versions
   - **For CI/CD**: Use `npx @lambdatest/smartui-cli@latest` to ensure latest version
   - **For Global Use**: Install globally with `-g` flag for convenience
   - **Version Pinning**: Use specific versions in `package.json` for reproducible builds

**Related Documentation**: [CLI Complete Reference](/support/docs/smartui-cli-complete-reference), [Running Your First Project](/support/docs/smartui-running-your-first-project)

</TabItem>

<TabItem value='screenshot' label='Screenshot & Content'>
**Issue: Screenshots Show Blank or Incorrect Content**

**Symptoms**:
- Screenshots captured but show blank pages
- Partial content missing
- Incorrect viewport size
- Elements not rendered

**Possible Causes**:
- Page not fully loaded
- JavaScript not executed
- Viewport size issues
- Timing issues
- Lazy loading not handled

**Solutions**:

1. **Add Explicit Waits** (Framework-specific):

   **Selenium (Java)**:
   ```java
   WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
   wait.until(ExpectedConditions.presenceOfElementLocated(By.id("content")));
   SmartUISnapshot.smartuiSnapshot(driver, "Screenshot Name");
   ```
   **Playwright (JavaScript)**:
   ```javascript
   await page.goto('https://example.com');
   await page.waitForSelector('#content', { state: 'visible' });
   await page.waitForLoadState('networkidle');
   await smartuiSnapshot.smartuiSnapshot(page, "Screenshot Name");
   ```
   **Cypress**:
   ```javascript
   cy.visit('https://example.com');
   cy.get('#content').should('be.visible');
   cy.wait(2000); // Wait for animations
   cy.smartuiSnapshot('Screenshot Name');
   ```
2. **Enable JavaScript in Configuration**:
   ```json
   {
     "enableJavaScript": true,
     "waitForTimeout": 2000,
     "waitForPageRender": 5000
   }
   ```
3. **Increase Wait Timeouts**:
   ```json
   {
     "waitForTimeout": 3000,
     "waitForPageRender": 10000
   }
   ```
4. **Verify Viewport Size**:
   - Check viewport dimensions in configuration
   - Ensure viewport matches expected page layout
   - Test with different viewport sizes

5. **Handle Lazy Loading**:
   - Scroll to bottom before screenshot
   - Use `waitForPageRender` option
   - See [Handling Lazy Loading](/support/docs/smartui-handle-lazy-loading) for details

**Related Documentation**: [Handling Lazy Loading](/support/docs/smartui-handle-lazy-loading), [Configuration Options](/support/docs/smartui-sdk-config-options)

---

**Issue: Screenshot Names Not Matching Baseline**

**Symptoms**:
- Screenshots appear as "New" instead of comparing with baseline
- Baseline comparison not working
- Screenshot names inconsistent

**Possible Causes**:
- Screenshot name changed
- Baseline doesn't exist
- Name contains special characters
- Case sensitivity issues

**Solutions**:

1. **Ensure Consistent Naming**:
   - Use same screenshot names across test runs
   - Document naming convention
   - Avoid dynamic names with timestamps

2. **Verify Baseline Exists**:
   - Check SmartUI dashboard for baseline build
   - Ensure baseline was approved
   - Verify baseline build name matches

3. **Avoid Special Characters**:
   - Use alphanumeric characters and hyphens
   - Avoid spaces, special characters, or unicode
   - Example: `HomePage-Header` not `HomePage Header!`

4. **Check Case Sensitivity**:
   - Screenshot names are case-sensitive
   - `HomePage` ≠ `homepage`
   - Use consistent casing

5. **Use Meaningful Names**:
   ```javascript
   // Good
   cy.smartuiSnapshot('ProductPage-MainContent');
   cy.smartuiSnapshot('CheckoutPage-PaymentForm');

   // Bad
   cy.smartuiSnapshot('screenshot1');
   cy.smartuiSnapshot('test-' + Date.now());
   ```
**Related Documentation**: [Baseline Management](/support/docs/smartui-baseline-management)

---

**Issue: High Mismatch Percentage or False Positives**

**Symptoms**:
- Mismatch percentage higher than expected
- Many false positives in comparisons
- Dynamic content causing issues

**Possible Causes**:
- Dynamic content not ignored
- Threshold settings too strict
- Rendering differences
- Baseline issues

**Solutions**:

1. **Use ignoreDOM for Dynamic Content**:
   ```javascript
   let options = {
     ignoreDOM: {
       id: ["timestamp", "user-id", "session-token"],
       class: ["dynamic-content", "ad-banner"],
       cssSelector: ["[data-testid='timestamp']"]
     }
   };
   smartuiSnapshot(driver, "Screenshot Name", options);
   ```
2. **Adjust Pixel Threshold**:
   - Go to Project Settings
   - Adjust Pixel Threshold (Relaxed/Recommended/Strict)
   - Or set custom threshold value

3. **Use Smart Ignore**:
   - Enable Smart Ignore in project settings
   - Automatically ignores layout shifts and displacements

4. **Review Comparison Settings**:
   - Check Error Highlight Color
   - Adjust Custom Mismatch Acceptance
   - Review Advanced Comparison Settings

5. **Handle Dynamic Data Properly**:
   - See [Handling Dynamic Data](/support/docs/smartui-handle-dynamic-data) for comprehensive guide
   - Use `selectDOM` for focused comparisons
   - Document ignored elements

**Related Documentation**: [Handling Dynamic Data](/support/docs/smartui-handle-dynamic-data), [Project Settings](/support/docs/smartui-project-settings), [Smart Ignore](/support/docs/smartui-smartignore)

</TabItem>

<TabItem value='build' label='Build & Execution'>
**Issue: Build Execution Fails**

**Symptoms**:
- `npx smartui exec` command fails
- Tests don't start
- Configuration errors

**Possible Causes**:
- Missing or incorrect configuration file
- Invalid JSON in configuration
- Port conflicts
- Permission issues
- CLI version issues

**Solutions**:

1. **Verify Configuration File Exists**:
   ```bash
   ls -la .smartui.json
   ```
   If missing, create it:
   ```bash
   npx smartui config:create .smartui.json
   ```
2. **Validate JSON Syntax**:
   ```bash
   cat .smartui.json | python -m json.tool
   ```
   Or use online JSON validator

3. **Check Port Availability**:
   ```bash
   # Check if port 5000 is in use
   lsof -i :5000
   ```
   Use different port:
   ```bash
   npx smartui exec -P 5001 -- <command>
   ```
4. **Check File Permissions**:
   ```bash
   chmod 644 .smartui.json
   ```
5. **Update CLI**:
   ```bash
   npm install -g @lambdatest/smartui-cli@latest
   ```
6. **Check CLI Help**:
   ```bash
   npx smartui --help
   npx smartui exec --help
   ```
**Related Documentation**: [CLI Documentation](/support/docs/smartui-cli), [Configuration Options](/support/docs/smartui-sdk-config-options)

---

**Issue: Dependencies Not Resolving**

**Symptoms**:
- Package manager cannot find dependencies
- Installation fails
- Version conflicts

**Possible Causes**:
- Incorrect dependency version
- Package registry access issues
- Network connectivity problems
- Node version mismatch

**Solutions**:

1. **Check Latest Versions**:

   **npm packages**:
   ```bash
   npm view @lambdatest/smartui-cli version
   npm view @lambdatest/playwright-driver version
   ```
   **Maven (Java)**:
   - Check [Maven Central](https://mvnrepository.com/artifact/io.github.lambdatest/lambdatest-java-sdk)

   **pip (Python)**:
   ```bash
   pip index versions lambdatest-selenium-driver
   ```
2. **Clear Package Manager Cache**:

   **npm**:
   ```bash
   npm cache clean --force
   ```
   **Maven**:
   ```bash
   mvn clean
   ```
   **pip**:
   ```bash
   pip cache purge
   ```
3. **Verify Internet Connectivity**:
   ```bash
   ping registry.npmjs.org
   ```
4. **Check Node Version** (for npm):
   ```bash
   node --version
   ```
   Ensure Node.js v20.3+ is installed (required for SmartUI CLI v4.x.x)

5. **Use Package Lock Files**:
   - Use `package-lock.json` for npm
   - Use `requirements.txt` with pinned versions for pip
   - Use `pom.xml` with specific versions for Maven

**Related Documentation**: [SDK Documentation](/support/docs/smartui-selenium-java-sdk), [CLI Documentation](/support/docs/smartui-cli)

</TabItem>

<TabItem value='cicd' label='CI/CD Integration'>
**Issue: Pipeline/Workflow Fails with "Secret/Variable Not Found"**

**Symptoms**:
- CI/CD pipeline fails
- Error about missing secrets/variables
- Authentication failures in pipeline

**Possible Causes**:
- Secrets/variables not created
- Secret/variable names don't match
- Secrets/variables not accessible
- Scope issues

**Solutions**:

1. **Verify Secrets/Variables Exist**:

   **GitHub Actions**:
   - Go to Settings → Secrets and variables → Actions
   - Verify `LT_USERNAME`, `LT_ACCESS_KEY`, `PROJECT_TOKEN` exist

   **GitLab**:
   - Go to Settings → CI/CD → Variables
   - Check variables are set

   **Bitbucket**:
   - Go to Repository Settings → Pipelines → Repository variables
   - Verify variables exist

2. **Check Variable Names**:
   - Ensure exact match (case-sensitive)
   - No extra spaces
   - Correct prefix/suffix

3. **Verify Scope**:
   - Check if variables are repository, group, or instance level
   - Ensure variables accessible to pipeline
   - Check protected branch settings

4. **Pass Variables to Steps**:

   **GitHub Actions**:
   ```yaml
   env:
     PROJECT_TOKEN: ${{ secrets.PROJECT_TOKEN }}
   ```
   **GitLab**:
   ```yaml
   variables:
     PROJECT_TOKEN: $PROJECT_TOKEN
   ```
**Related Documentation**: [GitHub Actions Integration](/support/docs/smartui-with-github-actions), [GitLab Integration](/support/docs/smartui-with-gitlab), [Bitbucket Integration](/support/docs/smartui-with-bitbucket)

---

**Issue: Tests Run But No Results in Dashboard (CI/CD)**

**Symptoms**:
- Pipeline completes successfully
- No screenshots in SmartUI dashboard
- Build appears empty

**Possible Causes**:
- Incorrect PROJECT_TOKEN
- Project name mismatch
- Network issues
- Workflow step failure

**Solutions**:

1. **Verify PROJECT_TOKEN**:
   - Check token in SmartUI Project Settings
   - Ensure token includes project ID prefix
   - Verify token is set as secret/variable

2. **Check Pipeline Logs**:
   - Review CI/CD logs for errors
   - Look for SmartUI CLI output
   - Check for network errors

3. **Verify Network Connectivity**:
   - Ensure CI/CD runner can access <BrandName /> servers
   - Check firewall/proxy settings
   - Verify DNS resolution

4. **Check SmartUI CLI Step**:
   - Ensure `npx smartui exec` step completed
   - Verify command syntax is correct
   - Check for timeout issues

**Related Documentation**: [CI/CD Integration Guides](/support/docs/smartui-with-github-actions)

</TabItem>

<TabItem value='configuration' label='Configuration'>
**Issue: Configuration File Errors**

**Symptoms**:
- "must NOT have additional properties" error
- Invalid JSON errors
- Configuration not applied

**Possible Causes**:
- Invalid JSON syntax
- Properties in wrong location
- Unsupported options
- File encoding issues

**Solutions**:

1. **Validate JSON Syntax**:
   ```bash
   cat .smartui.json | python -m json.tool
   ```
2. **Check Property Placement**:
   - `customCSS` must be at top level, not inside `web`
   - Verify structure matches [Configuration Options](/support/docs/smartui-sdk-config-options)

3. **Review Supported Options**:
   - Check [Configuration Options](/support/docs/smartui-sdk-config-options) for valid properties
   - Remove unsupported options
   - Verify option names are correct

4. **Check File Encoding**:
   - Ensure file is UTF-8 encoded
   - No BOM (Byte Order Mark)
   - Use standard line endings

**Related Documentation**: [Configuration Options](/support/docs/smartui-sdk-config-options), [Custom CSS](/support/docs/smartui-custom-css)

---

**Issue: Environment Variables Not Persisting or Not Working**

**Symptoms**:
- Environment variables work in one terminal but not another
- Variables reset after closing terminal
- Variables not available in VS Code terminal
- Variables not working in CI/CD pipelines
- "Variable not found" errors

**Possible Causes**:
- Variables set only in current session
- Shell startup file not configured
- VS Code terminal not loading shell config
- Variables not exported correctly
- Different shell environments

**Solutions**:

1. **Making Environment Variables Persistent**:

   To keep environment variables consistent across all terminals, configure them in your shell's startup file:

   <Tabs className='docs__val' groupId='platform'>
   <TabItem value='bash' label='Bash (.bashrc)' default>
   ```bash
   # Edit ~/.bashrc
   nano ~/.bashrc

   # Add your environment variables
   export PROJECT_TOKEN="123456#1234abcd-****-****-****-************"
   export LT_USERNAME="your_username"
   export LT_ACCESS_KEY="your_access_key"

   # Reload the configuration
   source ~/.bashrc
   ```
   </TabItem>
   <TabItem value='zsh' label='Zsh (.zshrc)'>
   ```bash
   # Edit ~/.zshrc
   nano ~/.zshrc

   # Add your environment variables
   export PROJECT_TOKEN="123456#1234abcd-****-****-****-************"
   export LT_USERNAME="your_username"
   export LT_ACCESS_KEY="your_access_key"

   # Reload the configuration
   source ~/.zshrc
   ```
   </TabItem>
   <TabItem value='powershell-3' label='PowerShell ($PROFILE)'>
   ```powershell
   # Check if profile exists
   Test-Path $PROFILE

   # Create profile if it doesn't exist
   if (!(Test-Path $PROFILE)) {
       New-Item -Type File -Path $PROFILE -Force
   }

   # Edit profile
   notepad $PROFILE

   # Add your environment variables
   $env:PROJECT_TOKEN="123456#1234abcd-****-****-****-************"
   $env:LT_USERNAME="your_username"
   $env:LT_ACCESS_KEY="your_access_key"

   # Reload the profile
   . $PROFILE
   ```
   </TabItem>
   </Tabs>

2. **Configuring Environment Variables in VS Code**:

   If environment variables don't work in VS Code terminals, configure them in VS Code settings:

   **Option 1: User Settings (settings.json)**

   Open VS Code settings (`Ctrl+,` or `Cmd+,`) and add:
```json
   {
     "terminal.integrated.env.linux": {
       "PROJECT_TOKEN": "123456#1234abcd-****-****-****-************",
       "LT_USERNAME": "your_username",
       "LT_ACCESS_KEY": "your_access_key"
     },
     "terminal.integrated.env.osx": {
       "PROJECT_TOKEN": "123456#1234abcd-****-****-****-************",
       "LT_USERNAME": "your_username",
       "LT_ACCESS_KEY": "your_access_key"
     },
     "terminal.integrated.env.windows": {
       "PROJECT_TOKEN": "123456#1234abcd-****-****-****-************",
       "LT_USERNAME": "your_username",
       "LT_ACCESS_KEY": "your_access_key"
     }
   }
   ```
   **Option 2: Workspace Settings (.vscode/settings.json)**

   Create or edit `.vscode/settings.json` in your project root:
```json
   {
     "terminal.integrated.env.linux": {
       "PROJECT_TOKEN": "123456#1234abcd-****-****-****-************"
     },
     "terminal.integrated.env.osx": {
       "PROJECT_TOKEN": "123456#1234abcd-****-****-****-************"
     },
     "terminal.integrated.env.windows": {
       "PROJECT_TOKEN": "123456#1234abcd-****-****-****-************"
     }
   }
   ```
   **Note**: Restart VS Code or reload the window after making changes.

3. **Using .env Files**:

   For project-specific environment variables, use a `.env` file:

   **Create `.env` file in project root**:
   ```bash
   PROJECT_TOKEN=123456#1234abcd-****-****-****-************
   LT_USERNAME=your_username
   LT_ACCESS_KEY=your_access_key
   ```
   **Load .env file automatically**:

   **For Node.js projects**:
   - Install `dotenv` package:
     ```bash
     npm install dotenv
     ```
   - Load in your scripts:
     ```javascript
     require('dotenv').config();
     ```
   - Or use `dotenv-cli`:
     ```bash
     npm install -g dotenv-cli
     dotenv smartui exec -- <command>
     ```
   **For Python projects**:
   - Install `python-dotenv`:
     ```bash
     pip install python-dotenv
     ```
   - Load in your scripts:
     ```python
     from dotenv import load_dotenv
     load_dotenv()
     ```
   **For VS Code**:
   - Install "DotENV" extension
   - Or use "Python" extension which auto-loads `.env` files

4. **Verifying Environment Variables**:

<Tabs className='docs__val' groupId='platform'>
<TabItem value='macos-linux-3' label='MacOS/Linux' default>
   ```bash
   # Check if variable is set
   echo $PROJECT_TOKEN
   echo $LT_USERNAME
   echo $LT_ACCESS_KEY

   # List all SmartUI-related variables
   env | grep -E "PROJECT_TOKEN|LT_USERNAME|LT_ACCESS_KEY|SMARTUI"
   ```

</TabItem>
<TabItem value='windows-cmd-3' label='Windows CMD'>
   ```bash
   # Check if variable is set
   echo %PROJECT_TOKEN%
   echo %LT_USERNAME%
   echo %LT_ACCESS_KEY%

   # List all environment variables
   set | findstr /i "PROJECT_TOKEN LT_USERNAME LT_ACCESS_KEY SMARTUI"
   ```
   </TabItem>
   <TabItem value='powershell-4' label='PowerShell'>
   ```powershell
   # Check if variable is set
   echo $env:PROJECT_TOKEN
   echo $env:LT_USERNAME
   echo $env:LT_ACCESS_KEY

   # List all SmartUI-related variables
   Get-ChildItem Env: | Where-Object { $_.Name -like "*PROJECT_TOKEN*" -or $_.Name -like "*LT_*" -or $_.Name -like "*SMARTUI*" }
   ```
</TabItem>
</Tabs>

5. **Troubleshooting Common Issues**:

   **Issue: Variables not available after adding to startup file**
   - Solution: Restart terminal or run `source ~/.bashrc` / `source ~/.zshrc`

   **Issue: VS Code terminal not picking up variables**
   - Solution: Add to VS Code settings.json as shown above, then restart VS Code

   **Issue: Variables work in terminal but not in scripts**
   - Solution: Ensure variables are exported (use `export` in bash/zsh)

   **Issue: Different values in different terminals**
   - Solution: Use startup file configuration instead of session-only exports

   **Issue: .env file not loading**
   - Solution: Verify file is in project root, check file permissions, ensure extension/package is installed

6. **Best Practices**:

   - **Never commit sensitive data**: Add `.env` to `.gitignore`
   - **Use different values per environment**: Development, staging, production
   - **Document required variables**: List in README or documentation
   - **Use CI/CD secrets**: Store sensitive values in CI/CD platform secrets/variables
   - **Validate on startup**: Check if required variables are set before running tests

**Related Documentation**: [CLI Environment Variables](/support/docs/smartui-cli-env-variables), [Running Your First Project](/support/docs/smartui-running-your-first-project)

</TabItem>

<TabItem value='advanced' label='Advanced Issues'>
**Issue: Proxy Configuration Not Working**

**Symptoms**:
- Tests fail behind proxy
- Connection timeouts
- Authentication issues

**Possible Causes**:
- Proxy not configured
- Authentication not set
- Proxy URL incorrect
- Network restrictions

**Solutions**:

1. **Set Proxy Environment Variables**:
   ```bash
   export HTTP_PROXY="http://proxy.example.com:8080"
   export HTTPS_PROXY="http://proxy.example.com:8080"
   export NO_PROXY="localhost,127.0.0.1"
   ```
2. **For Authenticated Proxy**:
   - Currently, SmartUI CLI may not support proxy authentication
   - Use proxy without authentication if possible
   - Contact support for proxy authentication support

3. **Verify Proxy Settings**:
   ```bash
   echo $HTTP_PROXY
   echo $HTTPS_PROXY
   ```
**Related Documentation**: [CLI Environment Variables](/support/docs/smartui-cli-env-variables)

---

**Issue: Tunnel Connection Issues**

**Symptoms**:
- Tunnel connection fails
- Localhost not accessible
- Connection timeouts

**Possible Causes**:
- Tunnel not started
- Port conflicts
- Firewall blocking
- Network issues

**Solutions**:

1. **Start Tunnel**:
   ```bash
   ./LT --user <username> --key <access_key>
   ```
2. **Verify Tunnel Status**:
   - Check tunnel is running
   - Verify tunnel shows as "Active" in dashboard

3. **Check Port Availability**:
   - Ensure no conflicts on tunnel ports
   - Check firewall settings

**Related Documentation**: [Tunnel Documentation](/support/docs/testing-locally-hosted-pages), [SDK Tunnel](/support/docs/smartui-sdk-tunnel)

</TabItem>

</Tabs>

---

## Error Message Reference {#error-message-reference}

<!-- Verified 2026-09-11 against @lambdatest/smartui-cli 4.1.81 (dist/index.cjs): every message is in the source, and each explanation matches the code that throws it. -->

When a SmartUI CLI command fails, it prints a plain-text message. This section lists those messages exactly as the CLI prints them, what each one means, and what to do.

Some messages end with details from your run, such as a file name or the reason the server gave. Those details are shown here as `…`. For many failures, the CLI prints the underlying reason just above the message.

Documented for `@lambdatest/smartui-cli` **v4.1.81**. The [Snapshot Errors](#smartui-errors-snapshots) section is documented for **v4.1.93**.

### Authentication and Setup {#smartui-errors-credentials}

#### Authentication failed {#authentication-failed}

| Field | Value |
|-------|-------|
| **Message** | `Authentication failed` |
| **What happened** | The CLI could not authenticate with SmartUI. When the server gives a reason, the CLI prints that reason instead. |
| **What to do** | Check `LT_USERNAME`, `LT_ACCESS_KEY`, and your project token. The project token uses the format `PROJECT_ID#TOKEN_VALUE`. See [Project Not Found](#issue-project-not-found-error) above. |

#### SmartUI capabilities are missing in env variables or in driver capabilities {#capabilities-missing}

| Field | Value |
|-------|-------|
| **Message** | `SmartUI capabilities are missing in env variables or in driver capabilities` |
| **What happened** | An SDK run needed to create a build, but no SmartUI settings were found in environment variables or in driver capabilities. |
| **What to do** | Set the SmartUI environment variables before the run, or pass them in your driver capabilities. See [SmartUI SDK Environment Variables](/support/docs/smartui-cli-env-variables/). |

### Configuration File {#smartui-errors-configuration}

#### Invalid config; web config must have either customViewports or both browsers and viewports {#web-config-viewports}

| Field | Value |
|-------|-------|
| **Message** | `Invalid config; web config must have either customViewports or both browsers and viewports` |
| **What happened** | The `web` block in your config does not say which screens to capture. |
| **What to do** | In the `web` block, set either `customViewports`, or both `browsers` and `viewports`. |

#### Invalid config; rejectionThreshold must be greater than approvalThreshold {#thresholds}

| Field | Value |
|-------|-------|
| **Message** | `Invalid config; rejectionThreshold must be greater than approvalThreshold` |
| **What happened** | The rejection threshold is not greater than the approval threshold. |
| **What to do** | Set `rejectionThreshold` to a value higher than `approvalThreshold`. |

#### customViewports is only supported for the exec command. Use browsers and viewports instead. {#custom-viewports-exec}

| Field | Value |
|-------|-------|
| **Message** | `customViewports is only supported for the exec command. Use browsers and viewports instead.` |
| **What happened** | `customViewports` was set for a command other than `exec`. |
| **What to do** | Define `browsers` and `viewports` instead, or use [the exec command](/support/docs/smartui-cli-exec/). |

#### No URLs found in the specified config file {#no-urls}

| Field | Value |
|-------|-------|
| **Message** | `No URLs found in the specified config file -> …` |
| **What happened** | The file listing the URLs to capture contains none. |
| **What to do** | Add at least one URL to the file. See [Capture Static URLs via CLI](/support/docs/smartui-cli/). |

#### Web Static Config file not found {#web-static-config-not-found}

| Field | Value |
|-------|-------|
| **Message** | `Web Static Config file … not found.` |
| **What happened** | The static config file named in the command does not exist at that path. |
| **What to do** | Check the path, or run the command from the directory that contains the file. |
| **Also seen as** | `Invalid Web Static Config; …` |

#### Invalid customCSS file type {#custom-css-type}

| Field | Value |
|-------|-------|
| **Message** | `Invalid customCSS file type: … Only .css files are supported.` |
| **What happened** | `customCSS` points to a file that is not a `.css` file. |
| **What to do** | Point `customCSS` at an existing `.css` file. |
| **Also seen as** | `customCSS file not found: …` · `customCSS path is not a file: …` · `customCSS must be a non-empty string` · `customCSS cannot be empty` |

### Builds and Uploads {#smartui-errors-builds}

#### SmartUI build creation failed {#build-creation-failed}

| Field | Value |
|-------|-------|
| **Message** | `SmartUI build creation failed` |
| **What happened** | The CLI could not create a build. |
| **What to do** | Read the reason printed with it. `Build creation failed: Build ID is empty` means the server returned no build ID; run the command again. |
| **Also seen as** | `Error while creation of build: …` · `Build creation failed: Build ID is empty` |

#### Finalize build failed {#finalize-build-failed}

| Field | Value |
|-------|-------|
| **Message** | `Finalize build failed` |
| **What happened** | The build could not be finalized. The reason is printed just above the message. |
| **What to do** | Fix the problem it names, then run the command again. |

#### Uploading screenshots failed {#uploading-screenshots-failed}

| Field | Value |
|-------|-------|
| **Message** | `Uploading screenshots failed` |
| **What happened** | The screenshots could not be uploaded. The reason is printed just above the message. |
| **What to do** | Fix the problem it names, then run the upload again. See [Upload your Screenshots via CLI](/support/docs/smartui-cli-upload/). |

#### PDF upload failed {#pdf-upload-failed}

| Field | Value |
|-------|-------|
| **Message** | `PDF upload failed` |
| **What happened** | The PDFs could not be uploaded. The reason is printed just above the message. |
| **What to do** | Fix the problem it names, then run the upload again. See [Upload PDFs via CLI](/support/docs/smartui-pdf-cli-upload/). |

#### SmartUI screenshot limit reached {#screenshot-limit-reached}

| Field | Value |
|-------|-------|
| **Message** | `SmartUI screenshot limit of <N> reached for your organization. Your plan will reset on <date> (UTC). Don't let your tests wait: upgrade now or contact support@lambdatest.com. View usage: <link>` |
| **What happened** | Your organization has used its whole SmartUI plan for the current billing period, so new builds are refused. On a combined plan, PDF pages count toward the same limit. |
| **What to do** | Open the link to see your usage and reset date. Wait for the reset, upgrade your plan, or contact support. See [Usage and Plan Limits](/support/docs/smartui-usage/). |
| **Also seen as** | `Unable to create build : SmartUI screenshot limit …` (CLI) · `invalid smartui project: SmartUI screenshot limit …` (Lambda Hooks) |

#### SmartUI PDF screenshot limit reached {#pdf-limit-reached}

| Field | Value |
|-------|-------|
| **Message** | `SmartUI PDF screenshot limit of <N> reached for your organization. …` |
| **What happened** | Your plan has a separate PDF limit and your organization has used all of it for the current billing period. Screenshot builds still work. |
| **What to do** | Wait for the reset date in the message, upgrade your plan, or contact support. See [Usage and Plan Limits](/support/docs/smartui-usage/). |

#### SmartUI PDF Plan is not enabled {#pdf-plan-not-enabled}

| Field | Value |
|-------|-------|
| **Message** | `SmartUI PDF Plan is not enabled for your account, please contact support@lambdatest.com` |
| **What happened** | Your plan has a screenshot limit but no PDF limit, so PDF uploads are refused. |
| **What to do** | Contact support to add PDF testing to your plan. |

#### SmartUI Plan is not enabled or missing {#plan-not-enabled}

| Field | Value |
|-------|-------|
| **Message** | `SmartUI Plan is not enabled for your account, please contact support@lambdatest.com` |
| **What happened** | Your organization has no active SmartUI plan, or its plan details could not be found. |
| **What to do** | Contact support. |
| **Also seen as** | `SmartUI Plan Keys are missing for your account, …` |

#### Project ID not found to fetch PDF results {#pdf-project-id}

| Field | Value |
|-------|-------|
| **Message** | `Project ID not found to fetch PDF results` |
| **What happened** | The CLI had no project ID when it tried to fetch PDF results. |
| **What to do** | Run the upload again. If it happens again, contact support. |

#### Snapshot processing failed {#snapshot-processing-failed}

| Field | Value |
|-------|-------|
| **Message** | `Snapshot processing failed` |
| **What happened** | A snapshot was still processing after the CLI waited about five minutes for it. |
| **What to do** | Run the command again. If it happens again, contact support. |
| **Also seen as** | `Snapshot Failed`, when processing finished with a failure |

### Local Server and Network {#smartui-errors-server}

#### SmartUI server setup failed {#server-setup-failed}

| Field | Value |
|-------|-------|
| **Message** | `SmartUI server setup failed` |
| **What happened** | The local SmartUI server that receives SDK snapshots could not start. The reason is printed just above the message. |
| **What to do** | Fix the problem it names, then run the command again. |

#### No available ports found in range {#no-available-ports}

| Field | Value |
|-------|-------|
| **Message** | `No available ports found in range …` |
| **What happened** | Every port in the range the CLI tried for its local server was in use. |
| **What to do** | Free a port in the range shown in the message, then run the command again. |

#### Invalid port number. Port number must be an integer between 1 and 65535. {#invalid-port}

| Field | Value |
|-------|-------|
| **Message** | `Invalid port number. Port number must be an integer between 1 and 65535.` |
| **What happened** | The value passed to `--port` is not a valid port. |
| **What to do** | Pass a whole number from 1 to 65535. |

#### Invalid proxy URL {#invalid-proxy-url}

| Field | Value |
|-------|-------|
| **Message** | `Invalid proxy URL:` |
| **What happened** | The value of the `SMARTUI_API_PROXY` environment variable could not be read as a URL. |
| **What to do** | Set `SMARTUI_API_PROXY` to a proxy address such as `proxy.example.com:8080`, or to a full URL that starts with `http`. |

### Merging Builds and Branches {#smartui-errors-merging}

#### Merging two similar build is not possible {#merge-same-build}

| Field | Value |
|-------|-------|
| **Message** | `Merging two similar build is not possible` |
| **What happened** | The source and target of the merge are the same build. |
| **What to do** | Choose two different builds. |

#### Merging two similar branch is not possible {#merge-same-branch}

| Field | Value |
|-------|-------|
| **Message** | `Merging two similar branch is not possible` |
| **What happened** | The source and target of the merge are the same branch. |
| **What to do** | Choose two different branches. See [Branching Strategy](/support/docs/smartui-cli-git-branching-strategy/). |

#### Error: The --source option cannot be empty. {#merge-source-empty}

| Field | Value |
|-------|-------|
| **Message** | `Error: The --source option cannot be empty.` |
| **What happened** | A merge was started without a source. |
| **What to do** | Pass both `--source` and `--target`. |
| **Also seen as** | `Error: The --target option cannot be empty.` |

#### Merging SmartUI build failed {#merge-failed}

| Field | Value |
|-------|-------|
| **Message** | `Merging SmartUI build failed` |
| **What happened** | The merge did not complete. The reason is printed just above the message. |
| **What to do** | Fix the problem it names, then run the merge again. |
| **Also seen as** | `Error while initiating merging process: …` · `Error while fetching buildInfo: …` · `Error while fetching branch Info: …` |

### Figma {#smartui-errors-figma}

Errors about the Figma token and about Figma config validation are documented on the [SmartUI Figma App CLI](/support/docs/smartui-cli-figma-app/) page: see [Understanding the Tokens and Credentials](/support/docs/smartui-cli-figma-app/#understanding-the-tokens-and-credentials) and [The config file is rejected](/support/docs/smartui-cli-figma-app/#the-config-file-is-rejected).

#### Missing LT_USERNAME in Environment Variables {#missing-lt-username}

| Field | Value |
|-------|-------|
| **Message** | `Missing LT_USERNAME in Environment Variables` |
| **What happened** | A Figma command found `LT_USERNAME` set to an empty value. |
| **What to do** | Set it to your username, or leave it unset. See [Understanding the Tokens and Credentials](/support/docs/smartui-cli-figma-app/#understanding-the-tokens-and-credentials). |
| **Also seen as** | `Missing LT_ACCESS_KEY in Environment Variables`, the same check for `LT_ACCESS_KEY` |

#### No Figma configuration found in config file {#no-figma-config}

| Field | Value |
|-------|-------|
| **Message** | `No Figma configuration found in config file` |
| **What happened** | A Figma command ran against a config file with no Figma section. |
| **What to do** | Add the Figma configuration to your config file. See [SmartUI Figma CLI](/support/docs/smartui-cli-figma/). |

#### Mismatch in Figma Ids and Screenshot Viewports in figma config {#figma-viewport-mismatch}

| Field | Value |
|-------|-------|
| **Message** | `Mismatch in Figma Ids and Screenshot Viewports in figma config` |
| **What happened** | The number of Figma IDs does not match the number of screenshot viewports. |
| **What to do** | Give every Figma ID a matching viewport. |

#### auto_detect_height must be true/false {#figma-auto-detect-height}

| Field | Value |
|-------|-------|
| **Message** | `Invalid figma-web config; Invalid figma config; auto_detect_height must be true/false` |
| **What happened** | `auto_detect_height` in a Figma-Web config is not a boolean, for example `"no"`. |
| **What to do** | Set it to `true` or `false` without quotes, or remove it. See [Compare tall Figma frames with full-page screenshots](/support/docs/smartui-cli-figma-web/#compare-tall-figma-frames-with-full-page-screenshots). |

#### Uploading Figma designs failed {#figma-upload-failed}

| Field | Value |
|-------|-------|
| **Message** | `Uploading Figma designs failed` |
| **What happened** | The Figma designs could not be uploaded. |
| **What to do** | Run the command again. If it happens again, contact support. |
| **Also seen as** | `Uploading Web Figma Screenshots failed` · `Uploading App Figma Screenshots failed` |

#### Timeout: Fetching figma results took more than 5 minutes. {#figma-timeout}

| Field | Value |
|-------|-------|
| **Message** | `Timeout: Fetching figma results took more than 5 minutes.` |
| **What happened** | The CLI stopped waiting for Figma comparison results. |
| **What to do** | Run the command again. |
| **Also seen as** | `Stopping execution after 5 minutes.` |

<!-- Product note for the SmartUI team: the CLI stops after 180 seconds, although the message says 5 minutes (callFetchWebFigmaRecursive in dist/index.cjs). -->

### SDK {#smartui-errors-sdk}

#### contextId and snapshotName are required parameters {#context-snapshot-required}

| Field | Value |
|-------|-------|
| **Message** | `contextId and snapshotName are required parameters` |
| **What happened** | A snapshot request reached the CLI without a `contextId` or a `snapshotName`. |
| **What to do** | Send both values with every snapshot request. |

#### No buildId found for contextId {#no-build-id}

| Field | Value |
|-------|-------|
| **Message** | `No buildId found for contextId: …` |
| **What happened** | A snapshot finished processing, but no build was linked to it. |
| **What to do** | Run the command again. If it happens again, contact support. |

#### Page instance not available {#page-instance}

| Field | Value |
|-------|-------|
| **Message** | `Page instance not available` |
| **What happened** | The CLI tried to run a page script, but its browser page was not available. |
| **What to do** | Run the command again. If it happens again, contact support. |

### Snapshot Errors {#smartui-errors-snapshots}

<!-- Verified 2026-12-11 against @lambdatest/smartui-cli 4.1.93 (src/lib/snapshotFailures.ts, server.ts, schemaValidation.ts, screenshot.ts, tasks/exec.ts) and a production build that holds each error. -->

These errors stop one screenshot from being captured or saved. The rest of the build continues. The CLI prints each one in red in the terminal, and the build lists them in its [Issues tab](/support/docs/smartui-build-errors/).

Documented for `@lambdatest/smartui-cli` **v4.1.93**. The Issues tab shows the same text with a colon in place of the semicolon.

#### Invalid snapshot options {#invalid-snapshot-options}

| Field | Value |
|-------|-------|
| **Message** | `Invalid snapshot options; …` |
| **What happened** | A snapshot was sent with an option that SmartUI does not accept, so the snapshot was not captured. The text after the semicolon names the problem: `unknown option '…'` for a name that does not exist, or `option '…' must be of type …` for a value of the wrong type. |
| **What to do** | Correct or remove the option named in the message, then run the test again. Option names are case sensitive. See [Handle Dynamic Data](/support/docs/smartui-handle-dynamic-data/) for the ignore and select options, and [Mismatch Thresholds](/support/docs/smartui-mismatch-thresholds/) for thresholds. |
| **Also seen as** | `Invalid snapshot options; rejectionThreshold (…) must be greater than approvalThreshold (…)`, when the thresholds passed with one snapshot are in the wrong order. See [Threshold Rules](/support/docs/smartui-mismatch-thresholds/#threshold-rules). |

#### Invalid snapshot name; emoji are not supported in snapshot names {#snapshot-name-emoji}

| Field | Value |
|-------|-------|
| **Message** | `Invalid snapshot name; emoji are not supported in snapshot names` |
| **What happened** | The snapshot name contains an emoji or a similar symbol, so the snapshot was not captured. |
| **What to do** | Remove the emoji from the snapshot name. |

#### Duplicate snapshot name; this snapshot was skipped {#duplicate-snapshot-name}

| Field | Value |
|-------|-------|
| **Message** | `Duplicate snapshot name; this snapshot was skipped` |
| **What happened** | Two snapshots in the same run have the same name. The first one is kept and the second one is skipped, so one screenshot is missing from the build. |
| **What to do** | Give each snapshot a unique name. If the name is built in a loop or from test data, add the value that changes, such as the page or the test name. |

#### Execution of '…' exited with code … {#exec-exited}

| Field | Value |
|-------|-------|
| **Message** | `Execution of '…' exited with code …; snapshots after this point were not captured` |
| **What happened** | The test command given to `smartui exec` ended with an error. Snapshots taken before the failure are in the build. Snapshots that the tests would have taken after it are missing. |
| **What to do** | Find the failing test in the output of your test command and fix it, then run the build again. See [SmartUI CLI Exec](/support/docs/smartui-cli-exec/). |

#### File skipped {#file-skipped}

| Field | Value |
|-------|-------|
| **Message** | `File skipped: unsupported file type …` |
| **What happened** | `smartui upload` found a file whose type is not uploaded. By default, only `.png`, `.jpeg` and `.jpg` files are uploaded. |
| **What to do** | Convert the file to a supported type, or remove it from the folder. To choose which file types are uploaded, use the `--files` option. See [SmartUI CLI Upload Options](/support/docs/smartui-cli-upload/#smartui-cli-upload-options). |
| **Also seen as** | `File skipped: not a valid … image or the file is corrupted`, when a file has a supported extension but is not a readable image. Replace the file with a valid image and upload again. |

#### Page could not be captured {#capture-failed}

`smartui capture` could not open a URL in one of the browsers, so no screenshot was taken for that browser. The message is one of the following.

| Message | What to do |
|---------|------------|
| `Host could not be resolved` | Check the URL, and make sure the machine that runs the CLI can open it. |
| `Connection refused` | Check that the server is running and listening on this host and port. |
| `Connection timed out` | Check that the host is reachable from the machine that runs the CLI. For private sites, use a [tunnel](/support/docs/smartui-sdk-tunnel/). |
| `Port blocked by the browser` | Browsers refuse some ports, such as 9, 25 and 6000. Serve the page on a different port. |
| `SSL certificate error` | Fix the certificate of the site. |
| `Page did not finish loading within …s` | The page did not finish loading in time. Increase `waitForPageRender` in the config. See [Configuration Options](/support/docs/smartui-sdk-config-options/#configuration-options). |

#### Element screenshot failed {#element-screenshot-failed}

| Field | Value |
|-------|-------|
| **Message** | `Element screenshot failed: no element found for …` |
| **What happened** | The snapshot captures one element, set by the `element` option. No element matched the selector within 90 seconds, so no screenshot was taken. This error is raised by the SmartUI cloud, so it is shown in the Issues tab and not in the terminal. |
| **What to do** | Check the selector, and make sure the element is on the page when the snapshot is taken. |

#### snapshot failed; Unable to upload dom to S3 {#dom-upload-failed}

| Field | Value |
|-------|-------|
| **Message** | `snapshot failed; Unable to upload dom to S3` |
| **What happened** | The page was captured, but the CLI could not upload it to SmartUI. |
| **What to do** | Check the network connection and proxy settings of the machine that runs the CLI, then run the command again. If it happens again, contact support. |

---

## Getting Additional Help

If you encounter issues not covered in this guide:

1. **Check Related Documentation**:
   - Review framework-specific documentation
   - Check [Project Settings](/support/docs/smartui-project-settings)
   - Review [Configuration Options](/support/docs/smartui-sdk-config-options)

2. **Search Existing Issues**:
   - Check [<BrandName /> Support](https://www.testmuai.com/support/docs/)
   - Review community forums
   - Search knowledge base

3. **Contact Support**:
   - Email: support@testmuai.com
   - [24/7 Chat Support](https://www.testmuai.com/support/docs/)
   - Include error messages, logs, and configuration details

4. **Provide Diagnostic Information**:
   - CLI version: `npx smartui --version`
   - Configuration file (redact sensitive data)
   - Error messages and logs
   - Steps to reproduce


## Additional Resources

- [Project Settings](/support/docs/smartui-project-settings)
- [Configuration Options](/support/docs/smartui-sdk-config-options)
- [Handling Dynamic Data](/support/docs/smartui-handle-dynamic-data)
- [Baseline Management](/support/docs/smartui-baseline-management)
- [Running Your First Project](/support/docs/smartui-running-your-first-project)
- [CLI Documentation](/support/docs/smartui-cli)
