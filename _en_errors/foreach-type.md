---
layout: post
title: "Expression must be a list, datatable, or datarow"
date: 2026-12-25 16:05:00 +0900
group: design
categories: [errors]
summary: "You get this error when you give For each a single value. A common case is that the Excel read setting is still The value of a single cell."
messages:
  - "Expression '…' must be a list, datatable, or datarow."
---

"For each" is an action that loops through a list, a table (data table), or a single row of a table. If you give it anything else, you get this error.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Our translation of messages in the Japanese app. The English app may word them differently. "…" stands for a name or a value:

- Expression '…' must be a list, datatable, or datarow.

## Possible causes and fixes

1. **You're reading only one cell from Excel.** Check whether "Retrieve" in "Read from Excel worksheet" is still set to the default, "The value of a single cell". Change it to "All available values from worksheet". (our note)
2. **You're passing plain text.** If you read the contents of a file as one long piece of text, turn it into a list with "Split text". (our note)
3. **You're passing an API response as is.** Use "Convert JSON to custom object" first, and then specify the list inside the object, for example `%JsonAsCustomObject.items%`. (our note)
4. **There's only one email or file.** Actions such as "Get files in folder" return a list even when there's only one item, so you can pass the result as is. Check that you aren't passing a single item that you took out with `[0]`. (our note)
5. **You just want to repeat something a set number of times.** Use "Loop" instead of passing a number. (our note)

## Related errors

- [The types don't match, or an operator can't be applied]({{ '/en/errors/type-mismatch/' | relative_url }})
- [A variable doesn't exist or isn't initialized]({{ '/en/errors/variable-not-found/' | relative_url }})
- [Index is out of range]({{ '/en/errors/index-out-of-range/' | relative_url }})

## Related recipes

- [Process Excel one row at a time]({{ '/en/recipes/excel-loop-rows/' | relative_url }})

## Related feature articles

- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})
- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})
