# Getting started with TestMu AI-Tunnel

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

TestMu AI Tunnel connects your computer to the TestMu AI cloud over an encrypted connection, so cloud browsers and devices can open sites and apps that only run on your machine or inside your network, such as `http://localhost:3000`.

To start testing a local site:

1. [Download the tunnel binary](/support/docs/testing-locally-hosted-pages/#download-the-tunnel-binary) for your operating system.
2. Run it from a terminal with your username and access key: `LT --user {email} --key {access key} --tunnelName {name}`.
3. When you see **You can start testing now**, start a session and pick your tunnel.

Prefer an app to a terminal? [Underpass](/support/docs/underpass-tunnel-application/) starts the same tunnel from a desktop window. If your site is already public but locked to known IP addresses, you may not need a tunnel at all: see the [network whitelisting guide](/support/docs/network-whitelisting-and-tunnel-guide/).

## Getting Started
| Title | Description|
|-------|------------|
| [Testing Locally Hosted Pages](/support/docs/testing-locally-hosted-pages/) | Learn how to securely test websites hosted on your local machine using TestMu AI Tunnel. |
| [Local Testing for Linux](/support/docs/local-testing-linux/) | Setup instructions for running the tunnel on Linux-based systems. |
| [Local Testing for Windows](/support/docs/local-testing-windows/) | Step-by-step guide for setting up TestMu AI Tunnel on Windows OS.|
| [Local Testing for macOS](/support/docs/local-testing-macos/) | Step-by-step instructions for running the tunnel on macOS. |
| [Real-Time Locally Hosted Pages](/support/docs/real-time-locally-hosted-pages/) | Perform interactive, real-time testing of locally hosted sites.|
| [Testing Locally Hosted Apps for App Automation](/support/docs/testing-locally-hosted-apps/) | Use Tunnel to test private apps during mobile automation. |

## Configuration and Modifiers
| Title | Description|
|-------|------------|
| [Tunnel Modifiers](/support/docs/lambda-tunnel-modifiers/) | Detailed list of command-line arguments and modifiers to customize TestMu AI Tunnel behavior. |
| [Advanced Tunnel Features](/support/docs/advanced-tunnel-features/) | Explore advanced configurations and features available in TestMu AI Tunnel.|
| [Supported Environment Variables](/support/docs/environment-variables-supported-by-lambda-tunnel/) | Set up environment variables to manage TestMu AI Tunnel settings effectively.|

## GUI Application: Underpass
| Title | Description|
|-------|------------|
| [Underpass Tunnel Application](/support/docs/lambda-tunnel-modifiers/) | Use TestMu AI’s graphical tool to establish secure tunnels without CLI. |

## Integration and Automation
| Title | Description|
|-------|------------|
| [Tunnel with HyperExecute](/support/docs/hyperexecute-how-to-configure-tunnel/) | Steps to set up TestMu AI Tunnel in HyperExecute for advanced test executions.|
| [Tunnel with SmartUI SDK](/support/docs/smartui-sdk-tunnel/) | Best practices and configurations for integrating TestMu AI Tunnel with SmartUI SDK. |
| [Maven Tunnel Setup](/support/docs/maven-tunnel-for-locally-hosted-web-applications/) | Instructions to integrate TestMu AI Tunnel with Maven projects for Selenium testing. |
| [Tunnel with Azure Pipelines](/support/docs/integrate-testmu-extension-with-azure-pipelines/#localhost-testing-using--extension) | Learn how to configure TestMu AI Tunnel within Azure Pipelines for CI/CD workflows.|

## Docker Integration
| Title | Description|
|-------|------------|
| [Localhost Testing with Docker Tunnel](/support/docs/docker-tunnel/) | Guide to using TestMu AI Tunnel within Docker containers for local testing. |
| [Docker Tunnel Extension](/support/docs/docker-tunnel-extension/) | Instructions to set up and manage TestMu AI Tunnel using the Docker Tunnel Extension. |

## Advanced Features
| Title | Description|
|-------|------------|
| [Sharing TestMu AI Tunnel](/support/docs/sharing-lambda-tunnel/) | Share tunnel access securely with team members or systems.|
| [Load Balancing in Tunnel](/support/docs/load-balancing-in-lambda-tunnel/) | Distribute test load across multiple tunnels for reliability. |
| [Charles Proxy Setup](/support/docs/charles-proxy/) | Use Charles Proxy with Tunnel for debugging network traffic. |
| [Dedicated Proxy for IP Whitelisting](/support/docs/dedicated-proxy/) | Use a fixed IP proxy to simplify firewall rules and whitelisting.|

## Troubleshooting
| Title | Description|
|-------|------------|
| [Troubleshooting Tunnel](/support/docs/troubleshooting-lambda-tunnel/) | Comprehensive guide to diagnosing and resolving common issues with TestMu AI Tunnel.|
| [Open File Limit Configuration](/support/docs/how-to-set-the-open-file-limit-while-using-tunnel/) | Instructions to configure system limits for optimal Tunnel performance. |
