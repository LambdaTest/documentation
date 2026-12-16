---
id: smartui-storybook-globals
title: Capture Storybook Themes and Globals with SmartUI
sidebar_label: Capture Themes and Globals
description: Learn how to capture Storybook stories in your own themes with the SmartUI Storybook CLI globals key, capture several themes and background colors in one build, and name the screenshots so each theme keeps its own baseline.
keywords:
  - SmartUI Storybook
  - SmartUI Storybook globals
  - Storybook themes visual testing
  - Storybook dark mode screenshots
  - Storybook backgrounds
  - Visual regression testing
  - TestMu AI SmartUI
slug: smartui-storybook-globals/
url: https://www.testmuai.com/support/docs/smartui-storybook-globals/
site_name: TestMu AI
canonical: https://www.testmuai.com/support/docs/smartui-storybook-globals/
---

import BrandName, { BRAND_URL } from '@site/src/component/BrandName';


<script type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org",
    "@type": [
      "Article",
      "TechArticle"
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.testmuai.com/support/docs/smartui-storybook-globals/"
    },
    "headline": "Capture Storybook Themes and Globals with SmartUI",
    "description": "Learn how to capture Storybook stories in your own themes with the SmartUI Storybook CLI globals key, capture several themes and background colors in one build, and name the screenshots so each theme keeps its own baseline.",
    "url": "https://www.testmuai.com/support/docs/smartui-storybook-globals/",
    "image": {
      "@type": "ImageObject",
      "url": "https://www.testmuai.com/support/assets/images/og-images/testmuai-documentation-og.webp",
      "width": 1200,
      "height": 630
    },
    "inLanguage": "en",
    "articleSection": "SmartUI",
    "keywords": [
      "SmartUI Storybook",
      "SmartUI Storybook globals",
      "Storybook themes visual testing"
    ],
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
    "dateModified": "2026-12-16T12:00:00+05:30"
  }) }}
/>

# Capture Storybook Themes and Globals with SmartUI

Many design systems host one Storybook that switches between themes, brands, locales or background colors through Storybook globals. From version `1.5.0` of `@lambdatest/smartui-storybook`, the `globals` key in your SmartUI config sets those globals for every story, so you can capture your stories in the theme you choose, or in several themes in the same build.

If you have not set up SmartUI Storybook yet, start with [Storybook Integration](/support/docs/smart-ui-storybook/).

## How it works

SmartUI opens every story at its own URL, `iframe.html?globals=<name>:<value>;<name>.<key>:<value>&args=&id=<story>&viewMode=story`, the same way Storybook's toolbar shares a story with a theme selected. An object value such as `backgrounds` is sent as `backgrounds.value:dark`, and a boolean as `!true` or `!false`. Anything your Storybook reads from `context.globals` can be set this way: a theme switcher in `globalTypes`, `@storybook/addon-themes`, the built-in backgrounds, a locale or a density setting.

- `"globals": { ... }` (an object) applies one set of globals to every story. Each story is captured once, and its screenshot name does not change.
- `"globals": [ ... ]` (a list) captures every story once for each entry in the list. Each entry gets its own screenshot name, so every theme is compared with the baseline of the same theme.

## Prerequisites

- `@lambdatest/smartui-storybook` version `1.5.0` or later. Run `smartui --version` to check.
- The globals are defined in your Storybook, usually in `.storybook/preview.js`, and change how stories look. SmartUI does not check that your Storybook knows a global or a value: see [Troubleshooting](#troubleshooting).
- A static Storybook build or a Storybook URL. Both are supported.

## Set one set of globals

Use an object to capture every story in one theme:

```json title=".smartui.json"
{
  "storybook": {
    "browsers": ["chrome", "firefox"],
    "viewports": [[1280]],
    "globals": { "theme": "dark", "locale": "fr" }
  }
}
```

The screenshot names stay the same as without `globals`. Changing the theme of an existing project therefore shows every story as changed in the next build, because it is compared with the baseline of the previous theme.

## Capture several themes in one build

Use a list to capture every story in several themes. Each entry is one capture of every story:

```json title=".smartui.json"
{
  "storybook": {
    "browsers": ["chrome"],
    "viewports": [[1280]],
    "globals": [
      {},
      { "suffix": " [dark]", "theme": "dark" },
      { "suffix": " [sepia]", "theme": "sepia" }
    ]
  }
}
```

This build has three screenshots per story, browser and viewport:

| Entry | Screenshot name |
|---|---|
| `{}` | `Components/Button: Primary` |
| `{ "suffix": " [dark]", "theme": "dark" }` | `Components/Button: Primary [dark]` |
| `{ "suffix": " [sepia]", "theme": "sepia" }` | `Components/Button: Primary [sepia]` |

How an entry is read:

- `{}` is the capture without globals. Its screenshots keep the plain story names, so they match the baselines you had before adding the list.
- `prefix` and `suffix` name the screenshots: the name is `prefix` + story name + `suffix`. Every other key is a Storybook global.
- An entry with globals and neither `prefix` nor `suffix` gets a suffix made from its globals, for example ` [theme=dark]` or ` [theme=dark, backgrounds.value=navy]`.
- An entry whose globals send nothing, such as `{ "backgrounds": {} }`, gets no generated suffix and keeps the plain story names. It is captured without globals, and with no background sent. Next to a `{}` entry it is refused, because both give the same names.
- `"suffix": ""` keeps the plain story names for that entry, for example when your project's baselines were captured in that theme.
- Nothing is combined for you: to capture `dark` in both `en` and `fr`, list two entries.

### Capture a theme on a different background color

Storybook's built-in backgrounds set the page color behind a story. A `backgrounds` global in an entry picks one of your background options, so a theme and a background color can be combined:

```js title=".storybook/preview.js"
const preview = {
  parameters: {
    backgrounds: {
      options: {
        light: { name: "Light", value: "#F8F8F8" },
        dark: { name: "Dark", value: "#333" },
        navy: { name: "Navy", value: "#0B1E3F" },
        cream: { name: "Cream", value: "#FFF8E7" },
      },
    },
  },
};

export default preview;
```

```json title=".smartui.json"
{
  "storybook": {
    "browsers": ["chrome"],
    "viewports": [[1280]],
    "globals": [
      {},
      { "suffix": " [dark on light]", "theme": "dark", "backgrounds": { "value": "light" } },
      { "suffix": " [sepia on navy]", "theme": "sepia", "backgrounds": { "value": "navy" } }
    ]
  }
}
```

The value is the **key** of a background option (`navy`), not a color: a value such as `#0B1E3F` is not accepted, see [Allowed names and values](#allowed-names-and-values). This uses the `options` format of Storybook 9 and later. Keep the `light` and `dark` keys with Storybook's default colors if your existing baselines were captured with them.

## Allowed names and values

Globals are sent in the story URL, so they follow the characters Storybook accepts there. The CLI checks the config before it uploads anything, and stops with exit code `1` on an invalid one.

| Part | Allowed |
|---|---|
| Global name | Letters, digits, `_` and `-`, up to 64 characters |
| Text value | Letters, digits, spaces, `_` and `-`, 1 to 200 characters. Dots, `#`, `/` and `:` are not allowed |
| Number and boolean values | Any finite number, `true` or `false` |
| Object value | One level of names and values, for example `"backgrounds": { "value": "dark", "grid": false }` |
| Globals per object or entry | Up to 20 |
| Entries in a list | Up to 10 |
| `prefix` and `suffix` | Up to 60 characters: letters, digits, spaces and `[ ] ( ) _ - = , . + : # @` |
| Screenshot name | Up to 255 characters, `prefix` and `suffix` included. In a list, a story whose name for an entry would be longer is skipped for that entry and gets no screenshot |

`prefix` and `suffix` are reserved in a list entry. To set a Storybook global with one of these names, use the object form.

## Backgrounds, backgroundTheme and useGlobals

`backgroundTheme` and `useGlobals` are older keys that set Storybook's background. Each entry gets its background as follows:

| Config | Background of the captured page |
|---|---|
| Neither `backgroundTheme` nor `useGlobals` | An entry with globals: no background is sent, so your theme paints its own page. The `{}` entry, or a config without `globals`: Storybook's `light` background, as before. |
| `"backgroundTheme": "light"` or `"dark"` | That background for every entry, unless the entry sets its own `backgrounds` |
| `"useGlobals": true` | The `light` background for every entry, unless the entry sets its own `backgrounds`. This also applies when `backgroundTheme` is `"dark"` |

For themes that paint their own page, such as a dark theme, leave out `backgroundTheme` and `useGlobals`, and set a `backgrounds` global in the entries where you want a background color.

## Baselines

Every screenshot is matched with the baseline of the same name, browser and viewport, so each theme is compared only with the same theme:

- **Adding an entry** adds new screenshots. They have no baseline yet and are shown as new.
- **Removing an entry** stops capturing that theme. Its baselines stay in the project.
- **Changing a `prefix` or `suffix`** gives the screenshots new names. They start a new baseline, and the screenshots under the old names are no longer compared.
- **Changing the globals of an entry** while keeping its name compares the new look with the old baseline, so those screenshots show as changed.
- **Adding `globals` to an existing project:** with neither `backgroundTheme` nor `useGlobals`, an object `globals`, or a list entry that sets globals and keeps the plain names (`"suffix": ""`), is captured without Storybook's `light` background. The page then shows your theme's own background, so those screenshots can differ from baselines captured before. The `{}` entry of a list keeps the `light` background.

## Use with other Storybook options

- **[Include and exclude](/support/docs/smartui-storybook-include-exclude/)** choose the stories. Every selected story is captured once per entry.
- **Custom viewports** are captured once per entry too.
- **Storybook URL:** globals work the same way with a Storybook URL and a tunnel as with a static build.
- **[Capture Only Changed Stories](/support/docs/smartui-storybook-only-changed/):** an affected story is captured once per entry, and the screenshots of the other stories are copied from the baseline for every entry.
- **[CI Gating and Exit Codes](/support/docs/smartui-storybook-ci-gating/):** a change in any theme counts, for example for `--fail-on changes`.

## Review one theme in SmartUI

In the build, each theme is a separate screenshot with its own name. To review one theme, type its suffix, for example `[sepia]`, in **Search Screenshots**. The `{}` entry has no suffix, so in a new project you may prefer to name it as well, for example `{ "suffix": " [light]" }`. In an existing project, renaming it starts new baselines.

## Troubleshooting

| Message or symptom | What it means | What to do |
|---|---|---|
| `Invalid config, invalid globals name "my theme"; use letters, digits, "_" or "-"` | A global name has a space or another character that cannot be sent in the story URL. | Rename the global in your Storybook and in the config. |
| `Invalid config, invalid globals value for "theme"; use text of letters, digits, spaces, "_" or "-" (max 200 characters), a number, a boolean, or an object of those` | A value has a character such as `.` or `#`, or is nested more than one level. | Use a key instead, for example a background option name instead of a color. |
| `Invalid config, globals must be an object or a list of entries ...` | `globals` is a string or a number. | Use an object or a list. |
| `Invalid config, globals can list at most 10 entries` | The list has more than 10 entries. | Split the themes over two builds or projects. |
| `Invalid config, globals entries 1 and 2 give the same screenshot name; set a different "prefix" or "suffix" on one of them` | Two entries give the same names. Names are compared ignoring case and the spaces at the outer ends. | Give each entry its own `prefix` or `suffix`. |
| `Invalid config, globals can have at most 20 entries`, or `globals entry 2: globals can have at most 20 entries` | The object, or one entry of the list, sets more than 20 globals. | Keep each object or entry to 20 globals. |
| `Invalid config, globals entry 2: invalid suffix; use up to 60 letters, digits, spaces or [ ] ( ) _ - = , . + : # @` | The `suffix` (or `prefix`, with the same message) is longer than 60 characters or has another character, such as `/`. | Shorten it, and use only the characters listed. |
| `Invalid config, globals entry 2 gives story "Card: X" the screenshot name "Card: X [dark]", which story "Card: X [dark]" already has under entry 1; change the "prefix" or "suffix" of entry 2` | An entry's `prefix` or `suffix` turns one story's name into the name another story already has. The CLI checks this after it reads the story list, before the build is created. | Change the `prefix` or `suffix` of the entry the message names. |
| `Invalid config, globals entry 1: "suffix" must be text; ...` | `prefix` or `suffix` is not text. | Use text, or use the object form to set a global named `prefix` or `suffix`. |
| `... the suffix generated from its globals is longer than 60 characters; set "suffix" for this entry` | The entry has many globals and no `prefix` or `suffix`. | Set `suffix` for the entry. |
| A theme's screenshots look like the default theme | Storybook ignores a global or a value it does not define, for example a misspelled theme name, and SmartUI does not report it. | Check the name and value against `globalTypes` or your theme addon, and open the story in Storybook with the same `globals` in the URL. |
| A background color is not applied | The value is not a key of your background options, and Storybook ignores it. Older Storybook versions also use a different backgrounds format. | Use one of the keys in `parameters.backgrounds.options` (Storybook 9 and later). |
| Every screenshot changed after adding `globals` | The page is no longer captured on Storybook's `light` background, or the screenshots are now in another theme under the same names. | See [Baselines](#baselines). Add `"backgroundTheme": "light"` to keep the old background. |

## Related pages

- [Storybook Integration](/support/docs/smart-ui-storybook/)
- [Filter Stories with Include and Exclude](/support/docs/smartui-storybook-include-exclude/)
- [Capture Only Changed Stories](/support/docs/smartui-storybook-only-changed/)
- [CI Gating and Exit Codes](/support/docs/smartui-storybook-ci-gating/)
- [Baseline Management](/support/docs/smartui-baseline-management/)
