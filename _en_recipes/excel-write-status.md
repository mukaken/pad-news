---
layout: post
title: "Write each result back to the same row in Excel"
date: 2026-12-25 16:06:00 +0900
group: excel
categories: [recipes]
summary: "Keep count of the row number yourself as you loop, and write Done or the error details back to the original row."
sources:
  - title: "Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "Variable actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "Loop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "Conditional actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

If you record in the table how far you've got, you can pick up where you left off even if the flow stops partway. Inside the loop, you can't tell which row you're on, so you count with a variable.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. Use **Launch Excel** and **Read from Excel worksheet** to read the table, with "First line of range contains column names" turned on. Leave the workbook open.
2. **Set variable**: Set the variable `RowNumber` to `1`. 1 is the number of the heading row.
3. **For each**: Enter `%ExcelData%` in "Value to iterate".
   1. **Increase variable**: Enter `%RowNumber%` in "Variable name" and `1` in "Increase by". This gives you the number of the current row.
      {% include shot.html file="features/variables/17-increase-variable.webp" alt="Settings dialog of the Increase variable action, in Japanese" w="658" h="318" %}
   2. **If**: When `%CurrentItem['Status']%` is "Equal to (=)" `Done`, run **Next loop**.
      {% include shot.html file="features/conditionals/05-if.webp" alt="Settings dialog of the If action, in Japanese" w="658" h="388" %}
   3. Do the work for that row.
   4. **Write to Excel worksheet**: Write `Done` to "Column" `F`, "Row" `%RowNumber%`. Change `F` to match your "Status" column.
      {% include shot.html file="features/excel/14-write-to-excel-worksheet.webp" alt="Settings dialog of the Write to Excel worksheet action, in Japanese" w="618" h="468" %}
   5. **Save Excel**: Leave it set to "Save document".
      {% include shot.html file="features/excel/03-save-excel.webp" alt="Settings dialog of the Save Excel action, in Japanese" w="618" h="418" %}
4. **Close Excel**: Close the workbook with "Save document".

## Settings that matter

- **Put the addition at the very top of the loop**. If you put it at the end, rows you skip with "Next loop" aren't counted, and you write to the wrong rows.
- If you save after each row, the marks on the finished rows remain even if the flow stops partway. If there are many rows and it takes too long, save less often.
- If the headings are in row 3, set the starting value of `RowNumber` to `3`. Also use "Values from a range of cells" to read the range starting from row 3.

## Watch out for

- **If you sort or delete rows after you read the table, the numbers no longer match**. Don't move the rows on the sheet until you've written the results back.
- **If you filter `%ExcelData%` before you loop, the row numbers don't match**. Don't filter it. Skip rows with If, as in step 3.2.
- Writing to the sheet doesn't change what's in the variable `%ExcelData%`.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})

## Related recipes

- [Process Excel one row at a time]({{ '/en/recipes/excel-loop-rows/' | relative_url }})
- [Carry on with the rest when one item fails]({{ '/en/recipes/flow-skip-error/' | relative_url }})
- [Add a row below the last row in Excel]({{ '/en/recipes/excel-append-row/' | relative_url }})

## Related errors

- [Failed to read from or write to Excel]({{ '/en/errors/excel-busy/' | relative_url }})
- [Can't save the Excel file, or it's read-only]({{ '/en/errors/excel-file-in-use/' | relative_url }})
