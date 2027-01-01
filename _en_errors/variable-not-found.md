---
layout: post
title: "A variable doesn't exist or isn't initialized"
date: 2026-12-25 16:03:00 +0900
group: design
categories: [errors]
summary: "Besides a mistyped name, the cause can be a variable that's created only inside an If, or one from an action you deleted."
messages:
  - "Variable '…' doesn't exist."
  - "Variable '…' is defined but not initialized. Make sure that the action's produced variable is '…'."
---

The first error means that no variable with that name exists anywhere in the flow. The second means that the name exists, but the variable doesn't have a value yet.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Our translation of messages in the Japanese app. The English app may word them differently. "…" stands for a name or a value:

- Variable '…' doesn't exist.
- Variable '…' is defined but not initialized. Make sure that the action's produced variable is '…'.

## Possible causes and fixes

1. **The name is mistyped.** Don't type it. Select it from `{x}` on the right side of the field. (our note)
2. **You deleted or disabled the action that creates the variable.** Actions create variables. If you delete the original action, the variable goes away too. (our note)
3. **You renamed the variable.** If you changed the name under "Variables produced" in the action, search the flow for places that still use the old name. (in-app help, our note)
4. **The flow hasn't gone through that part yet.** Suspect this when the message says "not initialized". Maybe the variable is created in only one branch of an If, error handling skipped the action, or a loop didn't run even once. (in-app help, our note)
   - If you use "Set variable" at the start of the flow to set an empty value or `0`, the flow doesn't stop, whichever path it takes.
5. **You ran the flow from partway through.** When you start with "Run from here", the actions above that point don't run, so their variables have no values. (our note)

## Related errors

- [Syntax error]({{ '/en/errors/syntax-error/' | relative_url }})
- [Column or property not found]({{ '/en/errors/column-not-found/' | relative_url }})
- [Excel instance isn't initialized]({{ '/en/errors/excel-instance-lost/' | relative_url }})

## Related feature articles

- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})
