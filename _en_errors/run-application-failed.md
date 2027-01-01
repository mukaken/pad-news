---
layout: post
title: "Can't run an application or open a file"
date: 2026-12-25 17:02:00 +0900
group: script
categories: [errors]
summary: "The app's location, the working folder, and permissions. What to check when Run application fails, or when the app opens but behaves differently."
messages:
  - "Can't retrieve main window handle for application '…'."
  - "Can't execute application or open file"
  - "File or application not found"
  - "Access denied for application or File"
  - "Directory '…' doesn't exist."
sources:
  - title: "The working folder for an EXE, and converting Japanese era dates (note, by keitafukui, April 2025, in Japanese)"
    url: "https://note.com/keitafukui/n/n5c72ef17d5e0"
---

These errors appear when "Run application" can't open an app or a file.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts. "…" stands for a name or a value:

- Can't retrieve main window handle for application '…'.

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- Can't execute application or open file
- File or application not found
- Access denied for application or File

Our translation of messages in the Japanese app. The English app may word them differently:

- Directory '…' doesn't exist.

## Possible causes and fixes

1. **The location is wrong.** Depending on the computer, the app might be installed in `Program Files` or in `Program Files (x86)`. Look at "Target" in the properties of the app's shortcut. (our note)
2. **The path and the arguments are in the same field.** Put the app's location in "Application path", and the text that follows it in "Command line arguments". (our note)
3. **The app can't read files in its own folder.** For an EXE you made yourself, for example, entering the folder that contains the EXE in "Working folder" sometimes fixes this. ([user post](https://note.com/keitafukui/n/n5c72ef17d5e0))
4. **Access was denied.** Either the app needs administrator rights, or your company's rules block it. If the app needs administrator rights, run PAD as an administrator too. However, this has no effect on flows run from the cloud. For details, see [The app runs with different permissions, or the screen is locked (UIPI)]({{ '/en/errors/app-elevated/' | relative_url }}). ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/system#runapplicationbase), in-app help, our note)
5. **The next action runs before the app opens.** Change "After application launch" to "Wait for application to load". Adding "Wait for window" after that makes it more reliable. (our note)
6. **You see "Can't retrieve main window handle".** This happens with apps that switch to a different window right away. Choose "Continue immediately", and wait for the window with "Wait for window". (our note)

## Related errors

- [File or folder not found]({{ '/en/errors/file-not-found/' | relative_url }})
- [The app runs with different permissions, or the screen is locked (UIPI)]({{ '/en/errors/app-elevated/' | relative_url }})
- [Failed to get window]({{ '/en/errors/window-not-found/' | relative_url }})

## Related feature articles

- [PAD actions: System, workstation, and Windows services]({{ '/en/features/pad-actions-system/' | relative_url }})
