---
layout: post
title: "Carry on with the rest when one item fails"
date: 2026-12-25 16:43:00 +0900
group: flow
categories: [recipes]
summary: "Wrap the steps inside the loop in an error handling block, record only the items that failed, and move on to the next one."
sources:
  - title: "Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "Variable actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "Loop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "Flow control actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "Handle errors in desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

This prevents the situation where the flow stops at item 3 of 100 and none of the rest get done. The flow skips the items that fail and leaves a record so that someone can look at them later.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. Use **Launch Excel** and **Read from Excel worksheet** to read the list with column names. Keep the workbook open.
2. **Set variable**: Set the variable `RowNumber` to `1`. 1 is the number of the heading row.
3. **For each**: Process `%ExcelData%` one row at a time.
   1. **Increase variable**: Add `1` to `%RowNumber%`.
      {% include shot.html file="features/variables/17-increase-variable.webp" alt="Settings dialog of the Increase variable action, in Japanese" w="658" h="318" %}
   2. **Set variable**: Set the variable `Result` to `Done`.
   3. **On block error**:
      {% include shot.html file="features/flow-control/08-on-block-error.webp" alt="Settings dialog of the On block error action, in Japanese" w="668" h="539" %}
      - Under "New rule" for "All errors (default)", select "Set variable" and set `Result` to `Error`.
      - Select "Continue flow run", and then choose "Go to end of block".
      - Turn on "Handle flow terminating errors".
   4. Put all the steps for one item inside the block (above End).
   5. Below the block's End, add **Write to Excel worksheet**, and write `%Result%` to the result column in "Row" `%RowNumber%`. If you add **Save Excel** right after it, the record remains even if the flow stops partway through.
4. **Close Excel**: Close it with "Save document".

If all goes well, the row gets `Done`. If something fails along the way, it gets `Error` instead.

## Settings that matter

- If you also want to record what the error was, add **Get last error** before step 3.5 and turn on "Clear error". The details go into `%LastError.Message%`. If you don't clear the error, you might pick up the previous error for the next item.
- When the flow finishes, count the `Error` rows and send a notification so that nothing gets overlooked.

## Watch out for

- **Put the block inside the loop**. If you wrap the outside of the loop, a single failure skips everything that's left.
- **If "Handle flow terminating errors" is off, some errors aren't caught**. Examples are going past the end of a list and dividing by 0.
- **If the screen that failed stays open, the next item fails too**. At the start of the block, add steps that return to the usual screen.
- **If an action inside the block has its own "On error" settings, those apply first**.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})

## Related recipes

- [Write each result back to the same row in Excel]({{ '/en/recipes/excel-write-status/' | relative_url }})
- [Try again a few times until it works]({{ '/en/recipes/flow-retry/' | relative_url }})
- [Email yourself a screenshot when the flow fails]({{ '/en/recipes/flow-notify-error/' | relative_url }})

## Related errors

- [Build a flow that doesn't stop (error handling basics)]({{ '/en/errors/error-handling/' | relative_url }})
- [Index is out of range]({{ '/en/errors/index-out-of-range/' | relative_url }})
- [Expression couldn't be evaluated, or division by 0]({{ '/en/errors/expression-failed/' | relative_url }})
