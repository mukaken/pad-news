---
layout: post
title: "Remove duplicate rows from Excel"
date: 2026-12-25 16:05:00 +0900
group: excel
categories: [recipes]
summary: "One way deletes rows where every column is the same. The other checks for duplicates in just one column, such as an employee ID."
sources:
  - title: "Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "Variable actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "Loop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

The actions you use depend on whether you want to delete rows that are "the same all the way across" or rows that have "the same ID".

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Delete rows that are identical

1. Open the workbook with **Launch Excel**, and then use **Read from Excel worksheet** to read "All available values from worksheet", with "First line of range contains column names" turned on.
2. **Set variable**: Set the variable `LastRow` to `%ExcelData.RowsCount + 1%`. This is the number of the last row before you delete the duplicates (when the headings are in row 1).
3. **Delete duplicate rows from data table**: Enter `%ExcelData%` in "Data table". This doesn't create a new variable. It changes what's in `%ExcelData%`.
   {% include shot.html file="features/variables-data-table/09-delete-duplicate-rows-from-data-table.webp" alt="Settings dialog of the Delete duplicate rows from data table action, in Japanese" w="618" h="418" %}
4. **Clear cells in Excel worksheet**: Set "Start column" to `A`, "Start row" to `2`, "End column" to the rightmost column of the table, and "End row" to `%LastRow%` to empty everything below the headings.
   {% include shot.html file="features/excel/17-clear-cells.webp" alt="Settings dialog of the Clear cells in Excel worksheet action, in Japanese" w="618" h="518" %}
5. **Write to Excel worksheet**: Write `%ExcelData%` to "Column" `A`, "Row" `2`.
6. **Close Excel**: Close the workbook with "Save document".

## Check just one column

This example keeps only the first of the rows that have the same employee ID, and writes the result to a different sheet. First, read the table with "First line of range contains column names" turned on, as in step 1 above. Prepare the sheet you want to write to with the headings in row 1, and switch to it with **Set active Excel worksheet**.

1. **Retrieve data table column into list**: Enter `Employee ID` in "Column name or index". The result goes into `%ColumnAsList%`.
   {% include shot.html file="features/variables/12-retrieve-data-table-column-into-list.webp" alt="Settings dialog of the Retrieve data table column into list action, in Japanese" w="618" h="418" %}
2. **Remove duplicate items from list**: Specify `%ColumnAsList%`. The list of IDs no longer has duplicates.
   {% include shot.html file="features/variables/09-remove-duplicate-items-from-list.webp" alt="Settings dialog of the Remove duplicate items from list action, in Japanese" w="658" h="320" %}
3. **Set variable**: Set the variable `OutRow` to `2`. This is the first row to write to.
4. **For each**: Process `%ColumnAsList%` one item at a time.
   1. **Filter data table**: Filter for the rows where `Employee ID` is equal to `%CurrentItem%`.
   2. **Write to Excel worksheet**: On the sheet you want to write to, write `%FilteredDataTable[0:1]%` to "Column" `A`, "Row" `%OutRow%`. This is the first row for that ID.
   3. **Increase variable**: Add `1` to `%OutRow%`.
5. **Close Excel**: Close the workbook with "Save document".

If you need only one value from the first row, use `%FilteredDataTable[0]['Name']%`.

## Watch out for

- **If you skip the clearing in step 4, old rows stay at the bottom, one for each row you removed**. Always include it when you write back to the original sheet. If you write to a different sheet, you don't need to clear anything, and you can keep the original table too.
- **If a column mixes numbers and text, you get an error**. When you read the table, set "Get cell(s) contents as" to "Plain text" so that everything is the same type.
- **Rows are treated as different even if the only difference is a space before or after the text**. If a duplicate won't go away, suspect spaces first.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})

## Related recipes

- [Match up two tables (instead of VLOOKUP)]({{ '/en/recipes/excel-lookup/' | relative_url }})
- [Combine the Excel files in a folder into one sheet]({{ '/en/recipes/excel-merge-files/' | relative_url }})
- [Add up a total for each person]({{ '/en/recipes/excel-sum-group/' | relative_url }})

## Related errors

- [The types don't match, or an operator can't be applied]({{ '/en/errors/type-mismatch/' | relative_url }})
- [Column or property not found]({{ '/en/errors/column-not-found/' | relative_url }})
