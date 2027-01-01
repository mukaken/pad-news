---
layout: post
title: "No error, but a click or text input does nothing"
date: 2026-12-25 16:33:00 +0900
group: ui
categories: [errors]
summary: "The flow runs to the end, but nothing happens on the screen, or text goes into the wrong place. Suspect the focus, permissions, or blocked input."
sources:
  - title: "Focus window can't bring a specific window to focus (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/focus-window-action-not-working"
  - title: "Troubleshoot UI Automation Action Failures After a Block Input Action (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/block-input-action-issues"
  - title: "Can't interact with desktop application (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-interact-with-desktop-application"
  - title: "Troubleshoot Incorrect UI Element Clicked or Populated in Desktop Flow (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/wrong-ui-element-clicked-populated"
  - title: "Set drop-down list value in window/on web page action fails because the list value can't be found (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/set-drop-down-list-value-fails"
  - title: "Where I got stuck with PAD (note, by momo_rpa, May 2021, in Japanese)"
    url: "https://note.com/momo_rpa/n/n31a6b4156cae"
---

This is the hardest kind of failure to notice, because no error message appears. If the flow succeeds but the result is wrong, check the following in order.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Possible causes and fixes

1. **The window isn't in front.** For some apps, "Focus window" alone isn't enough. After it, add an action that clicks once inside the window. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/focus-window-action-not-working))
2. **You're using "Block Input".** After you turn it on, click and text input actions might be skipped without an error. Build the flow without it, or turn it off temporarily before those actions. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/block-input-action-issues))
3. **Only the app is running as administrator.** You don't get an error in this case either. See [The app runs with different permissions, or the screen is locked (UIPI)]({{ '/en/errors/app-elevated/' | relative_url }}). ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-interact-with-desktop-application))
4. **The click or text goes to a different element.** This happens when the app has its own way of handling focus changes. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/wrong-ui-element-clicked-populated))
   - Split a click into two actions: "Hover mouse over UI element in window", and then "Send mouse click".
   - Split text input into two actions: "Focus text field in window", and then "Send keys".
5. **The drop-down option isn't selected.** Select it by index instead of by name. If that doesn't work, split it into two clicks: one on the arrow, and one on the option. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/set-drop-down-list-value-fails))
6. **The keys are sent too fast.** Increase "Delay between keystrokes" in "Send keys". One user says that keystrokes are likely to be missed unless you set it to about 100 milliseconds. ([user post](https://note.com/momo_rpa/n/n31a6b4156cae))

## Related errors

- [The app runs with different permissions, or the screen is locked (UIPI)]({{ '/en/errors/app-elevated/' | relative_url }})
- [Failed to get UI element]({{ '/en/errors/ui-element-not-found/' | relative_url }})
- [Failed to simulate a click or text input]({{ '/en/errors/ui-simulate-failed/' | relative_url }})

## Related feature articles

- [PAD actions: UI automation and triggers]({{ '/en/features/pad-actions-ui-automation/' | relative_url }})
- [PAD actions: Message boxes, mouse and keyboard, and clipboard]({{ '/en/features/pad-actions-dialog-mouse-clipboard/' | relative_url }})
