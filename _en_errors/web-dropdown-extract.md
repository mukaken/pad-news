---
layout: post
title: "Can't select from a drop-down list, or extract web data"
date: 2026-12-25 16:26:00 +0900
group: web
categories: [errors]
summary: "Option text that doesn't match, elements that only look like a drop-down list, and tables that aren't real tables. This article covers errors in selecting options and extracting data."
messages:
  - "List doesn't contain option '…'."
  - "Drop-down list with selector '…' not found."
  - "List doesn't contain option with index '…'."
  - "Failed to extract data (element wasn't found)."
  - "Failed to extract data. HTML table wasn't found."
  - "Pager operation failed (pager container element wasn't found)."
---

These errors come from "Set drop-down list value on web page" and "Extract data from web page".

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts. "…" stands for a name or a value:

- List doesn't contain option '…'.

Our translation of messages in the Japanese app. The English app may word them differently:

- Drop-down list with selector '…' not found.
- List doesn't contain option with index '…'.
- Failed to extract data (element wasn't found).
- Failed to extract data. HTML table wasn't found.
- Pager operation failed (pager container element wasn't found).

## When you can't select from a drop-down list

1. **The option text is different.** Check for leading and trailing spaces, full-width and half-width characters (on Japanese pages), and differences such as "New York" and "New York City". If a slight difference is acceptable, turn on "Use regular expressions". (our note)
2. **The index is counted differently.** Option indices start at 1, unlike the items in a list variable, which start at 0. Also check that the index isn't higher than the actual number of options. (in-app help, our note)
3. **It only looks like a drop-down list.** If the page builds the list from ordinary elements instead of an HTML `select`, this action might not be able to select from it. Open the list with "Click link on web page", and then click the option that appears. (our note)
4. **The list stays empty until you select a previous item.** On a page where the cities appear only after you select a state, for example, add an action that waits for the options to appear. (our note)
5. **You see "Drop-down list with selector '…' not found".** The selector doesn't match. Check it with "Test" in the selector builder, and if the test fails, fix it with "Repair". ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/set-drop-down-list-value-fails))

## When you can't extract data

1. **The flow extracts the data before the table appears.** Use "Wait for web page content" to wait until text in the table appears. (in-app help)
2. **The page's structure changed.** Clear the extraction settings, and capture the data again with the live web helper. (in-app help, our note)
3. **It isn't an HTML table.** Some pages show what looks like a table but don't build it with `table`. Select the same item in the first row and then in the second row, and extract the data as a list. (our note)
4. **The element that goes to the next page isn't found.** Capture the pager again. If the flow stops only on the last page, set "Max web pages to process" to the actual number of pages. (our note)

## Related errors

- [Element with the selector not found]({{ '/en/errors/web-element-not-found/' | relative_url }})
- [Can't click a link or press a button on a web page]({{ '/en/errors/web-click-failed/' | relative_url }})
- [Column or property not found]({{ '/en/errors/column-not-found/' | relative_url }})

## Related feature articles

- [PAD actions: Browser automation and HTTP]({{ '/en/features/pad-actions-browser-http/' | relative_url }})
