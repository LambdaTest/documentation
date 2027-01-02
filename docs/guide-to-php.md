---
id: guide-to-php
title: Running PHP Tests on Online Selenium Grid | TestMu AI
hide_title: true
sidebar_label: Quick Guide To Run PHP
description: Guide to running PHP and Selenium test scripts on TestMu AI Selenium automation grid online. Automated cross browser testing online using Selenium and PHP on 3000+ browsers on cloud
keywords:
  - TestMu AI automation using php
  - php and Selenium automation
  - php documentation TestMu AI
image: /assets/images/og-images/selenium-testing-og.png
url: https://www.testmuai.com/support/docs/quick-guide-to-run-php-tests-on-testmu-selenium-grid/
site_name: TestMu AI
slug: quick-guide-to-run-php-tests-on-testmu-selenium-grid/
canonical: https://www.testmuai.com/support/docs/quick-guide-to-run-php-tests-on-testmu-selenium-grid/
---
import BrandName, { BRAND_URL } from '@site/src/component/BrandName';
import VerifiedTag from '@site/src/component/verifiedTag';

# Quick Guide To Run PHP Tests on <BrandName /> Selenium Grid
***


<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/quick-guide-to-run-php-tests-on-testmu-selenium-grid/"
    },
    "headline": "Running PHP Tests on Online Selenium Grid",
    "description": "Guide to running PHP and Selenium test scripts on TestMu AI Selenium automation grid online. Automated cross browser testing online using Selenium and PHP on 3000+ browsers on cloud",
    "url": "https://www.testmuai.com/support/docs/quick-guide-to-run-php-tests-on-testmu-selenium-grid/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "Documentation",
    "keywords": [
      "TestMu AI automation using php",
      "php and Selenium automation",
      "php documentation TestMu AI"
    ],
    "proficiencyLevel": "Beginner",
    "dependencies": "First step is to install the latest PHP build. Latest MacOS systems come with PHP pre-installed, however for windows users and linux users, you can download PHP from here.; Next step is to install Composer. Open up terminal and navigate to the folder that have PHP installed. Run the following command.; If you are using XAMPP or MAMP, you may have to open up PHP shell by pressing the button shown in picture below:.",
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
        "text": "php -r \"copy('https://getcomposer.org/installer', 'composer-setup.php');\"\nphp -r \"if (hash_file('sha384', 'composer-setup.php') === trim(file_get_contents('https://composer.github.io/installer.sig'))) { echo 'Installer verified'; } else { echo 'Installer corrupt'; unlink('composer-setup.php'); } echo PHP_EOL;\"\nphp composer-setup.php\nphp -r \"unlink('composer-setup.php');\""
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "For that, first create a composer.json file in your directory and add the following JSON code",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "{\n  \"require\": {\n    \"phpunit/phpunit-selenium\": \"*\",\n    \"php-webdriver/webdriver\": \"^1.15\"\n  } \n}"
      },
      {
        "@type": "SoftwareSourceCode",
        "name": "PHP Sample Test",
        "codeSampleType": "code snippet",
        "programmingLanguage": "JavaScript",
        "text": "<?php\n\n\nrequire_once('vendor/autoload.php');\n\nuse Facebook\\WebDriver\\Remote\\RemoteWebDriver;\nuse Facebook\\WebDriver\\WebDriverBy;\nuse PHPUnit\\Framework\\Assert;\n\n\n/*\n    LambdaTest selenium automation sample example\n    Configuration\n    ----------\n    username: Username can be found at automation dashboard\n    accessToken:  AccessToken can be generated from automation dashboard or profile section\n \n    Result\n    -------\n    Execute PHP Automation Tests on LambdaTest Distributed Selenium Grid \n*/\n\n # username: Username can be found at automation dashboard\t\t\n    $LT_USERNAME = getenv(\"LT_USERNAME\");\n    \n    # accessKey:  AccessKey can be generated from automation dashboard or profile section\n    $LT_ACCESS_KEY = getenv(\"LT_ACCESS_KEY\");\n\n    $host= \"https://\". $LT_USERNAME .\":\" . $LT_ACCESS_KEY .\"@hub.lambdatest.com/wd/hub\";\n\n    $result=\"passed\";\n\n     $capabilities = array(\n\t\t\"build\" => \"Sample PHP Build\",\n\t\t\"name\" => \"Sample PHP Test\",\n\t\t\"platform\" => \"Windows 10\",\n\t\t\"browserName\" => \"Chrome\",\n\t\t\"version\" => \"142.0\"\n     );\n     \n      try{\n           $driver = RemoteWebDriver::create($host, $capabilities);\n        \n        $driver->get(\"https://www.google.com/ncr\");\n      \n        $element = $driver->findElement(WebDriverBy::name(\"q\"));\n\n          if($element) \n        {\n        $element->sendKeys(\"LambdaTest\");\n        $element->submit();\n        Assert::assertEquals($driver->getTitle(),'LambdaTest - Google Search');\n        }\n        } catch(Exception $e) {\n            $result=\"failed\";\n            print  \"Test failed with reason \".$e->getMessage();\n        }\n        finally{\n            // finally quit the driver\n            $driver->executeScript(\"lambda-status=\".($result == \"passed\" ? \"passed\":\"failed\"));\n            $driver->quit();\n    }\n\n?>"
      }
    ],
    "dateModified": "2026-09-09T19:13:32+05:30"
  }) }}
/>

<BrandName />'s cloud-based Selenium grid can be leveraged to run your automation test scripts on 3000+ different browser and operating system environments. It’s a scalable, reliable, and secure online [Selenium grid](https://www.testmuai.com/selenium-automation/) infrastructure that not only helps you in increasing test coverage, but also cut down execution of your test automation builds by significant margin. This post will help you get started with running your PHP based Selenium automation scripts on <BrandName /> Selenium grid.

## Prerequisites
***

Running PHP scripts require your local system to have both PHP and Composer. Here’s how you can setup your PHP environment for running Selenium scripts.

- First step is to install the latest PHP build. macOS has not included PHP since version 12 (Monterey). For all systems, see the [PHP installation guide](https://www.php.net/manual/en/install.php).

- Next step is to install Composer. Open up terminal and navigate to the folder that have PHP installed. Run the following command.

<VerifiedTag value="Verified" />

```bash
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php -r "if (hash_file('sha384', 'composer-setup.php') === trim(file_get_contents('https://composer.github.io/installer.sig'))) { echo 'Installer verified'; } else { echo 'Installer corrupt'; unlink('composer-setup.php'); } echo PHP_EOL;"
php composer-setup.php
php -r "unlink('composer-setup.php');"
```
- If you are using XAMPP or MAMP, you may have to open up PHP shell by pressing the button shown in picture below:

<img loading="lazy" src={require('../assets/images/guide-to-php/guide-to-php-1.webp').default} alt="Xampp control pannelto start selenium php tests" width="682" height="440" className="doc_img"/>

Once you have composer installed, you can leverage Composer to download and install Selenium dependencies. For that, first create a composer.json file in your directory and add the following JSON code:

<VerifiedTag value="Verified" />

```json
{
  "require": {
    "phpunit/phpunit-selenium": "*",
    "php-webdriver/webdriver": "^1.15"
  } 
}
```
## Installing Selenium Dependencies For PHP
***

Now all you would have to do is to run composer to install Selenium. You can do that by running following command in your terminal:

    composer install

If you are using XAMPP or MAMP you may have to be a little more specific.

    php composer.phar install

## Sample PHP & Selenium Test To Get You started
***

Once you have installed and setup PHP and Selenium, you are now ready to run PHP automation scripts on <BrandName /> Selenium Grid. Checkout the simple sample code below. This is a simple PHP and Selenium automation script that opens up google.com, searches <BrandName /> and checks the title of the resultant google search page. You can also fork it from our [PHP GitHub repository](https://github.com/LambdaTest/php-selenium-sample).

### PHP Sample Test
***

<VerifiedTag value="Verified" />

```php
<?php


require_once('vendor/autoload.php');

use Facebook\WebDriver\Remote\RemoteWebDriver;
use Facebook\WebDriver\WebDriverBy;
use PHPUnit\Framework\Assert;


/*
    LambdaTest selenium automation sample example
    Configuration
    ----------
    username: Username can be found at automation dashboard
    accessToken:  AccessToken can be generated from automation dashboard or profile section
 
    Result
    -------
    Execute PHP Automation Tests on LambdaTest Distributed Selenium Grid 
*/

 # username: Username can be found at automation dashboard		
    $LT_USERNAME = getenv("LT_USERNAME");
    
    # accessKey:  AccessKey can be generated from automation dashboard or profile section
    $LT_ACCESS_KEY = getenv("LT_ACCESS_KEY");

    $host= "https://". $LT_USERNAME .":" . $LT_ACCESS_KEY ."@hub.lambdatest.com/wd/hub";

    $result="passed";

     $capabilities = array(
		"build" => "Sample PHP Build",
		"name" => "Sample PHP Test",
		"platform" => "Windows 10",
		"browserName" => "Chrome",
		"version" => "142.0"
     );
     
      try{
           $driver = RemoteWebDriver::create($host, $capabilities);
        
        $driver->get("https://www.google.com/ncr");
      
        $element = $driver->findElement(WebDriverBy::name("q"));

          if($element) 
        {
        $element->sendKeys("LambdaTest");
        $element->submit();
        Assert::assertEquals($driver->getTitle(),'LambdaTest - Google Search');
        }
        } catch(Exception $e) {
            $result="failed";
            print  "Test failed with reason ".$e->getMessage();
        }
        finally{
            // finally quit the driver
            $driver->executeScript("lambda-status=".($result == "passed" ? "passed":"failed"));
            $driver->quit();
    }

?>
```

You can execute the test from your terminal through this command.

    php Lambdatest.php

Do note the use of remote webdriver here. We have passed browser environment configurations through capabilities class. You can set your environment details as you wish.

To setup your own environment for the test you can leverage our Capability Generator tool.

<center><a href="https://www.testmuai.com/capabilities-generator/"><button name="button"><BrandName /> Capability Generator Tool</button></a></center>

> **Tear Down**: The tear down method helps <BrandName /> platform understand when the execution of a test is finished. It’s important to tear down each test or else it will give timeout errors

