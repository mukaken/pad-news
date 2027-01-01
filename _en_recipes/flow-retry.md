---
layout: post
title: "Try again a few times until it works"
date: 2026-12-25 16:44:00 +0900
group: flow
categories: [recipes]
summary: "Prepare for failures that go away when you try again, such as slow connections. There are 3 ways: retry one action, retry a whole group, or check the result and try again."
sources:
  - title: "Flow control actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "Variable actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "Loop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "Conditional actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "Handle errors in desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors"
---

Failures that happen only once in a while often go away if you just wait a little and try again. First, think about whether the step is safe to repeat.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Retry one action

1. In the action's settings dialog, select "On error".
2. Turn on "Retry action if an error occurs", and set the number of retries and the interval (in seconds).

The default is 1 retry with an interval of 2 seconds. To decide what happens if the retry also fails, choose "Continue flow run" or "Throw error" below it.

## Retry a whole group

Use this when you can't start again partway through, as in "open the screen, enter the data, and press the button".

1. Wrap the part you want to retry in **On block error**.
   {% include shot.html file="features/flow-control/08-on-block-error.webp" alt="Settings dialog of the On block error action, in Japanese" w="668" h="539" %}
2. Change "Retry policy" to "Fixed", and set the number of retries and the interval. If something fails, the flow starts again from the beginning of the block.

If you choose "Exponential", the wait gets longer with each retry. This is a good choice when the server you're connecting to is busy.

## Check the result and try again

Build it this way when there's no error, but things aren't ready yet.

1. **Set variable**: Set the variable `Done` to `%False%`.
2. **Loop**: Set "Start from" to `1`, "End to" to `5`, and "Increment by" to `1`.
   {% include shot.html file="features/loops/02-loop.webp" alt="Settings dialog of the Loop action, in Japanese" w="658" h="378" %}
   1. Check the state. If it's OK, change `Done` to `%True%` and finish with **Exit loop**.
   2. Add a **Wait** of `30` seconds.
3. **If**: When `%Done%` is "Equal to (=)" `%False%`, send a notification and stop the flow.

## Watch out for

- **Don't automatically retry sending, registering, or paying**. If the request got through and only the reply was late, the same thing is sent twice. Before you try again, add a step that checks whether it's already done.
- **If it always fails in the same place, retrying won't fix it**. Review how the flow waits and how you specify the UI element.
- **If you set retries on both the action and the block, the action's retries run first**. The block's retries come after that. The retry counts multiply, so you might wait a long time.
- For web and screen automation, adding an action that waits for the element to appear works better than retrying.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})
- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})

## Related recipes

- [Wait for a web page to appear before you act]({{ '/en/recipes/web-wait-load/' | relative_url }})
- [Carry on with the rest when one item fails]({{ '/en/recipes/flow-skip-error/' | relative_url }})
- [Email yourself a screenshot when the flow fails]({{ '/en/recipes/flow-notify-error/' | relative_url }})

## Related errors

- [Build a flow that doesn't stop (error handling basics)]({{ '/en/errors/error-handling/' | relative_url }})
