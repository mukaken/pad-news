---
layout: post
title: "Column or property not found"
date: 2026-12-25 16:07:00 +0900
group: design
categories: [errors]
summary: "Check how the headers are read, small differences in the header text, and whether you're using the wrong type of variable."
messages:
  - "Variable '…' doesn't have a property '…'."
  - "Column name doesn't exist"
  - "Column '…' not found."
  - "Column or property '…' not found."
  - "Header name '…' wasn't found in the specified range."
sources:
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

These errors appear when you get a value by name, as in `%CurrentItem['Name']%` or `%File.Name%`.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts. "…" stands for a name or a value:

- Variable '…' doesn't have a property '…'.

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- Column name doesn't exist

Our translation of messages in the Japanese app. The English app may word them differently:

- Column '…' not found.
- Column or property '…' not found.
- Header name '…' wasn't found in the specified range.

## Possible causes and fixes

1. **The headers aren't being read as headers.** In the settings of "Read from Excel worksheet" or "Read from CSV file", turn on the option that uses the first line as column names. If it's off, the columns get names like `Column1`. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types), our note)
2. **The header text is slightly different.** Check for spaces before and after the text, line breaks inside the cell, and, if you work with Japanese text, full-width and half-width characters. The safest way is to open the variable, copy the column name, and use it as is. (our note)
3. **The headers aren't in the first row.** If there's a title row above the table, use "Values from a range of cells" to read from the header row. (in-app help, our note)
4. **You're using the wrong type of variable.** Check that you didn't add `.Name` to `%Files%`, which is the whole list. Only the individual items in the list have `.Name`. Use `%Files[0].Name%`, or `%CurrentItem.Name%` in a "For each". ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types), our note)
5. **The JSON doesn't have that item.** Some APIs leave out an item entirely when it has no value. (our note)

## Related errors

- [Index is out of range]({{ '/en/errors/index-out-of-range/' | relative_url }})
- [The types don't match, or an operator can't be applied]({{ '/en/errors/type-mismatch/' | relative_url }})
- [Can't find, add, or rename a worksheet]({{ '/en/errors/excel-worksheet-error/' | relative_url }})

## Related recipes

- [Process Excel one row at a time]({{ '/en/recipes/excel-loop-rows/' | relative_url }})

## Related feature articles

- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})
- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
