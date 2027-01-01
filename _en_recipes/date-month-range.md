---
layout: post
title: "Get the first and last day of this month"
date: 2026-12-25 16:21:00 +0900
group: text
categories: [recipes]
summary: "Subtract days from today's date to get the first day of the month, then add 1 month and go back 1 day to get the last day. It works for last month and next month too."
sources:
  - title: "Date time actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/datetime"
  - title: "Text actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "Variable data type properties (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

The last day of the month can be anything from the 28th to the 31st, so you can't set it directly. If you calculate it as "the day before the first day of next month", it's right for any month.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. **Get current date and time**: Change "Retrieve" to "Current date only". The time becomes 0:00 (midnight).
   {% include shot.html file="features/date-time/03-get-current-date-and-time.webp" alt="Settings dialog of the Get current date and time action, in Japanese" w="582" h="393" %}
2. **Add to datetime** (first day of the month): Specify `%CurrentDateTime%` in "Datetime", `%1 - CurrentDateTime.Day%` in "Add", and "Days" in "Time unit". Change the variable name to `FirstDay`.
   {% include shot.html file="features/date-time/01-add-to-datetime.webp" alt="Settings dialog of the Add to datetime action, in Japanese" w="582" h="393" %}
3. **Add to datetime** (first day of next month): Specify `%FirstDay%` in "Datetime", `1` in "Add", and "Months" in "Time unit". Change the variable name to `NextMonth`.
4. **Add to datetime** (last day of the month): Specify `%NextMonth%` in "Datetime", `-1` in "Add", and "Days" in "Time unit". Change the variable name to `LastDay`.
5. **Convert datetime to text**: Turn `%FirstDay%` and `%LastDay%` into text in a format such as `yyyy/MM/dd`.
   {% include shot.html file="features/text/11-convert-datetime-to-text.webp" alt="Settings dialog of the Convert datetime to text action, in Japanese" w="620" h="401" %}

If you run the flow on December 25, step 2 calculates `1 - 25`, goes back 24 days, and gives December 1.

## Use it for other months

| Date you want | Calculation |
|---|---|
| First day of last month | First day of this month, `-1` month |
| Last day of last month | First day of this month, `-1` day |
| Last day of next month | First day of this month, plus `2` months, then `-1` day |
| The 10th of next month | First day of next month, plus `9` days |

## Watch out for

- **The default for "Time unit" is "Seconds"**. Check it all 3 times.
- **Don't change the order**. If you add 1 month to today's date first, a date such as January 31 can be cut back to the last day of the next month. If you get the first day of the month first, you don't have to worry about that.
- **The value for the last day of the month is "0:00 on the 31st"**. If your data includes times and you filter for "on or before the last day of the month", you miss almost everything from the 31st. When you compare a range, use "on or after the first day of the month, and before the first day of next month (`%NextMonth%`)".
- **If you leave step 1 set to "Current date and time", the first day of the month also keeps a time**. You then miss data from the morning of the 1st.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Text and date time]({{ '/en/features/pad-actions-text-datetime/' | relative_url }})

## Related recipes

- [Turn text such as "December 25, 2026" into a date]({{ '/en/recipes/date-from-text/' | relative_url }})
- [Copy a template sheet to make this month's sheet]({{ '/en/recipes/excel-month-sheet/' | relative_url }})
- [Don't run the flow on weekends and holidays]({{ '/en/recipes/date-skip-holiday/' | relative_url }})
