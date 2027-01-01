---
layout: post
title: "The End statement is missing"
date: 2026-12-25 16:09:00 +0900
group: design
categories: [errors]
summary: "This error appears when the end of an If, a Loop, or another block is gone or out of order. Take your time and count the nesting levels."
messages:
  - "'End' statement is missing."
---

"If", "Loop", "For each", "Switch", and "On block error" each need a matching End. This error appears when the number or order of the End actions doesn't match.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Our translation of messages in the Japanese app. The English app may word them differently:

- 'End' statement is missing.

## Possible causes and fixes

1. **You deleted only the End, or copied only the start.** If you just did it, the quickest fix is to undo it (Ctrl + Z). (our note)
2. **The order changed when you dragged actions.** Check that the start and end of the inner block are both inside the outer block. A `Loop` that starts inside an `If` must end inside the same `If`. (our note)
3. **You can't tell where the problem is.** Collapse the blocks one by one, and the one without a match is left over. Work upward from the line with the error. (our note)

## Make it less likely

- When you move a block, select everything from its start to its end before you cut it. (our note)
- When a block gets long, move its contents to a subflow. The nesting gets shallower and easier to count. (our note)

## Related errors

- [Syntax error]({{ '/en/errors/syntax-error/' | relative_url }})
- [Failed to start the flow]({{ '/en/errors/flow-not-start/' | relative_url }})
- [Build a flow that doesn't stop (error handling basics)]({{ '/en/errors/error-handling/' | relative_url }})

## Related feature articles

- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})
- [PAD features: Error handling, debugging, and testing]({{ '/en/features/pad-features-debug-test/' | relative_url }})
