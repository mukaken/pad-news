---
layout: post
title: "PAD actions: Variables (numbers, lists, data tables, and JSON)"
date: 2026-12-24 11:41:00 +0900
group: actions
categories: [features]
summary: "Covers the actions in the Variables group: the 36 in the official reference and 2 that aren't listed there yet."
sources:
  - title: "Variable actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "Power Automate for desktop 2612 release notes (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2612"
---

The "Variables" group brings together the basic actions for handling data, such as setting values, counting, sorting, and filtering. List items and the rows and columns of data tables are all numbered from 0 (from 1 in the formulas of flows with Power Fx enabled).

The screenshots show each action's settings dialog just after you open the action in version 2612, in the Japanese version of the app. Select an image to enlarge it. There is no screenshot for "Run Power Fx expression".

## Variables and expressions

- **Set variable**: Creates a variable, or overwrites the value of an existing one.
  {% include shot.html file="features/variables/21-set-variable.webp" alt="Settings dialog of the Set variable action, in Japanese" w="658" h="402" %}
- **Increase variable**: Adds the amount you specify to a numeric variable.
  {% include shot.html file="features/variables/17-increase-variable.webp" alt="Settings dialog of the Increase variable action, in Japanese" w="658" h="318" %}
- **Decrease variable**: Subtracts the amount you specify from a numeric variable.
  {% include shot.html file="features/variables/18-decrease-variable.webp" alt="Settings dialog of the Decrease variable action, in Japanese" w="658" h="318" %}
- **Run Power Fx expression**: Runs a Power Fx expression. Use it to modify a list or table with Collect or Patch. It's only for flows with Power Fx enabled.

## Numbers

- **Truncate number**: Extracts only the integer part or only the decimal part. You can also round to a set number of decimal places.
  {% include shot.html file="features/variables/01-truncate-number.webp" alt="Settings dialog of the Truncate number action, in Japanese" w="658" h="356" %}
- **Generate random number**: Generates a random number between a minimum and a maximum value. You can also generate several at once and choose whether to allow duplicates.
  {% include shot.html file="features/variables/02-generate-random-number.webp" alt="Settings dialog of the Generate random number action, in Japanese" w="618" h="418" %}

## Lists

- **Create new list**: Creates an empty list.
  {% include shot.html file="features/variables/16-create-new-list.webp" alt="Settings dialog of the Create new list action, in Japanese" w="658" h="314" %}
- **Add item to list**: Adds an item to the end of a list. If you pass a list, you can add all the items in it at once.
  {% include shot.html file="features/variables/15-add-item-to-list.webp" alt="Settings dialog of the Add item to list action, in Japanese" w="658" h="318" %}
- **Remove item from list**: Removes an item by index or value. There's also a setting to remove every item with the same value.
  {% include shot.html file="features/variables/04-remove-item-from-list.webp" alt="Settings dialog of the Remove item from list action, in Japanese" w="618" h="418" %}
- **Clear list**: Empties a list.
  {% include shot.html file="features/variables/03-clear-list.webp" alt="Settings dialog of the Clear list action, in Japanese" w="658" h="314" %}
- **Sort list**: Sorts a list. For lists of files and similar objects, you can sort by up to three properties, such as the date modified.
  {% include shot.html file="features/variables/05-sort-list.webp" alt="Settings dialog of the Sort list action, in Japanese" w="618" h="418" %}
- **Shuffle list**: Puts the items in random order.
  {% include shot.html file="features/variables/06-shuffle-list.webp" alt="Settings dialog of the Shuffle list action, in Japanese" w="658" h="314" %}
- **Merge lists**: Creates a new list that joins two lists. The original lists don't change.
  {% include shot.html file="features/variables/07-merge-lists.webp" alt="Settings dialog of the Merge lists action, in Japanese" w="618" h="418" %}
- **Reverse list**: Reverses the order of the items.
  {% include shot.html file="features/variables/08-reverse-list.webp" alt="Settings dialog of the Reverse list action, in Japanese" w="658" h="314" %}
- **Remove duplicate items from list**: Keeps only one of each identical item. For lists of text, you can ignore the difference between uppercase and lowercase.
  {% include shot.html file="features/variables/09-remove-duplicate-items-from-list.webp" alt="Settings dialog of the Remove duplicate items from list action, in Japanese" w="658" h="320" %}
- **Find common list items**: Extracts the items that are in both of two lists.
  {% include shot.html file="features/variables/10-find-common-list-items.webp" alt="Settings dialog of the Find common list items action, in Japanese" w="658" h="356" %}
- **Subtract lists**: Extracts what remains of the first list after removing the items that are also in the second.
  {% include shot.html file="features/variables/11-subtract-lists.webp" alt="Settings dialog of the Subtract lists action, in Japanese" w="658" h="356" %}

## Data tables: create tables and edit rows and columns

- **Create new data table**: Creates data in table form. You fill in the contents on screen as you create it.
  {% include shot.html file="features/variables-data-table/01-create-new-data-table.webp" alt="Settings dialog of the Create new data table action, in Japanese" w="658" h="314" %}
- **Insert row into data table**: Adds one row at the end or before the row you specify.
  {% include shot.html file="features/variables-data-table/02-insert-row-into-data-table.webp" alt="Settings dialog of the Insert row into data table action, in Japanese" w="618" h="418" %}
- **Delete row from data table**: Deletes a row by row index.
  {% include shot.html file="features/variables-data-table/03-delete-row-from-data-table.webp" alt="Settings dialog of the Delete row from data table action, in Japanese" w="618" h="418" %}
- **Insert column into data table**: Adds a column at the end or before the column you specify.
  {% include shot.html file="features/variables-data-table/06-insert-column-into-data-table.webp" alt="Settings dialog of the Insert column into data table action, in Japanese" w="618" h="418" %}
- **Delete column from data table**: Deletes a column by column name or column index.
  {% include shot.html file="features/variables-data-table/07-delete-column-from-data-table.webp" alt="Settings dialog of the Delete column from data table action, in Japanese" w="618" h="418" %}
- **Update data table item**: Overwrites the value of a single cell at the row and column you specify.
  {% include shot.html file="features/variables-data-table/04-update-data-table-item.webp" alt="Settings dialog of the Update data table item action, in Japanese" w="618" h="418" %}
- **Clear data table**: Deletes all the rows but keeps the headers.
  {% include shot.html file="features/variables-data-table/10-clear-data-table.webp" alt="Settings dialog of the Clear data table action, in Japanese" w="658" h="314" %}
- **Delete empty rows from data table**: Removes rows in which every cell is empty.
  {% include shot.html file="features/variables-data-table/08-delete-empty-rows-from-data-table.webp" alt="Settings dialog of the Delete empty rows from data table action, in Japanese" w="658" h="314" %}
- **Delete duplicate rows from data table**: Removes rows with the same content. The data type must be consistent within each column.
  {% include shot.html file="features/variables-data-table/09-delete-duplicate-rows-from-data-table.webp" alt="Settings dialog of the Delete duplicate rows from data table action, in Japanese" w="618" h="418" %}

## Data tables: find, sort, and combine

- **Find or replace in data table**: Searches the whole table or a single column for text and replaces it if needed. You can also use regular expressions, and the locations found are returned as a table.
  {% include shot.html file="features/variables-data-table/05-find-or-replace-in-data-table.webp" alt="Settings dialog of the Find or replace in data table action, in Japanese" w="618" h="656" %}
- **Sort data table**: Sorts by a single column, in ascending or descending order. If the values in that column aren't all of the same data type, an error occurs.
  {% include shot.html file="features/variables-data-table/11-sort-data-table.webp" alt="Settings dialog of the Sort data table action, in Japanese" w="618" h="418" %}
- **Filter data table**: Extracts only the rows that meet the conditions into a new table. AND conditions are evaluated before OR conditions.
  {% include shot.html file="features/variables-data-table/12-filter-data-table.webp" alt="Settings dialog of the Filter data table action, in Japanese" w="582" h="393" %}
- **Merge data tables**: Appends the second table below the first. The result goes into the first table's variable, so the first table itself changes. If the tables have different numbers of columns, you choose whether to add the extra columns, ignore them, or throw an error.
  {% include shot.html file="features/variables-data-table/13-merge-data-tables.webp" alt="Settings dialog of the Merge data tables action, in Japanese" w="618" h="418" %}
- **Join data tables**: Links two tables side by side according to the rules you set. There are three types of join: inner, left, and full.
  {% include shot.html file="features/variables-data-table/14-join-data-tables.webp" alt="Settings dialog of the Join data tables action, in Japanese" w="582" h="395" %}
- **Retrieve data table column into list**: Extracts a single column as a list.
  {% include shot.html file="features/variables/12-retrieve-data-table-column-into-list.webp" alt="Settings dialog of the Retrieve data table column into list action, in Japanese" w="618" h="418" %}

## CSV and JSON

- **Read from CSV text variable**: Converts text in CSV format to a data table. You can choose the delimiter and whether to use the first row as headers. By default, values are converted to the closest matching type, such as datetime for dates and numeric for numbers. To keep them as text, turn on "Get CSV fields as text".
  {% include shot.html file="features/variables-data-table/15-read-from-csv-text-variable.webp" alt="Settings dialog of the Read from CSV text variable action, in Japanese" w="618" h="418" %}
- **Convert data table to text**: Converts a data table to text in CSV format. Column names aren't included by default, so turn on "Include column names" if you need them.
  {% include shot.html file="features/variables-data-table/16-convert-data-table-to-text.webp" alt="Settings dialog of the Convert data table to text action, in Japanese" w="618" h="418" %}
- **Convert JSON to custom object**: Converts JSON text to a form that lets you get values by property name. It's the standard choice for reading responses from web APIs.
  {% include shot.html file="features/variables/13-convert-json-to-custom-object.webp" alt="Settings dialog of the Convert JSON to custom object action, in Japanese" w="618" h="418" %}
- **Convert custom object to JSON**: Converts a custom object back to JSON text.
  {% include shot.html file="features/variables/14-convert-custom-object-to-json.webp" alt="Settings dialog of the Convert custom object to JSON action, in Japanese" w="618" h="418" %}

## Actions not yet in the official reference

{% include plan-line.html plan="unclear" text="Not in the official list yet, so we couldn't confirm the terms." %}

The release notes announced these actions as new, but they don't appear in the list of actions on Learn.

- **Filter list**: Extracts only the items that meet the conditions from a list. Added in 2605.
  {% include shot.html file="features/variables/19-filter-list.webp" alt="Settings dialog of the Filter list action, in Japanese" w="618" h="418" %}
- **Evaluate Power Fx expression**: Evaluates a Power Fx formula inside a regular flow that doesn't have Power Fx enabled, and stores the result in a variable. The way you write the flow doesn't change. Added in 2612. It's a different action from "Run Power Fx expression" above, despite the similar name.
  {% include shot.html file="features/variables/20-evaluate-power-fx-expression.webp" alt="Settings dialog of the Evaluate Power Fx expression action, in Japanese" w="658" h="402" %}

For the types of variables and how to write expressions enclosed in %, see [the article on variables and expressions]({{ '/en/features/pad-features-variables/' | relative_url }}).

## Related recipes

- [Copy only the rows that match a condition to another sheet]({{ '/en/recipes/excel-filter-rows/' | relative_url }})
- [Match up two tables (instead of VLOOKUP)]({{ '/en/recipes/excel-lookup/' | relative_url }})
- [Remove duplicate rows from Excel]({{ '/en/recipes/excel-remove-duplicates/' | relative_url }})
- [Add up a total for each person]({{ '/en/recipes/excel-sum-group/' | relative_url }})
- [Call a web API and read values from the JSON]({{ '/en/recipes/web-api-json/' | relative_url }})

## Related errors

- [A variable doesn't exist or isn't initialized]({{ '/en/errors/variable-not-found/' | relative_url }})
- [The types don't match, or an operator can't be applied]({{ '/en/errors/type-mismatch/' | relative_url }})
- [Index is out of range]({{ '/en/errors/index-out-of-range/' | relative_url }})
- [Column or property not found]({{ '/en/errors/column-not-found/' | relative_url }})
- [Can't add a row or a value to a data table]({{ '/en/errors/datatable-error/' | relative_url }})
- [Error parsing the JSON]({{ '/en/errors/json-error/' | relative_url }})
- [See all expression and variable errors]({{ '/en/errors/#design' | relative_url }})
