---
layout: post
title: "Failed to launch Excel"
date: 2026-12-25 16:12:00 +0900
group: excel
categories: [errors]
summary: "For when Launch Excel can't start Excel itself. Check the state of Office, Excel processes left over from earlier runs, and the launch settings, in that order."
messages:
  - "Failed to launch Excel"
  - "Excel launching error"
  - "Active workbook retrieval error"
  - "Workbook retrieval error"
  - "Retrieving the COM class factory for component with CLSID {ID} failed due to the following error: 80040154 Class not registered"
  - "Could not load file or assembly 'Microsoft.Office.Interop.Excel' or one of its dependencies."
  - "Out of memory"
sources:
  - title: "Errors when running desktop flows that include Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors"
  - title: "Leftover Excel and Outlook processes, and the new Outlook (Qiita, by spc_nmurata, August 2024, in Japanese)"
    url: "https://qiita.com/spc_nmurata/items/a0d7d35d2bf0ba007082"
---

This error means that Excel couldn't be started, before the flow even got to opening the workbook. Check Excel itself and the launch settings before you look at the workbook's location or name.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- Failed to launch Excel
- Excel launching error
- Active workbook retrieval error

Our translation of messages in the Japanese app. The English app may word them differently:

- Workbook retrieval error

English text quoted on Microsoft's pages:

- `Retrieving the COM class factory for component with CLSID {ID} failed due to the following error: 80040154 Class not registered`
- `Could not load file or assembly 'Microsoft.Office.Interop.Excel' or one of its dependencies.`
- `Out of memory`

## Possible causes and fixes

1. **Excel isn't installed, or isn't activated.** On the computer that runs the flow, open Excel by hand and check whether a sign-in or activation screen appears. If the message contains `80040154` or `Microsoft.Office.Interop.Excel`, check that Excel 2013 or later is installed. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors), in-app help)
2. **Office is damaged.** Try repairing Office from the list of apps in Windows Settings. For "Active workbook retrieval error", the app suggests this too. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors), in-app help)
3. **An Excel process that was already running ended partway through.** For "Workbook retrieval error", turn on "Nest under a new Excel process" under "Advanced" in "Launch Excel". (in-app help)
4. **Excel is left over from an earlier run.** Check Task Manager for a leftover `EXCEL.EXE`. If there is one, make sure there are no unsaved workbooks, and then end it. ([user post](https://qiita.com/spc_nmurata/items/a0d7d35d2bf0ba007082))
5. **There isn't enough memory.** If you see `Out of memory`, close any Excel windows and other apps you aren't using, and then run the flow again. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors))

## Make it less likely

- Make sure the flow always goes through "Close Excel" at the end. If you also put it in your error handling, so that it runs even when an error occurs partway, Excel is less likely to be left running. (our note)

## Related errors

- [Failed to open Excel document]({{ '/en/errors/excel-file-open-error/' | relative_url }})
- [Excel errors with workbooks in OneDrive or SharePoint]({{ '/en/errors/excel-onedrive/' | relative_url }})
- [Can't run an application or open a file]({{ '/en/errors/run-application-failed/' | relative_url }})

## Related feature articles

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
