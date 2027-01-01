---
layout: post
title: "Combine the Excel files in a folder into one sheet"
date: 2026-12-25 16:02:00 +0900
group: excel
categories: [recipes]
summary: "Open the workbooks one at a time, read them, and write the data one after another to the free rows of a summary workbook."
sources:
  - title: "Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "Folder actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/folder"
  - title: "Loop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "Conditional actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
  - title: "Variable data type properties (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

This turns workbooks with the same layout, split up by branch or by month, into a single list. You keep the summary workbook open while you open and close the source workbooks in turn.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Before you start

Create a summary workbook and enter the headings in row 1. Put it in a different folder from the source workbooks.

## Steps

1. **Launch Excel**: Open the summary workbook. Under "Variables produced", rename the variable to `SummaryExcel`.
2. **Get files in folder**: In "Folder", enter the location of the source workbooks, and in "File filter", enter `*.xlsx`.
   {% include shot.html file="features/folder/03-get-files-in-folder.webp" alt="Settings dialog of the Get files in folder action, in Japanese" w="582" h="417" %}
3. **For each**: Enter `%Files%` in "Value to iterate".
   1. **If**: Enter `%StartsWith(CurrentItem.Name, '~$', False)%` in "First operand", set "Operator" to "Equal to (=)", and enter `%True%` in "Second operand". Place **Next loop** inside it.
      {% include shot.html file="features/conditionals/05-if.webp" alt="Settings dialog of the If action, in Japanese" w="658" h="388" %}
   2. **Launch Excel**: Use "and open the following document" to open `%CurrentItem.FullName%`. Turn on "Open as ReadOnly", and rename the variable to `SourceExcel`.
   3. **Read from Excel worksheet**: Read "All available values from worksheet" from `%SourceExcel%`. Turn on "First line of range contains column names".
   4. **Close Excel**: Close `%SourceExcel%`.
   5. **Get first free column or row from Excel worksheet**: Set "Excel instance" to `%SummaryExcel%`.
      {% include shot.html file="features/excel/37-get-first-free-column-or-row.webp" alt="Settings dialog of the Get first free column or row from Excel worksheet action, in Japanese" w="618" h="418" %}
   6. **Write to Excel worksheet**: Write `%ExcelData%` to "Column" `A`, "Row" `%FirstFreeRow%` of `%SummaryExcel%`.
      {% include shot.html file="features/excel/14-write-to-excel-worksheet.webp" alt="Settings dialog of the Write to Excel worksheet action, in Japanese" w="618" h="468" %}
4. **Close Excel**: Close `%SummaryExcel%` with "Save document".

## Settings that matter

- When you read with the headings setting turned on, the headings of the source workbooks aren't included in the data. This keeps the headings of the second and later files from ending up in the middle of the list.
- To keep track of which file each row came from, add a column with "Insert column into data table" before you write, and put the file name in each row with "Update data table item".

## Watch out for

- **Files that start with `~$` are working files that Excel creates while a workbook is open**. If you don't skip them in step 3.1, the flow might stop because it can't open them.
- **When you have two workbooks open at the same time, always give their variables different names**. The default names look alike, such as `ExcelInstance` and `ExcelInstance2`, so it's easy to mix up the one you read from and the one you write to.
- **If a workbook has its columns in a different order, the data goes into the wrong columns**. Data is written in order from the left, not by heading.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
- [PAD actions: Files, folders, and compression]({{ '/en/features/pad-actions-file-folder/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})

## Related recipes

- [Process the files in a folder one by one]({{ '/en/recipes/file-loop-folder/' | relative_url }})
- [Add a row below the last row in Excel]({{ '/en/recipes/excel-append-row/' | relative_url }})
- [Remove duplicate rows from Excel]({{ '/en/recipes/excel-remove-duplicates/' | relative_url }})

## Related errors

- [Failed to open Excel document]({{ '/en/errors/excel-file-open-error/' | relative_url }})
- [Excel instance isn't initialized]({{ '/en/errors/excel-instance-lost/' | relative_url }})
