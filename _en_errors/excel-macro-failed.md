---
layout: post
title: "Failed to run macro"
date: 2026-12-25 16:20:00 +0900
group: excel
categories: [errors]
summary: "What stops Run Excel macro: the workbook is on the list of disabled items, macros are blocked, the macro name is written the wrong way, and so on."
messages:
  - "Failed to run macro"
sources:
  - title: "Can't run a macro (question and answers on teratail, 2022, in Japanese)"
    url: "https://teratail.com/questions/rr5ykkxpan10ty"
  - title: "How to write the macro name (question and answers on teratail, March 2021, in Japanese)"
    url: "https://teratail.com/questions/327383"
  - title: "Where I got stuck with PAD (note, by momo_rpa, May 2021, in Japanese)"
    url: "https://note.com/momo_rpa/n/n31a6b4156cae"
---

People often ask about this error: the macro works when you run it by hand in Excel, but not with "Run Excel macro" in PAD.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- Failed to run macro

## Possible causes and fixes

1. **The workbook is on Excel's list of disabled items.** In Excel, go to "File" > "Options" > "Add-ins", and select "Disabled Items" in "Manage" at the bottom. If the workbook is on the list, enable it again. (in-app help, our note)
2. **Macros are blocked.** Open the workbook by hand, and check whether a bar appears that asks you to enable macros. Windows sometimes blocks macros in workbooks you've downloaded. (in-app help, our note)
3. **Excel was launched without loading macros.** According to one answer, it worked after turning on "Nest under a new Excel process" and "Load add-ins and macros" under "Advanced" in "Launch Excel". ([user post](https://teratail.com/questions/rr5ykkxpan10ty))
4. **The name is written the wrong way.** An answer explains that you write a macro in the personal macro workbook as `PERSONAL.XLSB!ProcedureName`, and separate arguments with `;`. ([user post](https://teratail.com/questions/rr5ykkxpan10ty))
   - Someone also reported that it worked when they included the parentheses, as in `Send()`. ([user post](https://teratail.com/questions/327383))
5. **The macro opens a window partway through.** If a message box or input box appears, the macro doesn't finish until it's closed, and the flow doesn't move on either. If you run the macro from PAD, change it so that it doesn't open any windows. (in-app help, [user post](https://note.com/momo_rpa/n/n31a6b4156cae))
6. **The sheet is protected.** Check whether the sheet the macro writes to is protected. (in-app help)

## Narrow down the cause

Make a small macro with a single line that writes text to a cell, and run it from PAD. If it works, the cause is in your original macro, not in the settings. (our note)

## Related errors

- [Failed to launch Excel]({{ '/en/errors/excel-launch-failed/' | relative_url }})
- [Failed to read from or write to Excel]({{ '/en/errors/excel-busy/' | relative_url }})
- [Can't run VBScript]({{ '/en/errors/vbscript-failed/' | relative_url }})

## Related feature articles

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
- [PAD actions: Scripting, CMD session, and terminal emulation]({{ '/en/features/pad-actions-scripting/' | relative_url }})
