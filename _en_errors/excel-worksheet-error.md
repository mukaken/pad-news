---
layout: post
title: "Can't find, add, or rename a worksheet"
date: 2026-12-25 16:19:00 +0900
group: excel
categories: [errors]
summary: "Check for a misspelled sheet name, how sheets are numbered, the 31-character limit, and the rule that you can't delete the last sheet."
messages:
  - "Failed to rename worksheet"
  - "Failed to delete worksheet"
  - "Failed to activate worksheet"
  - "Can't find worksheet"
  - "A worksheet with the same name already exists"
  - "Can't add a worksheet with the name '…'."
---

These errors come from the actions that switch, add, delete, and rename sheets.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- Failed to rename worksheet
- Failed to delete worksheet
- Failed to activate worksheet

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- Can't find worksheet
- A worksheet with the same name already exists

Our translation of messages in the Japanese app. The English app may word them differently. "…" stands for a name or a value:

- Can't add a worksheet with the name '…'.

## Possible causes and fixes

1. **The name is slightly different.** Check for spaces before and after the name. If you work with Japanese text, also check for full-width and half-width characters, such as `4月` and `４月` ("April" with a half-width and a full-width 4). The surest way is to get the list of names with "Get all Excel worksheets" and compare it with what's in your variable. (in-app help, our note)
2. **The number is higher than the number of sheets.** Set "Worksheet index" to a number that's no higher than the number of sheets. (in-app help)
3. **A sheet with the same name already exists.** If a flow adds a sheet for the month and you run it twice, it stops the second time. Get the list of sheets before you add one, and add it only if it isn't there. (in-app help, our note)
4. **The name breaks the naming rules.** A name can have up to 31 characters. It can't contain `: \ / ? * [ ]`, and it can't be made up of only spaces. (in-app help)
5. **You're trying to delete the last sheet.** A workbook needs at least one visible sheet. Add a new sheet or unhide a hidden one first, and then delete the sheet. (in-app help)
6. **The workbook is protected or is being edited.** Check whether the workbook is protected, and close any open dialogs. (in-app help)

## Related errors

- [Failed to read from or write to Excel]({{ '/en/errors/excel-busy/' | relative_url }})
- [Column or property not found]({{ '/en/errors/column-not-found/' | relative_url }})
- [Failed to run macro]({{ '/en/errors/excel-macro-failed/' | relative_url }})

## Related recipes

- [Copy a template sheet to make this month's sheet]({{ '/en/recipes/excel-month-sheet/' | relative_url }})

## Related feature articles

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
