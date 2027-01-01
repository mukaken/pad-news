---
layout: post
title: "Move repeated steps into another flow and pass values to it"
date: 2026-12-25 16:49:00 +0900
group: flow
categories: [recipes]
summary: "Turn parts you use again and again, such as signing in or logging, into a child flow. Pass values in with input variables and get values back with output variables."
sources:
  - title: "Variable actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "Flow control actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "Conditional actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "Run desktop flow action (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/runflow"
  - title: "Run desktop flow from other desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/run-desktop-flow-action"
  - title: "Manage variables and the variables pane (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/manage-variables"
---

If you paste the same steps into many flows, you have to fix every one of them when something changes. Put the steps in a separate flow, and there's only one place to fix.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Create the child flow

1. Create a new flow. Give it a name that says what it does, such as `Common_SignIn`.
2. Under "Input/output variables" in the variables pane, create the values the flow receives as "Input" and the values it returns as "Output".
   - Input example: `SystemName` (which system to use)
   - Output examples: `IsSuccess` (whether it worked) and `ErrorText` (why it didn't)
3. Use **Set variable** to set `IsSuccess` to `%False%`.
4. Wrap all the steps in **On block error**. Select "Continue flow run", and then choose "Go to end of block". Also turn on "Handle flow terminating errors". As the last step inside the block, change `IsSuccess` to `%True%`.
   {% include shot.html file="features/flow-control/08-on-block-error.webp" alt="Settings dialog of the On block error action, in Japanese" w="668" h="539" %}
5. Place **If** below the block's End. When `%IsSuccess%` is `%False%`, run **Get last error** and set `ErrorText` to `%LastError.Message%`.
6. Save the flow.

## Call it from the parent flow

1. **Run desktop flow**: Select the child flow in "Desktop flow". Boxes for the input variables appear, so enter the values.
   {% include shot.html file="features/run-flow/01-run-desktop-flow.webp" alt="Settings dialog of the Run desktop flow action, in Japanese" w="618" h="418" %}
2. Leave "Wait for flow to complete" on.
3. **If**: Check `%IsSuccess%`, and run different steps when the child flow didn't work.

## Subflow or child flow?

| | Subflow | Child flow |
|---|---|---|
| Where you can use it | Only within the same flow | From other flows too |
| How values are passed | Uses the same variables directly (unless you make the subflow local) | Input and output variables |
| Good for | Organizing a long flow | Steps that many flows use |

## Watch out for

- **If you turn off "Wait for flow to complete", you can't receive output variables**. The child flow runs at the same time as the parent flow.
- **If you rename the child flow's inputs or outputs, you also need to review the flows that call it**. Decide on the names first.
- **Two flows can't call each other**. A can't call B if B also calls A.
- **If the child flow doesn't catch its own errors, "Run desktop flow" in the parent flow fails**. The parent flow never gets as far as checking `IsSuccess`.
- **If the parent flow needs to keep using a browser or Excel that the child flow opened, return the instance in an output variable**. Choose the instance type under "Data type" for the output variable, and set the variable at the end of the child flow. The instance might not appear in the list in the parent flow, so type the variable name yourself, such as `%Browser%`. If the parent flow doesn't need something, close it in the child flow.
- When you share the flow, make sure that people can use the child flow as well as the parent flow.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})

## Related recipes

- [Keep folders and recipients in a file outside the flow]({{ '/en/recipes/flow-settings-file/' | relative_url }})
- [Close a confirmation box that only appears sometimes]({{ '/en/recipes/app-popup-close/' | relative_url }})
- [Keep a text log of what the flow did and when]({{ '/en/recipes/flow-log-file/' | relative_url }})

## Related errors

- [Errors from a flow called with "Run desktop flow"]({{ '/en/errors/child-flow-failed/' | relative_url }})
- [Build a flow that doesn't stop (error handling basics)]({{ '/en/errors/error-handling/' | relative_url }})
