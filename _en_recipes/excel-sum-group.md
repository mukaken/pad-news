---
layout: post
title: "Add up a total for each person"
date: 2026-12-25 16:10:00 +0900
group: excel
categories: [recipes]
summary: "Make a list of people without duplicates, filter for one person at a time, and add up the amounts. Also shows how to do it all at once with SQL."
sources:
  - title: "Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "Variable actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "Loop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "Database actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/database"
  - title: "Run SQL queries on Excel files (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/sql-queries-excel"
---

This does the kind of summary you'd make with a PivotTable or SUMIF, inside a flow.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. Open the workbook with **Launch Excel**, and use **Read from Excel worksheet** to read the table with "First line of range contains column names" turned on.
2. **Retrieve data table column into list**: Enter `Owner` in "Column name or index".
   {% include shot.html file="features/variables/12-retrieve-data-table-column-into-list.webp" alt="Settings dialog of the Retrieve data table column into list action, in Japanese" w="618" h="418" %}
3. **Remove duplicate items from list**: Specify `%ColumnAsList%`.
4. **For each**: Process `%ColumnAsList%` one item at a time. Rename the variable in "Store into" to `Person`.
   1. **Filter data table**: Filter for the rows where `Owner` is equal to `%Person%`.
      {% include shot.html file="features/variables-data-table/12-filter-data-table.webp" alt="Settings dialog of the Filter data table action, in Japanese" w="582" h="393" %}
   2. **Set variable**: Set the variable `Total` to `0`.
   3. **For each**: Process `%FilteredDataTable%` one row at a time. Rename the variable to `Row`, and place **Increase variable** inside. Enter `%Total%` in "Variable name" and `%Row['Amount']%` in "Increase by".
      {% include shot.html file="features/variables/17-increase-variable.webp" alt="Settings dialog of the Increase variable action, in Japanese" w="658" h="318" %}
   4. Switch to the results sheet with **Set active Excel worksheet**, and find the row to write to with **Get first free column or row from Excel worksheet**. Write `%Person%` to "Column" `A` and `%Total%` to "Column" `B`, both in "Row" `%FirstFreeRow%`. Put the headings in row 1 of the results sheet beforehand.
5. **Close Excel**: Change "Before closing Excel" to "Save document".

## Do it all at once with SQL

When there are a lot of rows, you can also treat the workbook like a database.

1. **Open SQL connection**: Enter the following in "Connection string". `%ExcelFile%` is the full path of the workbook.
   {% include shot.html file="features/database/01-open-sql-connection.webp" alt="Settings dialog of the Open SQL connection action, in Japanese" w="582" h="393" %}

   ```
   Provider=Microsoft.ACE.OLEDB.12.0;Data Source=%ExcelFile%;Extended Properties="Excel 12.0 Xml;HDR=YES";
   ```

2. **Execute SQL statement**: Enter the following in "SQL statement". The result goes into `%QueryResult%`.
   {% include shot.html file="features/database/02-execute-sql-statement.webp" alt="Settings dialog of the Execute SQL statement action, in Japanese" w="582" h="543" %}

   ```sql
   SELECT [Owner], SUM([Amount]) AS [Total] FROM [Sheet1$] GROUP BY [Owner]
   ```

   Change `Sheet1` to the actual sheet name. Keep the `$` at the end. The first row is used as the column names.

3. Add **Close SQL connection**.

This method requires Microsoft 365 Access Runtime to be installed. It can't open password-protected workbooks.

## Watch out for

- **Reset `Total` to 0 in step 4.2, inside the outer loop**. If you put it outside, you keep adding to the previous person's total.
- **When you put one loop inside another, give the variables names you can tell apart**. If the names are the same, the inner loop overwrites the outer value, and step 4.4 can't write the person's name correctly.
- **You get an error if text ends up in "Increase by"**. Check that the amount column has no `-` or blanks. As a rule, read the table with "Typed values".

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})
- [PAD actions: Word, PowerPoint, Access, and databases]({{ '/en/features/pad-actions-word-access-database/' | relative_url }})

## Related recipes

- [Copy only the rows that match a condition to another sheet]({{ '/en/recipes/excel-filter-rows/' | relative_url }})
- [Remove duplicate rows from Excel]({{ '/en/recipes/excel-remove-duplicates/' | relative_url }})
- [Add a row below the last row in Excel]({{ '/en/recipes/excel-append-row/' | relative_url }})

## Related errors

- [The types don't match, or an operator can't be applied]({{ '/en/errors/type-mismatch/' | relative_url }})
- [Error in SQL statement]({{ '/en/errors/sql-statement-error/' | relative_url }})
- [Can't connect to data source]({{ '/en/errors/db-connect-failed/' | relative_url }})
