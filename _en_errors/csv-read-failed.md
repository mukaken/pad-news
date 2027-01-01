---
layout: post
title: "Can't read a CSV file, or the text is garbled"
date: 2026-12-25 16:43:00 +0900
group: data
categories: [errors]
summary: "The separator and encoding settings cause most of these problems. This page covers both outright errors and files that load but come out jumbled."
messages:
  - "Read from CSV failed"
  - "Write failed"
  - "CSV parsing failed"
  - "Import failed. An error occurred during parsing"
  - "Import failed. The specified custom separator is empty"
  - "Export failed"
  - "Failed to generate the data table. An error occurred while parsing the text"
---

This page covers the errors from "Read from CSV file", and what to check when there's no error but the contents look wrong.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- Read from CSV failed
- Write failed
- CSV parsing failed

Our translation of messages in the Japanese app. The English app may word them differently:

- Import failed. An error occurred during parsing
- Import failed. The specified custom separator is empty
- Export failed
- Failed to generate the data table. An error occurred while parsing the text

## Possible causes and fixes

1. **The text is garbled.** Change "Encoding". As a rule of thumb, use "UTF-8" for files from newer systems, and "System default" for files made by older Windows software (Shift_JIS files on Japanese Windows, for example). (our note)
2. **Everything ends up in one column.** The separator is wrong. Open the file in Notepad, see whether it uses `,`, `;`, or tabs. Then, under "Advanced", set "Columns separator" to "Predefined", and choose "Comma", "Semicolon", or "Tab" in "Separator" below it. (our note)
3. **It stops at a row partway through.** If a value contains `,`, a line break, or `"`, incorrect quoting breaks the structure. Look at the row where it stopped in Notepad, and find out whether you can change the export settings in the system that made the file. (our note)
4. **Leading `0`s disappear.** This might not be PAD. They can be lost when someone opens the file in Excel and saves it again. Check the original file in Notepad. (our note)
5. **The headers become the first row of data.** Turn on "First line contains column names". (our note)
6. **The file is open in Excel.** Close it before you run the flow. (our note)

## Related errors

- [File or folder not found]({{ '/en/errors/file-not-found/' | relative_url }})
- [Column or property not found]({{ '/en/errors/column-not-found/' | relative_url }})
- [Can't convert text into a valid number]({{ '/en/errors/number-convert/' | relative_url }})

## Related recipes

- [Bring a CSV file into Excel without garbled text]({{ '/en/recipes/csv-to-excel/' | relative_url }})

## Related feature articles

- [PAD actions: Files, folders, and compression]({{ '/en/features/pad-actions-file-folder/' | relative_url }})
- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})
