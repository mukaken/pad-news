---
layout: post
title: "PAD actions: Conditionals, loops, flow control, and Run flow"
date: 2026-12-24 11:42:00 +0900
group: actions
categories: [features]
summary: "Covers 26 actions that determine how a flow proceeds, including branching, repetition, error handling, and calling subflows and other flows."
sources:
  - title: "Conditional actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "Loop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "Flow control actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "Run desktop flow action (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/runflow"
  - title: "Safe stop (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/safe-stop"
---

These actions determine the path a flow takes. This article covers 4 groups together.

The screenshots show each action's settings dialog just after you open the action in version 2612, in the Japanese version of the app. Select an image to enlarge it. The 7 actions that don't open a settings dialog have no image.

## Conditionals

In If, Else if, and Case, you can choose from 16 comparison operators, such as "Equal to", "Greater than", "Contains", "Is empty", and "Is blank".

- **If**: Compares two values and runs the actions inside only when the condition is met.
  {% include shot.html file="features/conditionals/05-if.webp" alt="Settings dialog of the If action, in Japanese" w="658" h="388" %}
- **Else if**: Tests another condition when the preceding If condition isn't met.
  {% include shot.html file="features/conditionals/04-else-if.webp" alt="Settings dialog of the Else if action, in Japanese" w="658" h="388" %}
- **Else**: Holds the actions to run when none of the conditions are met.
- **Switch**: A container for branching that compares one value with several candidates in order.
  {% include shot.html file="features/conditionals/06-switch.webp" alt="Settings dialog of the Switch action, in Japanese" w="658" h="314" %}
- **Case**: A candidate that you place inside a Switch. When the value matches, the actions inside run.
  {% include shot.html file="features/conditionals/01-case.webp" alt="Settings dialog of the Case action, in Japanese" w="658" h="330" %}
- **Default case**: Holds the actions to run when no Case matches.

## Loops

- **Loop**: Repeats a set number of times, based on a start value, an end value, and an increment. The current number is stored in a variable.
  {% include shot.html file="features/loops/02-loop.webp" alt="Settings dialog of the Loop action, in Japanese" w="658" h="378" %}
- **For each**: Processes the contents of a list, data table, or data row one item at a time, in order.
  {% include shot.html file="features/loops/01-for-each.webp" alt="Settings dialog of the For each action, in Japanese" w="658" h="314" %}
- **Loop condition**: Repeats as long as a condition is true.
  {% include shot.html file="features/loops/04-loop-condition.webp" alt="Settings dialog of the Loop condition action, in Japanese" w="658" h="340" %}
- **Next loop**: Skips the remaining actions and moves on to the next iteration.
- **Exit loop**: Ends the loop immediately and moves on to the next action.

## Flow control

- **Run subflow**: Runs another subflow, and then returns to the original place when it finishes. You can also specify the name with an expression, so that the subflow to call is decided at runtime.
  {% include shot.html file="features/flow-control/05-run-subflow.webp" alt="Settings dialog of the Run subflow action, in Japanese" w="658" h="422" %}
- **Exit subflow**: Leaves the current subflow and returns to the place it was called from.
- **Stop flow**: Ends the flow. You can choose whether to end it successfully or to end it with an error and a message.
  {% include shot.html file="features/flow-control/07-stop-flow.webp" alt="Settings dialog of the Stop flow action, in Japanese" w="658" h="314" %}
- **Wait**: Waits for the number of seconds you specify.
  {% include shot.html file="features/flow-control/13-wait.webp" alt="Settings dialog of the Wait action, in Japanese" w="658" h="314" %}
- **Label**: Places a marker for "Go to" to jump to.
  {% include shot.html file="features/flow-control/09-label.webp" alt="Settings dialog of the Label action, in Japanese" w="658" h="314" %}
- **Go to**: Jumps to the place where you put a label. You can jump to a label in a different scope, such as inside a conditional block, but error blocks, loops, and other subflows are exceptions.
  {% include shot.html file="features/flow-control/14-go-to.webp" alt="Settings dialog of the Go to action, in Japanese" w="658" h="314" %}
- **Comment**: Leaves a note in the flow. It doesn't affect how the flow runs.
  {% include shot.html file="features/flow-control/04-comment.webp" alt="Settings dialog of the Comment action, in Japanese" w="658" h="314" %}
- **Region**: Names a group of actions and makes it collapsible. It doesn't affect how the flow runs.
  {% include shot.html file="features/flow-control/10-region.webp" alt="Settings dialog of the Region action, in Japanese" w="658" h="314" %}
- **End region**: Marks the end of a region. Always pair it with a Region action.
- **End**: Marks the end of a block, such as a condition or a loop.
- **On block error**: Sets, in one place, what to do when an error occurs in the actions it encloses. You can also set the number of retries and the interval between them. You can also configure it to catch calculation errors, such as division by 0.
  {% include shot.html file="features/flow-control/08-on-block-error.webp" alt="Settings dialog of the On block error action, in Japanese" w="668" h="539" %}
- **Get last error**: Stores the details of the most recent error, where it occurred, and the action name in a variable. Unless you turn on "Clear error", you might get the same error again the next time you use the action.
  {% include shot.html file="features/flow-control/12-get-last-error.webp" alt="Settings dialog of the Get last error action, in Japanese" w="658" h="314" %}
- **Throw custom error**: Raises an error with a name and message that you define. You must place it inside "On block error". Add a custom error with the same name there to choose how to handle it.
  {% include shot.html file="features/flow-control/01-throw-custom-error.webp" alt="Settings dialog of the Throw custom error action, in Japanese" w="658" h="314" %}
- **If safe stop requested**: Checks whether a safe stop has been requested and, if so, runs the actions inside. Use it when you want to clean up before the flow stops. "Stop the flow" is on by default, so the flow stops after the actions inside finish.
  {% include shot.html file="features/flow-control/02-if-safe-stop-is-requested.webp" alt="Settings dialog of the If safe stop requested action, in Japanese" w="658" h="314" %}

## Run flow

- **Run desktop flow**: Calls another desktop flow as a child flow. You can pass input variables to it and receive its output variables.
  {% include shot.html file="features/run-flow/01-run-desktop-flow.webp" alt="Settings dialog of the Run desktop flow action, in Japanese" w="618" h="418" %}

If you turn off the "Wait for flow to complete" setting, which is on by default, the child flow can run at the same time as the parent flow. In that case, you can't receive the child flow's output variables. Up to 6 flows can run alongside the parent flow, including flows called from child flows. When the parent flow ends, any child flows still running stop too. You can't set up flows so that they call each other. In organization tenants, the flows must be in the same environment.

## Related recipes

- [Carry on with the rest when one item fails]({{ '/en/recipes/flow-skip-error/' | relative_url }})
- [Try again a few times until it works]({{ '/en/recipes/flow-retry/' | relative_url }})
- [Move repeated steps into another flow and pass values to it]({{ '/en/recipes/flow-child/' | relative_url }})
- [Process Excel one row at a time]({{ '/en/recipes/excel-loop-rows/' | relative_url }})
- [Process the files in a folder one by one]({{ '/en/recipes/file-loop-folder/' | relative_url }})

## Related errors

- [Build a flow that doesn't stop (error handling basics)]({{ '/en/errors/error-handling/' | relative_url }})
- [Expression must be a list, datatable, or datarow]({{ '/en/errors/foreach-type/' | relative_url }})
- [Index is out of range]({{ '/en/errors/index-out-of-range/' | relative_url }})
- [The End statement is missing]({{ '/en/errors/block-end-missing/' | relative_url }})
- [Errors from a flow called with "Run desktop flow"]({{ '/en/errors/child-flow-failed/' | relative_url }})
