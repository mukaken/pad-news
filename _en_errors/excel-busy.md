---
layout: post
title: "Failed to read from or write to Excel"
date: 2026-12-25 16:18:00 +0900
group: excel
categories: [errors]
summary: "A cell being edited or an open dialog, a protected sheet, or a row or column out of range. Sort read and write errors into these three groups to find the cause."
messages:
  - "Failed to read cell value(s)"
  - "Failed to write into Excel."
  - "Failed to paste cells"
  - "Column number must be greater than 0 and less than 16385."
  - "Row index must be an integer greater than 0."
  - "Call was rejected by callee. (Exception from HRESULT: 0x80010001 (RPC_E_CALL_REJECTED))"
  - "Exception from HRESULT: 0x800A03EC"
  - "The cell or chart you're trying to change is on a protected sheet."
sources:
  - title: "Errors when running desktop flows that include Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors"
---

This page is for when the workbook opens, but the flow stops when it reads or writes cells. Look into it in three groups: Excel is busy, the sheet is protected, or the row or column you specified is wrong.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- Failed to read cell value(s)
- Failed to write into Excel.
- Failed to paste cells

Our translation of messages in the Japanese app. The English app may word them differently:

- Column number must be greater than 0 and less than 16385.
- Row index must be an integer greater than 0.

English text quoted on Microsoft's pages:

- `Call was rejected by callee. (Exception from HRESULT: 0x80010001 (RPC_E_CALL_REJECTED))`
- `Exception from HRESULT: 0x800A03EC`
- `The cell or chart you're trying to change is on a protected sheet.`

## Possible causes and fixes

1. **A cell is being edited, or a dialog is open.** `0x80010001` is the typical error in this case. Look at the Excel window, and check whether the cursor is blinking in a cell or a dialog is hidden behind the window. Don't touch Excel while the flow is running. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors), in-app help)
2. **The sheet is protected.** Before you write or paste, check whether you can remove the protection. If someone else made the form, talk to them. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors), in-app help, our note)
3. **The row or column number is out of range.** Columns go from 1 to 16384 (A to XFD), and rows from 1 to 1048576. Check this first for `0x800A03EC` too. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors), in-app help)
   - If you calculate the row number, check whether it comes out as 0. PAD lists and tables count from 0, but Excel rows and columns count from 1. (our note)
4. **Loading hasn't finished.** Large workbooks, and workbooks that load external data, keep working for a while after they open. Wait a little, or use error handling to retry a few times. (in-app help, our note)
5. **There's nothing to paste.** For "Paste cells to Excel worksheet", check that the clipboard isn't empty, and that any merged cells fit in the place you're pasting to. (in-app help)

## Make it less likely

- Instead of writing cells one at a time, collect the values in a data table variable and write them all at once. That leaves fewer chances for a conflict. (our note)

## Related errors

- [Excel document not found, or can't attach to Excel]({{ '/en/errors/excel-attach-not-found/' | relative_url }})
- [Excel instance isn't initialized]({{ '/en/errors/excel-instance-lost/' | relative_url }})
- [Index is out of range]({{ '/en/errors/index-out-of-range/' | relative_url }})

## Related feature articles

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
