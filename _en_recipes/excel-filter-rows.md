---
layout: post
title: "Copy only the rows that match a condition to another sheet"
date: 2026-12-25 16:03:00 +0900
group: excel
categories: [recipes]
summary: "Narrow the rows down with Filter data table and write them to a new sheet. No loop and no If needed."
sources:
  - title: "Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "Variable actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

You can filter for something like "only the rows whose status is Not processed" with a single action. The original table doesn't change.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. **Launch Excel**: Open the workbook you want to work with.
2. **Read from Excel worksheet**: Set "Retrieve" to "All available values from worksheet", and turn on "First line of range contains column names".
   {% include shot.html file="features/excel/13-read-from-excel-worksheet.webp" alt="Settings dialog of the Read from Excel worksheet action, in Japanese" w="618" h="494" %}
3. **Filter data table**: Enter `%ExcelData%` in "Data table", and select "Edit" for "Filters to apply". Set the column name, operator, and value, and then save. The result goes into `%FilteredDataTable%`.
   {% include shot.html file="features/variables-data-table/12-filter-data-table.webp" alt="Settings dialog of the Filter data table action, in Japanese" w="582" h="393" %}
4. **Add new worksheet**: Enter a name in "New worksheet name", and set "Add worksheet as" to "Last worksheet".
   {% include shot.html file="features/excel/06-add-new-worksheet.webp" alt="Settings dialog of the Add new worksheet action, in Japanese" w="618" h="418" %}
5. **Set active Excel worksheet**: Specify the sheet you created in step 4 by name.
6. **Write to Excel worksheet**: Write the headings to `A1`. You can pass them in "Value to write" as a one-row table, such as `%{['Date', 'Customer', 'Amount']}%`.
7. **Write to Excel worksheet**: Write `%FilteredDataTable%` to "Column" `A`, "Row" `2`.
   {% include shot.html file="features/excel/14-write-to-excel-worksheet.webp" alt="Settings dialog of the Write to Excel worksheet action, in Japanese" w="618" h="468" %}
8. **Close Excel**: Close the workbook with "Save document".

## Settings that matter

- You can combine conditions with "AND" and "OR". When you mix them, "AND" is evaluated first.
- The value to compare with can also be a variable you created earlier. For example, prepare a variable named `Today` and enter `%Today%`.
- `%FilteredDataTable.RowsCount%` tells you how many rows are left. You can use it to branch, for example to send a notification only when there are 0 rows.

## Watch out for

- **Uppercase and lowercase are treated as different by default**. If you don't want that, turn off "Match case".
- **If a column mixes numbers and text, you get a type mismatch error**. In step 2, set "Get cell(s) contents as" under "Advanced" to "Plain text", and everything becomes text. However, numbers can then no longer be compared correctly by size.
- **These steps assume that writing a table doesn't include its headings**. That's why step 6 writes the headings separately. If you end up with two heading rows, remove step 6 and set "Row" in step 7 to `1`.
- **The second time you run the flow, it stops at step 4**. That's because you can't add a sheet when one with the same name already exists. Put the date in the sheet name, or check first with "Get all Excel worksheets".

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})

## Related recipes

- [Add up a total for each person]({{ '/en/recipes/excel-sum-group/' | relative_url }})
- [Match up two tables (instead of VLOOKUP)]({{ '/en/recipes/excel-lookup/' | relative_url }})
- [Process Excel one row at a time]({{ '/en/recipes/excel-loop-rows/' | relative_url }})

## Related errors

- [The types don't match, or an operator can't be applied]({{ '/en/errors/type-mismatch/' | relative_url }})
- [Can't find, add, or rename a worksheet]({{ '/en/errors/excel-worksheet-error/' | relative_url }})
- [Column or property not found]({{ '/en/errors/column-not-found/' | relative_url }})
