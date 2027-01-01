---
layout: post
title: "The types don't match, or an operator can't be applied"
date: 2026-12-25 16:04:00 +0900
group: design
categories: [errors]
summary: "Text that looks like a number, comparing a date with text, using a whole table as a single value. How to fix a flow that stops at a calculation or condition."
messages:
  - "Argument '…' must be '…'."
  - "Argument '…' must be an integer value."
  - "Operator '…' can't be applied to '…' and '…'."
  - "'…' and '…' are incompatible types."
sources:
  - title: "Use variables and the % notation (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

PAD variables have types, such as text, number, datetime, list, and data table. You get this error when you calculate with or compare values of different types.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts. "…" stands for a name or a value:

- Argument '…' must be '…'.
- Argument '…' must be an integer value.

Our translation of messages in the Japanese app. The English app may word them differently:

- Operator '…' can't be applied to '…' and '…'.
- '…' and '…' are incompatible types.

## Possible causes and fixes

1. **The value is text that looks like a number.** Values from input dialogs, files, and web pages can be text even when they contain only digits. Use "Convert text to number" before you subtract them or compare which is larger. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation))
2. **`+` joins the values as text.** Sometimes there's no error, and `10 + 5` becomes `105`. This happens because adding text and a number joins them as text. Convert the text to a number first. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation))
3. **You're comparing a date with text.** Use "Convert text to datetime" so that both values are datetimes. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation), our note)
4. **You're using a table as a single value.** `%ExcelData%` is a data table. To use one value from it, specify the row and column, as in `%ExcelData[0]['Amount']%`. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types))
5. **A field that needs an integer contains something else.** Pause the flow and look at the variable's value to see whether a field such as a row number contains an empty value, a decimal, or text. (our note)

## How to check

You can check a variable's type in the list of variables. Open the value to see its contents and type. Even when two values both look like `100`, this shows you whether each one is text or a number. (our note)

## Related errors

- [Can't convert text into a valid number]({{ '/en/errors/number-convert/' | relative_url }})
- [Provided text value can't be converted into a valid datetime]({{ '/en/errors/datetime-convert/' | relative_url }})
- [Expression must be a list, datatable, or datarow]({{ '/en/errors/foreach-type/' | relative_url }})

## Related feature articles

- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})
- [PAD actions: Text and date time]({{ '/en/features/pad-actions-text-datetime/' | relative_url }})
