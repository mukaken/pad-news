---
layout: post
title: "Can't print document"
date: 2026-12-25 17:03:00 +0900
group: script
categories: [errors]
summary: "Print document works the same way as Print in Windows. Check whether an app is assigned to the file type."
messages:
  - "Can't print document"
  - "Document not found"
  - "Can't set default printer"
  - "This type of document can't be printed: '…'."
  - "Can't set '…' as the default printer."
---

These errors come from "Print document" and "Set default printer".

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- Can't print document
- Document not found
- Can't set default printer

Our translation of messages in the Japanese app. The English app may word them differently. "…" stands for a name or a value:

- This type of document can't be printed: '…'.
- Can't set '…' as the default printer.

## Possible causes and fixes

1. **No app can print that type of file.** In File Explorer, right-click the file and see if "Print" appears. If it doesn't, install an app that can print from the right-click menu, such as Adobe Acrobat Reader for PDF files, and make it the app that opens that type of file. (our note)
2. **The printer name is wrong.** Get the name with "Get default printer" and use that text exactly as it is. For a shared printer, the form is `\\ServerName\PrinterName`. (our note)
3. **The printer isn't installed for that user.** Printers are sometimes registered separately for each user. Sign in as the user of the unattended run and see if you can print by hand. (our note)
4. **The file can't be found.** See [File or folder not found]({{ '/en/errors/file-not-found/' | relative_url }}). (in-app help)

## Make it less likely

- If you want to print an Excel worksheet in a fixed format, you can also set the print range and the number of copies in a macro and run it with "Run Excel macro". (our note)

## Related errors

- [Can't run an application or open a file]({{ '/en/errors/run-application-failed/' | relative_url }})
- [File or folder not found]({{ '/en/errors/file-not-found/' | relative_url }})
- [Can't create a session for an unattended run]({{ '/en/errors/unattended-session/' | relative_url }})

## Related feature articles

- [PAD actions: System, workstation, and Windows services]({{ '/en/features/pad-actions-system/' | relative_url }})
