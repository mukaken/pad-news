---
layout: post
title: "Can't do something in noninteractive mode"
date: 2026-12-25 16:37:00 +0900
group: ui
categories: [errors]
summary: "Errors when a flow runs without a screen. Actions that show a dialog and actions that use the mouse don't work."
messages:
  - "Can't display message box in noninteractive mode"
  - "Can't display input dialog in non interactive mode"
  - "Can't display select file dialog in noninteractive mode"
  - "Can't perform window-related action in noninteractive mode"
  - "Can't send keystrokes in non interactive mode"
---

"Noninteractive mode" means that there's no screen to work with. If the flow works when you run it by hand but fails when it runs from the cloud or while the screen is locked, this could be the reason.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- Can't display message box in noninteractive mode
- Can't display input dialog in non interactive mode
- Can't display select file dialog in noninteractive mode
- Can't perform window-related action in noninteractive mode
- Can't send keystrokes in non interactive mode

## Possible causes and fixes

1. **The flow still has an action that waits for a person to answer.** Message boxes and input dialogs don't work in a run where no one is there to answer. Change the flow so that it sends the result by email or writes it to a log file. If you have to keep the dialog, use an If so that the flow only reaches it when you run it by hand. (in-app help, our note)
2. **The flow runs while the screen is locked or the session is disconnected.** Mouse and window actions need a signed-in screen. For a run with someone at the PC (attended), leave the screen unlocked. To run the flow when no one is there, use an unattended run. (our note)
3. **See if you can switch to a method that doesn't need the screen.** Methods that don't use the screen, such as Excel actions, file actions, and API calls, are less likely to run into this limit. (our note)

## Related errors

- [Can't create a session for an unattended run]({{ '/en/errors/unattended-session/' | relative_url }})
- [The app runs with different permissions, or the screen is locked (UIPI)]({{ '/en/errors/app-elevated/' | relative_url }})
- [Image or text not found on screen]({{ '/en/errors/image-text-not-found/' | relative_url }})

## Related feature articles

- [PAD actions: UI automation and triggers]({{ '/en/features/pad-actions-ui-automation/' | relative_url }})
- [PAD actions: Message boxes, mouse and keyboard, and clipboard]({{ '/en/features/pad-actions-dialog-mouse-clipboard/' | relative_url }})
- [PAD features: Ways to run a flow]({{ '/en/features/pad-features-run/' | relative_url }})
