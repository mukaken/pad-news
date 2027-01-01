---
layout: post
title: "PAD features: UI elements, selectors, and images"
date: 2026-12-24 11:31:00 +0900
group: functions
categories: [features]
summary: "How to capture and manage UI elements, which identify what a flow works on, how to fix selectors, and how to use images."
sources:
  - title: "Automate using UI elements (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/ui-elements"
  - title: "Inspect a UI element (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/inspect-ui-elements"
  - title: "Build a custom selector (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/build-custom-selectors"
  - title: "Test a selector (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/test-selectors"
  - title: "Repair a selector (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/repair-selector"
  - title: "Fallback mechanism for UI elements (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/ui-elements-fallback-mechanism"
  - title: "Automate using images (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/images"
  - title: "UI elements collections in desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/ui-elements-collections"
  - title: "Create and publish UI elements collections in desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-ui-elements-collections"
  - title: "Manage UI elements collections in desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/manage-ui-elements-collections"
  - title: "Use and update UI elements collections (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/use-update-ui-elements-collections"
---

## UI elements

UI elements hold the information that identifies parts such as buttons and input fields by their characteristics, not their position. Select the plus button in the UI elements pane to open the UI element picker. Then point to the element you want, hold down Ctrl, and left-click to capture it.

The screenshots come from version 2612 in the Japanese version of the app. Select an image to enlarge it.

{% include shot.html file="features/screens/ui-elements-pane.webp" alt="The UI elements pane before any elements are added, with the plus button at the upper right" w="336" h="475" max="336" %}

{% include shot.html file="features/screens/ui-elements-picker.webp" alt="The UI element picker, which tells you to hold down Ctrl and left-click to add an element" w="314" h="603" max="314" %}

- **Desktop elements**: Used by the UI automation actions.
- **Web elements**: Used by the browser automation actions. They require the browser extension.

There are three capture methods. Use UIA normally, MSAA for older apps, and UIA3 Raw when you want to see a more detailed hierarchy. There's also "Capture based on text", which uses text as the clue to identify an element.

In the UI elements pane, you can sort elements, rename them, find where they're used, and remove all unused elements at once.

## Inspect UI elements

This tool lists the elements on the screen as a tree and lets you check their attribute values. You can add even hard-to-find elements to your flow from here. Select "Inspect UI elements" in the "Tools" menu of the designer or in the UI elements pane to open it.

{% include shot.html file="features/screens/ui-elements-add-menu.webp" alt="The menu next to the plus button: add a UI element, add a screen, and inspect UI elements" w="336" h="205" max="336" %}

## Selectors

Inside a UI element is a specification called a "selector". For example, a Notepad window is written like this.

```
:desktop > window[Name="Notes.txt - Notepad"][Process="Notepad"]
```

- **Selector builder**: Edits a selector visually. You can also write it directly as text.
- **Operators**: Besides "Equal to", there are "Contains", "Starts with", "Ends with", "Regular expression match", and others. They let you handle titles where a date or number changes.
- **Variables**: You can also include variables, as in `[Name="%WindowName%"]`. In the visual editor, variables work only with "Equal to". To combine them with another operator, use the text editor.
- **Multiple selectors**: You can prepare several for one element. They're tried from top to bottom, and the one that finds the element is used.
- **Test**: Tells you the result in one of three ways: success, failed, or multiple UI elements found. If multiple elements are found, the flow works with the first one from the top left corner of the screen when it runs.
- **Repair**: Fixes a selector that no longer works by capturing the correct element again. Selectors that contain variables can't be repaired.

## Fallback image

This setting searches with an image you registered in advance when the selector doesn't find the element. You can register up to 1 image per element. It can't be used for data extraction. It also can't be used in actions that check or wait for the content of a window or web page when the condition is "Contains text" or "Doesn't contain text". If you save the flow in version 2.44 or earlier, the registered image is permanently deleted.

## Image-based automation

You register part of the screen as an image, and the flow finds that place and clicks it. Use this with apps whose UI elements can't be captured.

- The **Basic** algorithm is suited to images smaller than 200x200 pixels.
- The **Advanced** algorithm is said to be better with large images and images whose colors change.
- If you raise the **tolerance**, slightly different images are also found, but mistakes increase too.

You can organize images in folders, and there's also a timer that waits a little before capturing.

## UI elements collections

{% include plan-line.html plan="paid" %}

This feature groups the UI elements you captured and shares them with other flows and people. When an app's screen changes, an owner or co-owner fixes the collection once and publishes the update. The change then applies to every flow in the same environment that uses it, starting with the next run. You need a premium license, version 2.43 or later, and an environment that uses the new storage format (v2 schema).

## AI-powered repair

{% include plan-line.html plan="paid" %}

There's also a feature where AI helps when the screen has changed and an element can't be found. It's covered in the [article on Copilot and AI]({{ '/en/features/pad-features-copilot/' | relative_url }}).

## Related errors

- [Failed to get UI element]({{ '/en/errors/ui-element-not-found/' | relative_url }})
- [Element with the selector not found]({{ '/en/errors/web-element-not-found/' | relative_url }})
- [Failed to get window]({{ '/en/errors/window-not-found/' | relative_url }})
- [Can't capture the elements of a Java app]({{ '/en/errors/java-elements/' | relative_url }})
- [Image or text not found on screen]({{ '/en/errors/image-text-not-found/' | relative_url }})
