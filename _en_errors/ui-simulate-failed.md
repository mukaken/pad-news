---
layout: post
title: "Failed to simulate a click or text input"
date: 2026-12-25 16:35:00 +0900
group: ui
categories: [errors]
summary: "This error means that the element doesn't support 'Simulate action'. Turn the option off and click another way."
messages:
  - "Failed to simulate click. The UI element doesn't support simulation. Disable the parameter for the respective action."
  - "Failed to simulate text field input. The UI element doesn't support simulation. Disable the parameter for the respective action."
---

When you turn on "Simulate action", PAD tells the app directly that the element was "pressed", without moving the mouse or using the keyboard. It's a handy setting because the flow works even while someone is using the PC for other work, but some elements don't support it.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Our translation of messages in the Japanese app. The English app may word them differently:

- Failed to simulate click. The UI element doesn't support simulation. Disable the parameter for the respective action.
- Failed to simulate text field input. The UI element doesn't support simulation. Disable the parameter for the respective action.

## Possible causes and fixes

1. **The element doesn't support it.** Turn off "Simulate action" in that action. The mouse actually moves when this option is off, so don't touch the PC while the flow is running. (in-app help, our note)
2. **It can depend on how you captured the element.** If you capture the frame of the button as the UI element instead of the text on it, simulation might be supported. (our note)
3. **Use a different operation.** If a keyboard shortcut does the same thing, use "Send keys" instead. (our note)

## Related errors

- [No error, but a click or text input does nothing]({{ '/en/errors/ui-click-no-effect/' | relative_url }})
- [The app runs with different permissions, or the screen is locked (UIPI)]({{ '/en/errors/app-elevated/' | relative_url }})
- [Errors on a virtual desktop or in picture-in-picture]({{ '/en/errors/virtual-desktop/' | relative_url }})

## Related feature articles

- [PAD actions: UI automation and triggers]({{ '/en/features/pad-actions-ui-automation/' | relative_url }})
