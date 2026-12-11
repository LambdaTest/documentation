# Android Accessibility Checklist

> For the full site index for AI agents, see [llms.txt](https://www.testmuai.com/support/docs/llms.txt).

Use this page to see **which rules App Scanner / automation can report** (with links to rule-level guidance) and a **manual test checklist** for areas best validated by people. For remediation detail, use the [Android Rule Repository](https://www.testmuai.com/support/docs/accessibility-android-rule-repository/).

**Other platforms:** [Web checklist](https://www.testmuai.com/support/docs/accessibility-web-what-we-cover/) · [iOS checklist](https://www.testmuai.com/support/docs/accessibility-ios-what-we-cover/)

## Supported (rules in this product)

| Rule | WCAG (maps) | Doc |
|------|-------------|-----|
| Interactive Role Undefined | 4.1.2 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-interactive-role-undefined/) |
| Missing Image Alt | 1.1.1 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-missing-image-alt/) |
| Missing View Accessibility | 4.1.2 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-missing-view-accessibility/) |
| Unlabeled Checkbox Element | 4.1.2 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-unlabeled-checkbox-element/) |
| Insufficient Color Ratio | 1.4.3 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-insufficient-color-ratio/) |
| Missing Field Label | 3.3.2 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-missing-field-label/) |
| Non-accessible Interaction | 4.1.2 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-non-accessible-interaction/) |
| Missing Screen Title | 2.4.2 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-missing-screen-title/) |
| Unlabeled Toggle Control | 4.1.2 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-unlabeled-toggle-control/) |
| Mismatched Label Text *(Beta)* | 2.5.3 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-mismatched-label-text/) |
| Missing Input Value | 4.1.2 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-missing-input-value/) |
| Inaccessible Text Focus | 4.1.2 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-inaccessible-text-focus/) |
| Misplaced Field Label *(Beta)* | 2.5.3 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-misplaced-field-label/) |
| Nested Control Issues | 4.1.2 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-nested-control-issues/) |
| Unnamed Nested Element | 4.1.2 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-unnamed-nested-element/) |
| Fixed Orientation Lock | 1.3.4 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-fixed-orientation-lock/) |
| Undersized Touch Target | 2.5.5 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-undersized-touch-target/) |
| Insufficient Target Spacing | 2.5.5 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-insufficient-target-spacing/) |
| Duplicate Accessibility Label | 4.1.2 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-duplicate-accessibility-label/) |
| Button Element Capitalisation Check | 3.1.6 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-button-capitalization-check/) |
| Emoji or Symbol Used in Accessibility Label | Best Practice | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-emoji-symbol-label/) |
| Redundant State Keyword in Accessibility Label | 4.1.2 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-redundant-state-label/) |
| Redundant Role Keyword in Accessibility Label | 4.1.2 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-redundant-role-label/) |
| Non-Descriptive Link Text | 2.4.4 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-non-descriptive-link-text/) |
| Traversal Order Does Not Match Visual Layout *(Beta)* | 2.4.3 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-traversal-order-mismatch/) |
| Dynamic Type Support | 1.4.4 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-dynamic-type-support/) |
| Non-Responsive Container Clips Text | 1.4.10 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-non-responsive-container/) |
| Unique Option Names | 4.1.2 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-unique-option-names/) |
| Invalid Range Values | 4.1.2 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-invalid-range-values/) |
| Images with Text | 1.1.1 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-images-with-text/) |
| Meaningful Sequence | 1.3.2 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-meaningful-sequence/) |
| Non-Focusable Interactive Element | 2.1.1 | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-non-focusable-interactive-element/) |
| Minimum Text Size | Best Practice | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-minimum-text-size/) |
| Text Spacing | Best Practice | [Rule →](https://www.testmuai.com/support/docs/accessibility-android-rule-text-spacing/) |

## Manual test checklist

Reserve time for **TalkBack**, **Switch Access**, **font scaling**, and **real devices** even when automated rules pass. Use [Understanding WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/) and Google's Material Design accessibility guidance with this checklist.

| Area | Manual verification focus |
|------|---------------------------|
| **1.2.x Time-based media** | In-app media (captions, descriptions), validate with representative assets. |
| **1.3.2–1.3.3 · 1.4.x beyond contrast** | Sequence, sensory-only instructions, resize/reflow/hover content: interactive and visual review. |
| **2.x keyboard / focus / timing (full)** | Full flows with TalkBack; session and motion behavior, validate beyond rule snapshots. |
| **3.x language, errors, help** | Error suggestions, legal safeguards: product and compliance review. |
| **AAA criteria** | Optional stretch goals, plan when AAA is explicitly in scope. |

## Related docs

- [Android Rule Repository](https://www.testmuai.com/support/docs/accessibility-android-rule-repository/)
- [Accessibility Issue Remediation Guide](https://www.testmuai.com/support/docs/accessibility-issue-remediation-guide/)
