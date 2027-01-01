---
layout: post
title: "PAD features: Flow designer"
date: 2026-12-24 11:29:00 +0900
group: functions
categories: [features]
summary: "The role of each part of the screen where you arrange actions to build a flow, and its handy features."
sources:
  - title: "Power Automate desktop flow designer (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/flow-designer"
  - title: "Configure actions and the actions pane (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-pane"
  - title: "Manage the flow designer workspace (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/designer-workspace"
  - title: "Use flowchart mode in Power Automate for desktop (preview) (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/flowchart-flow-designer"
  - title: "Assets library (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/assets-library"
  - title: "Create custom forms (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/custom-forms"
  - title: "Use conditionals (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/use-conditionals"
  - title: "Use loops (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/use-loops"
---

This is the screen where you build flows. The list of actions is on the left, the flow is in the middle, and variables, UI elements, and so on are on the right.

{% include shot.html file="features/screens/designer.webp" alt="The flow designer, with actions on the left, the flow in the middle, and variables on the right" w="1512" h="762" max="1000" %}

The screenshots come from version 2612 in the Japanese version of the app and show a sample flow from Microsoft. Names, such as flow names and environment names, are hidden in gray. Select an image to enlarge it.

## Actions pane

- You can search by part of a name (two or more characters).
- Mark the actions you use often to collect them under "Favorites".
- Double-click or drag an action to add it to the flow.
- In environments where it's available, Copilot suggests the next action.

## Action settings

- **Input parameters**: Enter a value directly or choose a variable.
- **Variables produced**: The variables that receive the results. You can turn off the ones you don't use.
- **On error**: Sets what happens when the action fails.
- **Names and notes**: Starting with 2609, you can give actions your own names and write notes on them.
- **Enable and disable**: Right-click an action to switch. Disabled actions are skipped. Variables first created in a disabled action are hidden, so other actions that use them might show an error.
- **Logs**: Starting with 2610, you can choose for each action not to keep logs other than errors.
- **Auto-complete**: Starting with 2612, expression suggestions appear in flows that don't use Power Fx.

## Workspace

- **Reorder**: Drag actions to change their order.
- **Copy and paste**: You can also paste into another subflow or another designer window. The UI elements and images they use are copied too. When you paste on another PC, for example, make sure the PAD versions match. If they differ, the pasted content might not be recognized.
- **Subflows**: Split the work into parts and manage them in tabs. Main always comes first. You can sort subflows by name, by creation order, or in any order you like.
- **Search**: Press Ctrl+F to find text, actions, or variables.
- **Go to line**: Jumps to the line you specify.
- **Run from here**: Right-click an action and select this to run the flow from that action. The actions before it don't run. You can't start inside a conditional, a loop, or "On block error".
- **Save**: Press Ctrl+S to save. You can also save the flow under a new name.

## Flowchart mode (preview)

This view shows the flow as a connected diagram. It was added in 2607. It's rolling out gradually by region, so you might not see it yet. You can switch between it and the usual list in the "View" menu. Both show the same flow, so a change you make in one appears in the other. You can't switch if the flow has errors.

{% include shot.html file="features/screens/designer-view-menu.webp" alt="The View menu, with the flow checker, variables, UI elements, images, flowchart mode, and more" w="560" h="290" max="560" %}

## Panes on the right

Switch between them with the icons on the right edge or in the "View" menu.

- **Variables**: View the values of variables, rename them, and so on. For details, see [the variables article]({{ '/en/features/pad-features-variables/' | relative_url }}).
- **UI elements**: Manage the elements that the flow works with. For details, see [the UI elements article]({{ '/en/features/pad-features-ui-elements/' | relative_url }}).
- **Images**: Manage the images used for image recognition.

## Assets library

{% include plan-line.html plan="mixed" text="Standard connectors also work with a free work or school account. Custom actions, UI elements collections, and premium connectors need Power Automate Premium." %}

Open it from the upper right of the designer. This is where you add components that aren't included by default to a flow.

{% include shot.html file="features/screens/designer-toolbar.webp" alt="The buttons at the top of the designer: recorder, assets library, and search inside the flow" w="574" h="73" max="574" %}

- **Custom actions**: Actions made by your organization.
- **UI elements collections**: Shared sets of UI elements.
- **Connectors**: Actions that connect to cloud services.

## Custom forms

You can use a dedicated designer to create the form that the "Display custom form" action shows. You can place the following elements.

- **Input**: Text, number, date, time, on/off toggle, choices, file
- **Display**: Text, image
- **Buttons**: Submit, open URL

## See who else has the flow open

{% include plan-line.html plan="paid" text="You need it to share flows." %}

Starting with 2605, icons on the screen show other people who have the same flow open. Changes aren't merged automatically. The version from the last person to save overwrites the others.

To see what the actions do, go to the article for each group from [the feature index]({{ '/en/features/pad-features-index/' | relative_url }}). The features for finding out why a flow stops are in [the debugging and testing article]({{ '/en/features/pad-features-debug-test/' | relative_url }}).

## Related errors

- [Syntax error]({{ '/en/errors/syntax-error/' | relative_url }})
- [The End statement is missing]({{ '/en/errors/block-end-missing/' | relative_url }})
- [Can't save or create a flow, or the flow isn't listed]({{ '/en/errors/save-create-error/' | relative_url }})
