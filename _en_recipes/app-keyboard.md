---
layout: post
title: "Work an app with the keyboard when you can't select its buttons"
date: 2026-12-25 16:40:00 +0900
group: app
categories: [recipes]
summary: "When you can't reliably target the parts of a screen, move through it with shortcut keys and the Tab key. For Japanese text, use the clipboard."
sources:
  - title: "UI automation actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/uiautomation"
  - title: "Mouse and keyboard actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/mouseandkeyboard"
  - title: "Clipboard actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/clipboard"
  - title: "Automate applications using keyboard shortcuts (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/automate-applications-keyboard-shortcuts"
---

In old business apps and remote-control screens, you sometimes can't select buttons and input fields as UI elements. If a person can work the app with only the keyboard, you can run it by sending the same keys in the same order.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. Try it by hand to see whether you can work the app without a mouse. Write down the keys you press, in order.
2. **Focus window**: Bring the window you want to work with to the front.
3. **Send keys**: Leave "Send keys to" set to "Foreground window", and enter the keys in "Text to send".
   {% include shot.html file="features/mouse-and-keyboard/07-send-keys.webp" alt="Settings dialog of the Send keys action, in Japanese" w="582" h="503" %}
4. After any step that switches to another screen, add **Wait for window**.

## How to write the keys

| Key to press | How to write it |
|---|---|
| Enter | `{Enter}` |
| Tab 3 times | `{Tab}{Tab}{Tab}` |
| Ctrl + S | `{Control}({S})` |
| Alt + F4 | `{Alt}({F4})` |
| Down arrow | `{Down}` |

If you don't know how to write a key, you can choose it from "Insert special key" or "Insert modifier".

## Enter Japanese text

If you work with Japanese text and type it with Send keys, the result can change depending on the state of the Japanese input method (IME). Pasting is more reliable.

1. **Set clipboard Text**: Enter the variable that holds the text you want to type.
   {% include shot.html file="features/clipboard/02-set-clipboard-text.webp" alt="Settings dialog of the Set clipboard Text action, in Japanese" w="582" h="393" %}
2. **Send keys**: Send `{Control}({V})`.

## Watch out for

- **If another window is in front, the keys go to that window**. Repeat step 2 for each screen you work with. Some apps don't come to the front with step 2 alone. In that case, add "Send mouse click" after step 2, turn on "Move mouse", and click once inside the window. Don't touch the PC while the flow is running.
- **If some keys get dropped, leave more time between them**. Increase "Delay between keystrokes" from `10` to `50` or `100`. The unit is milliseconds.
- **With a modifier key, put both keys in curly braces**. If you write `Ctrl+S`, those characters are typed as they are.
- **If a flow sends text that contains parentheses, test it again in 2612**. Version 2612 fixed a problem where parentheses and curly braces weren't entered correctly.
- When you send a password, don't write it directly in "Text to send". Use the value from "Get credential".

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: UI automation and triggers]({{ '/en/features/pad-actions-ui-automation/' | relative_url }})
- [PAD actions: Message boxes, mouse and keyboard, and clipboard]({{ '/en/features/pad-actions-dialog-mouse-clipboard/' | relative_url }})

## Related recipes

- [Start an app and wait for its window before you act]({{ '/en/recipes/app-launch-wait/' | relative_url }})
- [Read text from the screen or an image with OCR]({{ '/en/recipes/app-ocr-read/' | relative_url }})
- [Close a confirmation box that only appears sometimes]({{ '/en/recipes/app-popup-close/' | relative_url }})

## Related errors

- [No error, but a click or text input does nothing]({{ '/en/errors/ui-click-no-effect/' | relative_url }})
- [The app runs with different permissions, or the screen is locked (UIPI)]({{ '/en/errors/app-elevated/' | relative_url }})
- [Can't capture the elements of a Java app]({{ '/en/errors/java-elements/' | relative_url }})
