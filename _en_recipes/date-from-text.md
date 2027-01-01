---
layout: post
title: 'Turn text such as "December 25, 2026" into a date'
date: 2026-12-25 16:22:00 +0900
group: text
categories: [recipes]
summary: "You can't calculate with or compare dates while they're still text. Specify the format to turn them into datetime values. Also covers years in the Japanese Reiwa era."
sources:
  - title: "Text actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "Convert a text value to datetime (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/convert-text-datetime"
---

A date you get from a screen or a PDF looks like a date, but it's really text. Once you turn it into a datetime value, you can work out how many days ago it was or filter by a period.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. **Convert text to datetime**: Enter the variable that holds the text in "Text to convert".
   {% include shot.html file="features/text/10-convert-text-to-datetime.webp" alt="Settings dialog of the Convert text to datetime action, in Japanese" w="582" h="393" %}
2. If the text is in an ordinary form such as `2026/12/25`, it converts as it is.
3. For any other form, turn on "Date is represented in custom format", and describe how the text is arranged in "Custom format". The result goes into `%TextAsDateTime%`.

## How to write a custom format

| Original text | Custom format |
|---|---|
| 20261225 | `yyyyMMdd` |
| December 25, 2026 | `MMMM d, yyyy` |
| 1/5/2026 | `M/d/yyyy` |
| 2026-12-25 14:30 | `yyyy-MM-dd HH:mm` |

## Convert a year in the Japanese Reiwa era

If you work with Japanese text, you might see dates that use an era name instead of the Western year. The official documentation doesn't say whether text with an era name can be converted as it is. This method calculates only the year, so it doesn't depend on the PC's settings. The example is `令和8年12月25日` (December 25 of Reiwa 8, which is 2026). If the numbers are full-width characters, change them to half-width first.

1. **Parse text**: Enter `[0-9]+` in "Text to Find", and turn on "Is regular expression". Turn off "First occurrence only". `%Matches%` then holds `8`, `12`, and `25`.
   {% include shot.html file="features/text/15-parse-text.webp" alt="Settings dialog of the Parse text action, in Japanese" w="582" h="523" %}
2. **Convert text to number**: Pass in `%Matches[0]%`.
3. **Convert text to datetime**: Enter `%TextAsNumber + 2018%/%Matches[1]%/%Matches[2]%` in "Text to convert".

Add 2018 to a Reiwa year to get the Western year. The first year of Reiwa is written `令和元年`, which has no number in it, so use "Replace text" first to change `元年` ("first year") to `1年` ("year 1").

## Watch out for

- **`M` and `MM` are different**. `MM` is a two-digit month, such as "01". If some months have only one digit, use `M` and `d`. `MMMM` is the full month name. The official how-to doesn't list it, so try it first, especially on a PC that isn't set to English.
- **Without a custom format, how the text is read depends on the PC's regional settings**. Whether `01/02/2026` becomes January 2 or February 1 differs from PC to PC. If the flow will run on different PCs, always specify a custom format.
- **Text without a time becomes midnight (12:00 AM)**.
- **Conversion can fail if there are spaces before or after the text**. Use "Trim text" first.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Text and date time]({{ '/en/features/pad-actions-text-datetime/' | relative_url }})

## Related recipes

- [Get the first and last day of this month]({{ '/en/recipes/date-month-range/' | relative_url }})
- [Read Excel dates and amounts in the form you want]({{ '/en/recipes/excel-date-format/' | relative_url }})
- [Pick phone numbers and invoice numbers out of text]({{ '/en/recipes/text-regex-extract/' | relative_url }})

## Related errors

- [Provided text value can't be converted into a valid datetime]({{ '/en/errors/datetime-convert/' | relative_url }})
- [The types don't match, or an operator can't be applied]({{ '/en/errors/type-mismatch/' | relative_url }})
