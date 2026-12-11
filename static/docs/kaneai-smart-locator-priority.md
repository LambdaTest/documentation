# Smart Locator Priority

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Smart Locator Priority lets your organization define the order in which KaneAI should prefer supported locator strategies while authoring test cases in KaneAI.

This is useful when your application is more stable with one locator type over another and you want that preference applied consistently at the organization level.

## What It Does

Smart Locator currently supports prioritizing these locator strategies:

1. **CSS selector**
2. **XPath**
3. **Full XPath**

The locator type placed at the top of the list is given higher priority than the locator types below it.

For example:

- If **CSS selector** is placed above **XPath**, KaneAI will prefer CSS selector first.
- If **XPath** is moved to the top, KaneAI will prefer XPath first.

## Why This Matters

Different applications behave better with different locator strategies.

You may want to adjust the default order if:

- your application generates more stable CSS selectors than XPath expressions
- your current pages rely more heavily on XPath-based resolution
- your team wants one consistent Smart Locator strategy across the organization

## Where to Find It

- [Open Smart Locator Priority in Organization Settings](https://www.testmuai.com/login/?redirectTo=https://accounts.lambdatest.com/org-settings/kane-ai/smart-locator-priority)

The following screen shows where the setting is located:

## How to Configure Smart Locator Priority

1. Open **Organization Settings** in TestMu AI.
2. Navigate to **Org Product Preferences**.
3. Expand the **Kane AI** section in the left navigation.
4. Open **Smart locator priority**.
5. Drag and drop the supported locator types into your preferred order.
6. Keep the most preferred locator strategy at the top of the list.

Once updated, the new order becomes the organization-level Smart Locator preference for any newly authored or edited test cases in KaneAI.

The change in priority will not reflect in already authored test cases and will only be updated when a test step is authored or re-authored in KaneAI playground.

## Best Practices

- Choose one order for your organization and avoid changing it too frequently.
- Validate the preferred strategy on a few representative KaneAI flows before standardizing it across teams.
- If locator behavior changes after a UI update in your product, review whether the current priority order is still appropriate.

## Limitations

- This setting currently supports only the locator strategies shown in the UI.
- The priority order controls which locator type is preferred first; it does not replace the need for stable page structure and reliable element identification.

## Related Docs

- [Failure Conditions](https://www.testmuai.com/support/docs/kaneai-failure-conditions/)
- [KaneAI Command Guide](https://www.testmuai.com/support/docs/kane-ai-command-guide/)
- [Custom Instructions in KaneAI Test Generation](https://www.testmuai.com/support/docs/generate-test-cases-with-ai/)
