---
layout: post
title: "Errors on a virtual desktop or in picture-in-picture"
date: 2026-12-25 16:38:00 +0900
group: ui
categories: [errors]
summary: "Errors that appear while a flow runs on a separate screen, and what to do when a UI element on a remote desktop can't be found."
messages:
  - "Can't send a physical mouse click in virtual desktop mode while the virtual desktop isn't active."
  - "Can't move the mouse to image in virtual desktop mode while the virtual desktop isn't active."
  - "RDP client window with selector '…' not found."
  - "The remote desktop wasn't found."
sources:
  - title: "The Remote Desktop Wasn't Found Error (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-rdp-automation/error-remote-desktop-not-found"
  - title: "No Element Highlighted or Error When Hovering over UI or Web Element (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-rdp-automation/rdp-no-highlight"
---

These errors appear when a flow works somewhere other than the screen in front of you. This article covers two cases.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Our translation of messages in the Japanese app. The English app may word them differently. "…" stands for a name or a value:

- Can't send a physical mouse click in virtual desktop mode while the virtual desktop isn't active.
- Can't move the mouse to image in virtual desktop mode while the virtual desktop isn't active.
- RDP client window with selector '…' not found.

English text quoted on Microsoft's pages:

- `The remote desktop wasn't found.`

## When the message says "while the virtual desktop isn't active"

This error appears when a flow runs in picture-in-picture on a virtual desktop and you aren't viewing that desktop.

1. **An action that uses the mouse is running on the background screen.** Turn on "Simulate action" so that the action doesn't use the mouse. For web actions, turn off "Send physical click". (in-app help)
2. **The flow contains image or OCR actions.** They don't work on the background screen. Replace them with actions that use UI elements, or run the flow on the screen in front of you. (in-app help, our note)

## When the remote desktop isn't found

1. **The name of the connection window changed.** The window can no longer be found if the name of the remote computer or of the connection file changes. Open the desktop element in the UI elements pane and repair its selector. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-rdp-automation/error-remote-desktop-not-found))
   - With Citrix virtual apps, the desktop might also not be found because the selector contains an ordinal number (`eq`). Clear its checkbox and save the selector. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-rdp-automation/error-remote-desktop-not-found))
2. **You aren't connected, or the window is closed.** Connect at the start of the flow, and wait until the remote screen appears. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-rdp-automation/error-remote-desktop-not-found), our note)
3. **The agent isn't running.** The remote computer needs the Power Automate agent for virtual desktops. You can check it with the diagnostics in the "Troubleshooter". ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-rdp-automation/rdp-no-highlight))

## Related errors

- [Failed to simulate a click or text input]({{ '/en/errors/ui-simulate-failed/' | relative_url }})
- [The browser closes right after it starts, or won't start]({{ '/en/errors/browser-process-exited/' | relative_url }})
- [The action didn't complete within the timeout]({{ '/en/errors/ui-timeout/' | relative_url }})

## Related feature articles

- [PAD actions: UI automation and triggers]({{ '/en/features/pad-actions-ui-automation/' | relative_url }})
- [PAD features: Ways to run a flow]({{ '/en/features/pad-features-run/' | relative_url }})
