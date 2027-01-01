---
layout: post
title: "Failed to run PowerShell script"
date: 2026-12-25 16:59:00 +0900
group: script
categories: [errors]
summary: "powershell.exe isn't found, the script ran out of time, or a rule blocks it. For errors inside the script, check %ScriptError%."
messages:
  - "Failed to run PowerShell script."
  - "Failed to run script in the allotted time"
  - "Script didn't complete within the specified time"
  - "Failed to verify the signature of the PowerShell script."
  - "Failed to run PowerShell script. ---> System.ComponentModel.Win32Exception: The system cannot find the file specified"
sources:
  - title: "Failed to Run PowerShell Script Error (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/failed-to-run-powershell-script-error"
  - title: "Scripting actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/scripting"
  - title: "Use variables and the % notation (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation"
---

This article is for when "Run PowerShell script" stops. An error inside the script doesn't always become an error of the action. Always check `%ScriptError%` too. This variable is off by default, so turn it on under "Variables produced" in the action before you use it.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- Failed to run PowerShell script.

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- Failed to run script in the allotted time

Our translation of messages in the Japanese app. The English app may word them differently:

- Script didn't complete within the specified time
- Failed to verify the signature of the PowerShell script.

English text quoted on Microsoft's pages:

- `Failed to run PowerShell script. ---> System.ComponentModel.Win32Exception: The system cannot find the file specified`

## Possible causes and fixes

1. **`powershell.exe` isn't found.** This happens when the `Path` environment variable doesn't include the location of PowerShell. It can also start after a Windows update. Type `powershell.exe` at a command prompt. If it doesn't run, this is the cause. In most cases, you add `C:\WINDOWS\System32\WindowsPowerShell\v1.0\` to `Path`. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/failed-to-run-powershell-script-error))
2. **The script ran out of time.** This happens when "Fail after timeout" is on. Increase "Timeout" (10 seconds by default), or turn the option off. When it's off, the flow keeps waiting until the script finishes. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/scripting))
3. **PAD takes a `%` in the script for a variable.** For a `%` such as the short form of `ForEach-Object`, write it twice as `%%`, or use the full name. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation), our note)
4. **The value of a variable contains `'` or `"`.** Write the script to a text file with the values filled in, and look at it there. (our note)
5. **The signature check stopped the script.** Company rules sometimes allow only signed scripts. Ask your administrator. (in-app help, our note)

## Related errors

- [Can't run VBScript]({{ '/en/errors/vbscript-failed/' | relative_url }})
- [Failed to run Python script]({{ '/en/errors/python-failed/' | relative_url }})
- [Can't run an application or open a file]({{ '/en/errors/run-application-failed/' | relative_url }})

## Related feature articles

- [PAD actions: Scripting, CMD session, and terminal emulation]({{ '/en/features/pad-actions-scripting/' | relative_url }})
