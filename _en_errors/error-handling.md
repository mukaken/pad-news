---
layout: post
title: "Build a flow that doesn't stop (error handling basics)"
date: 2026-12-25 16:01:00 +0900
group: first
categories: [errors]
summary: "You can set error handling on a single action or wrap a group of actions. When to retry, when to move on, and when to switch to other steps."
sources:
  - title: "Handle errors in desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors"
---

You can't get rid of errors altogether, but you can decide what happens after one. Fix the causes first, and then use error handling to prepare for the failures that still happen now and then.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Set it on a single action

1. In the action's settings dialog, select "On error".
2. If you turn on "Retry action if an error occurs", PAD tries the action again the number of times you set. By default, it retries once, after 2 seconds.
3. Under "Continue flow run", choose what happens if it still fails. There are three choices: go to the next action, repeat the same action, or go to a label.

([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors))

## Wrap a group of actions

If you wrap actions in "On block error", the flow can go to the same steps no matter which action inside fails. Mistakes such as dividing by 0 or going past the end of a list aren't caught unless you turn on "Handle flow terminating errors". ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors))

## Which one to use

- **Failures that go away if you wait** (network problems, a screen that hasn't appeared yet): retry.
- **Operations that cause trouble if repeated** (sending, registering, paying): don't retry. If the first attempt actually succeeded, it happens twice.
- **A failure in just one item**: record it and move on to the next item.
- **Failures that make it pointless to continue**: send a notification, and then stop.

(our note)

## Watch out for

- If you set "Go to next action" without looking into the cause, you stop noticing failures. When you use it, keep a record as well. (our note)
- If an action has its own "On error" settings and is also inside a block, the action's settings are used first. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors))

## Related errors

- [How to read an error message and get the details]({{ '/en/errors/how-to-read/' | relative_url }})
- [Index is out of range]({{ '/en/errors/index-out-of-range/' | relative_url }})
- [Failed to assume control of the browser]({{ '/en/errors/browser-control-failed/' | relative_url }})

## Related recipes

- [Carry on with the rest when one item fails]({{ '/en/recipes/flow-skip-error/' | relative_url }})
- [Try again a few times until it works]({{ '/en/recipes/flow-retry/' | relative_url }})
- [Email yourself a screenshot when the flow fails]({{ '/en/recipes/flow-notify-error/' | relative_url }})

## Related feature articles

- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})
- [PAD features: Error handling, debugging, and testing]({{ '/en/features/pad-features-debug-test/' | relative_url }})
