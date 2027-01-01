---
layout: post
title: 'Errors from a flow called with "Run desktop flow"'
date: 2026-12-25 17:09:00 +0900
group: run
categories: [errors]
summary: "How many flows can run at the same time, flows that call each other in a circle, and flows that no longer exist. Also explains how to tell whether the parent or the child stopped."
messages:
  - "This desktop flow can't be run. There is a direct or indirect dependency between the current flow and the connected flow, which causes a recursion."
  - "Failed to start the robot. The flow exceeds the maximum allowed number of concurrent runs."
  - "A flow that this flow depends on wasn't found. Remove the dependency and try again."
sources:
  - title: "Run desktop flow action (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/runflow"
---

These errors appear when one flow calls another flow.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Our translation of messages in the Japanese app. The English app may word them differently:

- This desktop flow can't be run. There is a direct or indirect dependency between the current flow and the connected flow, which causes a recursion.
- Failed to start the robot. The flow exceeds the maximum allowed number of concurrent runs.
- A flow that this flow depends on wasn't found. Remove the dependency and try again.

## Possible causes and fixes

1. **The calls go in a circle.** If A calls B and B calls A, the flows can't run. The same is true if there are other flows in between. Move the part they share into a third flow. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/runflow), in-app help)
2. **Too many flows are running at the same time.** If you turn off "Wait for flow to complete", the parent and the child run at the same time. Up to 6 flows can run at the same time in addition to the parent. Change the setting so that the parent waits, or reduce the number of flows. If the parent doesn't wait, it can't receive the child's output variables, and the child stops when the parent ends. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/runflow))
3. **The flow you call is gone or is in a different environment.** Someone deleted the flow, stopped sharing it, or moved it to another environment. Open "Run desktop flow" and select the flow again. (in-app help, our note)
4. **The error happens inside the child flow.** Run only the child flow, with the same input values. If you use "Get last error" in the child and return the error message to the parent in an output variable, the cause is easier to see next time. Keep "Wait for flow to complete" turned on. (our note)
5. **An input value has the wrong type.** Make sure that the type of the input variable (text, number, and so on) matches the value you pass. (our note)

## Related errors

- [Failed to start the flow]({{ '/en/errors/flow-not-start/' | relative_url }})
- [How to read an error message and get the details]({{ '/en/errors/how-to-read/' | relative_url }})
- [The types don't match, or an operator can't be applied]({{ '/en/errors/type-mismatch/' | relative_url }})

## Related recipes

- [Move repeated steps into another flow and pass values to it]({{ '/en/recipes/flow-child/' | relative_url }})

## Related feature articles

- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})
- [PAD features: Ways to run a flow]({{ '/en/features/pad-features-run/' | relative_url }})
