---
layout: post
title: "Failed to get UI element"
date: 2026-12-25 16:31:00 +0900
group: ui
categories: [errors]
summary: "The most common error with desktop apps. Check in order whether the element is on the screen and whether its selector has changed."
messages:
  - "… failed (failed to get UI element)"
  - "Failed to write in textbox (textbox wasn't found)"
  - "Failed to press button (button wasn't found)"
  - "Failed to get UI element"
  - "Action failed (failed to get UI element)"
sources:
  - title: "Fix Failed to Get UI Element or Failed to Get Window Errors (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors"
  - title: "Can't get a UI element (Yahoo! Chiebukuro, September 2024, in Japanese)"
    url: "https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q14304284029"
  - title: "Failed to get UI element error (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/failed-get-ui-element"
  - title: "Dealing with sequential numbers in selectors (WEBS Studio, June 2021, in Japanese)"
    url: "https://webs-studio.jp/rpa/power-automate-desktop/1705/"
---

You get this error when PAD found the window but couldn't find the button or input field inside it. The "…" stands for the operation that PAD tried, such as a click.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts. "…" stands for a name or a value:

- … failed (failed to get UI element)
- Failed to write in textbox (textbox wasn't found)

Our translation of messages in the Japanese app. The English app may word them differently:

- Failed to press button (button wasn't found)

English text quoted on Microsoft's pages:

- `Failed to get UI element`
- `Action failed (failed to get UI element)`

## Possible causes and fixes

1. **The element isn't on the screen yet, or it's hidden.** Add "Wait for window content" before the action, and wait until the element appears. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors), in-app help)
   - One user asked for help because the flow couldn't click an item that was far down a list and out of view. The answer was that if you only want to open a file, it's more reliable to pass the file path to "Run application". ([user post](https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q14304284029))
2. **The selector contains text that changes.** Examples are dates, numbers, and file names. Capture the UI element again and compare the new selector with the old one. Where they differ, change the condition to "Starts with" or "Contains", or clear its checkbox. ([Microsoft 1](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors), [Microsoft 2](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/failed-get-ui-element))
   - In one case, a screen showed downloaded files with sequential numbers added to their names, and changing the condition to "Contains" fixed the error. ([user post](https://webs-studio.jp/rpa/power-automate-desktop/1705/))
3. **The wrong UI element is selected.** Look at "UI element" in the action to make sure you didn't choose an element with a similar name. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors))
4. **The app was updated.** The names of elements can change in a new version. Try repairing the selector. If that doesn't fix it, capture the element again. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors))
5. **Only the app is running as administrator.** See [The app runs with different permissions, or the screen is locked (UIPI)]({{ '/en/errors/app-elevated/' | relative_url }}). ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors))

## If that doesn't fix it

- Switch to a method that uses an image or text as the marker. "Move mouse to image" and "Move mouse to text on screen (OCR)" can send a click after they move the mouse. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/failed-get-ui-element))

## Related errors

- [Failed to get window]({{ '/en/errors/window-not-found/' | relative_url }})
- [The app runs with different permissions, or the screen is locked (UIPI)]({{ '/en/errors/app-elevated/' | relative_url }})
- [No error, but a click or text input does nothing]({{ '/en/errors/ui-click-no-effect/' | relative_url }})

## Related feature articles

- [PAD actions: UI automation and triggers]({{ '/en/features/pad-actions-ui-automation/' | relative_url }})
- [PAD features: UI elements, selectors, and images]({{ '/en/features/pad-features-ui-elements/' | relative_url }})
