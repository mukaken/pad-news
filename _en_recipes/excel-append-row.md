---
layout: post
title: "Add a row below the last row in Excel"
date: 2026-12-25 16:01:00 +0900
group: excel
categories: [recipes]
summary: "Find the number of the first empty row and write there. Also shows how to write a whole row at once."
sources:
  - title: "Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

First find out how far the sheet is filled in, and then write to the next row. This is the basic pattern for adding items one at a time to a list that you use as a record.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. **Launch Excel**: Use "and open the following document" to open the workbook you want to add to.
2. **Get first free column or row from Excel worksheet**: The number of the first empty row goes into the variable `%FirstFreeRow%`.
   {% include shot.html file="features/excel/37-get-first-free-column-or-row.webp" alt="Settings dialog of the Get first free column or row from Excel worksheet action, in Japanese" w="618" h="418" %}
3. **Write to Excel worksheet**: Enter the value for the first column in "Value to write", set "Write mode" to "On specified cell", and enter `A` in "Column" and `%FirstFreeRow%` in "Row".
   {% include shot.html file="features/excel/14-write-to-excel-worksheet.webp" alt="Settings dialog of the Write to Excel worksheet action, in Japanese" w="618" h="468" %}
4. Write the remaining columns in the same way, changing "Column" to `B`, `C`, and so on.
5. **Close Excel**: Change "Before closing Excel" to "Save document".
   {% include shot.html file="features/excel/04-close-excel.webp" alt="Settings dialog of the Close Excel action, in Japanese" w="618" h="418" %}

## Write a whole row at once

If you pass a table with just one row to "Value to write", the values continue into the columns to the right. Steps 3 and 4 then take a single action.

`%{['2026-12-25', Name, Amount]}%`

`Name` and `Amount` are variables. Put one `%` at the start and one at the end of the whole expression.

## Watch out for

- **The default for "Close Excel" is "Do not save document"**. If you forget to change it, the row you added is lost.
- **If you pass a list, it's written down the column, not across the row**. To write the values side by side, pass them as a table, as shown above.
- **Step 2 checks whether an entire row is empty**. If there are notes or another table beside your table, you might get a row below those instead. In that case, use "Get first free row on column from Excel worksheet" to check only one column of your table. Specify a column that always has a value, with no empty cells partway down.
- "Append cells in Excel worksheet" pastes copied cells below the last row. It has no field for entering a variable's value.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})

## Related recipes

- [Write each result back to the same row in Excel]({{ '/en/recipes/excel-write-status/' | relative_url }})
- [Combine the Excel files in a folder into one sheet]({{ '/en/recipes/excel-merge-files/' | relative_url }})
- [Keep a text log of what the flow did and when]({{ '/en/recipes/flow-log-file/' | relative_url }})

## Related errors

- [Failed to read from or write to Excel]({{ '/en/errors/excel-busy/' | relative_url }})
- [Can't save the Excel file, or it's read-only]({{ '/en/errors/excel-file-in-use/' | relative_url }})
