---
layout: post
title: "PAD actions: Excel (41 actions)"
date: 2026-12-24 11:48:00 +0900
group: actions
categories: [features]
summary: "Covers all 41 actions in the Excel group, from opening workbooks, reading and writing, and editing rows and columns to sorting and running macros."
sources:
  - title: "Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
---

This group has the most actions in PAD. You first open or attach to a workbook with "Launch Excel" or "Attach to running Excel", then pass the resulting variable to the actions that follow. Row and column numbers start at 1.

Workbooks in folders synced with OneDrive or SharePoint can cause a flow to fail, for example with a "file not found" error. The official guidance is to make a local copy, work on that, and then replace the file in the synced folder.

The screenshots show each action's settings dialog just after you open the action in version 2612, in the Japanese version of the app. Select an image to enlarge it.

## Open, save, and close

- **Launch Excel**: Opens a blank workbook or an existing file. You can choose whether to show the window, whether to open the file as read-only, and whether to load add-ins and macros.
  {% include shot.html file="features/excel/01-launch-excel.webp" alt="Settings dialog of the Launch Excel action, in Japanese" w="618" h="418" %}
- **Attach to running Excel**: Attaches to a workbook that's already open.
  {% include shot.html file="features/excel/02-attach-to-running-excel.webp" alt="Settings dialog of the Attach to running Excel action, in Japanese" w="618" h="418" %}
- **Save Excel**: Saves the workbook over the existing file or under a new name. You can also save it in another format, such as CSV.
  {% include shot.html file="features/excel/03-save-excel.webp" alt="Settings dialog of the Save Excel action, in Japanese" w="618" h="418" %}
- **Close Excel**: Closes the workbook. By default it closes without saving, so change the setting if you want to keep your changes.
  {% include shot.html file="features/excel/04-close-excel.webp" alt="Settings dialog of the Close Excel action, in Japanese" w="618" h="418" %}
- **Run Excel macro**: Runs a macro in the workbook. You can pass arguments after the macro name, separated by semicolons.
  {% include shot.html file="features/excel/05-run-excel-macro.webp" alt="Settings dialog of the Run Excel macro action, in Japanese" w="618" h="418" %}

## Worksheets

- **Add new worksheet**: Adds a worksheet at the beginning or the end.
  {% include shot.html file="features/excel/06-add-new-worksheet.webp" alt="Settings dialog of the Add new worksheet action, in Japanese" w="618" h="418" %}
- **Get active Excel worksheet**: Gets the name and number of the current worksheet.
  {% include shot.html file="features/excel/07-get-active-excel-worksheet.webp" alt="Settings dialog of the Get active Excel worksheet action, in Japanese" w="618" h="418" %}
- **Set active Excel worksheet**: Switches the worksheet you work with, by name or number.
  {% include shot.html file="features/excel/08-set-active-excel-worksheet.webp" alt="Settings dialog of the Set active Excel worksheet action, in Japanese" w="618" h="418" %}
- **Get all Excel worksheets**: Gets a list of worksheet names.
  {% include shot.html file="features/excel/09-get-all-excel-worksheets.webp" alt="Settings dialog of the Get all Excel worksheets action, in Japanese" w="618" h="418" %}
- **Rename Excel worksheet**: Renames a worksheet.
  {% include shot.html file="features/excel/10-rename-excel-worksheet.webp" alt="Settings dialog of the Rename Excel worksheet action, in Japanese" w="618" h="418" %}
- **Copy Excel worksheet**: Copies a worksheet to the same workbook or to another open workbook.
  {% include shot.html file="features/excel/11-copy-excel-worksheet.webp" alt="Settings dialog of the Copy Excel worksheet action, in Japanese" w="618" h="518" %}
- **Delete Excel worksheet**: Deletes a worksheet.
  {% include shot.html file="features/excel/12-delete-excel-worksheet.webp" alt="Settings dialog of the Delete Excel worksheet action, in Japanese" w="618" h="418" %}

## Read and write

- **Read from Excel worksheet**: Reads a single cell, a range, the selected cells, or the whole worksheet. A range becomes a data table. You can choose from three ways to read the contents: "Typed values" (keeps the type of each value), "Plain text", and "Formatted text values". Even with "Formatted text values", a single cell comes back as its own type, such as a date or number, not as text. "Plain text" reads what you see in Excel, so a cell that shows ### because the column is too narrow comes back as ###.
  {% include shot.html file="features/excel/13-read-from-excel-worksheet.webp" alt="Settings dialog of the Read from Excel worksheet action, in Japanese" w="618" h="494" %}
- **Write to Excel worksheet**: Writes a value to a cell. A data table fills the cells to the right and down, and a list fills the cells down. Any data already in those cells is overwritten.
  {% include shot.html file="features/excel/14-write-to-excel-worksheet.webp" alt="Settings dialog of the Write to Excel worksheet action, in Japanese" w="618" h="468" %}
- **Append cells in Excel worksheet**: Adds data directly below the existing data.
  {% include shot.html file="features/excel/15-append-cells.webp" alt="Settings dialog of the Append cells in Excel worksheet action, in Japanese" w="618" h="418" %}
- **Read formula from Excel**: Reads the formula itself, not the calculated result of the cell.
  {% include shot.html file="features/excel/16-read-formula-from-excel.webp" alt="Settings dialog of the Read formula from Excel action, in Japanese" w="618" h="456" %}
- **Clear cells in Excel worksheet**: Clears the contents of a cell or a range.
  {% include shot.html file="features/excel/17-clear-cells.webp" alt="Settings dialog of the Clear cells in Excel worksheet action, in Japanese" w="618" h="518" %}

## Select and copy

- **Activate cell in Excel worksheet**: Moves to the cell you specify. You can also specify it by its distance from the current cell.
  {% include shot.html file="features/excel/18-activate-cell.webp" alt="Settings dialog of the Activate cell in Excel worksheet action, in Japanese" w="618" h="418" %}
- **Get active cell on Excel worksheet**: Gets the row number and column number of the current cell.
  {% include shot.html file="features/excel/19-get-active-cell.webp" alt="Settings dialog of the Get active cell on Excel worksheet action, in Japanese" w="618" h="418" %}
- **Select cells in Excel worksheet**: Selects a range.
  {% include shot.html file="features/excel/20-select-cells.webp" alt="Settings dialog of the Select cells in Excel worksheet action, in Japanese" w="618" h="518" %}
- **Get selected cell range from Excel worksheet**: Gets the first and last row and column of the selected range.
  {% include shot.html file="features/excel/21-get-selected-cell-range.webp" alt="Settings dialog of the Get selected cell range from Excel worksheet action, in Japanese" w="618" h="418" %}
- **Copy cells from Excel worksheet**: Copies a cell or range to the clipboard.
  {% include shot.html file="features/excel/22-copy-cells.webp" alt="Settings dialog of the Copy cells from Excel worksheet action, in Japanese" w="618" h="418" %}
- **Paste cells to Excel worksheet**: Pastes to the cell you specify or to the current cell.
  {% include shot.html file="features/excel/23-paste-cells.webp" alt="Settings dialog of the Paste cells to Excel worksheet action, in Japanese" w="618" h="418" %}
- **Auto fill cells in Excel worksheet**: Fills in the cells that follow, based on the pattern in the source range. It works the same way as AutoFill in Excel.
  {% include shot.html file="features/excel/24-auto-fill-cells.webp" alt="Settings dialog of the Auto fill cells in Excel worksheet action, in Japanese" w="618" h="418" %}

## Add and delete rows, columns, and cells

- **Insert row to Excel worksheet**: Adds a row above the row you specify.
  {% include shot.html file="features/excel/25-insert-row.webp" alt="Settings dialog of the Insert row to Excel worksheet action, in Japanese" w="618" h="418" %}
- **Delete row from Excel worksheet**: Deletes the row you specify.
  {% include shot.html file="features/excel/26-delete-row.webp" alt="Settings dialog of the Delete row from Excel worksheet action, in Japanese" w="618" h="418" %}
- **Insert column to Excel worksheet**: Adds a column to the left of the column you specify.
  {% include shot.html file="features/excel/27-insert-column.webp" alt="Settings dialog of the Insert column to Excel worksheet action, in Japanese" w="618" h="418" %}
- **Delete column from Excel worksheet**: Deletes the column you specify.
  {% include shot.html file="features/excel/28-delete-column.webp" alt="Settings dialog of the Delete column from Excel worksheet action, in Japanese" w="618" h="418" %}
- **Delete from Excel worksheet**: Deletes a cell or range and shifts the remaining cells left or up.
  {% include shot.html file="features/excel/29-delete-from-excel-worksheet.webp" alt="Settings dialog of the Delete from Excel worksheet action, in Japanese" w="618" h="468" %}
- **Resize columns or rows in Excel worksheet**: Sets the column width or row height, either automatically or to the size you specify.
  {% include shot.html file="features/excel/30-resize-columns-or-rows.webp" alt="Settings dialog of the Resize columns or rows in Excel worksheet action, in Japanese" w="618" h="468" %}
- **Set color of cells in Excel worksheet**: Colors the background of cells. You specify the color by name or as a hexadecimal value, and choosing transparent removes the fill.
  {% include shot.html file="features/excel/31-set-color-of-cells.webp" alt="Settings dialog of the Set color of cells in Excel worksheet action, in Japanese" w="618" h="490" %}

## Find, sort, and filter

- **Find and replace cells in Excel worksheet**: Finds text and, if needed, replaces it. By default, it handles only the first match. Turn on "All matches" to replace every match or to get all the locations where the text was found.
  {% include shot.html file="features/excel/32-find-and-replace-cells.webp" alt="Settings dialog of the Find and replace cells in Excel worksheet action, in Japanese" w="618" h="606" %}
- **Lookup range in Excel worksheet**: Retrieves the corresponding value by using the same lookup method as the LOOKUP function in Excel.
  {% include shot.html file="features/excel/33-lookup-range.webp" alt="Settings dialog of the Lookup range in Excel worksheet action, in Japanese" w="618" h="556" %}
- **Sort cells in Excel worksheet**: Sorts a worksheet, a table, or a range by one or more columns.
  {% include shot.html file="features/excel/34-sort-cells.webp" alt="Settings dialog of the Sort cells in Excel worksheet action, in Japanese" w="618" h="418" %}
- **Filter cells in Excel worksheet**: Applies a filter to a column. To filter several columns, add one of these actions for each column. Make sure every action targets the same worksheet, table, or range. If the range is different, the earlier filters are cleared and only the new one applies.
  {% include shot.html file="features/excel/35-filter-cells.webp" alt="Settings dialog of the Filter cells in Excel worksheet action, in Japanese" w="618" h="418" %}
- **Clear filters in Excel worksheet**: Removes filters from the whole worksheet, a table, or a specific column.
  {% include shot.html file="features/excel/36-clear-filters.webp" alt="Settings dialog of the Clear filters in Excel worksheet action, in Japanese" w="618" h="418" %}

## Find positions

- **Get first free column or row from Excel worksheet**: Gets the numbers of the first empty column and row after the data ends. This is a common step before you append data.
  {% include shot.html file="features/excel/37-get-first-free-column-or-row.webp" alt="Settings dialog of the Get first free column or row from Excel worksheet action, in Japanese" w="618" h="418" %}
- **Get first free row on column from Excel worksheet**: Gets the first empty row within a single column.
  {% include shot.html file="features/excel/38-get-first-free-row-on-column.webp" alt="Settings dialog of the Get first free row on column from Excel worksheet action, in Japanese" w="618" h="418" %}
- **Get empty cell**: Finds empty cells in a range. You can choose to get only the first one or all of them.
  {% include shot.html file="features/excel/39-get-empty-cell.webp" alt="Settings dialog of the Get empty cell action, in Japanese" w="618" h="506" %}
- **Get table range from Excel worksheet**: Gets the range of a table or pivot table that you specify by name.
  {% include shot.html file="features/excel/40-get-table-range.webp" alt="Settings dialog of the Get table range from Excel worksheet action, in Japanese" w="618" h="418" %}
- **Get column name on Excel worksheet**: Converts a column number to a column name such as "A" or "B".
  {% include shot.html file="features/excel/41-get-column-name.webp" alt="Settings dialog of the Get column name on Excel worksheet action, in Japanese" w="658" h="314" %}

## Related recipes

- [Process Excel one row at a time]({{ '/en/recipes/excel-loop-rows/' | relative_url }})
- [Add a row below the last row in Excel]({{ '/en/recipes/excel-append-row/' | relative_url }})
- [Write each result back to the same row in Excel]({{ '/en/recipes/excel-write-status/' | relative_url }})
- [Read Excel dates and amounts in the form you want]({{ '/en/recipes/excel-date-format/' | relative_url }})
- [Copy a template sheet to make this month's sheet]({{ '/en/recipes/excel-month-sheet/' | relative_url }})
- [Combine the Excel files in a folder into one sheet]({{ '/en/recipes/excel-merge-files/' | relative_url }})
- [See all Excel recipes]({{ '/en/recipes/#excel' | relative_url }})

## Related errors

- [Failed to open Excel document]({{ '/en/errors/excel-file-open-error/' | relative_url }})
- [Can't save the Excel file, or it's read-only]({{ '/en/errors/excel-file-in-use/' | relative_url }})
- [Failed to read from or write to Excel]({{ '/en/errors/excel-busy/' | relative_url }})
- [Can't find, add, or rename a worksheet]({{ '/en/errors/excel-worksheet-error/' | relative_url }})
- [Failed to launch Excel]({{ '/en/errors/excel-launch-failed/' | relative_url }})
- [Excel errors with workbooks in OneDrive or SharePoint]({{ '/en/errors/excel-onedrive/' | relative_url }})
- [See all Excel errors]({{ '/en/errors/#excel' | relative_url }})
