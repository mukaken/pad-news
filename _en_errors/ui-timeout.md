---
layout: post
title: "The action didn't complete within the timeout"
date: 2026-12-25 16:39:00 +0900
group: ui
categories: [errors]
summary: "Before you extend the timeout, find out what the action is waiting for. Remote screens and Java apps also have other settings."
messages:
  - "The action didn't complete within the configured timeout of … seconds. You might need to increase the timeout value, because a small value can prevent the underlying issue from being identified."
sources:
  - title: "Fix Failed to Get UI Element or Failed to Get Window Errors (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors"
  - title: "Operation Takes a Long Time and Fails During Runtime (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-rdp-automation/interactions-with-rdp-citrix-takes-long-and-fails"
---

You get this error when an action that has its timeout turned on doesn't finish within the number of seconds you set.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Our translation of messages in the Japanese app. The English app may word them differently. "…" stands for a name or a value:

- The action didn't complete within the configured timeout of … seconds. You might need to increase the timeout value, because a small value can prevent the underlying issue from being identified.

## Possible causes and fixes

1. **The timeout is too short.** Increase the value. If it's too short, the flow stops with this error before the error that describes the real cause can appear. (in-app help)
2. **The element can't be found in the first place.** If the flow stops at the same place even with a longer timeout, time isn't the problem. Temporarily turn off the timeout, run the flow, and check the underlying error, such as [Failed to get UI element]({{ '/en/errors/ui-element-not-found/' | relative_url }}). (in-app help, our note)
3. **There are too many backup selectors.** If you add several selectors to one UI element, PAD tries all of them in order when it can't find the element. Put the one that matches most often first, and delete the ones you don't use. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors))
4. **You're automating a remote screen.** Responses are slower inside Remote Desktop or Citrix. The configuration file that sets PAD's timeouts has a setting for remote connections. It also has settings for Java apps and for web pages. For a Java app or a web page that runs inside the remote session, change the settings on the remote computer. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-rdp-automation/interactions-with-rdp-citrix-takes-long-and-fails))

## Related errors

- [Failed to get UI element]({{ '/en/errors/ui-element-not-found/' | relative_url }})
- [Errors on a virtual desktop or in picture-in-picture]({{ '/en/errors/virtual-desktop/' | relative_url }})
- [Failed to get window]({{ '/en/errors/window-not-found/' | relative_url }})

## Related recipes

- [Start an app and wait for its window before you act]({{ '/en/recipes/app-launch-wait/' | relative_url }})

## Related feature articles

- [PAD actions: UI automation and triggers]({{ '/en/features/pad-actions-ui-automation/' | relative_url }})
