---
layout: post
title: "Read Excel dates and amounts in the form you want"
date: 2026-12-25 16:07:00 +0900
group: excel
categories: [recipes]
summary: "When dates come with a time or the commas in amounts disappear, check the Get cell(s) contents as setting. Here's how to choose the right value."
sources:
  - title: "Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "Text actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

A cell has both "the value it holds" and "the form you see on the screen". The setting you use when you read the cell determines which one PAD receives.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. **Read from Excel worksheet**: Open "Advanced" and choose a value for "Get cell(s) contents as".

   | Choice | What you receive | Best for |
   |---|---|---|
   | Typed values (default) | Dates as datetime values, amounts as numeric values | Calculating and comparing |
   | Plain text | The text exactly as you see it on the screen | Entering it as it is in an input field |
   | Formatted text values | The value turned into text. A range gives you text, but a single cell keeps its original type | Use only after you check how it behaves |

2. When you want dates in a set format, read them with "Typed values" and use **Convert datetime to text**. Set "Format to use" to "Custom" and "Custom Format" to `yyyy/MM/dd`.
   {% include shot.html file="features/text/11-convert-datetime-to-text.webp" alt="Settings dialog of the Convert datetime to text action, in Japanese" w="620" h="401" %}
3. When you want commas in amounts, use **Convert number to text**. Set "Decimal places" to `0`, and leave "Use thousands separator" on.
   {% include shot.html file="features/text/09-convert-number-to-text.webp" alt="Settings dialog of the Convert number to text action, in Japanese" w="620" h="382" %}

## Settings that matter

- "Typed values" is easier to work with for columns you calculate or compare, and "Plain text" for columns you only enter on a screen. When you need both, read twice and use separate variables.
- Don't rely on how Excel displays the values. If you set the format on the PAD side, as in steps 2 and 3, it doesn't matter if someone changes the cell formatting.

## Watch out for

- **"###" can be read as it is**. When a column is too narrow, "Plain text" gives you `###`, just as you see it. Either autofit the width first with "Resize columns or rows in Excel worksheet", or read with "Typed values".
- **Dates come with a time**. With "Typed values", a date is a datetime value, so it appears with a time, as in `12/25/2026 12:00:00 AM`. Nothing is broken, and you can remove the time with step 2.
- **`MM` and `mm` mean different things**. Uppercase is the month, and lowercase is the minutes.
- Flows created before 2.58 had an older setting that you could only turn on or off, instead of "Get cell(s) contents as".

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
- [PAD actions: Text and date time]({{ '/en/features/pad-actions-text-datetime/' | relative_url }})

## Related recipes

- [Turn text such as "December 25, 2026" into a date]({{ '/en/recipes/date-from-text/' | relative_url }})
- [Pad numbers with zeros and add thousands separators]({{ '/en/recipes/text-number-format/' | relative_url }})
- [Process Excel one row at a time]({{ '/en/recipes/excel-loop-rows/' | relative_url }})

## Related errors

- [The types don't match, or an operator can't be applied]({{ '/en/errors/type-mismatch/' | relative_url }})
- [Can't convert text into a valid number]({{ '/en/errors/number-convert/' | relative_url }})
