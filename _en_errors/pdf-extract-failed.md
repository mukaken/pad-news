---
layout: post
title: "Can't extract text or tables from a PDF"
date: 2026-12-25 16:55:00 +0900
group: office
categories: [errors]
summary: "A scanned PDF has no text information in it. Troubleshoot empty results and errors separately."
messages:
  - "Failed to extract tables from '…'"
  - "Failed to extract text"
  - "Invalid password"
  - "Password not provided or incorrect"
  - "File isn't in PDF format or is corrupted"
  - "Page out of bounds. Page number '…' doesn't exist in PDF '…'"
sources:
  - title: "PDF actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/pdf"
---

These errors come from the actions that work with PDFs. Sometimes there's no error, and you get an empty result instead.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts. "…" stands for a name or a value:

- Failed to extract tables from '…'

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- Failed to extract text
- Invalid password

Our translation of messages in the Japanese app. The English app may word them differently:

- Password not provided or incorrect
- File isn't in PDF format or is corrupted
- Page out of bounds. Page number '…' doesn't exist in PDF '…'

## Possible causes and fixes

1. **The PDF is a scan.** A PDF made by scanning paper looks like text, but what's inside is an image. Open the PDF and see if you can select the text with the mouse. If you can't, extract the content as images and read it with OCR. "Extract tables from PDF" doesn't use OCR either. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/pdf), our note)
2. **The PDF has a password.** Enter it in "Password" under "Advanced". Some PDFs don't allow copying even when you can open them. (in-app help, our note)
3. **The page number is too high.** The number you entered is higher than the number of pages in the PDF. If the number of pages changes every time, choose "All". (in-app help)
4. **The file wasn't a PDF.** A file downloaded from the web sometimes turns out to be an error page. Open it by hand to check. (in-app help, our note)
5. **The text comes out in the wrong order.** Try "Optimize for structured data" both on and off, and use the result that's easier to read. (our note)
6. **The table isn't found.** Tables without lines sometimes don't extract well. Extract the content as text, and split it line by line. (our note)

## Related errors

- [OCR language isn't installed, or failed to create the OCR engine]({{ '/en/errors/ocr-language/' | relative_url }})
- [File or folder not found]({{ '/en/errors/file-not-found/' | relative_url }})
- [Index is out of range]({{ '/en/errors/index-out-of-range/' | relative_url }})

## Related recipes

- [Get the invoice number and amount from a PDF]({{ '/en/recipes/pdf-extract-fields/' | relative_url }})

## Related feature articles

- [PAD actions: PDF and OCR]({{ '/en/features/pad-actions-pdf-ocr/' | relative_url }})
