# How Smart Caching Boosts Your Tests Execution Speed

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Smart Caching significantly reduces test execution times by optimizing resource utilization and minimizing redundant processes. This document provides a comprehensive technical overview of Smart Caching, detailing its architecture, functionalities, and benefits for software development teams.

**On-premise deployments**
The `cacheKey` and `cacheDirectories` keys are part of the standard YAML. Ask your admin how caching is set up on your deployment. See the [On-Premise User Guide](https://www.testmuai.com/support/docs/hyperexecute-on-premise-user-guide/#step-4-prepare-your-yaml).

## Architecture

Smart Caching operates on a distributed caching architecture, leveraging a network of caching nodes across TestMu AI's global infrastructure. This ensures low latency and high availability for test execution, regardless of user location.

The core functionalities of Smart Caching include:

### Dependency Doping

Caches frequently used libraries, frameworks, and test assets at caching nodes, eliminating the need for repeated downloads and reducing test execution times.

### Environment Enhancers

Pre-configures and stores ready-to-use testing environments based on test configurations, eliminating time-consuming environment setup for each test case.

## Functionalities
Key functionalities offered by Smart Caching:

- **Global Caching Network:** Leverage a geographically distributed network of caching nodes for optimal performance and low latency.

- **Intelligent Caching Strategy:** Smart algorithms identify and cache the most frequently used dependencies and environments for maximum efficiency.

- **Seamless Scalability:** The caching network automatically scales to accommodate growing test suites and concurrent test runs.

## Benefits

Implementing Smart Caching offers numerous benefits:

- **50%-80% Faster Test Execution:** Dramatically reduce test execution times, freeing up valuable developer resources.

- **Improved Resource Utilization:** Minimize resource consumption, leading to cost savings and infrastructure optimization.

- **Enhanced Developer Productivity:** Developers spend less time waiting for tests, focusing more on coding, innovation, and problem-solving.

- **Increased Scalability:** Handle large and complex test suites with ease due to the inherent scalability of the caching network.

## Additional Resources

- [Deliver Faster: How Smart Caching Turbocharges Your Testing Workflow](https://www.testmuai.com/blog/how-smart-caching-turbocharges-your-testing-workflow/)
