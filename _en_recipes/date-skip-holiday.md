---
layout: post
title: "Don't run the flow on weekends and holidays"
date: 2026-12-25 16:23:00 +0900
group: text
categories: [recipes]
summary: "At the start of the flow, check today's day of the week and a list of days off, and end the flow there if today is a day off."
sources:
  - title: "Date time actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/datetime"
  - title: "Text actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "Conditional actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "Flow control actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "File actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "Loop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "Variable data type properties (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

Use this setup when a flow runs at a set time every day and you want it to stop only on days off. PAD doesn't know the public holidays, so you prepare the list yourself.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Before you start

In Notepad, write the days off one per line in the form `2027/01/01`, and save the file as `Holidays.txt` in UTF-8. You can add your company's days off here too.

## Steps

1. **Get current date and time**: Use the default settings.
2. **Convert datetime to text**: Set "Format to use" to "Custom" and "Custom Format" to `yyyy/MM/dd`.
   {% include shot.html file="features/text/11-convert-datetime-to-text.webp" alt="Settings dialog of the Convert datetime to text action, in Japanese" w="620" h="401" %}
3. **Switch**: Enter `%CurrentDateTime.DayOfWeek%` in "Value to check".
   {% include shot.html file="features/conditionals/06-switch.webp" alt="Settings dialog of the Switch action, in Japanese" w="658" h="314" %}
   1. **Case**: Enter the value for Saturday in "Value to compare", and add **Stop flow** inside. Leave "End flow" set to "Successfully".
      {% include shot.html file="features/conditionals/01-case.webp" alt="Settings dialog of the Case action, in Japanese" w="658" h="330" %}
   2. Create a **Case** for Sunday in the same way.
4. **Read text from file**: Specify `Holidays.txt`, and change "Store content as" to "List (each is a list item)".
   {% include shot.html file="features/file/07-read-text-from-file.webp" alt="Settings dialog of the Read text from file action, in Japanese" w="618" h="418" %}
5. **For each**: Check the items in `%FileContents%` one at a time.
   1. **If**: When `%CurrentItem%` is "Equal to (=)" `%FormattedDateTime%`, end the flow with **Stop flow**.

Put the flow's actual work after this.

## Settings that matter

- The day of the week is a text value. The official documentation gives English names such as `Sunday` and `Monday` as examples, but it doesn't say whether you get the same names on a PC that runs in another language. Show `%CurrentDateTime.DayOfWeek%` with "Display message" first, and use the actual text in "Value to compare" in step 3.
- If you want to keep a record that the flow stopped, write to a log before "Stop flow" that the flow ended because it's a day off.

## Watch out for

- **Turn the dates into text before you compare them**. The value from step 1 includes the time, so it won't match if you compare it as it is.
- **As text, `2027/1/1` and `2027/01/01` are different**. Write the dates in the list to match the custom format in step 2.
- **You need to add to the list every year**. If you forget, the flow runs on holidays too.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Text and date time]({{ '/en/features/pad-actions-text-datetime/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})
- [PAD actions: Files, folders, and compression]({{ '/en/features/pad-actions-file-folder/' | relative_url }})

## Related recipes

- [Get the first and last day of this month]({{ '/en/recipes/date-month-range/' | relative_url }})
- [Keep folders and recipients in a file outside the flow]({{ '/en/recipes/flow-settings-file/' | relative_url }})
- [Keep a text log of what the flow did and when]({{ '/en/recipes/flow-log-file/' | relative_url }})
