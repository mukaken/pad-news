---
layout: post
title: "Excel instance isn't initialized"
date: 2026-12-25 16:17:00 +0900
group: excel
categories: [errors]
summary: "This happens when the variable %ExcelInstance% points to an Excel instance that can no longer be used. Review where you close Excel, and any launch inside an If."
messages:
  - "Excel instance isn't initialized. Double-check that the correct Excel instance is specified, and that it's used after the Launch Excel or Attach to running Excel action, not after the Excel instance has been closed."
  - "The RPC server is unavailable. (Exception from HRESULT: 0x800706BA)"
  - "The object invoked has disconnected from its clients. (Exception from HRESULT: 0x80010108 (RPC_E_DISCONNECTED))"
sources:
  - title: "Errors when running desktop flows that include Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors"
---

Excel actions work on a workbook through `%ExcelInstance%`, which "Launch Excel" and similar actions create. You get this error when the Excel instance it refers to doesn't exist yet or is already gone.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Our translation of messages in the Japanese app. The English app may word them differently:

- Excel instance isn't initialized. Double-check that the correct Excel instance is specified, and that it's used after the Launch Excel or Attach to running Excel action, not after the Excel instance has been closed.

English text quoted on Microsoft's pages:

- `The RPC server is unavailable. (Exception from HRESULT: 0x800706BA)`
- `The object invoked has disconnected from its clients. (Exception from HRESULT: 0x80010108 (RPC_E_DISCONNECTED))`

## Possible causes and fixes

1. **You're using it after closing it.** Check whether any Excel actions are left after "Close Excel". Another common case is closing Excel inside a loop while the launch is outside the loop. (in-app help, our note)
2. **The flow took a path that doesn't launch Excel.** If "Launch Excel" is inside an If or error handling, it can be skipped depending on the conditions. Move it to a place that the flow always goes through. (in-app help, our note)
3. **You've specified a different instance.** When you open two or more workbooks, you get separate variables, such as `%ExcelInstance2%`. In each action, check that "Excel instance" is the one for the workbook you want to work on. (in-app help)
4. **Someone closed Excel during the run.** If you see `0x80010108`, keep the workbook open until all Excel actions are finished. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors))
5. **An Excel process that was already running has ended.** If you see `0x800706BA`, turn on "Nest under a new Excel process" in "Launch Excel". ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors))

## Related errors

- [Failed to launch Excel]({{ '/en/errors/excel-launch-failed/' | relative_url }})
- [A variable doesn't exist or isn't initialized]({{ '/en/errors/variable-not-found/' | relative_url }})
- [Failed to read from or write to Excel]({{ '/en/errors/excel-busy/' | relative_url }})

## Related feature articles

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})
