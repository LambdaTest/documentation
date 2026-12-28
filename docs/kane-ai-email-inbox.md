---
id: kane-ai-email-inbox
title: Email Testing in KaneAI
hide_title: false
sidebar_label: Email Inbox
description: Give KaneAI tests their own email addresses, read the emails your app sends, and use codes, links, and text from them in later steps.
keywords:
  - testmu ai kaneai
  - kaneai email inbox
  - kaneai email testing
  - kaneai email otp
  - kaneai magic link
url: https://www.testmuai.com/support/docs/kane-ai-email-inbox/
site_name: TestMu AI
slug: kane-ai-email-inbox/
canonical: https://www.testmuai.com/support/docs/kane-ai-email-inbox/
---

<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/kane-ai-email-inbox/"
    },
    "headline": "Email Testing in KaneAI",
    "description": "Give KaneAI tests their own email addresses, read the emails your app sends, and use codes, links, and text from them in later steps.",
    "url": "https://www.testmuai.com/support/docs/kane-ai-email-inbox/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "KaneAI",
    "keywords": [
      "testmu ai kaneai",
      "kaneai email inbox",
      "kaneai email testing",
      "kaneai email otp",
      "kaneai magic link"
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
    "dateModified": "2026-12-25T12:00:00+05:30"
  }) }}
/>

Sign-up, login, password reset, and order flows often send an email that the test must read before it can continue. With an email inbox, a KaneAI test uses its own email address, waits for the email, and reads values from it, such as a verification code or a link. You do not need an external mailbox.

How you set up an email test depends on the authoring experience:

| | New Experience | Classic |
|---|---|---|
| **Email address** | Ask for a new email address in a step, and KaneAI sets up the inbox. | Create an inbox, and enter its address in a step. |
| **Values from the email** | Describe the values in a step. No template email is needed. | Pick the values once from a template email, then add a **Read email** step. |
| **Where to start** | [Test Emails in Plain Language](#test-emails-in-plain-language) | [Create an Inbox](#create-an-inbox) |

You can also use inboxes with picked variables in New Experience, for example when several tests read the same email.

:::note
- Email inboxes work in web, mobile browser, and mobile app tests.
- Inboxes belong to your organization. Everyone in it can use the same inboxes in their tests.
- If your app accepts only known email domains, allow the domain shown in the inbox address: `inbox.testmumail.com`, or `inbox-eu.testmumail.com` for accounts in the EU region.
:::

## Test Emails in Plain Language

In New Experience, write the whole flow as steps in the authoring session. You do not need to create an inbox or pick variables first.

1. **Enter an email address.** Ask for a new address where your app needs one:

   ```text
   Enter a new email address in the Email field
   ```

   KaneAI creates an inbox, or reuses one that it created earlier, and enters its address. Every run gets a new address.

2. **Make your app send the email.** For example, `Click Place order`.
3. **Get the values you need.** Say what to read from the email, and name the variables to save:

   ```text
   Get the order number and the Track order link from the order confirmation email and save them as order_number and track_link
   ```

4. **Use the values in later steps**, like any other variable:

   ```text
   Open {{track_link}} and check that the page shows {{order_number}}
   ```

<img loading="lazy" src={require('../assets/images/kane-ai/features/email-inbox/plain-language-email.png').default} alt="New Experience session that enters a new email address and gets values from the order confirmation email" className="doc_img"/>

:::tip
Get every value you need from an email in one step. Each email can be read only once, so a later step cannot open the same email again.
:::

To read from an inbox that you created yourself, name it in your steps. For example, enter `{{inbox.verify}}` in the email field, and then write `Get the code from the email sent to {{inbox.verify}} and save it as code`.

Inboxes that KaneAI creates also appear on the **Email Inbox** page, with the values that your tests saved from them.

## Create an Inbox

In Classic, create an inbox before you use it in a test. In New Experience, this is optional.

1. Open the [Variables page](https://www.testmuai.com/login/?redirectTo=https://kaneai.lambdatest.com/variables) and select **Email Inbox**. In [AI Test Factory](/support/docs/ai-test-factory-guide/), open **Library** and select **Email inbox**.
2. Click **Create New**.
3. Enter an **Inbox name**. Use 3 to 30 lowercase letters, digits, or underscores, starting with a letter. Tests refer to the inbox by this name, for example `{{inbox.verify}}`.
4. Choose an **Address type**, and click **Create Inbox**.

<img loading="lazy" src={require('../assets/images/kane-ai/features/email-inbox/create-inbox.png').default} alt="Create inbox dialog on the Email Inbox page with the inbox name and address type" className="doc_img"/>

| Address type | Address | Use it when | How long emails are kept |
|---|---|---|---|
| **Unique email per test run** | A new address for every run and every parallel browser, so each one reads only its own emails. | The flow can use a new email address each time, such as sign-up. | Deleted when the run ends. |
| **Fixed email** | The same address every run. | An existing test account always uses the same email address, such as login. | 7 days. |

Create one inbox for each kind of email your app sends, for example one for the verification code and another for the order confirmation.

You can also create an inbox without leaving the authoring session. Type `/`, select **Email**, and then select **Create an Inbox**. It opens the same setup as the **Email Inbox** page.

## Pick Variables From an Email

In Classic, an inbox needs one email from your app, called the template email, so that you can choose which values to save. In later runs, KaneAI finds the same values in each new email. In New Experience, you can skip this and describe the values in a step.

1. On the **Email Inbox** page, click **Pick Variables** next to the inbox.
2. Go to the step in your app that asks for an email address, and click **Next**.
3. Click **Copy Address**, enter the address in your app, and submit. The email appears as soon as it arrives.

<img loading="lazy" src={require('../assets/images/kane-ai/features/email-inbox/pick-variables-steps.png').default} alt="Pick Variables panel showing the inbox address to enter in your app" className="doc_img"/>

4. Click any text, link, or code in the email, enter a **Name** for the variable, and click **Add Variable**. You can also save the subject and the sender's address.
5. Click **Save Variables**.

<img loading="lazy" src={require('../assets/images/kane-ai/features/email-inbox/pick-values-from-email.png').default} alt="Verification code picked from the template email and added to Variables" className="doc_img"/>

### Describe a Value Instead of Clicking It

You can also pick variables in plain language. In **Describe a value to save**, type what you need and press **Enter**. For example, type `Save the Verify email link as verify_link`. KaneAI finds the value in the email and adds it to **Variables**. You can ask for more than one value at a time. Check the values it added, and then click **Save Variables**.

<img loading="lazy" src={require('../assets/images/kane-ai/features/email-inbox/describe-value.png').default} alt="Describe a value to save box with variables that KaneAI added from the email" className="doc_img"/>

### More Options

While you pick variables, you can also:

- **Save part of a value**: turn on **Use regex on value** and enter a pattern. For example, `\d{6}` keeps only a six-digit code.
- **Save a link as its text**: links are saved as their URL. In **Save as**, choose **Text** to save the link text instead.
- **Use a different email**: if the wrong email arrived, click **Reject and Wait Again**.

If no email arrives within 5 minutes, KaneAI stops waiting. Check that your app sent the email to that exact address, and click **Try Again**.

## Add a Read Email Step

A **Read email** step waits for the email and reads the variables that you picked for the inbox. It works in both Classic and New Experience.

1. In the authoring session, enter the inbox address in your app's email field:

   ```text
   Enter {{inbox.verify}} in the email field
   ```

2. Add the step that makes your app send the email, such as clicking **Send code**.
3. Type `/`, select **Email**, then **Read an Email**, and choose the inbox. You can also type the step yourself:

   ```text
   Read email {{inbox.verify}}
   ```

   The step waits up to 60 seconds for the email. When it arrives, the step shows the email and the values it read. Click **View** to open the email.

<img loading="lazy" src={require('../assets/images/kane-ai/features/email-inbox/read-email-step.png').default} alt="Read email step showing the received email and its inbox variables" className="doc_img"/>

4. Use the values in later steps. Type `{{` to find them:

   ```text
   Enter {{inbox.verify.code}} in the verification code field
   ```

A Read email step reads the newest unread email sent to the inbox address, whatever its sender or subject. Each email is read once. If your app sends two emails close together, such as a welcome email and a code, the step can read the wrong one. Where you can, have the test read each email before it triggers the next one.

If the inbox has no variables yet, KaneAI asks which values your tests should read from the email. Click **Pick Variables** to choose them, or **Continue Without Picking** to go on without saving any.

:::caution
Values read from an email, including verification codes, are shown as plain text on the test summary. Use test accounts, not real ones.
:::

## See the Email Step in Test Cases and Test Runs

After you save the test, open the test case. On the **Test Summary** tab, a **Read email** step shows:

- The inbox address and its type.
- The subject and sender of the email that the step read while you authored the test.
- **Inbox Variables**, with the values from that email. Use the full name, such as `{{inbox.verify.code}}`, in other steps.

The email itself does not open from this page. A plain language email step shows only its instruction.

<img loading="lazy" src={require('../assets/images/kane-ai/features/email-inbox/test-case-email-step.png').default} alt="Test Summary tab of a test case with a Read email step, the email it read, and its inbox variables" className="doc_img"/>

To check an email step after a run, open the test run, go to **Test Instances**, and open the test. In New Experience runs, each email step shows whether it passed and how long it took, including the time spent waiting for the email. Select the step to see your app at that point in the run. This page does not show the email or the values that the step read.

<img loading="lazy" src={require('../assets/images/kane-ai/features/email-inbox/test-run-email-step.png').default} alt="Test instance in a test run with the Read email step selected and the app shown beside it" className="doc_img"/>

## Update an Inbox When an Email Changes

If your app changes an email, a Read email step can fail because a saved value is no longer there. In the authoring session, the step lists the missing variables and gives you two options:

- **Replace Email Template**: use the new email from now on, and pick the missing variables again in it.
- **Reject Email**: keep the current template email, for example because the step read the wrong email.

An inbox that received a changed email shows **New version** on the **Email Inbox** page. Click **Review** to compare the new email with your saved variables. To replace the email at any time, open the actions menu of the inbox and select **Replace email**.

Variables that you do not pick again are deleted when you replace the template. Tests keep using the current template until you finish, and the change then applies to every test case that uses the inbox.

## Edit or Delete an Inbox

- **Edit variables**: open the actions menu of the inbox and select **Edit**. You can add, rename, or delete variables. If you rename or delete one, update the test steps that use it.
- **Delete an inbox**: select **Delete** in the same menu, and type `DELETE` to confirm. Its variables and emails are deleted too. Only the person who created the inbox or an organization admin can delete it.

Test cases that use a deleted inbox fail at their email steps until an inbox with the same name exists again.

## Troubleshooting

| Issue | What to do |
|---|---|
| The Read email step finds no email. | Check that an earlier step entered `{{inbox.<name>}}` in your app, and that your app sent the email within 60 seconds. Some apps and mail servers block unknown domains, so allow the inbox domain. |
| The step reads the wrong email. | The step reads the newest unread email. Check whether your app sends another email at the same time. |
| A value is missing from the email. | Your app may have changed the email. See [Update an Inbox When an Email Changes](#update-an-inbox-when-an-email-changes). |
| Your app says that the email address is already registered. | Use an inbox with a unique address for each test run. |
