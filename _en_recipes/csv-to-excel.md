---
layout: post
title: "Bring a CSV file into Excel without garbled text"
date: 2026-12-25 16:11:00 +0900
group: file
categories: [recipes]
summary: "Choose the right encoding to read a CSV file, and then write it to Excel. Also covers how to keep leading zeros from disappearing."
sources:
  - title: "File actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

Garbled text almost always comes from choosing the wrong encoding. If you match the encoding when you read the file, all that's left is to write it to Excel.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. **Read from CSV file**: Specify the CSV file in "File path", and choose the "Encoding".
   {% include shot.html file="features/file/09-read-from-csv-file.webp" alt="Settings dialog of the Read from CSV file action, in Japanese" w="618" h="418" %}
   - Open "Advanced" and turn on "First line contains column names".
   - Also under "Advanced", set "Separator" to "Comma".
2. **Launch Excel**: Open the workbook you want to write to. Put the headings in row 1 beforehand.
3. **Write to Excel worksheet**: Enter `%CSVTable%` in "Value to write", `A` in "Column", and `2` in "Row".
   {% include shot.html file="features/excel/14-write-to-excel-worksheet.webp" alt="Settings dialog of the Write to Excel worksheet action, in Japanese" w="618" h="468" %}
4. **Close Excel**: Close the workbook with "Save document".

## How to choose the encoding

| Choice | When to try it |
|---|---|
| UTF-8 (default) | CSV files exported from web services and newer systems |
| System default | CSV files from business systems that have been used on Windows for years (on Japanese Windows, often Shift_JIS) |

If you don't know which one it is, open the file in Notepad. The lower-right corner shows `UTF-8` or `ANSI`. On Japanese Windows, `ANSI` means Shift_JIS. If you work with Shift_JIS files, check on your own PC whether "System default" reads them correctly.

## Watch out for

- **The leading zeros in numbers such as `00123` can disappear**. This happens because Excel treats them as numeric values. Use a template workbook whose columns are set to the "Text" format before you write to it.
- **"First line contains column names" is off at first**. If you leave it off, the heading row goes in as data.
- **The default for "Separator" is "System default"**. It changes with the PC's regional settings, so if you know the file is separated by commas, it's safer to set it to "Comma".
- Spaces before and after each value are removed automatically. To keep them, turn off "Trim fields" under "Advanced".

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Files, folders, and compression]({{ '/en/features/pad-actions-file-folder/' | relative_url }})
- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})

## Related recipes

- [Process Excel one row at a time]({{ '/en/recipes/excel-loop-rows/' | relative_url }})
- [Pad numbers with zeros and add thousands separators]({{ '/en/recipes/text-number-format/' | relative_url }})
- [Download a file from the web to a set folder]({{ '/en/recipes/web-download-file/' | relative_url }})

## Related errors

- [Can't read a CSV file, or the text is garbled]({{ '/en/errors/csv-read-failed/' | relative_url }})
