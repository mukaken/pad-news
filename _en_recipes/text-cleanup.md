---
layout: post
title: "Remove extra spaces and line breaks"
date: 2026-12-25 16:19:00 +0900
group: text
categories: [recipes]
summary: "Tidy up spaces at the start and end, spaces in the middle, line breaks, and full-width letters and digits. Do this before you compare data, and you'll get fewer mismatches."
sources:
  - title: "Text actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "Scripting actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/scripting"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

Copied text and OCR results often contain spaces and line breaks you can't see. Make the text consistent before you compare or search it.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

**Remove only the spaces at the start and end**

1. **Trim text**: Enter your variable in "Text to trim". Leave "What to trim" set to "whitespace characters from the beginning and end". The result goes into `%TrimmedText%`.
   {% include shot.html file="features/text/05-trim-text.webp" alt="Settings dialog of the Trim text action, in Japanese" w="620" h="335" %}

**Remove every space and line break, including those in the middle**

1. **Replace text**: Enter your variable in "Text to parse" and `\s+` in "Text to find".
   {% include shot.html file="features/text/16-replace-text.webp" alt="Settings dialog of the Replace text action, in Japanese" w="620" h="570" %}
2. Turn on "Use regular expressions for find and replace".
3. Enter `%""%` in "Replace with". This means "no text at all". The result goes into `%Replaced%`.

## Common replacements

| What you want to do | Text to find | Replace with |
|---|---|---|
| Remove all spaces and line breaks | `\s+` | `%""%` |
| Turn several spaces in a row, regular or full-width, into one | `[ \u3000]+` | `%" "%` |
| Replace line breaks with a space to get a single line | `[\r\n]+` | `%" "%` |
| Remove everything except digits | `[^0-9]` | `%""%` |

For all of these, turn on "Use regular expressions for find and replace".

## Convert full-width letters and digits to half-width

PAD has no dedicated action for converting full-width characters, the wide letters and digits found in Japanese text. One way to do it is to use the following code in **Run PowerShell script**. `%Text%` is the variable that holds the original text.

```powershell
$t = @'
%Text%
'@
Write-Output $t.Normalize([Text.NormalizationForm]::FormKC)
```

The result goes into `%PowershellOutput%` and might have a line break at the end, so follow it with "Trim text". Keep in mind that half-width katakana become full-width and that `①` becomes `1`.

## Watch out for

- **Don't leave "Replace with" empty. Enter `%""%`**. The field is required.
- **If "Use regular expressions for find and replace" is off, the action looks for the literal text `\s+`**. If nothing changes, check this setting.
- **The original variable doesn't change**. In the actions that follow, use the variable that holds the result.
- In the PowerShell code, always start a new line after `@'` and before `'@`, and put `'@` at the very beginning of its line. Written this way, any `'` in the original text is treated as a plain character.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Text and date time]({{ '/en/features/pad-actions-text-datetime/' | relative_url }})
- [PAD actions: Scripting, CMD session, and terminal emulation]({{ '/en/features/pad-actions-scripting/' | relative_url }})

## Related recipes

- [Match up two tables (instead of VLOOKUP)]({{ '/en/recipes/excel-lookup/' | relative_url }})
- [Pick phone numbers and invoice numbers out of text]({{ '/en/recipes/text-regex-extract/' | relative_url }})
- [Pad numbers with zeros and add thousands separators]({{ '/en/recipes/text-number-format/' | relative_url }})

## Related errors

- [Can't convert text into a valid number]({{ '/en/errors/number-convert/' | relative_url }})
- [The regular expression isn't valid]({{ '/en/errors/regex-invalid/' | relative_url }})
- [Failed to run PowerShell script]({{ '/en/errors/powershell-failed/' | relative_url }})
