---
layout: start
title: "PAD for beginners 3: The two screens, console and flow designer"
short: "The two screens: console and flow designer"
date: 2027-01-01 08:02:00 +0900
step: 3
categories: [start]
summary: "You find and run flows in the console, and build them in the flow designer. See what each screen is for, then create an empty flow to practice with."
sources:
  - title: "Power Automate console (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/console"
  - title: "Flow designer (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/flow-designer"
  - title: "Configure actions and the actions pane (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-pane"
  - title: "Create desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-flow"
---

PAD has two screens. The **console** is the way in, where you find and run flows. The **flow designer** is the workshop, where you build them. Once you know which one you're looking at, you won't get lost.

## Console: find and run

This is the first screen you see when you open PAD.

<div class="scr" role="img" aria-label="Rough layout of the console. New flow button, search, and settings at the top, tabs on the left, list of flows on the right">
<p class="bar"><b>Top</b>"New flow" button, search, settings</p>
<div class="panes p2"><p><b>Tabs</b>Home<br>My flows<br>Shared with me<br>Examples</p><p><b>List of flows</b>Each row shows a flow's name, when it was modified, and its status. The buttons in the row run, stop, or edit it.</p></div>
</div>

- **My flows**: The flows you've created. You'll use this one the most.
- **Examples**: Samples from Microsoft. Right-click one and select "Create a copy" to get your own copy that you can look inside and change.

## Flow designer: build

This is a separate screen that opens when you create or edit a flow.

<div class="scr" role="img" aria-label="Rough layout of the flow designer. Save and run at the top, actions on the left, the steps in the middle, variables on the right">
<p class="bar"><b>Top</b>Save, run, stop, run next action, recorder</p>
<div class="panes p3"><p><b>Left: actions</b>The list of parts. Use the search box above it to find one.</p><p><b>Middle: workspace</b>You place the parts here. They run from top to bottom.</p><p><b>Right: variables</b>The names of the boxes, and what's in them when you run the flow.</p></div>
</div>

The two diagrams show rough positions. They aren't copies of the real screens, and the arrangement of the buttons differs by version.

## Create a flow to practice with

Create the flow for the next part now.

1. In the console, select "New flow".
2. For the flow name, enter `Greeting`.
3. If you see a setting to enable Power Fx, leave it off. Turning it on changes how you write expressions, and this guide would no longer match.
4. Select "Create". After a moment, the flow designer opens.

## How to add actions

- **Find**: Enter at least two characters of the action's name in the search box on the left.
- **Add**: Double-click the action, or drag it to the middle.
- **Set up**: A settings screen opens when you add an action. Fill in what you need and select "Save".
- **Change**: Double-click an action in the middle to open its settings again.
- **Reorder**: Drag it up or down.

Keep the flow designer open for the next part. Once you've saved a flow, you can close it safely. To open it again, go to "My flows" in the console and select the edit button in its row. If you closed it without saving and it isn't in the list, create it again with "New flow".

## Learn more

- [Console]({{ '/en/features/pad-features-console/' | relative_url }}): Flow properties and settings
- [Flow designer]({{ '/en/features/pad-features-designer/' | relative_url }}): What each part does, and other handy features
