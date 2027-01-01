---
layout: post
title: "Start an app and wait for its window before you act"
date: 2026-12-25 16:39:00 +0900
group: app
categories: [recipes]
summary: "Instead of waiting a fixed number of seconds after launch, wait until the window or input field appears, and then act."
sources:
  - title: "System actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/system"
  - title: "UI automation actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/uiautomation"
  - title: "Conditional actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "Ensure that application windows become focused (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/ensure-windows-become-focused"
---

This flow keeps going even when the time an app takes to start varies with the state of the PC. It also includes a branch for when the app is already running.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. **If process**: Enter the app's process name in "Process name" to check whether it's running. If it is, skip the launch and bring the app to the front with **Focus window**.
   {% include shot.html file="features/system/01-if-process.webp" alt="Settings dialog of the If process action, in Japanese" w="618" h="418" %}
2. Inside **Else**, add **Run application**.
   {% include shot.html file="features/system/03-run-application.webp" alt="Settings dialog of the Run application action, in Japanese" w="618" h="506" %}
   - In "Application path", specify the app's executable file.
   - Change "After application launch" to "Wait for application to load".
3. **Wait for window**:
   {% include shot.html file="features/ui-automation/15-wait-for-window.webp" alt="Settings dialog of the Wait for window action, in Japanese" w="582" h="401" %}
   - Change "Find window" to "By title and/or class", and enter something like `Sales Management*` in "Window title". The `*` means that anything can follow.
   - Leave "Wait for window to" set to "Open".
   - Turn on "Focus window after it opens" and "Fail with timeout error".
4. **Wait for window content**: In "UI element", specify the first input field you'll use, and wait until it appears.
   {% include shot.html file="features/ui-automation/01-wait-for-window-content.webp" alt="Settings dialog of the Wait for window content action, in Japanese" w="582" h="395" %}
5. Work with the app by using **Populate text field in window** and **Press button in window**.

## Settings that matter

- You can look up the process name on the "Details" tab in Task Manager. For `notepad.exe`, the name is `notepad`, without `.exe`.
- If you open several copies of the same app, don't use the branch in step 1. Launch the app with step 2 every time. In step 2, turn on `WindowHandle` under "Variables produced" (it's off at first). Then, in step 3, set "Find window" to "By window instance/handle" and enter `%WindowHandle%`. This way, you can target only the window you just opened.

## Watch out for

- **A flow can mistake the splash screen for the real window**. If both have the same title, step 3 alone isn't enough. Use step 4 to wait for the input field to appear.
- **An app that runs as an administrator can't be automated as is**. PAD must also run as an administrator.
- **By default, the wait actions wait forever**. Always turn on "Fail with timeout error".
- If the app shows a date or file name in its title, write only the part that doesn't change, and use `*` for the rest.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: System, workstation, and Windows services]({{ '/en/features/pad-actions-system/' | relative_url }})
- [PAD actions: UI automation and triggers]({{ '/en/features/pad-actions-ui-automation/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})

## Related recipes

- [Close a confirmation box that only appears sometimes]({{ '/en/recipes/app-popup-close/' | relative_url }})
- [Work an app with the keyboard when you can't select its buttons]({{ '/en/recipes/app-keyboard/' | relative_url }})
- [Wait for a web page to appear before you act]({{ '/en/recipes/web-wait-load/' | relative_url }})

## Related errors

- [Failed to get window]({{ '/en/errors/window-not-found/' | relative_url }})
- [Can't run an application or open a file]({{ '/en/errors/run-application-failed/' | relative_url }})
- [The action didn't complete within the timeout]({{ '/en/errors/ui-timeout/' | relative_url }})
