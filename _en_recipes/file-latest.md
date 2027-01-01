---
layout: post
title: "Use only the newest file"
date: 2026-12-25 16:16:00 +0900
group: file
categories: [recipes]
summary: "Get the files sorted by last modified date, newest first, and use the first one. The flow also handles the case where there are no files."
sources:
  - title: "Folder actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/folder"
  - title: "Conditional actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "Flow control actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "Date time actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/datetime"
  - title: "Variable data type properties (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

Use this when a file is exported under a different name every day and you want to process only the latest one. You don't need to find out its name.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. **Get files in folder**: Specify the "Folder" and a "File filter" such as `Sales*.csv`.
   {% include shot.html file="features/folder/03-get-files-in-folder.webp" alt="Settings dialog of the Get files in folder action, in Japanese" w="582" h="417" %}
   - Open "Advanced" and set "Sort by" to "Last modified".
   - Turn on "Descending" right below it.
2. **If**: Enter `%Files.Count%` in "First operand", set "Operator" to "Equal to (=)", and enter `0` in "Second operand". Inside it, add **Stop flow** or an action that notifies someone.
   {% include shot.html file="features/conditionals/05-if.webp" alt="Settings dialog of the If action, in Japanese" w="658" h="388" %}
3. In the actions that follow, use `%Files[0]%`. This is the newest file. When you need its path as text, use `%Files[0].FullName%`.

## Settings that matter

- If you want the 3 latest files, write `%Files[0:3]%`.
- If you also want to check whether the file is from today, set "Retrieve" in **Get current date and time** to "Current date only". The result is 0:00 (midnight) today. Then add an **If**, and stop the flow when `%Files[0].LastModified%` is "Less than (<)" `%CurrentDateTime%`, because the file isn't from today.

## Watch out for

- **If you don't turn on "Descending", you get the oldest file**. There are three settings called "Descending", so choose the one right below "Sort by".
- **If you use `%Files[0]%` when there are no files, the flow stops with an error**. Always include the check in step 2.
- **A temporary Excel file whose name starts with `~$` can come first in the list**. You can avoid this by including the start of the name in the filter, as in `Sales*.xlsx`.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Files, folders, and compression]({{ '/en/features/pad-actions-file-folder/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})
- [PAD actions: Text and date time]({{ '/en/features/pad-actions-text-datetime/' | relative_url }})

## Related recipes

- [Wait until a file is ready]({{ '/en/recipes/file-wait/' | relative_url }})
- [Download a file from the web to a set folder]({{ '/en/recipes/web-download-file/' | relative_url }})
- [Bring a CSV file into Excel without garbled text]({{ '/en/recipes/csv-to-excel/' | relative_url }})

## Related errors

- [Index is out of range]({{ '/en/errors/index-out-of-range/' | relative_url }})
