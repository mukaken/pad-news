---
layout: post
title: "PAD actions: Files, folders, and compression"
date: 2026-12-24 11:45:00 +0900
group: actions
categories: [features]
summary: "Covers 28 actions that copy and rename files, read and write CSV files, organize folders, and create and extract ZIP files."
sources:
  - title: "File actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "Folder actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/folder"
  - title: "Compression actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/compression"
---

You'll often use these groups to automate everyday cleanup and file handoffs.

The screenshots show each action's settings dialog just after you open the action in version 2612, in the Japanese version of the app. Select an image to enlarge it.

## File

- **If file exists**: Branches the flow depending on whether a file exists.
  {% include shot.html file="features/file/01-if-file-exists.webp" alt="Settings dialog of the If file exists action, in Japanese" w="658" h="318" %}
- **Wait for file**: Waits until a file is created or deleted.
  {% include shot.html file="features/file/02-wait-for-file.webp" alt="Settings dialog of the Wait for file action, in Japanese" w="618" h="418" %}
- **Copy file(s)**: Copies one or more files to another folder. If a file with the same name exists, nothing happens by default. You can choose to overwrite it instead.
  {% include shot.html file="features/file/03-copy-file.webp" alt="Settings dialog of the Copy file(s) action, in Japanese" w="618" h="418" %}
- **Move file(s)**: Moves files to another folder. If a file with the same name exists in the destination, nothing happens by default. You can choose to overwrite it instead.
  {% include shot.html file="features/file/04-move-file.webp" alt="Settings dialog of the Move file(s) action, in Japanese" w="582" h="393" %}
- **Delete file(s)**: Deletes files.
  {% include shot.html file="features/file/05-delete-file.webp" alt="Settings dialog of the Delete file(s) action, in Japanese" w="618" h="418" %}
- **Rename file(s)**: Renames files in bulk in one of 7 ways: set a new name, add text, remove text, replace text, change the extension, add a date and time, or number the files sequentially.
  {% include shot.html file="features/file/06-rename-file.webp" alt="Settings dialog of the Rename file(s) action, in Japanese" w="582" h="476" %}
- **Read text from file**: Reads the contents as a single text value or as a list with one item per line.
  {% include shot.html file="features/file/07-read-text-from-file.webp" alt="Settings dialog of the Read text from file action, in Japanese" w="618" h="418" %}
- **Write text to file**: Writes text to a file. It creates the file if it doesn't exist, and you can choose whether to overwrite (the default) or append. The default encoding is Unicode, which differs from the UTF-8 default of "Read text from file".
  {% include shot.html file="features/file/08-write-text-to-file.webp" alt="Settings dialog of the Write text to file action, in Japanese" w="618" h="535" %}
- **Read from CSV file**: Reads a CSV file into a data table. You can choose the encoding, the delimiter, and whether to use the first line as column names.
  {% include shot.html file="features/file/09-read-from-csv-file.webp" alt="Settings dialog of the Read from CSV file action, in Japanese" w="618" h="418" %}
- **Write to CSV file**: Writes a data table, data row, or list to a CSV file. By default, it overwrites any existing content and doesn't write column names. To write them too, turn on "Include column names" (they aren't added when you append to a file that already has content).
  {% include shot.html file="features/file/10-write-to-csv-file.webp" alt="Settings dialog of the Write to CSV file action, in Japanese" w="582" h="393" %}
- **Get file path part**: Splits a path into parts such as the drive, folder, file name, and extension.
  {% include shot.html file="features/file/11-get-file-path-part.webp" alt="Settings dialog of the Get file path part action, in Japanese" w="582" h="393" %}
- **Get temporary file**: Creates an empty temporary file with a unique name.
  {% include shot.html file="features/file/12-get-temporary-file.webp" alt="Settings dialog of the Get temporary file action, in Japanese" w="582" h="393" %}
- **Convert file to Base64**: Converts a file to Base64 text. Use it when you send a file to an API.
  {% include shot.html file="features/file/13-convert-file-to-base64.webp" alt="Settings dialog of the Convert file to Base64 action, in Japanese" w="582" h="393" %}
- **Convert Base64 to file**: Converts Base64 text back to a file. If a file with the same name exists, nothing happens by default, so select "Overwrite" if you want to replace it.
  {% include shot.html file="features/file/14-convert-base64-to-file.webp" alt="Settings dialog of the Convert Base64 to file action, in Japanese" w="582" h="393" %}
- **Convert file to binary data**: Converts a file to binary data. You need this when you pass a file to a cloud connector action.
  {% include shot.html file="features/file/15-convert-file-to-binary-data.webp" alt="Settings dialog of the Convert file to binary data action, in Japanese" w="582" h="393" %}
- **Convert binary data to file**: Saves binary data as a file. If a file with the same name exists, nothing happens by default, so select "Overwrite" if you want to replace it.
  {% include shot.html file="features/file/16-convert-binary-data-to-file.webp" alt="Settings dialog of the Convert binary data to file action, in Japanese" w="582" h="393" %}

## Folder

- **If folder exists**: Branches the flow depending on whether a folder exists.
  {% include shot.html file="features/folder/01-if-folder-exists.webp" alt="Settings dialog of the If folder exists action, in Japanese" w="620" h="299" %}
- **Get files in folder**: Retrieves the files in a folder as a list. You can filter with a pattern such as `*.xlsx;*.csv`, include subfolders, and sort the results.
  {% include shot.html file="features/folder/03-get-files-in-folder.webp" alt="Settings dialog of the Get files in folder action, in Japanese" w="582" h="417" %}
- **Get subfolders in folder**: Retrieves a list of subfolders.
  {% include shot.html file="features/folder/02-get-subfolders-in-folder.webp" alt="Settings dialog of the Get subfolders in folder action, in Japanese" w="582" h="417" %}
- **Create folder**: Creates a new folder.
  {% include shot.html file="features/folder/04-create-folder.webp" alt="Settings dialog of the Create folder action, in Japanese" w="582" h="393" %}
- **Delete folder**: Deletes a folder along with its contents. Be careful, because all the files inside are deleted too.
  {% include shot.html file="features/folder/05-delete-folder.webp" alt="Settings dialog of the Delete folder action, in Japanese" w="582" h="393" %}
- **Empty folder**: Deletes only the contents and keeps the folder itself.
  {% include shot.html file="features/folder/06-empty-folder.webp" alt="Settings dialog of the Empty folder action, in Japanese" w="582" h="393" %}
- **Copy folder**: Copies a folder to another location. Normally, the folder itself is copied into the destination folder. If you add `\` to the end of the path in "Folder to copy", only its contents are copied. If the folder already exists, nothing happens by default. You can choose to overwrite, but existing files with different names stay in the folder.
  {% include shot.html file="features/folder/07-copy-folder.webp" alt="Settings dialog of the Copy folder action, in Japanese" w="582" h="393" %}
- **Move folder**: Moves a folder to another location.
  {% include shot.html file="features/folder/08-move-folder.webp" alt="Settings dialog of the Move folder action, in Japanese" w="582" h="393" %}
- **Rename folder**: Changes the name of a folder.
  {% include shot.html file="features/folder/09-rename-folder.webp" alt="Settings dialog of the Rename folder action, in Japanese" w="582" h="393" %}
- **Get special folder**: Gets the path of a special folder, such as the desktop or the startup folder. This lets you build flows that still work when the user or the PC changes.
  {% include shot.html file="features/folder/10-get-special-folder.webp" alt="Settings dialog of the Get special folder action, in Japanese" w="620" h="301" %}

## Compression

- **ZIP files**: Compresses files and folders into a ZIP file. You can set the compression level and a password, and you can also add to an existing ZIP file. Files and folders in it with the same name are overwritten.
  {% include shot.html file="features/compression/01-zip-files.webp" alt="Settings dialog of the ZIP files action, in Japanese" w="582" h="476" %}
- **Unzip files**: Extracts a ZIP file. You can specify which files to extract or exclude with a pattern such as `*.txt`. Files with the same name are overwritten.
  {% include shot.html file="features/compression/02-unzip-files.webp" alt="Settings dialog of the Unzip files action, in Japanese" w="582" h="440" %}

## Related recipes

- [Process the files in a folder one by one]({{ '/en/recipes/file-loop-folder/' | relative_url }})
- [Use only the newest file]({{ '/en/recipes/file-latest/' | relative_url }})
- [Add today's date to a file name]({{ '/en/recipes/file-add-date/' | relative_url }})
- [Sort files into folders by name]({{ '/en/recipes/file-sort-folder/' | relative_url }})
- [Wait until a file is ready]({{ '/en/recipes/file-wait/' | relative_url }})
- [Clear out files older than 30 days]({{ '/en/recipes/file-delete-old/' | relative_url }})
- [Bring a CSV file into Excel without garbled text]({{ '/en/recipes/csv-to-excel/' | relative_url }})

## Related errors

- [File or folder not found]({{ '/en/errors/file-not-found/' | relative_url }})
- [Can't move, copy, or delete a file]({{ '/en/errors/file-operation-failed/' | relative_url }})
- [Can't read a CSV file, or the text is garbled]({{ '/en/errors/csv-read-failed/' | relative_url }})
