---
layout: post
title: "Index is out of range"
date: 2026-12-25 16:06:00 +0900
group: design
categories: [errors]
summary: "PAD counts lists and tables from 0. Check for a mismatch between the item count and the last index, and what happens when there are 0 items."
messages:
  - "Item index is out of range"
  - "Column index is out of range"
  - "Index '…' is out of range."
sources:
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
  - title: "Handle errors in desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors"
---

You get this error when you ask for a position that doesn't exist in a list or table.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- Item index is out of range
- Column index is out of range

Our translation of messages in the Japanese app. The English app may word them differently. "…" stands for a name or a value:

- Index '…' is out of range.

## Possible causes and fixes

1. **You're counting from 1.** Indexes in PAD start at 0. The last item in a list of 5 is `[4]`. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types))
2. **The Loop runs one time too many.** If you start from `0`, the end is `%List.Count - 1%`. With `%List.Count%`, the flow stops on the last pass. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types), our note)
3. **There were 0 items.** If a search finds nothing or there are no emails, even `[0]` stops the flow. First use "If" to check that `%Files.Count%` is greater than `0`. (our note)
4. **You're removing items along the way.** When you remove an item inside a loop, the indexes of the remaining items shift. Remove items from the end toward the start, or add only the items you want to keep to a new list. (our note)
5. **There are fewer columns than you expected.** In a CSV file or the result of "Split text", the number of items can differ from row to row. Check the count for each row. (our note)

## Make it less likely

- If you don't need to loop by index, use "For each". That rules out index mistakes. (our note)
- When the wrong index is in an expression such as `%List[5]%`, an action's "On error" settings can't catch the mistake. Put the actions inside "On block error" and turn on "Handle flow terminating errors". ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors))
- When an index you enter in an action's settings is out of range, as in "Remove item from list", that action's "On error" settings can catch it. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables#removeitemfromlist))

## Related errors

- [Column or property not found]({{ '/en/errors/column-not-found/' | relative_url }})
- [Expression must be a list, datatable, or datarow]({{ '/en/errors/foreach-type/' | relative_url }})
- [Build a flow that doesn't stop (error handling basics)]({{ '/en/errors/error-handling/' | relative_url }})

## Related recipes

- [Carry on with the rest when one item fails]({{ '/en/recipes/flow-skip-error/' | relative_url }})

## Related feature articles

- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})
