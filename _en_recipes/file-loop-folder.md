---
layout: post
title: "Process the files in a folder one by one"
date: 2026-12-25 16:12:00 +0900
group: file
categories: [recipes]
summary: "Get a list of files and go through it with For each. Each file moves to another folder when it's done."
sources:
  - title: "Folder actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/folder"
  - title: "Loop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "File actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "Variable data type properties (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

This is the basic pattern for jobs like "process every PDF that arrives in the inbox folder". If you move the files you've finished, the flow won't process them again the next time it runs.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. **Get files in folder**: Enter the location in "Folder" and `*.pdf` in "File filter".
   {% include shot.html file="features/folder/03-get-files-in-folder.webp" alt="Settings dialog of the Get files in folder action, in Japanese" w="582" h="417" %}
2. **For each**: Enter `%Files%` in "Value to iterate".
   {% include shot.html file="features/loops/01-for-each.webp" alt="Settings dialog of the For each action, in Japanese" w="658" h="314" %}
   1. Do the work for one file. Use `%CurrentItem.FullName%` to pass the location of the file.
   2. **Move file(s)**: Enter `%CurrentItem%` in "File(s) to move" and specify your folder for processed files in "Destination folder".
      {% include shot.html file="features/file/04-move-file.webp" alt="Settings dialog of the Move file(s) action, in Japanese" w="582" h="393" %}

## Values you'll use often

| What you write | Example of the value |
|---|---|
| `%CurrentItem.FullName%` | `C:\Inbox\Invoice.pdf` |
| `%CurrentItem.Name%` | `Invoice.pdf` |
| `%CurrentItem.NameWithoutExtension%` | `Invoice` |
| `%CurrentItem.Extension%` | `.pdf` |
| `%Files.Count%` | The number of files |

## Settings that matter

- To specify several file types, separate them with semicolons, as in `*.pdf;*.docx`.
- To include the folders inside the folder, turn on "Include subfolders".
- If the order matters, choose the name or a date in "Sort by" under "Advanced".

## Watch out for

- **If the destination already has a file with the same name, nothing happens by default**. You don't get an error, and the file stays where it was. Set "If file exists" to "Overwrite", or add the date and time to the name first.
- **Create the destination folder beforehand**. If it doesn't exist, you get an error.
- **Be careful if you put the folder for processed files inside the folder you're processing**. If "Include subfolders" is on, the flow picks up the processed files too.
- **The list is a snapshot from when step 1 ran**. Files that arrive during the loop aren't in it. They're processed the next time the flow runs.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Files, folders, and compression]({{ '/en/features/pad-actions-file-folder/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})

## Related recipes

- [Combine the Excel files in a folder into one sheet]({{ '/en/recipes/excel-merge-files/' | relative_url }})
- [Sort files into folders by name]({{ '/en/recipes/file-sort-folder/' | relative_url }})
- [Carry on with the rest when one item fails]({{ '/en/recipes/flow-skip-error/' | relative_url }})

## Related errors

- [File or folder not found]({{ '/en/errors/file-not-found/' | relative_url }})
- [Can't move, copy, or delete a file]({{ '/en/errors/file-operation-failed/' | relative_url }})
