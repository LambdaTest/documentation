# Network Configurations in App Live

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

App Testing.",
          "url": "https://www.testmuai.com/support/docs/network-configurations-in-real-devices/#step-1-access-app-testing"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Step 2: Select your device or browser",
          "text": "Choose a real Android or iOS device, upload your app (APK/IPA), or open a browser URL.",
          "url": "https://www.testmuai.com/support/docs/network-configurations-in-real-devices/#step-2-select-your-device-or-browser"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Step 3: Configure network log options",
          "text": "Run your app. In the network logs for your device, open the Configuration Options slider and select the options you want to apply for your current session.",
          "url": "https://www.testmuai.com/support/docs/network-configurations-in-real-devices/#step-3-configure-network-log-options"
        }
      ]
    }
  ]) }}
/>

# Network Logs and Configurations in real devices

Network logs record every network interaction during your test session, from API calls and page requests to server responses and load times. These logs are stored in HAR format, giving you a complete snapshot of **network performance** for each run. By reviewing this data, you can identify slow endpoints, troubleshoot failed requests, and validate that your app communicates with the right services, all without leaving your testing workflow.

On TestMu AI, you can enable **network configurations** to capture and analyze this traffic in real time on real devices. With flexible options such as content capture and domain-based filtering, you can focus on the most relevant network interactions while reducing noise from unrelated requests. This helps ensure faster debugging, clearer insights, and more efficient test runs.

**Plus Plan Feature**
This feature is available exclusively with the **Real Device Plus Live** Plan.

To unlock this feature, purchase or upgrade to the required [plan](https://www.testmuai.com/pricing/). If you need assistance, please contact your TestMu AI support representative, reach out to our **[24×7 Chat Support]**, or email us at **support@testmuai.com**.

## Use cases

- **Debug API calls** by viewing HTTP/S request and response data directly from real device sessions.
- **Verify backend integration** by checking if calls are made to the correct endpoints.
- **Filter noise** by including/excluding specific hosts.
- **Reproduce production issues** that depend on specific network conditions or API behaviors.

## Enabling Network Configuration

### Step 1: Access App Testing

Log into your TestMu AI dashboard and navigate to Real Devices > App Testing.

### Step 2: Select your device or browser

Choose a real Android or iOS device, upload your app (APK/IPA), or open a browser URL.

### Step 3: Configure network log options

Run your app. In the network logs for your device, open the **Configuration Options** slider and select the options you want to apply for your current session.

### Configuration Options

| Setting                     | Type                         | Default  | Description                                                                                                  |
|-----------------------------|------------------------------|----------|--------------------------------------------------------------------------------------------------------------|
| Capture Content              | Toggle                       | Enabled  | Captures the full response body of network requests in the DevTools Response tab. Disable if only headers or metadata are needed. |
| Include specific domains | Text input (comma-separated domains) | Empty    | Capture network requests only for the specified domains. |
| Exclude specific domains    | Text input (comma-separated domains) | Empty    | Exclude network requests to the specified domains. |

## Available configuration options

### **Include specific domains**:
 Use this to capture logs only for network requests to specified domains. Enable the toggle and add the domains separated by commas, as shown below.

### **Capture content**:
Use this option to capture or exclude response content. This is on by default. Turn it off if you do not need response bodies, as shown below.

### **Exclude specific domains**:
Use this to exclude certain domains from network logs. This works similarly to **Include specific domains**. If both options are enabled, **Exclude specific domains** takes precedence.

## Best practices & tips

- Exclude noisy domains to reduce clutter in your logs.
- Use the include list to focus on relevant domains.
- Avoid broad patterns that may capture excessive traffic.
- Save your settings for reuse in future sessions.

- Apps from the App Store or Play Store may not support network capture.
- Certificate-pinned apps may fail unless pinned hosts are excluded.
