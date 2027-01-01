---
layout: post
title: "Error in SQL statement"
date: 2026-12-25 16:58:00 +0900
group: office
categories: [errors]
summary: "The ' and % characters in values, and how to write sheet names. Where to look when SQL that works in the database tool doesn't work in PAD."
messages:
  - "Error in SQL statement …"
  - "SQL connection is uninitialized"
sources:
  - title: "Tips on working with SQL queries (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshooting-tips-sql-queries"
  - title: "Run SQL queries on Excel files (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/sql-queries-excel"
---

This error means that PAD connected, but the SQL it sent didn't work. The SQL that was actually sent appears in place of "…". Paste it as is into your database's management tool and run it there to find the cause faster.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts. "…" stands for a name or a value:

- Error in SQL statement …
- SQL connection is uninitialized

## Possible causes and fixes

1. **The `%` in `LIKE '%Tokyo%'` disappears.** In PAD, `%` marks a variable. Write two of each: `LIKE '%%Tokyo%%'`. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshooting-tips-sql-queries))
2. **A value contains `'`.** In a value such as `O'Brien`, the `'` is mistaken for the end of the text. Replace `'` with `''` before you put the value into the SQL. (our note)
3. **Text isn't enclosed in `'`.** Enclose text and dates even when you insert them with variables, as in `'%Name%'`. (our note)
4. **The Excel sheet is written the wrong way.** The table name has the form `[Sheet1$]`. Put `$` after the sheet name, and enclose it in `[ ]`. ([Microsoft 1](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshooting-tips-sql-queries), [Microsoft 2](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/sql-queries-excel))
5. **You're using DELETE on Excel.** You can't delete rows in an Excel file this way. Microsoft's page shows how to update the row with empty values instead. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/sql-queries-excel))
6. **The query times out.** Increase the number of seconds in "Timeout". (our note)
7. **You see "SQL connection is uninitialized".** Check that you aren't using the connection after "Close SQL connection". (in-app help)

## Related errors

- [Can't connect to data source]({{ '/en/errors/db-connect-failed/' | relative_url }})
- [Syntax error]({{ '/en/errors/syntax-error/' | relative_url }})
- [Column or property not found]({{ '/en/errors/column-not-found/' | relative_url }})

## Related feature articles

- [PAD actions: Word, PowerPoint, Access, and databases]({{ '/en/features/pad-actions-word-access-database/' | relative_url }})
- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
