---
layout: post
title: "Can't save the Excel file, or it's read-only"
date: 2026-12-25 16:14:00 +0900
group: excel
categories: [errors]
summary: "What stops a flow from saving: someone else or another Excel process has the workbook open, the name has characters you can't use, or the destination doesn't exist."
messages:
  - "Failed to save Excel document '…'."
  - "Failed to close Excel instance"
  - "'…' can't be saved. This file is read-only."
  - "The process cannot access the file 'C:\\YourPath\\YourFile.xlsx' because it is being used by another process."
  - "Access to the path 'C:\\YourPath\\YourFile.xlsx' is denied."
sources:
  - title: "Errors when running desktop flows that include Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors"
---

This page is for when opening and reading work, but the flow stops when it saves or overwrites. Think of it as two cases: someone has the file open, or there's a problem with the destination or the name.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts. "…" stands for a name or a value:

- Failed to save Excel document '…'.
- Failed to close Excel instance

Our translation of messages in the Japanese app. The English app may word them differently:

- '…' can't be saved. This file is read-only.

English text quoted on Microsoft's pages:

- `The process cannot access the file 'C:\YourPath\YourFile.xlsx' because it is being used by another process.`
- `Access to the path 'C:\YourPath\YourFile.xlsx' is denied.`

## Possible causes and fixes

1. **The same workbook is open somewhere else.** Check whether another person or another flow has it open, or whether an Excel process is left over from an earlier run. End any leftover Excel process, and restart PAD too. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors))
2. **The workbook is open as read-only.** Check whether "Open as ReadOnly" is on in "Launch Excel", and whether "Read-only" is selected in the file's properties. (in-app help, our note)
3. **The destination folder doesn't exist, or you can't write to it.** Check that the folder exists, and that the user who runs the flow has permission to write to it. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors), in-app help)
4. **The name has characters you can't use, or it's too long.** You can't use `: \ / < > ? [ ] | " *`. Keep the folder path and the name to 218 characters or fewer in total. When you put a date in the name, watch out for the `/` in `12/25/2026`. (in-app help, our note)
5. **A workbook with the same name is already open.** You can't save with the same name as another open workbook or add-in. (in-app help)

## Make it less likely

- For a workbook in a shared folder, copy it to your own PC first, process it there, and put it back at the end. You're then less likely to conflict with other people. (our note)

## Related errors

- [Failed to launch Excel]({{ '/en/errors/excel-launch-failed/' | relative_url }})
- [Excel errors with workbooks in OneDrive or SharePoint]({{ '/en/errors/excel-onedrive/' | relative_url }})
- [Can't move, copy, or delete a file]({{ '/en/errors/file-operation-failed/' | relative_url }})

## Related feature articles

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
