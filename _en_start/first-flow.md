---
layout: start
title: "PAD for beginners 4: Build your first flow, ask a name and say hello"
short: "Build your first flow: ask a name and say hello"
date: 2027-01-01 08:03:00 +0900
step: 4
categories: [start]
summary: "Your first flow has just two actions. It asks for a name, then uses that name in a greeting, and you learn how variables work along the way."
sources:
  - title: "Message boxes actions reference (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/display"
  - title: "Configure actions and the actions pane (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-pane"
  - title: "Use variables and the % notation (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation"
  - title: "Manage variables and the variables pane (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/manage-variables"
---

You place two actions and run your first flow. It doesn't touch any files, so you can make as many mistakes as you like.

Action and setting names follow Microsoft's English documentation, and the screenshots come from the Japanese version of the app (2612). Each action used here ran in version 2612 on its own, with different settings. The steps haven't been run from start to finish yet.
{: .muted}

## What you'll build

<ol class="flow">
<li>Display input dialog<small>Ask for a name</small></li>
<li>Display message<small>Show "Hello, (name)!"</small></li>
</ol>

## 1. Ask for a name

Use the flow designer of the "Greeting" flow you created in part 3. If you don't have it yet, select "New flow" in the console and create a flow named `Greeting`. If you see a Power Fx setting, leave it off.

Enter `input dialog` in the search box on the left, and double-click **Display input dialog**.

{% include shot.html file="features/message-boxes/02-display-input-dialog.webp" alt="Settings dialog of the Display input dialog action, in Japanese" w="582" h="476" %}

| Setting | What to enter |
|---|---|
| Input dialog title | `Greeting` |
| Input dialog message | `Enter your name` |
| Keep input dialog always on top | On |

Leave the rest as it is and select "Save".

Look at "Variables produced" at the bottom of the settings. `UserInput` is the box that receives the text you type. `ButtonPressed` receives the name of the button you select. PAD prepares them for you, so you don't have to create them yourself.

## 2. Show the greeting

Find **Display message** and double-click it. It goes below the first action.

| Setting | What to enter |
|---|---|
| Message box title | `Greeting` |
| Message to display | `Hello, %UserInput%!` |
| Keep message box always on top | On |

Select "Save".

The part between the `%` signs is replaced by what's in the variable. Instead of typing it, you can select `UserInput` from the `{x}` button that appears above the right end of the box.

## 3. Run it

1. Select "Run" at the top.
2. Enter a name in the box that appears, and select `OK`.
3. If the greeting shows that name, it worked. Select `OK` to finish the flow.

Look at the variables on the right. The name you entered is still next to `UserInput`. When a flow doesn't do what you expect, this is where you check the values.

Finally, select "Save" at the top to save the flow.

## If something goes wrong

- **You see the word `UserInput` instead of the name**: Put a `%` on both sides, like this: `%UserInput%`.
- **An error says the variable doesn't exist**: The name is misspelled. Pick it again from `{x}`. See {% include en-link.html to="/errors/variable-not-found/" text="A variable doesn't exist or isn't initialized" %}.
- **No box appears**: It might be hidden behind another window. Turn on the "always on top" setting.

## Try this

- Change the greeting to your own words.
- Change "Message box icon" to "Information" and run the flow again.

## Learn more

- [Variables, data types, expressions, and Power Fx]({{ '/en/features/pad-features-variables/' | relative_url }}): Kinds of variables and how to write expressions
- [Message boxes, mouse and keyboard, and clipboard]({{ '/en/features/pad-actions-dialog-mouse-clipboard/' | relative_url }}): Other ways to ask the user something
