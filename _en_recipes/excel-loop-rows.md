---
layout: post
title: "Process Excel one row at a time"
date: 2026-12-25 16:00:00 +0900
group: excel
categories: [recipes]
summary: "Read the whole table at once, and then take out one row at a time with For each. You can refer to columns by heading instead of number."
sources:
  - title: "Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "Loop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

You read the whole table just once, and then take out one row at a time inside PAD. The flow is shorter than one that goes back to read each cell.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. **Launch Excel**: Change "Launch Excel" to "and open the following document", and specify the workbook in "Document path".
   {% include shot.html file="features/excel/01-launch-excel.webp" alt="Settings dialog of the Launch Excel action, in Japanese" w="618" h="418" %}
2. **Read from Excel worksheet**: Change "Retrieve" to "All available values from worksheet". Open "Advanced", and turn on "First line of range contains column names".
   {% include shot.html file="features/excel/13-read-from-excel-worksheet.webp" alt="Settings dialog of the Read from Excel worksheet action, in Japanese" w="618" h="494" %}
3. **Close Excel**: The values you read stay in the variable `%ExcelData%`, so you can close the workbook here.
4. **For each**: Enter `%ExcelData%` in "Value to iterate". Each row goes into `%CurrentItem%`.
   {% include shot.html file="features/loops/01-for-each.webp" alt="Settings dialog of the For each action, in Japanese" w="658" h="314" %}
   - Inside the loop, get a value by its heading, as in `%CurrentItem['Name']%`.

## Settings that matter

- When you turn on the setting in step 2, the first row isn't included in the data. If you leave it off, the heading row is processed as the first item too.
- If you don't use headings, specify the column by number, as in `%CurrentItem[0]%`. Numbers start at 0, and 0 is the leftmost column.
- To process only some of the rows, enter something like `%ExcelData[0:10]%` in "Value to iterate". This example takes the first 10 rows.

## Watch out for

- **If the heading text differs even slightly, you get an error**. Check for spaces before and after the text, full-width and half-width characters (if you work with Japanese text), and line breaks inside the cell.
- **The default for "Retrieve" is "The value of a single cell"**. If you forget to change it, you get a single value instead of a table, and you can't loop through it.
- **Empty rows below the table might come along too**. Under "Advanced", turn on the option to remove empty columns on the right and empty rows at the end, or start the loop with an If that runs "Next loop" when a required column is empty.
- The sheet that's read is the one that shows when the workbook opens. To read a different sheet, switch to it first with "Set active Excel worksheet".

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})

## Related recipes

- [Write each result back to the same row in Excel]({{ '/en/recipes/excel-write-status/' | relative_url }})
- [Carry on with the rest when one item fails]({{ '/en/recipes/flow-skip-error/' | relative_url }})
- [Fill in a web form from an Excel list, one row at a time]({{ '/en/recipes/web-form-from-excel/' | relative_url }})

## Related errors

- [Column or property not found]({{ '/en/errors/column-not-found/' | relative_url }})
- [Expression must be a list, datatable, or datarow]({{ '/en/errors/foreach-type/' | relative_url }})
- [Failed to open Excel document]({{ '/en/errors/excel-file-open-error/' | relative_url }})
