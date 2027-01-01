---
layout: post
title: "Excel document not found, or can't attach to Excel"
date: 2026-12-25 16:16:00 +0900
group: excel
categories: [errors]
summary: "When the flow stops at Attach to running Excel. Check how the name is written, Protected View, and whether you attach before the workbook has finished opening."
messages:
  - "Excel document '…' not found."
  - "Failed to attach to Excel document"
  - "Can't get the names of the running Excel documents at the moment. Make sure that you aren't editing an Excel document and that no pop-up dialog is blocking it."
  - "Excel document '<Excel_file_name>' not found."
  - "Unknown name. (Exception from HRESULT: 0x80020006 (DISP_E_UNKNOWNNAME))"
sources:
  - title: "Excel document not found (question and answers on teratail, February 2024, in Japanese)"
    url: "https://teratail.com/questions/3npry9job4jbax"
  - title: "Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
---

This error appears when PAD can't connect to a workbook that's already open.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts. "…" stands for a name or a value:

- Excel document '…' not found.

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- Failed to attach to Excel document

Our translation of messages in the Japanese app. The English app may word them differently:

- Can't get the names of the running Excel documents at the moment. Make sure that you aren't editing an Excel document and that no pop-up dialog is blocking it.

English text quoted on Microsoft's pages:

- `Excel document '<Excel_file_name>' not found.`
- `Unknown name. (Exception from HRESULT: 0x80020006 (DISP_E_UNKNOWNNAME))`

## Possible causes and fixes

1. **The name is wrong.** In "Document name", enter the name or path of the open workbook, including the extension. Choosing it from the list in the settings dialog prevents typos. (in-app help)
2. **You entered the window title as it is.** The title on the screen ends with " - Excel". In one question, the workbook wasn't found with that ending, but it worked with the file name alone. ([user post](https://teratail.com/questions/3npry9job4jbax))
3. **The workbook is open in Protected View.** Workbooks from email attachments or downloads sometimes open in Protected View, with a yellow bar. Select "Enable Editing" before you attach. (in-app help)
4. **The workbook hasn't finished opening.** If you just opened it with "Run application" or by clicking a button, add an action in between that waits for the window to appear. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel), our note)
5. **A cell is being edited, or a dialog is open.** Finish editing, and close any open dialogs. (in-app help)

## Make it less likely

- If the workbook has a date in its name, get the actual name with "Get files in folder", and pass that value to "Document name". (our note)

## Related errors

- [Excel errors with workbooks in OneDrive or SharePoint]({{ '/en/errors/excel-onedrive/' | relative_url }})
- [Failed to read from or write to Excel]({{ '/en/errors/excel-busy/' | relative_url }})
- [Failed to get window]({{ '/en/errors/window-not-found/' | relative_url }})

## Related feature articles

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
