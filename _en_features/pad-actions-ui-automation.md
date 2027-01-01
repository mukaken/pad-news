---
layout: post
title: "PAD actions: UI automation and triggers"
date: 2026-12-24 11:46:00 +0900
group: actions
categories: [features]
summary: "Covers 33 actions that work with the windows, buttons, input fields, and images of desktop apps, and the trigger that starts in response to UI actions."
sources:
  - title: "UI automation actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/uiautomation"
  - title: "Triggers actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/triggers"
  - title: "Enable UI Access to automate elevated applications (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/enable-ui-access"
  - title: "Power Automate for desktop 2502 release notes (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2502"
  - title: "Power Automate for desktop 2607 release notes (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2607"
---

These actions operate desktop apps in place of a person. You capture buttons and input fields as "UI elements" and then use them. To work with an app that runs as an administrator, start Power Automate as an administrator too, or enable UI access in 2.68 or later (it's off by default, and you set it in the registry). Even with UI access, capturing elements with Ctrl+click doesn't work as expected in apps that run as an administrator, so capture them from the "Inspect UI elements" window instead.

The screenshots show each action's settings dialog just after you open the action in version 2612, in the Japanese version of the app. Select an image to enlarge it.

## Work with windows

Except for "Get window", you specify the target window by UI element, by window number (handle), or by title or class name.

- **Get window**: Gets a specific window or the foreground window so that you can use it in later actions.
  {% include shot.html file="features/ui-automation-windows/01-get-window.webp" alt="Settings dialog of the Get window action, in Japanese" w="582" h="419" %}
- **Focus window**: Brings a window to the foreground.
  {% include shot.html file="features/ui-automation-windows/02-focus-window.webp" alt="Settings dialog of the Focus window action, in Japanese" w="582" h="393" %}
- **Set window state**: Switches a window between its original size, maximized, and minimized.
  {% include shot.html file="features/ui-automation-windows/03-set-window-state.webp" alt="Settings dialog of the Set window state action, in Japanese" w="582" h="393" %}
- **Set window visibility**: Hides or shows a window.
  {% include shot.html file="features/ui-automation-windows/04-set-window-visibility.webp" alt="Settings dialog of the Set window visibility action, in Japanese" w="582" h="393" %}
- **Move window**: Moves a window to the position you specify.
  {% include shot.html file="features/ui-automation-windows/05-move-window.webp" alt="Settings dialog of the Move window action, in Japanese" w="582" h="405" %}
- **Resize window**: Changes the size of a window to the width and height you specify.
  {% include shot.html file="features/ui-automation-windows/06-resize-window.webp" alt="Settings dialog of the Resize window action, in Japanese" w="582" h="405" %}
- **Close window**: Closes a window.
  {% include shot.html file="features/ui-automation-windows/07-close-window.webp" alt="Settings dialog of the Close window action, in Japanese" w="582" h="393" %}

## Work with elements on the screen

In "Click UI element in window", "Press button in window", and "Populate text field in window", you can turn on "Simulate action" to work without bringing the window to the front and without using the physical mouse or keyboard. It's off by default. Some elements don't support it, and for clicks it works only with a left-click.

- **Use desktop**: Clicks an item on the desktop or taskbar.
  {% include shot.html file="features/ui-automation/05-use-desktop.webp" alt="Settings dialog of the Use desktop action, in Japanese" w="582" h="393" %}
- **Click UI element in window**: Clicks the element you specify, such as a button or link. You can also right-click, double-click, and adjust the position of the click.
  {% include shot.html file="features/ui-automation/10-click-ui-element-in-window.webp" alt="Settings dialog of the Click UI element in window action, in Japanese" w="582" h="393" %}
- **Press button in window**: Presses a button.
  {% include shot.html file="features/ui-automation-form-filling/03-press-button-in-window.webp" alt="Settings dialog of the Press button in window action, in Japanese" w="582" h="393" %}
- **Populate text field in window**: Enters text in an input field. You can choose whether to replace the existing text or add to the end of it.
  {% include shot.html file="features/ui-automation-form-filling/02-populate-text-field-in-window.webp" alt="Settings dialog of the Populate text field in window action, in Japanese" w="582" h="481" %}
- **Focus text field in window**: Places the cursor in an input field.
  {% include shot.html file="features/ui-automation-form-filling/01-focus-text-field-in-window.webp" alt="Settings dialog of the Focus text field in window action, in Japanese" w="582" h="393" %}
- **Set checkbox state in window**: Selects or clears a checkbox.
  {% include shot.html file="features/ui-automation-form-filling/05-set-checkbox-state-in-window.webp" alt="Settings dialog of the Set checkbox state in window action, in Japanese" w="582" h="393" %}
- **Select radio button in window**: Selects a radio button.
  {% include shot.html file="features/ui-automation-form-filling/04-select-radio-button-in-window.webp" alt="Settings dialog of the Select radio button in window action, in Japanese" w="582" h="393" %}
- **Set drop-down list value in window**: Selects an item from a list by name or index. You can also clear the selection.
  {% include shot.html file="features/ui-automation-form-filling/06-set-drop-down-list-value-in-window.webp" alt="Settings dialog of the Set drop-down list value in window action, in Japanese" w="582" h="393" %}
- **Select tab in window**: Switches tabs.
  {% include shot.html file="features/ui-automation/07-select-tab-in-window.webp" alt="Settings dialog of the Select tab in window action, in Japanese" w="582" h="393" %}
- **Select menu option in window**: Selects a menu item.
  {% include shot.html file="features/ui-automation/11-select-menu-option-in-window.webp" alt="Settings dialog of the Select menu option in window action, in Japanese" w="582" h="393" %}
- **Expand/collapse tree node in window**: Opens or closes a branch of a tree.
  {% include shot.html file="features/ui-automation/13-expand-collapse-tree-node-in-window.webp" alt="Settings dialog of the Expand/collapse tree node in window action, in Japanese" w="582" h="431" %}
- **Hover mouse over UI element in window**: Moves the mouse pointer over an element.
  {% include shot.html file="features/ui-automation/09-hover-mouse-over-ui-element-in-window.webp" alt="Settings dialog of the Hover mouse over UI element in window action, in Japanese" w="582" h="393" %}
- **Drag and drop UI element in window**: Drags an element and drops it on another element.
  {% include shot.html file="features/ui-automation/12-drag-and-drop-ui-element-in-window.webp" alt="Settings dialog of the Drag and drop UI element in window action, in Japanese" w="582" h="393" %}

## Read information

- **Get details of window**: Gets the title, text, position and size, or process name of a window.
  {% include shot.html file="features/ui-automation-data-extraction/01-get-details-of-window.webp" alt="Settings dialog of the Get details of window action, in Japanese" w="582" h="419" %}
- **Get details of a UI element in window**: Gets the text or an attribute value of an element.
  {% include shot.html file="features/ui-automation-data-extraction/02-get-details-of-ui-element-in-window.webp" alt="Settings dialog of the Get details of a UI element in window action, in Japanese" w="582" h="419" %}
- **Get selected checkboxes in window**: Gets the names of the selected checkboxes, or the state of a single checkbox.
  {% include shot.html file="features/ui-automation-data-extraction/03-get-selected-checkboxes-in-window.webp" alt="Settings dialog of the Get selected checkboxes in window action, in Japanese" w="582" h="419" %}
- **Get selected radio button in window**: Gets the name of the selected radio button, or the state of a single radio button.
  {% include shot.html file="features/ui-automation-data-extraction/04-get-selected-radio-button-in-window.webp" alt="Settings dialog of the Get selected radio button in window action, in Japanese" w="582" h="419" %}
- **Extract data from window**: Extracts a single value, a list, or a table, and puts it in a variable or Excel.
  {% include shot.html file="features/ui-automation-data-extraction/05-extract-data-from-window.webp" alt="Settings dialog of the Extract data from window action, in Japanese" w="582" h="419" %}
- **Extract data from table**: Extracts the contents of a table or grid to a data table or Excel.
  {% include shot.html file="features/ui-automation-data-extraction/07-extract-data-from-table.webp" alt="Settings dialog of the Extract data from table action, in Japanese" w="582" h="419" %}
- **Take screenshot of UI element**: Captures an image of only the element you specify and saves it to the clipboard (default) or a file.
  {% include shot.html file="features/ui-automation-data-extraction/06-take-screenshot-of-ui-element.webp" alt="Settings dialog of the Take screenshot of UI element action, in Japanese" w="582" h="393" %}

## Wait and branch

- **If window**: Branches depending on whether a window is open or in the foreground.
  {% include shot.html file="features/ui-automation/14-if-window.webp" alt="Settings dialog of the If window action, in Japanese" w="620" h="346" %}
- **If window contains**: Branches depending on whether a window contains specific text or a specific element.
  {% include shot.html file="features/ui-automation/02-if-window-contains.webp" alt="Settings dialog of the If window contains action, in Japanese" w="582" h="393" %}
- **If image**: Branches depending on whether the image you specify is on the screen.
  {% include shot.html file="features/ui-automation/06-if-image.webp" alt="Settings dialog of the If image action, in Japanese" w="582" h="687" %}
- **Wait for window**: Waits until a window opens, closes, comes to the foreground, or leaves the foreground.
  {% include shot.html file="features/ui-automation/15-wait-for-window.webp" alt="Settings dialog of the Wait for window action, in Japanese" w="582" h="401" %}
- **Wait for window content**: Waits until text or an element appears or disappears. If you turn on "Check UI element state", you can also wait until an element becomes enabled or disabled.
  {% include shot.html file="features/ui-automation/01-wait-for-window-content.webp" alt="Settings dialog of the Wait for window content action, in Japanese" w="582" h="395" %}
- **Wait for image**: Waits until an image appears or disappears, and returns the location where it was found.
  {% include shot.html file="features/ui-automation/08-wait-for-image.webp" alt="Settings dialog of the Wait for image action, in Japanese" w="582" h="769" %}

## Triggers

- **UI element event trigger**: Waits for a click or key press on the element you specify, and then runs the actions inside it. You can choose whether it waits only once (the default) or repeatedly. Added in 2607.
  {% include shot.html file="features/triggers/01-ui-element-event-trigger.webp" alt="Settings dialog of the UI element event trigger action, in Japanese" w="582" h="633" %}

## Actions not yet in the official reference

{% include plan-line.html plan="unclear" text="Not in the official list yet, so we couldn't confirm the terms." %}

- **Get UI control**: Stores in a variable a UI element whose target changes based on values at run time. A single action can then work with different elements depending on the value. Added in 2606.
  {% include shot.html file="features/ui-automation-data-extraction/08-get-ui-control.webp" alt="Settings dialog of the Get UI control action, in Japanese" w="620" h="295" %}
- **If virtual desktop available**: Branches depending on whether a remote desktop is available. You specify which desktop by choosing a UI element in it. Added in 2502.
  {% include shot.html file="features/ui-automation/03-if-virtual-desktop-is-available.webp" alt="Settings dialog of the If virtual desktop available action, in Japanese" w="582" h="393" %}
- **Wait for virtual desktop**: Waits until a remote desktop becomes available. Here too, you specify the desktop by choosing a UI element in it. Added in 2502.
  {% include shot.html file="features/ui-automation/04-wait-for-virtual-desktop.webp" alt="Settings dialog of the Wait for virtual desktop action, in Japanese" w="582" h="393" %}

To learn how to capture UI elements, see [the article on UI elements and selectors]({{ '/en/features/pad-features-ui-elements/' | relative_url }}).

## Related recipes

- [Start an app and wait for its window before you act]({{ '/en/recipes/app-launch-wait/' | relative_url }})
- [Close a confirmation box that only appears sometimes]({{ '/en/recipes/app-popup-close/' | relative_url }})
- [Work an app with the keyboard when you can't select its buttons]({{ '/en/recipes/app-keyboard/' | relative_url }})

## Related errors

- [Failed to get UI element]({{ '/en/errors/ui-element-not-found/' | relative_url }})
- [Failed to get window]({{ '/en/errors/window-not-found/' | relative_url }})
- [No error, but a click or text input does nothing]({{ '/en/errors/ui-click-no-effect/' | relative_url }})
- [The action didn't complete within the timeout]({{ '/en/errors/ui-timeout/' | relative_url }})
- [Failed to simulate a click or text input]({{ '/en/errors/ui-simulate-failed/' | relative_url }})
- [The app runs with different permissions, or the screen is locked (UIPI)]({{ '/en/errors/app-elevated/' | relative_url }})
- [See all app screen errors]({{ '/en/errors/#ui' | relative_url }})
