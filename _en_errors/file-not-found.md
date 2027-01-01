---
layout: post
title: "File or folder not found"
date: 2026-12-25 16:41:00 +0900
group: data
categories: [errors]
summary: "Spaces before and after the path, hidden extensions, and synced or shared folders. Here's how to check a path that you build from variables."
messages:
  - "File not found"
  - "Folder doesn't exist"
  - "Destination folder doesn't exist"
  - "File path contains invalid characters"
  - "Failed to read from file"
  - "Failed to read text from file …"
sources:
  - title: "A collection of PAD errors (teijitaisya.com, in Japanese)"
    url: "https://teijitaisya.com/powerautomatedesktop-error/"
---

Look at the path in the message, which is the one PAD actually looked for. It might look right to you and still be slightly different, which happens a lot.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- File not found
- Folder doesn't exist
- Destination folder doesn't exist
- File path contains invalid characters
- Failed to read from file

Our translation of messages in the Japanese app. The English app may word them differently. "…" stands for a name or a value:

- Failed to read text from file …

## Possible causes and fixes

1. **A `\` is missing, or there's one too many.** If you join the parts as `%Folder%%FileName%`, the `\` between them is missing. Write it as `%Folder%\%FileName%`. (our note)
2. **There are spaces or line breaks before or after the path.** This happens with paths read from Excel or a text file. Run the path through "Trim text" before you use it. ([user post](https://teijitaisya.com/powerautomatedesktop-error/), our note)
3. **A path copied from File Explorer has `"` around it.** When you get a path with "Copy as path", it has a `"` at each end. Remove them before you use it. (our note)
4. **The extension is hidden.** Even if File Explorer shows `Sales`, the real name is `Sales.xlsx`. Turn on file name extensions in the "View" menu of File Explorer. (our note)
5. **The name contains characters that aren't allowed.** You can't use `/ : * ? " < > |` in a file name. If you put a date in the name as is, such as `2026/12/25`, the flow stops. Change it to `20261225` or `2026-12-25`. (our note)
6. **The location differs from user to user.** The Desktop and Documents folders are sometimes moved under OneDrive. If you also run the flow on other computers, get the location with "Get special folder". (our note)
7. **The shared folder isn't connected.** A drive such as `Z:` might not be connected for a different user or in an unattended run. Write the path in the form `\\ServerName\ShareName`, or connect to the folder first. Your company's rules might not allow this. (our note)

## Make it less likely

- Check first with "If file exists" or "If folder exists". If the file or folder isn't there, show the path in a message and stop the flow. (our note)

## Related errors

- [Can't move, copy, or delete a file]({{ '/en/errors/file-operation-failed/' | relative_url }})
- [Failed to open Excel document]({{ '/en/errors/excel-file-open-error/' | relative_url }})
- [Can't read a CSV file, or the text is garbled]({{ '/en/errors/csv-read-failed/' | relative_url }})

## Related recipes

- [Wait until a file is ready]({{ '/en/recipes/file-wait/' | relative_url }})

## Related feature articles

- [PAD actions: Files, folders, and compression]({{ '/en/features/pad-actions-file-folder/' | relative_url }})
