---
layout: post
title: "The app runs with different permissions, or the screen is locked (UIPI)"
date: 2026-12-25 16:34:00 +0900
group: ui
categories: [errors]
summary: "PAD with normal permissions can't control an app that runs as an administrator. A locked screen or a minimized remote connection causes an error with the same message."
messages:
  - "The application you're trying to capture UI elements from is running with elevated permissions, but Power Automate isn't. Run Power Automate for desktop as an administrator and try again."
  - "Some simulated input commands were not sent successfully. The most common reason for this happening are the security features of Windows including User Interface Privacy Isolation (UIPI)."
sources:
  - title: "UIPI Issues with UI and Browser Automation Actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/uipi-issues"
  - title: "Fix Failed to Get UI Element or Failed to Get Window Errors (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors"
  - title: "Run Power Automate with elevated rights (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/run-power-automate-elevated-rights"
---

Windows has a mechanism (UIPI) that stops an app with lower permissions from controlling an app with higher permissions. If the target app runs as an administrator and PAD doesn't, clicks and text input don't reach the app. Sometimes no error appears at all.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Our translation of messages in the Japanese app. The English app may word them differently:

- The application you're trying to capture UI elements from is running with elevated permissions, but Power Automate isn't. Run Power Automate for desktop as an administrator and try again.

English text quoted on Microsoft's pages:

- `Some simulated input commands were not sent successfully. The most common reason for this happening are the security features of Windows including User Interface Privacy Isolation (UIPI).`

## Possible causes and fixes

1. **The target app is running as an administrator.** Give both apps the same permissions. ([Microsoft 1](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/uipi-issues), [Microsoft 2](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors))
   - In the properties of the app's shortcut, go to "Compatibility" and clear "Run this program as an administrator".
   - If you can't change the app, run PAD as an administrator. However, this works only when you run the flow from the console or the designer. It has no effect on flows run from the cloud. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/run-power-automate-elevated-rights))
2. **The screen is locked, or a screen saver is running.** Keep the screen unlocked while the flow runs. Set the screen saver to "None". If company rules don't let you turn off the lock, consider an unattended run. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/uipi-issues), our note)
3. **A User Account Control (UAC) prompt is open.** PAD can't select anything in the prompt that asks "Do you want to allow this app to make changes to your device?" Make sure that it doesn't appear while the flow runs. On Windows Server, Server Manager opens automatically when you sign in, and that can bring up this prompt. In the Server Manager properties, set it not to start automatically. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/uipi-issues))
4. **The Remote Desktop window is minimized.** If you minimize the window on the PC you connect from, the remote screen is no longer drawn. A registry value can change this behavior, but a wrong setting can cause serious problems, so follow the steps on Microsoft's page exactly, together with an administrator. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/uipi-issues))

## If that doesn't fix it

- Switch to a method that doesn't move the mouse. For UI actions, turn on "Simulate action". For web actions, turn off "Send physical click" and "Populate text using physical keystrokes". ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/uipi-issues))

## Related errors

- [No error, but a click or text input does nothing]({{ '/en/errors/ui-click-no-effect/' | relative_url }})
- [Failed to get UI element]({{ '/en/errors/ui-element-not-found/' | relative_url }})
- [Can't do something in noninteractive mode]({{ '/en/errors/non-interactive/' | relative_url }})

## Related recipes

- [Work an app with the keyboard when you can't select its buttons]({{ '/en/recipes/app-keyboard/' | relative_url }})

## Related feature articles

- [PAD actions: UI automation and triggers]({{ '/en/features/pad-actions-ui-automation/' | relative_url }})
- [PAD features: Installation, updates, and browser extensions]({{ '/en/features/pad-features-install/' | relative_url }})
