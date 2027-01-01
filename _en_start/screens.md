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

The console is the first screen you see when you open PAD. The image shows it with Flows selected on the left.

{% include shot.html file="features/screens/console-my-flows.webp" alt="The Flows page of the console, with the page tabs on the left and the list of flows on the right" w="1512" h="762" max="1000" %}

- **Left**: Switch between Home, Flows, Templates, Tests, and Examples. Under Flows, you get the "My flows" and "Shared with me" tabs.
- **Right**: The list of flows. Each row shows a flow's name, when it was modified, and its status. The buttons in the row run, stop, or edit it.
- **Top**: "New" is on the left and "Settings" is on the right. The search box is just above the list.

You'll use these two the most.

- **My flows**: The flows you've created. You'll use this one the most.
- **Examples**: Samples from Microsoft. Right-click one and select "Create a copy" to get your own copy that you can look inside and change.

## Flow designer: build

This is a separate screen that opens when you create or edit a flow.

{% include shot.html file="features/screens/designer.webp" alt="The flow designer, with actions on the left, the steps in the middle, and variables on the right" w="1512" h="762" max="1000" %}

- **Actions, on the left**: The list of parts. Use the search box above it to find one.
- **Workspace, in the middle**: You place the parts here. They run from top to bottom.
- **Variables, on the right**: The names of the boxes, and what's in them when you run the flow.
- **Top**: Buttons to save, run, stop, run the next action, and open the recorder.

The screenshots come from version 2612 in the Japanese version of the app. The flow designer shows a sample flow from Microsoft, and the names of flows and environments are hidden in gray. Select an image to enlarge it. The arrangement of the buttons differs by version.

## Create a flow to practice with

Create the flow for the next part now.

1. On the console's Home page, select "New flow". On any other page, select "New" at the upper left, and then "Flow".

   {% include shot.html file="features/screens/console-new-menu.webp" alt="The menu that opens when you select New: flow, flow from a template, template, and test case" w="300" h="155" max="300" %}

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
