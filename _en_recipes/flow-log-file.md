---
layout: post
title: "Keep a text log of what the flow did and when"
date: 2026-12-25 16:48:00 +0900
group: flow
categories: [recipes]
summary: "Append the date, time, and a message to a file, one line at a time. Put this in a subflow, and you can log a line from anywhere."
sources:
  - title: "Date time actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/datetime"
  - title: "Text actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "File actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "Variable actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "Flow control actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

A log lets you find out later where a flow stopped and how long it took to finish. If you use one file per day, the logs are easier to read and easier to clean up.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Create the logging subflow

Create a new subflow named `WriteLog`, and add these actions in order.

1. **Get current date and time**: Change the variable name to `LogNow`.
2. **Convert datetime to text**: Enter `%LogNow%` in "Datetime to convert". Set "Format to use" to "Custom" and "Custom Format" to `yyyy-MM-dd HH:mm:ss`, and change the variable name to `LogTime`.
   {% include shot.html file="features/text/11-convert-datetime-to-text.webp" alt="Settings dialog of the Convert datetime to text action, in Japanese" w="620" h="401" %}
3. **Convert datetime to text**: Do the same as in step 2, but set "Custom Format" to `yyyyMMdd`, and change the variable name to `LogDate`.
4. **Write text to file**:
   {% include shot.html file="features/file/08-write-text-to-file.webp" alt="Settings dialog of the Write text to file action, in Japanese" w="618" h="535" %}
   - In "File path", enter `C:\Logs\SalesImport_%LogDate%.txt`.
   - In "Text to write", enter `%LogTime% %LogMessage%`.
   - Change "If file exists" to "Append content".
   - Change "Encoding" to "UTF-8".

## Write to the log

Add these two actions wherever you want to log something.

1. **Set variable**: Set the variable `LogMessage` to text such as `Started reading` or `Read %ExcelData.RowsCount% rows`.
2. **Run subflow**: Select `WriteLog`.
   {% include shot.html file="features/flow-control/05-run-subflow.webp" alt="Settings dialog of the Run subflow action, in Japanese" w="658" h="422" %}

## What's worth logging

- The start and the end
- The number of items read, and the number processed successfully
- The name or number of the file being processed
- Error details (`%LastError.Message%`)

## Watch out for

- **"If file exists" is set to "Overwrite existing content" by default**. If you don't change it, only the last line remains.
- **"Encoding" is set to Unicode by default**. If you change it partway through, one file ends up with two encodings and the text is garbled. Settle on UTF-8 from the start.
- **The folder might not be created automatically**. Create `C:\Logs` beforehand.
- **Don't log personal information or passwords**. Log an ID or a row number instead of a name.
- There's also an action called "Log message", but it requires Power Automate Premium and each message is limited to 128 characters. It's a good fit for logging flows that you run from the cloud.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Text and date time]({{ '/en/features/pad-actions-text-datetime/' | relative_url }})
- [PAD actions: Files, folders, and compression]({{ '/en/features/pad-actions-file-folder/' | relative_url }})
- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})

## Related recipes

- [Email yourself a screenshot when the flow fails]({{ '/en/recipes/flow-notify-error/' | relative_url }})
- [Add a row below the last row in Excel]({{ '/en/recipes/excel-append-row/' | relative_url }})
- [Clear out files older than 30 days]({{ '/en/recipes/file-delete-old/' | relative_url }})

## Related errors

- [How to read an error message and get the details]({{ '/en/errors/how-to-read/' | relative_url }})
- [Can't move, copy, or delete a file]({{ '/en/errors/file-operation-failed/' | relative_url }})
