---
layout: start
title: "PAD for beginners 7: What to do when a flow stops"
short: "What to do when a flow stops"
date: 2027-01-01 08:06:00 +0900
step: 7
categories: [start]
summary: "It's normal for a flow to stop. Find where the error is, run the flow one action at a time, and check the variables to narrow down the cause."
sources:
  - title: "Handle errors in desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors"
  - title: "Debug a desktop flow (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/debugging-flow"
  - title: "Manage variables and the variables pane (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/manage-variables"
---

Everyone's flows stop partway sometimes. When yours does, go through these checks in order before you start changing things.

The names of screen items follow Microsoft's English documentation. This exercise hasn't been run in the app yet.
{: .muted}

## Two kinds of errors

- **Errors before the flow runs**: A required setting is empty, or the flow uses a variable that doesn't exist. The flow won't run until you fix them.
- **Errors while the flow runs**: For example, a file can't be found. You only find out by running the flow.

Both show up in the list of errors at the bottom of the flow designer, with a description and a line number. Double-click a row to see the details.

{% include shot.html file="features/screens/debug-error-list.webp" alt="The error list with no errors and no warnings" w="923" h="159" %}

The screenshots come from version 2612 in the Japanese version of the app. Select an image to enlarge it.

## Cause an error on purpose

Practice with "Greeting" from part 4. It also works after you've added If in part 5.

1. Open the hello message, change `%UserInput%` to `%UserInputt%`, and select "Save".
2. An error saying that the variable `UserInputt` doesn't exist appears in the list at the bottom or in the settings screen.
3. If it's in the list, match its line number with the action's number in the middle to see where it is.
4. Change it back to `%UserInput%` and select "Save". The error goes away.

The message nearly always contains a clue. Reading it first is the quickest way to fix it.

## Run one action at a time

If the flow runs but the result is wrong, run it a little at a time.

| Command | Key | When to use it |
|---|---|---|
| Run next action | F10 | Pauses after every action. Try this one first. |
| Run | F5 | Runs the rest to the end. |
| Stop | Shift + F5 | Stops partway. |

Select the space to the left of an action's number to add a red dot. When you use "Run", the flow pauses there. That's handy when you only want to check the last part of a long flow. Select the dot again to remove it.

{% include shot.html file="features/screens/debug-breakpoint.webp" alt="A red dot to the left of line 7" w="923" h="455" %}

## Look inside the variables

While the flow is paused, look at the variables on the right. For the flow from part 6, check these:

- `Files` is empty: There are no files in the folder you chose.
- `RowNumber` stays at 1: **Increase variable** isn't running.
- `CurrentItem` isn't what you expected: You're looping over the wrong thing. It should be `%Files%`.

Double-click a variable's value to open it and see what's in a list.

## If you still can't tell

1. Look up the error text in the {% include en-link.html to="/errors/" text="error guide" %}.
2. Work out where, what, and since when with {% include en-link.html to="/errors/how-to-read/" text="How to read an error message and get the details" %}.
3. Right-click the action you suspect and disable it, and see how far the flow gets.

## Learn more

- [Error handling, debugging, and testing]({{ '/en/features/pad-features-debug-test/' | relative_url }}): All the keys, and how to keep a flow going after an error
- {% include en-link.html to="/errors/error-handling/" text="Build a flow that doesn't stop (error handling basics)" %}
