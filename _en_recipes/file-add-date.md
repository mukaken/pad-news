---
layout: post
title: "Add today's date to a file name"
date: 2026-12-25 16:13:00 +0900
group: file
categories: [recipes]
summary: "How to add the date to the name of an existing file, and how to save a new file with the date in its name."
sources:
  - title: "File actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "Date time actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/datetime"
  - title: "Text actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "Variable data type properties (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

This recipe keeps a report you create every day under a name like `Sales_20261225.xlsx`. If you only need to change the name, a single action does the job.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Add the date to an existing file

1. **Rename file(s)**: In "File to rename", specify the file.
   {% include shot.html file="features/file/06-rename-file.webp" alt="Settings dialog of the Rename file(s) action, in Japanese" w="582" h="476" %}
   - Change "Rename scheme" to "Add datetime".
   - Set "Datetime to add" to "Current datetime" and "Separator" to "Underscore".
   - Leave "Datetime format" as `yyyyMMdd`, which gives you `20261225`.

You can put the date before or after the original name. The choices are called "Before name" and "After name".

## Save a new file with the date in its name

1. **Get current date and time**: Leave the default settings.
2. **Convert datetime to text**: Enter `%CurrentDateTime%` in "Datetime to convert", set "Format to use" to "Custom", and set "Custom Format" to `yyyyMMdd`.
   {% include shot.html file="features/text/11-convert-datetime-to-text.webp" alt="Settings dialog of the Convert datetime to text action, in Japanese" w="620" h="401" %}
3. In the action that saves the file, enter something like `C:\Reports\Sales_%FormattedDateTime%.xlsx` in "Document path". In "Save Excel", this field appears when you change "Save mode" to "Save document as".

## How to write custom formats

| Format | Example result |
|---|---|
| `yyyyMMdd` | 20261225 |
| `yyyy-MM-dd` | 2026-12-25 |
| `yyyyMMdd_HHmmss` | 20261225_093005 |
| `MMMM yyyy` | December 2026 |

## Watch out for

- **Uppercase and lowercase letters mean different things**. `MM` is the month, `mm` is minutes, `HH` is the hour on a 24-hour clock, and `hh` is the hour on a 12-hour clock.
- **You can't use `/` or `:` in a file name**. Avoid forms like `2026/12/25` and `9:30`.
- **If a file with the same name already exists, the file isn't renamed**. If the flow runs several times a day, add the time as well.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Files, folders, and compression]({{ '/en/features/pad-actions-file-folder/' | relative_url }})
- [PAD actions: Text and date time]({{ '/en/features/pad-actions-text-datetime/' | relative_url }})

## Related recipes

- [Copy a template sheet to make this month's sheet]({{ '/en/recipes/excel-month-sheet/' | relative_url }})
- [Clear out files older than 30 days]({{ '/en/recipes/file-delete-old/' | relative_url }})
- [Use only the newest file]({{ '/en/recipes/file-latest/' | relative_url }})

## Related errors

- [Can't move, copy, or delete a file]({{ '/en/errors/file-operation-failed/' | relative_url }})
- [File or folder not found]({{ '/en/errors/file-not-found/' | relative_url }})
