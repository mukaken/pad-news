---
layout: post
title: "Pad numbers with zeros and add thousands separators"
date: 2026-12-25 16:20:00 +0900
group: text
categories: [recipes]
summary: "Turn 7 into 007 and 12300 into 12,300. Get the format right before you enter or export the values."
sources:
  - title: "Text actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

This covers two jobs: giving employee numbers the same number of digits, and making amounts easier to read. In both cases, the result is text.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Pad a number with zeros

1. **Pad text**:
   {% include shot.html file="features/text/03-pad-text.webp" alt="Settings dialog of the Pad text action, in Japanese" w="620" h="429" %}
   - Enter the original number in "Text to pad".
   - Leave "Pad" set to "Left".
   - Enter `0` in "Text for padding".
   - In "Total length", enter the number of characters in the finished text. For 3 digits, enter `3`.

The result goes into `%PaddedText%`. `7` becomes `007`, and `42` becomes `042`.

## Add thousands separators to an amount

1. **Convert number to text**: Enter the variable that holds the amount in "Number to convert".
   {% include shot.html file="features/text/09-convert-number-to-text.webp" alt="Settings dialog of the Convert number to text action, in Japanese" w="620" h="382" %}
   - Change "Decimal places" to `0`.
   - Leave "Use thousands separator" on.

The result goes into `%FormattedNumber%`. To add "yen", write it after the variable: `%FormattedNumber% yen`.

## Turn text with commas back into a number

1. **Replace text**: Enter `,` in "Text to find" and `%""%` in "Replace with".
   {% include shot.html file="features/text/16-replace-text.webp" alt="Settings dialog of the Replace text action, in Japanese" w="620" h="570" %}
2. **Convert text to number**: Pass `%Replaced%` to it.
   {% include shot.html file="features/text/08-convert-text-to-number.webp" alt="Settings dialog of the Convert text to number action, in Japanese" w="582" h="393" %}

## Watch out for

- **"Total length" isn't the number of characters to add**. It's the length of the finished text. If the original text is longer than that, don't count on it being cut off.
- **The default for "Decimal places" is `2`**. If you leave it that way, you get `12,300.00`.
- **"Convert text to number" fails if the text contains anything that isn't part of a number**. Remove "yen" or "¥" beforehand too.
- **When you write `007` to Excel, it can turn back into `7`**. Set the format of the Excel column to "Text" beforehand.
- The names "Text to pad" and "Text for padding" look alike. The one on top is the original text, and the one below is the text to fill in with.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Text and date time]({{ '/en/features/pad-actions-text-datetime/' | relative_url }})

## Related recipes

- [Read Excel dates and amounts in the form you want]({{ '/en/recipes/excel-date-format/' | relative_url }})
- [Bring a CSV file into Excel without garbled text]({{ '/en/recipes/csv-to-excel/' | relative_url }})
- [Remove extra spaces and line breaks]({{ '/en/recipes/text-cleanup/' | relative_url }})

## Related errors

- [Can't convert text into a valid number]({{ '/en/errors/number-convert/' | relative_url }})
