---
layout: start
title: "PAD for beginners 6: Use a loop to list a folder's files in Excel"
short: "Use a loop: list a folder's files in Excel"
date: 2027-01-01 08:05:00 +0900
step: 6
categories: [start]
summary: "Build a flow that writes the names of the files in a folder to Excel, one by one. You learn the For each loop and the basic Excel actions together."
sources:
  - title: "Use loops (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/use-loops"
  - title: "Excel actions reference (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "Folder actions reference (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/folder"
  - title: "Variables actions reference (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "Datatype properties (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

This one is useful for real work. You choose a folder, and the names of its files appear in Excel, one per row. The flow only reads the names, so your files don't change. You need Excel on your PC.

Action and setting names follow Microsoft's English documentation, and the screenshots come from the Japanese version of the app (2612). Each action used here ran in version 2612 on its own, with different settings. The steps haven't been run from start to finish yet.
{: .muted}

## What you'll build

<ol class="flow">
<li>Display select folder dialog<small>Ask which folder to list</small></li>
<li>Get files in folder<small>Make a list of the files</small></li>
<li>Launch Excel<small>Open a blank workbook</small></li>
<li>Set variable<small>Set the row number to 1</small></li>
<li>For each<small>Repeat once for each file</small></li>
<li class="in">Write to Excel worksheet<small>Write one name</small></li>
<li class="in">Increase variable<small>Add 1 to the row number</small></li>
<li>End</li>
</ol>

Start with "New flow" in the console, and create a flow named `File list`.

## Steps

### 1. Display select folder dialog

- **Dialog description**: `Choose a folder to list`
- **Keep folder selection dialog always on top**: On

The folder you choose goes into `%SelectedFolder%`.

### 2. Get files in folder

- **Folder**: `%SelectedFolder%`

Leave the rest as it is. All the files it finds go into `%Files%`. A set of values in order, like this one, is called a list.

### 3. Launch Excel

- **Launch Excel**: With a blank document (you can leave it as it is)

PAD remembers the Excel it opened as `%ExcelInstance%`. The actions that follow use this name to tell which Excel to work with.

### 4. Set variable

- **Variable**: Select the name `NewVar` and change it to `RowNumber`.
- **Value** (called "To" in Microsoft's documentation): `1`

### 5. For each

- **Value to iterate**: `%Files%`

{% include shot.html file="features/loops/01-for-each.webp" alt="Settings dialog of the For each action, in Japanese" w="658" h="314" %}

Everything you place between For each and End repeats once for each file. The file whose turn it is goes into `%CurrentItem%`.

### 6. Write to Excel worksheet (inside For each)

Drag it from the list on the left to between For each and End. If it's indented, it's inside.

{% include shot.html file="features/excel/14-write-to-excel-worksheet.webp" alt="Settings dialog of the Write to Excel worksheet action, in Japanese" w="618" h="468" %}

- **Excel instance**: `%ExcelInstance%`
- **Value to write**: `%CurrentItem.Name%`
- **Write mode**: On specified cell
- **Column**: `A`
- **Row**: `%RowNumber%`

The `.Name` in `%CurrentItem.Name%` means "only the name of that file".

### 7. Increase variable (inside For each)

Drag it to right below step 6, above End.

- **Variable name**: `%RowNumber%`
- **Increase by**: `1`

Without this action, every file name would overwrite the one before it in row 1.

## Run it

1. Decide on a folder with a few files in it. About 10 files is good for a first try.
2. Select "Run" and choose that folder.
3. If the file names line up from the top of column A in Excel, it worked. Don't touch Excel while the flow is running.
4. To keep the list, save it in Excel under a name. This flow doesn't save it for you.

Finally, select "Save" in the flow designer to save the flow.

## If something goes wrong

- **Only one row is written**: Check that **Increase variable** isn't outside For each.
- **It stops when you close the folder dialog without choosing a folder**: The next action has no folder to work with. Run the flow again and choose one. If you add the Cancel check from part 5, the flow ends without an error.
- **Nothing is written**: Check that there are files directly in the folder you chose. To include the folders inside it, turn on "Include subfolders".
- **It stops while writing to Excel**: If Excel is showing a notice, close it and run the flow again. See {% include en-link.html to="/errors/excel-busy/" text="Failed to read from or write to Excel" %}.

## Try this

- Change "File filter" to `*.pdf` to list only PDFs.
- Place another **Write to Excel worksheet** right above **Increase variable**. Set the column to `B`, the row to `%RowNumber%`, and the value to `%CurrentItem.LastModified%` to list when each file was last modified.

## Learn more

- {% include en-link.html to="/recipes/file-loop-folder/" text="Process the files in a folder one by one" %}: How to move the files you've finished with
- {% include en-link.html to="/recipes/excel-loop-rows/" text="Process Excel one row at a time" %}: The other direction, reading from Excel
- [Excel actions]({{ '/en/features/pad-actions-excel/' | relative_url }}): Every settings screen
