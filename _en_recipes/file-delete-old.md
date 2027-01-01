---
layout: post
title: "Clear out files older than 30 days"
date: 2026-12-25 16:14:00 +0900
group: file
categories: [recipes]
summary: "Work out the date and time 30 days ago, then move or delete only the files last modified before that."
sources:
  - title: "Date time actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/datetime"
  - title: "Folder actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/folder"
  - title: "Loop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "Conditional actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "File actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "Variable data type properties (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

This recipe regularly clears out a folder where logs or backups keep piling up. If you move the files somewhere else before you delete them, you can get them back if something goes wrong.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. **Get current date and time**: Leave the default settings.
2. **Add to datetime**: Set "Datetime" to `%CurrentDateTime%`, "Add" to `-30`, and "Time unit" to "Days". The result goes into `%ResultedDate%`.
   {% include shot.html file="features/date-time/01-add-to-datetime.webp" alt="Settings dialog of the Add to datetime action, in Japanese" w="582" h="393" %}
3. **Get files in folder**: Specify the "Folder" and a "File filter" such as `*.log`.
   {% include shot.html file="features/folder/03-get-files-in-folder.webp" alt="Settings dialog of the Get files in folder action, in Japanese" w="582" h="417" %}
4. **For each**: Process the items in `%Files%` one by one.
   1. **If**: Enter `%CurrentItem.LastModified%` in "First operand", set "Operator" to "Less than (<)", and enter `%ResultedDate%` in "Second operand".
      {% include shot.html file="features/conditionals/05-if.webp" alt="Settings dialog of the If action, in Japanese" w="658" h="388" %}
   2. Inside the If, add **Move file(s)** and specify a folder to hold the old files.
      {% include shot.html file="features/file/04-move-file.webp" alt="Settings dialog of the Move file(s) action, in Japanese" w="582" h="393" %}

Watch how it behaves for a few days. If there are no problems, change step 4.2 to **Delete file(s)**.

## Settings that matter

- The smaller a date is, the older it is. That's why "Less than (<)" means "older than 30 days ago".
- To go by the date a file was created, use `CreationTime` instead of `LastModified`. When you copy a file, its creation date can become the day you copied it.
- To be safe at first, replace step 4.2 with "Display message" or "Write text to file" and output only the names of the files that would be affected.

## Watch out for

- **The default "Time unit" is "Seconds"**. If you leave it that way, the cutoff is 30 seconds ago and almost every file is affected. Always change it to "Days".
- **The official documentation doesn't say whether files removed with "Delete file(s)" go to the Recycle Bin**. Assume that you can't get them back.
- **Moving or deleting a file can fail while another app is using it**. Under "On error", select "Continue flow run" so that the flow skips the file.
- **Create the destination folder beforehand**. If it doesn't exist, you get an error.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Text and date time]({{ '/en/features/pad-actions-text-datetime/' | relative_url }})
- [PAD actions: Files, folders, and compression]({{ '/en/features/pad-actions-file-folder/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})

## Related recipes

- [Process the files in a folder one by one]({{ '/en/recipes/file-loop-folder/' | relative_url }})
- [Add today's date to a file name]({{ '/en/recipes/file-add-date/' | relative_url }})
- [Get the first and last day of this month]({{ '/en/recipes/date-month-range/' | relative_url }})

## Related errors

- [Can't move, copy, or delete a file]({{ '/en/errors/file-operation-failed/' | relative_url }})
- [File or folder not found]({{ '/en/errors/file-not-found/' | relative_url }})
