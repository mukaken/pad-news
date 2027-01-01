---
layout: post
title: "PAD actions: Message boxes, mouse and keyboard, and clipboard"
date: 2026-12-24 11:51:00 +0900
group: actions
categories: [features]
summary: "Covers 23 actions that show dialogs asking people to confirm or enter something, control the mouse and keys, and read from and write to the clipboard."
sources:
  - title: "Message boxes actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/display"
  - title: "Mouse and keyboard actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/mouseandkeyboard"
  - title: "Clipboard actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/clipboard"
  - title: "Power Automate for desktop 2609 release notes (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2609"
---

These groups interact with people and reproduce manual mouse and keyboard work. In runs that can't show a screen (non-interactive mode), many of the dialog, mouse, and key actions fail with an error.

The screenshots show each action's settings dialog just after you open the action in version 2612, in the Japanese version of the app. Select an image to enlarge it.

## Message boxes

The button that was pressed is stored in a variable. Even in the Japanese version of the app, the stored value is in English, such as `OK` or `Yes`.

- **Display message**: Shows a message and waits for a button to be pressed. You can choose the icon, the combination of buttons, and the number of seconds until the message closes automatically. If it closes automatically, the flow continues as if the default button (the first button, unless you change it) was pressed.
  {% include shot.html file="features/message-boxes/01-display-message.webp" alt="Settings dialog of the Display message action, in Japanese" w="582" h="633" %}
- **Display input dialog**: Asks the user to enter text. You can choose from single line, multiline, and password.
  {% include shot.html file="features/message-boxes/02-display-input-dialog.webp" alt="Settings dialog of the Display input dialog action, in Japanese" w="582" h="476" %}
- **Display select date dialog**: Asks the user to select a date, or a start date and an end date.
  {% include shot.html file="features/message-boxes/03-display-select-date-dialog.webp" alt="Settings dialog of the Display select date dialog action, in Japanese" w="582" h="525" %}
- **Display select from list dialog**: Asks the user to select from a list. You can also allow multiple selections.
  {% include shot.html file="features/message-boxes/04-display-select-from-list-dialog.webp" alt="Settings dialog of the Display select from list dialog action, in Japanese" w="582" h="633" %}
- **Display select file dialog**: Asks the user to select a file.
  {% include shot.html file="features/message-boxes/05-display-select-file-dialog.webp" alt="Settings dialog of the Display select file dialog action, in Japanese" w="582" h="525" %}
- **Display select folder dialog**: Asks the user to select a folder.
  {% include shot.html file="features/message-boxes/06-display-select-folder-dialog.webp" alt="Settings dialog of the Display select folder dialog action, in Japanese" w="582" h="393" %}
- **Display custom form**: Shows a form with input fields and choices arranged however you like. You build it in a dedicated designer. The variable stores the ID of the button that was pressed, not its text.
  {% include shot.html file="features/message-boxes/07-display-custom-form.webp" alt="Settings dialog of the Display custom form action, in Japanese" w="582" h="393" %}

## Mouse and keyboard

To use "Send mouse click" or "Send keys" with an app that runs as an administrator, start Power Automate as an administrator too.

- **Move mouse**: Moves the mouse to the position you specify.
  {% include shot.html file="features/mouse-and-keyboard/03-move-mouse.webp" alt="Settings dialog of the Move mouse action, in Japanese" w="582" h="437" %}
- **Move mouse to image**: Finds an image on the screen and moves the mouse over it. It can also click right after that.
  {% include shot.html file="features/mouse-and-keyboard/04-move-mouse-to-image.webp" alt="Settings dialog of the Move mouse to image action, in Japanese" w="582" h="572" %}
- **Move mouse to text on screen (OCR)**: Finds text on the screen with OCR and moves the mouse over it. It can also click right after that.
  {% include shot.html file="features/mouse-and-keyboard/05-move-mouse-to-text-on-screen-ocr.webp" alt="Settings dialog of the Move mouse to text on screen (OCR) action, in Japanese" w="582" h="661" %}
- **Send mouse click**: Sends a left, right, double, or middle click, or presses or releases a mouse button.
  {% include shot.html file="features/mouse-and-keyboard/06-send-mouse-click.webp" alt="Settings dialog of the Send mouse click action, in Japanese" w="582" h="393" %}
- **Get mouse position**: Gets the current position of the mouse.
  {% include shot.html file="features/mouse-and-keyboard/02-get-mouse-position.webp" alt="Settings dialog of the Get mouse position action, in Japanese" w="582" h="393" %}
- **Wait for mouse**: Waits until the mouse pointer takes the shape you specify, for example when it changes from an hourglass back to an arrow.
  {% include shot.html file="features/mouse-and-keyboard/10-wait-for-mouse.webp" alt="Settings dialog of the Wait for mouse action, in Japanese" w="582" h="393" %}
- **Send keys**: Sends text and keys. To send a special key, enclose its name in curly braces, as in `{Enter}`.
  {% include shot.html file="features/mouse-and-keyboard/07-send-keys.webp" alt="Settings dialog of the Send keys action, in Japanese" w="582" h="503" %}
- **Press or release key**: Holds down or releases Ctrl, Alt, Shift, or Win.
  {% include shot.html file="features/mouse-and-keyboard/08-press-release-key.webp" alt="Settings dialog of the Press or release key action, in Japanese" w="582" h="440" %}
- **Set key state**: Turns Caps Lock, Num Lock, or Scroll Lock on or off.
  {% include shot.html file="features/mouse-and-keyboard/09-set-key-state.webp" alt="Settings dialog of the Set key state action, in Japanese" w="582" h="393" %}
- **Wait for shortcut key**: Waits until a shortcut key you define is pressed.
  {% include shot.html file="features/mouse-and-keyboard/12-wait-for-shortcut-key.webp" alt="Settings dialog of the Wait for shortcut key action, in Japanese" w="582" h="393" %}
- **Block Input**: Blocks a person's mouse and keyboard input, or removes the block. Use it when you don't want anyone to interfere with what the flow is doing. It requires running as an administrator.
  {% include shot.html file="features/mouse-and-keyboard/01-block-input.webp" alt="Settings dialog of the Block Input action, in Japanese" w="582" h="393" %}
- **Get keyboard identifier**: Gets the number of the current keyboard layout.
  {% include shot.html file="features/mouse-and-keyboard/11-get-keyboard-identifier.webp" alt="Settings dialog of the Get keyboard identifier action, in Japanese" w="582" h="393" %}
- **Set keyboard identifier**: Switches the keyboard layout. Added in 2609.
  {% include shot.html file="features/mouse-and-keyboard/13-set-keyboard-layout.webp" alt="Settings dialog of the Set keyboard identifier action, in Japanese" w="582" h="393" %}

## Clipboard

- **Get clipboard text**: Puts the text on the clipboard into a variable.
  {% include shot.html file="features/clipboard/01-get-clipboard-text.webp" alt="Settings dialog of the Get clipboard text action, in Japanese" w="582" h="393" %}
- **Set clipboard Text**: Puts text on the clipboard.
  {% include shot.html file="features/clipboard/02-set-clipboard-text.webp" alt="Settings dialog of the Set clipboard Text action, in Japanese" w="582" h="393" %}
- **Clear clipboard contents**: Empties the clipboard.
  {% include shot.html file="features/clipboard/03-clear-clipboard-contents.webp" alt="Settings dialog of the Clear clipboard contents action, in Japanese" w="582" h="231" %}

## Related recipes

- [Ask the user to choose before the flow runs]({{ '/en/recipes/flow-ask-user/' | relative_url }})
- [Work an app with the keyboard when you can't select its buttons]({{ '/en/recipes/app-keyboard/' | relative_url }})

## Related errors

- [Can't do something in noninteractive mode]({{ '/en/errors/non-interactive/' | relative_url }})
- [No error, but a click or text input does nothing]({{ '/en/errors/ui-click-no-effect/' | relative_url }})
- [Image or text not found on screen]({{ '/en/errors/image-text-not-found/' | relative_url }})
