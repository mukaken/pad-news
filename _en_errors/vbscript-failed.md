---
layout: post
title: "Can't run VBScript"
date: 2026-12-25 17:00:00 +0900
group: script
categories: [errors]
summary: "VBScript is a feature that's being phased out of Windows. How to get it running now, and how to think about replacing it."
messages:
  - "Failed to run script in the allotted time"
  - "Script didn't complete within the specified time"
  - "VBScript is being removed from Windows. Make sure that the VBScript feature on demand is installed on your computer."
sources:
  - title: "VBScript deprecation: Frequently asked questions (Windows IT Pro Blog)"
    url: "https://techcommunity.microsoft.com/blog/windows-itpro-blog/vbscript-deprecation-frequently-asked-questions/4581478"
---

These errors come from "Run VBScript". If you see the message that VBScript is being removed from Windows, the problem is on the Windows side, not in how the script is written.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- Failed to run script in the allotted time

Our translation of messages in the Japanese app. The English app may word them differently:

- Script didn't complete within the specified time
- VBScript is being removed from Windows. Make sure that the VBScript feature on demand is installed on your computer.

## Possible causes and fixes

1. **VBScript isn't installed in Windows.** VBScript is being deprecated, and in newer versions of Windows it's an optional feature (a feature on demand). In Windows, go to "Settings" > "System" > "Optional features" and add VBSCRIPT. On a company PC, ask your administrator. ([Microsoft](https://techcommunity.microsoft.com/blog/windows-itpro-blog/vbscript-deprecation-frequently-asked-questions/4581478), in-app help)
2. **Replace it.** Even if you add it, it will stop working eventually. Replace Excel and Word operations with PAD actions, and everything else with PowerShell. Don't use VBScript in new flows. ([Microsoft](https://techcommunity.microsoft.com/blog/windows-itpro-blog/vbscript-deprecation-frequently-asked-questions/4581478), our note)
3. **The script timed out.** If the script shows a message box (`MsgBox`), it doesn't finish until someone closes the box. If "Fail after timeout" is off, the flow keeps waiting without even showing an error. Change the script to return text with `WScript.Echo`. (our note)
4. **The result is empty.** Errors inside the script go into `%ScriptError%`. This variable is off by default, so turn it on under "Variables produced" in the action before you use it. (in-app help, our note)

## Related errors

- [Failed to run PowerShell script]({{ '/en/errors/powershell-failed/' | relative_url }})
- [Failed to run macro]({{ '/en/errors/excel-macro-failed/' | relative_url }})
- [Failed to run Python script]({{ '/en/errors/python-failed/' | relative_url }})

## Related feature articles

- [PAD actions: Scripting, CMD session, and terminal emulation]({{ '/en/features/pad-actions-scripting/' | relative_url }})
