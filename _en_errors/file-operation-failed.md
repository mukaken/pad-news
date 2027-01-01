---
layout: post
title: "Can't move, copy, or delete a file"
date: 2026-12-25 16:42:00 +0900
group: data
categories: [errors]
summary: "A file with the same name exists, the file is still open, or you don't have permission. Most file operation failures come down to these three."
messages:
  - "Can't rename file"
  - "Failed to write text to file"
  - "Can't move file"
  - "Can't copy file"
  - "Can't delete file"
  - "Can't delete folder"
---

You get these errors when the file exists, but you can't move, delete, or rename it.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- Can't rename file
- Failed to write text to file

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- Can't move file
- Can't copy file
- Can't delete file
- Can't delete folder

## Possible causes and fixes

1. **Someone has it open.** You might not be able to move a file that's still open in Excel or Word. It could also be a file that PAD opened earlier and never closed. Put the file action after the action that closes the file, and wait a second or so if you need to. (our note)
2. **A file with the same name already exists.** If "If file exists" is set to "Do nothing", the flow moves on without moving the file. If it's OK to overwrite, change it to "Overwrite". If you want to keep the existing file, change the name to one with a date in it. (our note)
3. **You don't have permission to write there.** Do the same thing by hand, and check whether a prompt asks for administrator permission. Avoid `C:\Program Files` and the top level of `C:\`, and use your own folder or a shared folder you're allowed to use. (our note)
4. **The file is read-only.** Check the file's properties. (our note)
5. **The file was still being downloaded or synced.** Use "Wait for file" to wait until the file has been created. (our note)
6. **The extension was lost when the file was renamed.** Turn on "Keep extension" in the action that renames the file. (our note)

## Before you delete

Assume that anything you delete with "Delete file(s)" or "Empty folder" doesn't go to the Recycle Bin. At first, have the flow move the files to a folder where you can check them, instead of deleting them. (our note)

## Related errors

- [File or folder not found]({{ '/en/errors/file-not-found/' | relative_url }})
- [Can't save the Excel file, or it's read-only]({{ '/en/errors/excel-file-in-use/' | relative_url }})
- [The app runs with different permissions, or the screen is locked (UIPI)]({{ '/en/errors/app-elevated/' | relative_url }})

## Related feature articles

- [PAD actions: Files, folders, and compression]({{ '/en/features/pad-actions-file-folder/' | relative_url }})
