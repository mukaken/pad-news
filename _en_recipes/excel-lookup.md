---
layout: post
title: "Match up two tables (instead of VLOOKUP)"
date: 2026-12-25 16:04:00 +0900
group: excel
categories: [recipes]
summary: "Use a shared column, such as a product code, and the Join data tables action to put two tables side by side."
sources:
  - title: "Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "Variable actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
---

This is for jobs like adding product names from a product master to a list of sales. You join the tables inside PAD, without entering any formulas.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. Use **Launch Excel** and **Read from Excel worksheet** to read the sales table. Rename the variable to `Sales`.
2. Read the product master in the same way, and rename the variable to `Products`. If it's in a different workbook, also rename the "Launch Excel" variable to `MasterExcel` so that you don't mix them up. For both tables, turn on "First line of range contains column names".
3. **Join data tables**: Enter `%Sales%` in "First data table" and `%Products%` in "Second data table".
   {% include shot.html file="features/variables-data-table/14-join-data-tables.webp" alt="Settings dialog of the Join data tables action, in Japanese" w="582" h="395" %}
   - Select a "Join operation". The table below shows how to choose.
   - Select "Edit" for "Join rules", and create a condition that "Product code" is equal in both tables.
4. **Write to Excel worksheet**: Switch to the sheet you want to write to, put the headings in row 1, and then write `%JoinedDataTable%` to "Column" `A`, "Row" `2`.
   {% include shot.html file="features/excel/14-write-to-excel-worksheet.webp" alt="Settings dialog of the Write to Excel worksheet action, in Japanese" w="618" h="468" %}
5. **Close Excel**: Close the workbook you wrote to with "Save document". If you opened the product master as a different workbook, add another "Close Excel" and close `%MasterExcel%` with "Do not save document".

## How to choose a join operation

| Option | Rows that remain | When to use it |
|---|---|---|
| Inner (default) | Only rows found in both tables | You want only the matches |
| Left | All rows of the first table | You want it to work like VLOOKUP |
| Full | All rows found in either table | You want to find items that are in only one table |

## Watch out for

- **With the default, Inner, rows for products that aren't in the master disappear**. Compare `%Sales.RowsCount%` with `%JoinedDataTable.RowsCount%` to make sure the number of rows hasn't gone down.
- **The number `1001` and the text `1001` might not be treated as the same value**. Read both tables with the same "Get cell(s) contents as" setting so that they match.
- **If the master has two rows with the same code, the matching sales rows are doubled too**. Remove duplicates first.
- When both tables have a column with the same name, the official documentation doesn't say what the column names in the result will be. Run the flow once and check what's in the variable.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})

## Related recipes

- [Copy only the rows that match a condition to another sheet]({{ '/en/recipes/excel-filter-rows/' | relative_url }})
- [Remove duplicate rows from Excel]({{ '/en/recipes/excel-remove-duplicates/' | relative_url }})
- [Read Excel dates and amounts in the form you want]({{ '/en/recipes/excel-date-format/' | relative_url }})

## Related errors

- [Column or property not found]({{ '/en/errors/column-not-found/' | relative_url }})
