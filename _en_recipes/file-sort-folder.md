---
layout: post
title: "Sort files into folders by name"
date: 2026-12-25 16:15:00 +0900
group: file
categories: [recipes]
summary: "Split names like Client_Date.pdf at the underscore and move each file to a folder for that client. If the folder doesn't exist, the flow creates it."
sources:
  - title: "Folder actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/folder"
  - title: "Loop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "Text actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "File actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "Conditional actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "Variable data type properties (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

If your files follow a naming rule, you can sort them without reading what's inside. This example moves `Contoso_20261225.pdf` to a folder named `Contoso`.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. **Get files in folder**: Enter the location of the unsorted files in "Folder" and `*.pdf` in "File filter".
2. **For each**: Process the items in `%Files%` one by one.
   1. **Split text**: Enter `%CurrentItem.NameWithoutExtension%` in "The text to split". Set "Delimiter type" to "Custom" and "Custom delimiter" to `_`. `%TextList[0]%` is the name of the client.
      {% include shot.html file="features/text/14-split-text.webp" alt="Settings dialog of the Split text action, in Japanese" w="582" h="429" %}
   2. **If folder exists**: Change "If folder" to "Doesn't exist" and enter `C:\Clients\%TextList[0]%` in "Folder path".
      {% include shot.html file="features/folder/01-if-folder-exists.webp" alt="Settings dialog of the If folder exists action, in Japanese" w="620" h="299" %}
   3. Inside step 2.2, add **Create folder**. Enter `C:\Clients` in "Create new folder into" and `%TextList[0]%` in "New folder name". Create the parent folder, `C:\Clients`, beforehand.
      {% include shot.html file="features/folder/04-create-folder.webp" alt="Settings dialog of the Create folder action, in Japanese" w="582" h="393" %}
   4. Below the End of step 2.2, add **Move file(s)**. Enter `%CurrentItem%` in "File(s) to move" and `C:\Clients\%TextList[0]%` in "Destination folder".
      {% include shot.html file="features/file/04-move-file.webp" alt="Settings dialog of the Move file(s) action, in Japanese" w="582" h="393" %}

## To sort into folders by month

Use **Convert datetime to text** instead of step 2.1. Enter `%CurrentItem.LastModified%` in "Datetime to convert", set "Format to use" to "Custom", and set "Custom Format" to `yyyy-MM`. In steps 2.2 through 2.4, change every `%TextList[0]%` to `%FormattedDateTime%`. The files are now sorted by the month they were last modified.

## Settings that matter

- If you only want to sort by extension, you don't need to split the name. Enter `%CurrentItem.Extension%` in "Value to check" of a **Switch**, and enter `.pdf`, `.xlsx`, and so on in "Value to compare" of each **Case**.
- If some files don't follow the naming rule, add an If after step 2.1. When `%TextList.Count%` is "Not equal to (<>)" `2`, move the file to a "Needs review" folder that you created beforehand, and then add **Next loop**. Without "Next loop", the flow tries to move the file again after it has already been moved, and you get an error.

## Watch out for

- **If the destination already has a file with the same name, nothing happens by default**. At the end, check whether any files are left in the unsorted folder.
- **The full-width `＿` used in Japanese text and the regular `_` are different characters**. If your file names contain both, use "Replace text" first to make them the same.
- **If a file name has no `_`, `%TextList[0]%` is the whole file name**. You don't get an error, and the flow creates a folder with that name, so check the count first as described above.
- **Extensions can be a mix of uppercase `.PDF` and lowercase `.pdf`**. When you sort with Case, it's safer to convert them to lowercase with `%CurrentItem.Extension.ToLower%`.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Files, folders, and compression]({{ '/en/features/pad-actions-file-folder/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})
- [PAD actions: Text and date time]({{ '/en/features/pad-actions-text-datetime/' | relative_url }})

## Related recipes

- [Process the files in a folder one by one]({{ '/en/recipes/file-loop-folder/' | relative_url }})
- [Pick phone numbers and invoice numbers out of text]({{ '/en/recipes/text-regex-extract/' | relative_url }})
- [Add today's date to a file name]({{ '/en/recipes/file-add-date/' | relative_url }})

## Related errors

- [File or folder not found]({{ '/en/errors/file-not-found/' | relative_url }})
- [Can't move, copy, or delete a file]({{ '/en/errors/file-operation-failed/' | relative_url }})
