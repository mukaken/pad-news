---
layout: post
title: "Ask the user to choose before the flow runs"
date: 2026-12-25 16:46:00 +0900
group: flow
categories: [recipes]
summary: "Let the user pick a branch or a period from a list, and end the flow there if they select Cancel."
sources:
  - title: "Message boxes actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/display"
  - title: "Conditional actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "Flow control actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "Handle custom forms (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/handle-custom-forms"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

It's a lot of work to edit a flow every time the month or the branch changes. If you ask at the start, anyone can use the same flow.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Let the user choose from a list

1. **Display select from list dialog**:
   {% include shot.html file="features/message-boxes/04-display-select-from-list-dialog.webp" alt="Settings dialog of the Display select from list dialog action, in Japanese" w="582" h="633" %}
   - In "Dialog title" and "Dialog message", say what the user is choosing.
   - Enter `%['Tokyo', 'Osaka', 'Fukuoka']%` in "List to choose from".
   - Turn on "Keep select dialog always on top".
2. **If**: Enter `%ButtonPressed%` in "First operand", set "Operator" to "Equal to (=)", and enter `Cancel` in "Second operand". Inside it, add **Stop flow**.
   {% include shot.html file="features/conditionals/05-if.webp" alt="Settings dialog of the If action, in Japanese" w="658" h="388" %}
3. The selected item goes into `%SelectedItem%`. Use it in the rest of the flow.

## Other ways to ask

| What you want to ask for | Action | Result |
|---|---|---|
| Text or a number | Display input dialog | `%UserInput%` |
| A date or a period | Display select date dialog | `%SelectedDate%` |
| A file to use | Display select file dialog | `%SelectedFile%` |
| Whether to continue | Display message (change "Message box buttons" to "Yes - No") | `%ButtonPressed%` |

To ask for several items on one screen, use "Display custom form". Use `%CustomFormData['ItemID']%` to get each value the user entered. Start the ID with a letter and use only letters and digits. For this form, `%ButtonPressed%` holds the ID you gave to the button that was pressed, not `Cancel`.

## Settings that matter

- If the choices change often, keep them in Excel or a text file, turn the column you read into a list with "Retrieve data table column into list", and pass that list to the dialog.
- To ask for a date range, change "Dialog type" to "Date range (two Dates)". The end date goes into `%SecondSelectedDate%`.

## Watch out for

- **The value of `%ButtonPressed%` is in English even when the app is in another language, such as Japanese**. Compare it with `Cancel`, not with the button text shown on the screen. If you're not sure, run the flow once and look at what the variable contains.
- **Watch the variable names when you use two or more actions that show a dialog**. The second one can get a number, as in `%ButtonPressed2%`, and if the If action still checks the first variable, the flow misses "Cancel". Check the name under "Variables produced" and change it to something clear, such as `BranchButton`.
- **You can't use this in flows that run with nobody there, such as overnight**. Nobody is there to answer, so the flow gets stuck at that point. Keep the settings in a file instead.
- A number that you get from "Display input dialog" is text. Pass it through "Convert text to number" before you use it in a calculation.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Message boxes, mouse and keyboard, and clipboard]({{ '/en/features/pad-actions-dialog-mouse-clipboard/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})

## Related recipes

- [Keep folders and recipients in a file outside the flow]({{ '/en/recipes/flow-settings-file/' | relative_url }})
- [Get the first and last day of this month]({{ '/en/recipes/date-month-range/' | relative_url }})
- [Move repeated steps into another flow and pass values to it]({{ '/en/recipes/flow-child/' | relative_url }})

## Related errors

- [Can't do something in noninteractive mode]({{ '/en/errors/non-interactive/' | relative_url }})
- [The types don't match, or an operator can't be applied]({{ '/en/errors/type-mismatch/' | relative_url }})
