---
layout: post
title: "Failed to take screenshot"
date: 2026-12-25 17:04:00 +0900
group: script
categories: [errors]
summary: "If it fails only in unattended runs, the cause might be the setting for UAC, the prompt that asks for administrator approval."
messages:
  - "Failed to take screenshot"
  - "Failed to save screenshot to file"
  - "A User Account Control (UAC) prompt might be preventing the action from taking a screenshot. To mitigate this issue, go to the registry hive \"HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System\" and set the registry key \"ConsentPromptBehaviorAdmin\" to 5 (Prompt for consent for non-Windows binaries)"
  - "Failed to take screenshot. ---> System.ComponentModel.Win32Exception: The handle is invalid"
sources:
  - title: "Take Screenshot Action Fails in Unattended Mode (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/take-screenshot-action-fails-in-unattended-mode"
---

These errors come from "Take screenshot". A common pattern is that the flow works when you run it by hand and fails only in unattended runs.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- Failed to take screenshot
- Failed to save screenshot to file

Our translation of messages in the Japanese app. The English app may word them differently:

- A User Account Control (UAC) prompt might be preventing the action from taking a screenshot. To mitigate this issue, go to the registry hive "HKEY\_LOCAL\_MACHINE\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System" and set the registry key "ConsentPromptBehaviorAdmin" to 5 (Prompt for consent for non-Windows binaries)

English text quoted on Microsoft's pages:

- `Failed to take screenshot. ---> System.ComponentModel.Win32Exception: The handle is invalid`

## Possible causes and fixes

1. **A UAC prompt is covering the screen.** This happens when Windows is set to dim the whole screen when it asks for administrator approval (the secure desktop). Ask your company's admin whether the setting can go back to "Prompt for consent for non-Windows binaries" (the value 5, which is the Windows default). It's a security setting, so don't change it on your own judgment alone. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/take-screenshot-action-fails-in-unattended-mode), in-app help, our note)
2. **The screen is locked or the session is disconnected.** In this state, there's no screen to capture. Also see [Can't do something in noninteractive mode]({{ '/en/errors/non-interactive/' | relative_url }}). (our note)
3. **The save location is wrong.** Check that the folder exists and that the file name doesn't contain `/` or `:`. This is an easy mistake to make when you put the date and time in the name. (our note)
4. **The screen number is wrong.** When the number of monitors changes, the screen you selected might not exist. Change the setting to "All screens". (our note)

## Related errors

- [Can't do something in noninteractive mode]({{ '/en/errors/non-interactive/' | relative_url }})
- [Can't create a session for an unattended run]({{ '/en/errors/unattended-session/' | relative_url }})
- [The app runs with different permissions, or the screen is locked (UIPI)]({{ '/en/errors/app-elevated/' | relative_url }})

## Related feature articles

- [PAD actions: System, workstation, and Windows services]({{ '/en/features/pad-actions-system/' | relative_url }})
- [PAD features: Ways to run a flow]({{ '/en/features/pad-features-run/' | relative_url }})
