---
layout: post
title: "Close a confirmation box that only appears sometimes"
date: 2026-12-25 16:41:00 +0900
group: app
categories: [recipes]
summary: "Be ready for boxes that only appear sometimes, such as one that asks whether you want to update. If you know where the box appears, use If. If you don't know when it will appear, watch for it with a separate flow."
sources:
  - title: "Flow control actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "UI automation actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/uiautomation"
  - title: "Loop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "Run desktop flow action (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/runflow"
  - title: "Run desktop flow from other desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/run-desktop-flow-action"
---

If a box appears every time, you can simply handle it as a normal step. The trouble comes from boxes that appear on some days and not on others.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## When you know where it appears

1. After the step that might bring up the box, add a **Wait** of about 2 seconds.
2. **If window**:
   {% include shot.html file="features/ui-automation/14-if-window.webp" alt="Settings dialog of the If window action, in Japanese" w="620" h="346" %}
   - Change "Get window" to "By title and/or class", and enter something like `Update available*` in "Window title".
   - Leave "Check if window" set to "Is open".
3. Inside it, add **Press button in window** and press "Later" or "OK". If you only need to close the box, use **Close window**.

## When you don't know when it will appear

Create a separate flow that only watches for the box, and run it at the same time.

1. Create a new flow, and use **Loop condition** to make a loop that never ends. Enter `1` in both "First operand" and "Second operand".
   {% include shot.html file="features/loops/04-loop-condition.webp" alt="Settings dialog of the Loop condition action, in Japanese" w="658" h="340" %}
2. Inside the loop, add steps 2 and 3 from above, and then a **Wait** (3 seconds).
3. At the start of the original flow, add **Run desktop flow** and select the watcher flow. Turn off "Wait for flow to complete".
   {% include shot.html file="features/run-flow/01-run-desktop-flow.webp" alt="Settings dialog of the Run desktop flow action, in Japanese" w="618" h="418" %}

When the original flow ends, the watcher flow stops automatically too.

## Settings that matter

- For a pop-up inside a web page, use "If a pop-up dialog appears" under "Advanced" in the browser actions. There you can choose whether to close it or press a button.
- Up to 6 flows can run at the same time, in addition to the original flow. Flows started from child flows count too.

## Watch out for

- **Don't close a box without checking what it says**. If the flow closes error messages too, you won't notice failures. Check more than the title: use "If window contains" to check the text inside as well.
- **It helps to save an image of the screen before you close the box**. Save it with "Take screenshot".
- **The watcher flow and the original flow might work with the screen at the same time**. If the watcher flow cuts in while text is being typed, part of the input is lost. Watch only for the boxes you really need to.
- **If the watcher flow stops with an error, no later boxes get closed**. For the action that presses the button, set "Continue flow run" under "On error".
- If you use a never-ending loop in the watcher flow, the flow checker might show a warning.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})
- [PAD actions: UI automation and triggers]({{ '/en/features/pad-actions-ui-automation/' | relative_url }})

## Related recipes

- [Start an app and wait for its window before you act]({{ '/en/recipes/app-launch-wait/' | relative_url }})
- [Move repeated steps into another flow and pass values to it]({{ '/en/recipes/flow-child/' | relative_url }})
- [Carry on with the rest when one item fails]({{ '/en/recipes/flow-skip-error/' | relative_url }})

## Related errors

- [Failed to get window]({{ '/en/errors/window-not-found/' | relative_url }})
- [Errors from a flow called with "Run desktop flow"]({{ '/en/errors/child-flow-failed/' | relative_url }})
