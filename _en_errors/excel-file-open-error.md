---
layout: post
title: "Failed to open Excel document"
date: 2026-12-25 16:13:00 +0900
group: excel
categories: [errors]
summary: "What to check when the cause is in the workbook itself: its location, the length of its name, a password, or a damaged file."
messages:
  - "Failed to open Excel document '…' (…)."
  - "File related error"
  - "System.IO.FileNotFoundException: documentPathSafe"
  - "Open method of Workbooks class failed"
  - "The file name is too long. Rename the file with fewer than 207 characters."
  - "Excel cannot open the file '<Excel_file_name>' because the file format or file extension is not valid."
sources:
  - title: "Errors when running desktop flows that include Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors"
---

This error appears when Excel started but couldn't open the workbook you specified. Look first at the value that went into "Document path".

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts. "…" stands for a name or a value:

- Failed to open Excel document '…' (…).
- File related error

English text quoted on Microsoft's pages:

- `System.IO.FileNotFoundException: documentPathSafe`
- `Open method of Workbooks class failed`
- `The file name is too long. Rename the file with fewer than 207 characters.`
- `Excel cannot open the file '<Excel_file_name>' because the file format or file extension is not valid.`

## Possible causes and fixes

1. **The workbook doesn't exist, or the path is wrong.** If you build the path from variables, pause the flow and look at what the variables contain. Check that everything from the folder to the extension is there, and that there are no extra spaces. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors), in-app help)
2. **The path or name is too long.** Keep the whole path to 255 characters or fewer, and the file name to fewer than 207 characters. For `Open method of Workbooks class failed`, Microsoft's page tells you to check the length of the path. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors), in-app help)
3. **The workbook has a password.** Under "Advanced" in "Launch Excel", enter the correct values for the password to open the workbook ("Password") and the password to edit it. (in-app help)
4. **The file is damaged, or the extension doesn't match the contents.** Try opening the workbook by hand. A file downloaded from the web can have the extension `.xls` when it's really CSV or HTML inside. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors), our note)
5. **You don't have permission to read it.** For a workbook in a shared folder, check whether the user who runs the flow can open it. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors))

## Make it less likely

- If you check the file with "If file exists" before you open it, you can tell right away whether the path is the cause. (our note)

## Related errors

- [Failed to launch Excel]({{ '/en/errors/excel-launch-failed/' | relative_url }})
- [Excel errors with workbooks in OneDrive or SharePoint]({{ '/en/errors/excel-onedrive/' | relative_url }})
- [File or folder not found]({{ '/en/errors/file-not-found/' | relative_url }})

## Related recipes

- [Process Excel one row at a time]({{ '/en/recipes/excel-loop-rows/' | relative_url }})

## Related feature articles

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
- [PAD actions: Files, folders, and compression]({{ '/en/features/pad-actions-file-folder/' | relative_url }})
