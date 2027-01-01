---
layout: post
title: "Keep folders and recipients in a file outside the flow"
date: 2026-12-25 16:47:00 +0900
group: flow
categories: [recipes]
summary: "Put save locations and email addresses in an Excel settings table and read it at the start. When they change, you don't have to edit the flow."
sources:
  - title: "Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "File actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "Variable actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "Folder actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/folder"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

If `C:\Reports` is written all over a flow, you have to find and fix every occurrence when it changes. Keep it in one place, and the person in charge can change it themselves.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Keep the settings in Excel

In `Settings.xlsx`, enter the names of the settings in row 1 and the values in row 2.

| Input folder | Save folder | Recipient |
|---|---|---|
| C:\Incoming | C:\Reports | accounting@example.com |

1. **Launch Excel**: Open `Settings.xlsx`. Turn on "Open as ReadOnly".
2. **Read from Excel worksheet**: Read "All available values from worksheet", with column names. Change the variable name to `Settings`.
   {% include shot.html file="features/excel/13-read-from-excel-worksheet.webp" alt="Settings dialog of the Read from Excel worksheet action, in Japanese" w="618" h="494" %}
3. Add **Close Excel**.
4. From then on, use the values like this: `%Settings[0]['Save folder']%`. `[0]` means the row right after the headings.

## Keep the settings in a text file

This is a little faster because you don't have to open Excel. Create `Settings.json` in UTF-8.

```json
{ "Input folder": "C:\\Incoming", "Save folder": "C:\\Reports", "Recipient": "accounting@example.com" }
```

1. **Read text from file**: Specify `Settings.json`.
   {% include shot.html file="features/file/07-read-text-from-file.webp" alt="Settings dialog of the Read text from file action, in Japanese" w="618" h="418" %}
2. **Convert JSON to custom object**: Pass `%FileContents%` to it.
   {% include shot.html file="features/variables/13-convert-json-to-custom-object.webp" alt="Settings dialog of the Convert JSON to custom object action, in Japanese" w="618" h="418" %}
3. Use the values like this: `%JsonAsCustomObject['Save folder']%`.

## Settings that matter

- After you read the settings, check them with **If folder exists**. If the folder isn't there, send a notification and stop the flow. That way, you catch mistakes in the settings at the very start.
- The location of the settings file is the one thing you still have to write in the flow. It's easier to change if you make it an input variable of the flow and put the path in "Default value".
- If you manage the flow in a Power Platform solution, you can also use environment variables.

## Watch out for

- **Don't put passwords in the file**. Anyone can open it, so use "Get credential" instead.
- **In JSON, write each `\` twice**. With only one, the JSON can't be read. In some cases, such as the `\t` in `C:\temp`, there's no error and it turns into a different character (a tab).
- **Even if someone has the settings file open, the flow can still open it as read-only**. However, it can't read changes that haven't been saved yet.
- If you change the name of a setting, you also need to fix the flow. Ask people to leave the names alone and change only the values.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
- [PAD actions: Files, folders, and compression]({{ '/en/features/pad-actions-file-folder/' | relative_url }})
- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})

## Related recipes

- [Ask the user to choose before the flow runs]({{ '/en/recipes/flow-ask-user/' | relative_url }})
- [Move repeated steps into another flow and pass values to it]({{ '/en/recipes/flow-child/' | relative_url }})
- [Sign in to a website without writing the password in the flow]({{ '/en/recipes/web-login/' | relative_url }})

## Related errors

- [Error parsing the JSON]({{ '/en/errors/json-error/' | relative_url }})
- [File or folder not found]({{ '/en/errors/file-not-found/' | relative_url }})
