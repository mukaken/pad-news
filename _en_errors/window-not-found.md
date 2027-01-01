---
layout: post
title: "Failed to get window"
date: 2026-12-25 16:32:00 +0900
group: ui
categories: [errors]
summary: "This error is common with windows that have a date or a file name in the title. Learn how to loosen the title condition."
messages:
  - "… failed (failed to get window)"
  - "Failed to get window (window wasn't found)"
  - "Window didn't open within … seconds"
  - "Failed to get window"
sources:
  - title: "Fix Failed to Get UI Element or Failed to Get Window Errors (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors"
  - title: "Window titles that contain a date (Qiita, by hondam, December 2023, in Japanese)"
    url: "https://qiita.com/hondam/items/4ce75859fbede9bfc4cf"
---

This error appears when PAD can't find the window itself, before it does anything in it. Check the window before you check the buttons inside it.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts. "…" stands for a name or a value:

- … failed (failed to get window)

Our translation of messages in the Japanese app. The English app may word them differently:

- Failed to get window (window wasn't found)
- Window didn't open within … seconds

English text quoted on Microsoft's pages:

- `Failed to get window`

## Possible causes and fixes

1. **The app isn't open yet.** Add "Wait for window". If the app takes a long time to start, increase the wait time too. (in-app help, our note)
2. **The window title changed.** If the title contains a date or a count, as in "Sales_20261225.xlsx - Excel", the window won't be found the next day. In the UI elements pane, open the selector of the window at the top level, and change the title condition from "Equal to" to "Starts with" or "Contains". ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors))
   - One user's flow stopped because of a date in the title, and they avoided the problem by always saving the file under the same name. ([user post](https://qiita.com/hondam/items/4ce75859fbede9bfc4cf))
3. **Two windows have the same title.** Check for a confirmation dialog box or a window left over from an earlier run. (our note)
4. **The window is minimized or on another screen.** Add "Set window state" or "Focus window" before the action. (our note)
5. **Only the app is running as administrator.** See [The app runs with different permissions, or the screen is locked (UIPI)]({{ '/en/errors/app-elevated/' | relative_url }}). ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors))

## Related errors

- [Failed to get UI element]({{ '/en/errors/ui-element-not-found/' | relative_url }})
- [The app runs with different permissions, or the screen is locked (UIPI)]({{ '/en/errors/app-elevated/' | relative_url }})
- [Excel document not found, or can't attach to Excel]({{ '/en/errors/excel-attach-not-found/' | relative_url }})

## Related recipes

- [Start an app and wait for its window before you act]({{ '/en/recipes/app-launch-wait/' | relative_url }})

## Related feature articles

- [PAD actions: UI automation and triggers]({{ '/en/features/pad-actions-ui-automation/' | relative_url }})
- [PAD features: UI elements, selectors, and images]({{ '/en/features/pad-features-ui-elements/' | relative_url }})
