---
layout: post
title: "Copy a template sheet to make this month's sheet"
date: 2026-12-25 16:08:00 +0900
group: excel
categories: [recipes]
summary: "Check that no sheet has the same name, and then copy the template and give the copy a name like December 2026."
sources:
  - title: "Date time actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/datetime"
  - title: "Text actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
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

This is for jobs where you add a sheet with the same layout every month, such as monthly reports and timesheets. Even if you run the flow twice, you don't get two sheets for the same month.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. **Get current date and time**: Use the default settings.
2. **Convert datetime to text**: Enter `%CurrentDateTime%` in "Datetime to convert". Set "Format to use" to "Custom" and "Custom Format" to `MMMM yyyy`. The result goes into `%FormattedDateTime%`.
   {% include shot.html file="features/text/11-convert-datetime-to-text.webp" alt="Settings dialog of the Convert datetime to text action, in Japanese" w="620" h="401" %}
3. **Launch Excel**: Open the workbook you want to work with.
4. **Get all Excel worksheets**: The list of sheet names goes into `%SheetNames%`.
   {% include shot.html file="features/excel/09-get-all-excel-worksheets.webp" alt="Settings dialog of the Get all Excel worksheets action, in Japanese" w="618" h="418" %}
5. **Set variable**: Set the variable `Found` to `%False%`.
6. **For each**: Check `%SheetNames%` one name at a time.
   1. **If**: When `%CurrentItem%` is "Equal to (=)" `%FormattedDateTime%`, change `Found` to `%True%` with **Set variable**, and then place **Exit loop**.
7. **If**: When `%Found%` is "Equal to (=)" `%False%`, do the following two things.
   1. **Copy Excel worksheet**: Enter `Template` in "Worksheet name", the same `%ExcelInstance%` in "Target Excel instance", and `%FormattedDateTime%` in "Worksheet new name". Set "Paste worksheet as" to "Last worksheet".
      {% include shot.html file="features/excel/11-copy-excel-worksheet.webp" alt="Settings dialog of the Copy Excel worksheet action, in Japanese" w="618" h="518" %}
   2. **Write to Excel worksheet**: First switch to the new sheet with **Set active Excel worksheet**, and then write the name of the month to a cell such as `A1`.
8. **Close Excel**: Close the workbook with "Save document".

## Settings that matter

- To create next month's sheet ahead of time, place "Add to datetime" right after step 1, and set "Datetime" to `%CurrentDateTime%`, "Add" to `1`, and "Time unit" to "Months". The result goes into `%ResultedDate%`, so change "Datetime to convert" in step 2 to this variable too.
- To copy to another workbook, set "Target Excel instance" to the variable of the workbook you opened separately.

## Watch out for

- **The default for "Paste worksheet as" is "First worksheet"**. If you don't change it, new sheets are added at the far left.
- **The default for "Time unit" is "Seconds"**. If you forget to change it, the date moves ahead by only 1 second, not 1 month.
- **You can't use `/` or `:` in a sheet name**. Use `December 2026` or `2026-12`, not `2026/12`.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Text and date time]({{ '/en/features/pad-actions-text-datetime/' | relative_url }})
- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})

## Related recipes

- [Get the first and last day of this month]({{ '/en/recipes/date-month-range/' | relative_url }})
- [Add a row below the last row in Excel]({{ '/en/recipes/excel-append-row/' | relative_url }})
- [Carry on with the rest when one item fails]({{ '/en/recipes/flow-skip-error/' | relative_url }})

## Related errors

- [Can't find, add, or rename a worksheet]({{ '/en/errors/excel-worksheet-error/' | relative_url }})
