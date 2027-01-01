---
layout: post
title: "Wait until a file is ready"
date: 2026-12-25 16:17:00 +0900
group: file
categories: [recipes]
summary: "Pause the flow until a file is created. The steps also help you avoid reading the file while it's still being written."
sources:
  - title: "File actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "Variable actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "Loop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "Folder actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/folder"
  - title: "Conditional actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "Flow control actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "Variable data type properties (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

This recipe waits for a file that another system exports, or for a file that's still downloading. It's faster and more reliable than waiting a fixed number of seconds with "Wait".

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

## Steps

1. **Wait for file**: Leave "Wait for file to be" set to "Created" and enter the full path of the file in "File path".
2. Turn on "Fail with timeout error" and decide how many seconds to wait.
3. Open "On error" and decide what happens when time runs out. If you want to notify someone and then stop, use "New rule" to run a subflow.

## Wait until the file is completely written

A large file might still be in the middle of being written right after it appears. After step 1, add a loop that waits until the size stops changing.

1. **Set variable**: Set the variable `LastSize` to `-1`.
2. **Loop**: Set "Start from" to `1`, "End to" to `30`, and "Increment by" to `1`.
   1. **Get files in folder**: Enter the name of the file you're waiting for in "File filter".
   2. **If**: When `%Files[0].Size%` is "Equal to (=)" `%LastSize%`, run **Exit loop**.
   3. **Set variable**: Set `LastSize` to `%Files[0].Size%`.
   4. **Wait**: Enter `2` in "Duration".

The loop gets the file again each time so that it can check the current size.

In this example, the flow moves on after about 60 seconds at most. At that point, the file might still not be completely written. For large files, increase the count in "End to" or the number of seconds to wait. The size can also stay at 0 right after the file is created, so it's more reliable to add another If inside the If in step 2.2 and exit the loop only when `%Files[0].Size%` is greater than 0.

## Watch out for

- **If you don't turn on the setting in step 2, the flow waits forever**. Always turn it on for flows that run overnight.
- **Enter the name of a single file in "File path"**. If the name changes each time, repeat "Get files in folder" and "Wait" in a loop until `%Files.Count%` is no longer 0.
- **If the file from the last run is still there, the flow moves on without waiting**. Move or delete old files before you start.
- You can also wait for a file to disappear. Change "Wait for file to be" to "Deleted".

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Files, folders, and compression]({{ '/en/features/pad-actions-file-folder/' | relative_url }})
- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})

## Related recipes

- [Download a file from the web to a set folder]({{ '/en/recipes/web-download-file/' | relative_url }})
- [Use only the newest file]({{ '/en/recipes/file-latest/' | relative_url }})
- [Try again a few times until it works]({{ '/en/recipes/flow-retry/' | relative_url }})
