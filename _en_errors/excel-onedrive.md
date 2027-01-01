---
layout: post
title: "Excel errors with workbooks in OneDrive or SharePoint"
date: 2026-12-25 16:15:00 +0900
group: excel
categories: [errors]
summary: "For errors with a number that starts with 0x800 and that occur only with workbooks in a synced folder. You can copy the workbook to a local folder, or attach to it."
messages:
  - "System.Runtime.InteropServices.COMException: Exception from HRESULT: 0x800xxxxx"
sources:
  - title: "Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "Errors when running desktop flows that include Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors"
---

When you use "Launch Excel" to open a workbook in a folder that syncs with OneDrive or SharePoint, you might get an error with a number that starts with `0x800`. The `xxxxx` part is replaced by the number for that particular error. You might also get a "file not found" error even though the file exists. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel))

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

English text quoted on Microsoft's pages:

- `System.Runtime.InteropServices.COMException: Exception from HRESULT: 0x800xxxxx`

## Possible causes and fixes

1. **You're opening a workbook in a synced folder directly.** Microsoft's page explains that synced workbooks can interfere with Excel actions, and gives these two workarounds. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel))
   - Copy the workbook to a folder that isn't synced, and open and process that copy. When you're done, replace the original workbook with the finished one.
   - Open the workbook with "Run application", and connect to it with "Attach to running Excel". Don't forget to set the flow to wait until the workbook has finished opening.
2. **Excel isn't installed correctly.** If you get the same error with a workbook that isn't synced, consider repairing or reinstalling Office. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors))
3. **PAD isn't installed correctly.** If there's nothing wrong with Excel, reinstall PAD. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors))

## Narrow down the cause

Copy the same workbook to a place that isn't synced, such as the desktop, change only the path, and run the flow. If it works, the cause is number 1. If it doesn't, look into 2 and 3. (our note)

## Related errors

- [Failed to launch Excel]({{ '/en/errors/excel-launch-failed/' | relative_url }})
- [Failed to open Excel document]({{ '/en/errors/excel-file-open-error/' | relative_url }})
- [Excel document not found, or can't attach to Excel]({{ '/en/errors/excel-attach-not-found/' | relative_url }})

## Related feature articles

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
- [PAD actions: Files, folders, and compression]({{ '/en/features/pad-actions-file-folder/' | relative_url }})
