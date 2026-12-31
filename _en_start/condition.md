---
layout: start
title: "PAD for beginners 5: Do different things with If"
short: "Do different things with If"
date: 2027-01-01 08:04:00 +0900
step: 5
categories: [start]
summary: "If the name is empty, show a different message. Add If and Else to the flow from part 4 so that it does different things in different cases."
sources:
  - title: "Use conditionals (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/use-conditionals"
  - title: "Conditionals actions reference (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "Flow control actions reference (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
---

The flow from part 4 says "Hello, !" if you select `OK` without entering a name. You fix that by adding "what if it's empty".

Action and setting names follow Microsoft's English documentation, and the screenshots come from the Japanese version of the app (2612). Each action used here ran in version 2612 on its own, with different settings. The steps haven't been run from start to finish yet.
{: .muted}

## How If works

- **If**: Runs the actions inside it when the condition is met.
- **Else**: Runs its actions when the condition isn't met. It's optional.
- **End**: Marks where the If ends. It's added together with If.

## What you'll build

<ol class="flow">
<li>Display input dialog</li>
<li>If<small>UserInput is empty</small></li>
<li class="in">Display message<small>Show "You didn't enter a name"</small></li>
<li>Else</li>
<li class="in">Display message<small>Show "Hello, (name)!"</small></li>
<li>End</li>
</ol>

## Steps

1. Open "Greeting" in the flow designer.
2. Find **If** and drag it between **Display input dialog** and **Display message**.

   {% include shot.html file="features/conditionals/05-if.webp" alt="Settings dialog of the If action, in Japanese" w="658" h="388" %}

   | Setting | What to enter |
   |---|---|
   | First operand | `%UserInput%` |
   | Operator | Is empty |
   | Second operand | Nothing ("Is empty" doesn't use it) |

   An operand is a value to compare, and the operator is how to compare it. When you select "Save", If and End appear.
3. Place a **Display message** between If and End. For "Message to display", enter `You didn't enter a name`, and turn on the setting that keeps it on top.
4. Place **Else** right below the action from step 3.
5. Drag the original **Display message** (the hello) between Else and End.

Compare the order and the indents with "What you'll build" above.

## Run it

Run it twice to check both paths.

1. Select `OK` without entering a name. You should see "You didn't enter a name".
2. Enter a name and select `OK`. You should see the greeting.

With conditions, always try both the case that meets the condition and the case that doesn't. Finally, select "Save".

## Stop when the user cancels

Add another If right below **Display input dialog**.

- First operand: `%ButtonPressed%`
- Operator: Equal to (=)
- Second operand: `Cancel`

Place **Stop flow** between this If and its own End. The value is always the English word `Cancel`, whatever language the app is in.

Run the flow, select `Cancel`, and check that it ends without a message. Then select "Save".

**Display message** also puts the name of its button in a variable. From the second one on, the name can get a number, such as `ButtonPressed2`, so check the name under "Variables produced" in **Display input dialog**.

## If something goes wrong

- **It always goes to Else**: Check that the first operand is `%UserInput%`. Without the `%` signs it's just text, so it's never empty.
- **Another condition you make is never met**: Check that you're comparing two values of the same type. If the types differ, such as text and a number, the condition is never met.
- **An error says End is missing**: You deleted only one of If and End. See {% include en-link.html to="/errors/block-end-missing/" text="The End statement is missing" %}.

## Learn more

- [Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }}): Else if and Switch, for three or more cases
- {% include en-link.html to="/recipes/flow-ask-user/" text="Ask the user to choose before the flow runs" %}: How to make a list to choose from
