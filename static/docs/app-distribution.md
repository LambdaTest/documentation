# App Distribution on Real Devices

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

TestMu AI **App Distribution** lets your team upload Android and iOS app builds from a CI/CD pipeline or the dashboard, organize them by package, and distribute them to internal QA and external beta testers through secure, authenticated download links. Every new build can auto-notify the right testers, and any build can be launched on a real device in one click.

App Distribution lives in the sidebar under **Real Device → App Management and Distribution** and includes two sections:

| Section | Purpose |
| --- | --- |
| **App Manager** | Upload, organize, and manage your apps and builds. |
| **Beta Testers** | Manage individual testers and tester teams used for distribution. |

**Currently in BETA**

App Distribution is currently in **Beta** and only supports builds signed with an **Enterprise certificate**. We're actively working on expanding the features and gradually rolling it out. If you have any queries, please reach out to our support team.

## Before You Begin

- A TestMu AI account with **App Distribution enabled** for your organization.
- An Android (`.apk` / `.aab`) or iOS (`.ipa`) build, no larger than **1 GB**.
- For CI/CD uploads, your TestMu AI **username** and **access key** ([find them on your dashboard](https://www.testmuai.com/login/?redirectTo=https://accounts.lambdatest.com/security)).

## Manage Beta Testers

Before distributing builds, set up the people who'll receive them. This is a one-time setup at the organization level, done from the **Beta Testers** section in the sidebar.

For the full walkthrough of adding individual testers and creating tester teams, see the [Beta Testers Management](/support/docs/beta-testers-management/) guide.

At a glance:

- **Beta Testers** are individuals you invite by email.
- **Beta Teams** are groups of testers. Assign a team to an app's sharing list and all current (and future) members of that team get access automatically.

## Upload Builds

You can add builds to App Distribution either from the dashboard or directly from your CI/CD pipeline.

### From the Dashboard

**Step 1:** Open **App Manager** from the sidebar.

**Step 2:** Drag and drop your build file into the upload zone, or click **Click to upload** to browse.

**Supported formats**

| Platform | Supported format |
| --- | --- |
| Android | `.apk`, `.aab` |
| iOS | `.ipa` |

**Maximum size per build:** 1 GB

### From Your CI/CD Pipeline

Builds produced by Azure DevOps, GitHub Actions, Jenkins, Bitrise, CircleCI, or any other pipeline can be uploaded to App Distribution using the same Upload App API used by App Manager. See [App Testing APIs](/support/docs/app-testing-apis/) for the request format.

Each upload can also carry optional **build tags** — a **Folder**, **Branch**, **Commit**, a **CI build URL**, and one or more **custom** key-values — so every build is easy to identify later. See [Build Tags](#build-tags).

### How Builds Are Organized

App Distribution auto-detects each build's app from the **package name** (Android) or **bundle ID** (iOS) and groups every version of that app together. You don't need to create apps manually.

| Upload | Result |
| --- | --- |
| New package name / bundle ID | A new app entry is created. |
| Same package + new version | A new build is added under the existing app. |
| Same package + same version | The previous build is **overwritten**. |

### Build Tags

Each build can carry tags that record where it came from. These are set on the **Upload App API** at upload time (for example, from your CI/CD pipeline) — the dashboard **displays** tags but can't set them (the drag-and-drop upload has no tag fields):

| Tag | Example |
| --- | --- |
| **Folder** | `Internal`, `Debug` |
| **Branch** | `release/v2` |
| **Commit** | `a1b2c3d` |
| **CI build URL** | a link to the build in Jenkins or your CI tool |
| **Custom** | any key-value you choose (display only) |

Tags appear as **chips** on each build row and in a **Source** section in the build's details. You can filter the build list by **Folder** or **Branch**, and filter apps on the App Manager listing by **Bundle ID**.

**Tag limits**

- Up to **20 tags** per build.
- Custom key ≤ 64 characters, value ≤ 255 characters; keys are case-insensitive and must be plain ASCII.
- `folder`, `branch`, `commit`, and `ci_url` are reserved — a custom key can't reuse them.
- `ci_url` must be a valid `http(s)` URL.

## Distribution Page and Sharing

Every app has a **Distribution Page** (a hosted landing page testers visit to download builds) and a **Sharing** configuration (who can access it and who gets notified). Both are configured from the App View tabs.

### Distribution Page Settings

Open any app and go to the **Distribution Page** tab. Here you can

- **Enable or disable** the landing page. When disabled, visitors see a "Landing page closed" message instead of a download.
- **Customize the URL slug**, your landing page lives at a friendly URL such as `https://app-management.lambdatest.com/app-dist/app/android-qa`.
- **Choose the default build** to serve:
  - **Latest build** - always serve the most recent upload.
  - **Specific version** - pin the page to a particular build (useful for release candidates).
- **Show all builds** - controls what the page lists. When **on** (default), testers see every version. When **off**, the page shows only the default build and hides previous versions — they are not listed or downloadable from it. To turn this off, choose a **specific** default build above; the page can't hide previous versions while it serves the latest.
- **Set access control**:
  - **Public** - anyone with the link can download.
  - **Authenticated** - only testers in the app's sharing list can download from the link received in their email.

Every distribution page also shows a **QR code**. Testers scan it with their phone to open the page and tap **Download** — no need to type or copy a URL.

### Sharing Settings

Open any app and go to the **Sharing** tab. Here you can:

- **Toggle Auto-Notify** - when ON, every new build upload automatically emails the configured testers.
- **Set the notification scope**:
  - **Invited testers only** - notify just the teams and members on this app's sharing list.
  - **All testers in the organization** - notify every beta tester in your org.
- **Invite beta testers** - search and add **teams** or **individual members** to the sharing list. Testers added here can download authenticated builds and receive notifications.

### Notification Emails

When Auto-Notify is ON and a new build is uploaded, configured testers receive an email with a link to the Distribution Page.

You can also send notifications manually:

1. Open the build row in App Manager.
2. Click the **Share** icon.
3. Click **Notify Testers**.

### Share a Specific Build

Sometimes you want to hand a tester one exact build — a release candidate or a hotfix — instead of the whole distribution page. The **Distribute** action gives every build its own page and link.

**Step 1:** In **App Manager**, open the build's actions menu (the **⋯** icon on its row) and click **Distribute**.

**Step 2:** The build's own distribution page opens in a new tab at a per-build URL of the form `https://app-management.lambdatest.com/app-dist/app//build/`.

This page shows only that build — its version, build number, release notes, a **QR code** to scan, and a **Download** button — with no "Previous Versions" list. Share the link or the QR code, and the tester always lands on exactly the build you picked.

**Distribute** is available only when the app's **Distribution Page** is enabled (see [Distribution Page Settings](#distribution-page-settings)). When the page is turned off, the action is disabled and shows the reason "Distribution not enabled".

**Build numbers**

Version labels across App Distribution include the **build number** — for example `1.5.4 (7)`, where `7` is the build number. This lets testers and QA tell two uploads of the same version apart, both on the dashboard and on the distribution page.

## Test on Real Devices

Any build in App Distribution can be launched on a TestMu AI real device in one click.

**Step 1:** From an app's **Builds** tab, locate the build you want to test.

**Step 2:** Click the **Run** icon on the build row. The device selection modal opens with the build pre-loaded.

**Step 3:** Select an Android or iOS real device and start your session. The build is installed automatically and ready to test.
