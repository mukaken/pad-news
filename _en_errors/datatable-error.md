---
layout: post
title: "Can't add a row or a value to a data table"
date: 2026-12-25 16:49:00 +0900
group: data
categories: [errors]
summary: "The number of values and columns, the column type, and duplicate column names. These errors come from Insert row into data table and similar actions."
messages:
  - "The number of values provided to be added (…) doesn't match the columns of the data table (…)."
  - "The lists supplied are of incompatible types"
  - "Incompatible type error"
  - "Duplicate column name"
  - "Missing Schema"
  - "The specified value doesn't match the type of the data table column"
  - "Column name '…' already exists"
  - "The columns of the second data table are different from those of the first"
---

A data table is a table with a fixed number of columns, each with a fixed type. These errors appear when you try to add values that don't fit that shape.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts. "…" stands for a name or a value:

- The number of values provided to be added (…) doesn't match the columns of the data table (…).
- The lists supplied are of incompatible types

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- Incompatible type error
- Duplicate column name
- Missing Schema

Our translation of messages in the Japanese app. The English app may word them differently:

- The specified value doesn't match the type of the data table column
- Column name '…' already exists
- The columns of the second data table are different from those of the first

## Possible causes and fixes

1. **The number of values doesn't match the number of columns.** For a table with three columns, pass three values, as in `%[Name, Amount, Date]%`. Fill any column you want to leave empty with `''`. Compare the two numbers in the message. (in-app help, our note)
2. **The type of a value doesn't match the type of the column.** Check whether you're putting text into a numeric column. Convert the value first, with "Convert text to number" for example. (in-app help, our note)
3. **You're adding a column with a name that already exists.** Check whether a second run or a loop adds the same column again. (in-app help, our note)
4. **You're merging tables with different shapes.** If "Merge mode" in "Merge data tables" is set to "Error on extra columns", the flow stops when the two tables have different columns. Change it to "Add extra columns" or "Ignore extra columns", or make the number and names of the columns the same in both tables first. (in-app help, our note)
5. **You're combining lists of different types.** "Merge lists" can't combine a list of numbers with a list of text values. (in-app help, our note)

## Related errors

- [Index is out of range]({{ '/en/errors/index-out-of-range/' | relative_url }})
- [Column or property not found]({{ '/en/errors/column-not-found/' | relative_url }})
- [The types don't match, or an operator can't be applied]({{ '/en/errors/type-mismatch/' | relative_url }})

## Related feature articles

- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})
