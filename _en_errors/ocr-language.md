---
layout: post
title: "OCR language isn't installed, or failed to create the OCR engine"
date: 2026-12-25 16:56:00 +0900
group: office
categories: [errors]
summary: "To use Windows OCR, the language pack for the language you want to read must be installed in Windows. There's also a limit on the image size."
messages:
  - "Failed to create the OCR engine"
  - "Failed to extract text with OCR"
  - "The selected Windows language pack isn't installed on the machine"
  - "Language '…' isn't installed on Windows. Please add the language pack to your computer. The currently installed languages that can be used with Windows OCR are: …."
  - "The maximum image size when using Windows OCR is … pixels"
sources:
  - title: "OCR actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/ocr"
---

These errors come from the "OCR" actions, which read the text in an image.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- Failed to create the OCR engine
- Failed to extract text with OCR

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- The selected Windows language pack isn't installed on the machine

Our translation of messages in the Japanese app. The English app may word them differently. "…" stands for a name or a value:

- Language '…' isn't installed on Windows. Please add the language pack to your computer. The currently installed languages that can be used with Windows OCR are: ….
- The maximum image size when using Windows OCR is … pixels

## Possible causes and fixes

1. **The language you want to read isn't installed in Windows.** In Windows, go to "Settings" > "Time & language" > "Language & region" and add the language, such as Japanese. Also check that optical character recognition (OCR) is installed among the optional features. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/ocr), in-app help, our note)
2. **It only happens on a server or on the PC for unattended runs.** Its installed languages differ from those on the PC where you built the flow. Install the same language on the PC that runs it. (our note)
3. **The image is too large.** Make the image smaller, or crop it to the part you want to read. (in-app help)
4. **The Tesseract data is missing.** If you turned on "Use other language", the folder in "Language data path" needs to contain the data for that language (for example, `por.traineddata` for Portuguese). In "Language abbreviation", enter the matching code, such as `por`. Tesseract also requires a CPU that supports AVX2. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/ocr), our note)

## Related errors

- [Image or text not found on screen]({{ '/en/errors/image-text-not-found/' | relative_url }})
- [Can't extract text or tables from a PDF]({{ '/en/errors/pdf-extract-failed/' | relative_url }})
- [Can't do something in noninteractive mode]({{ '/en/errors/non-interactive/' | relative_url }})

## Related feature articles

- [PAD actions: PDF and OCR]({{ '/en/features/pad-actions-pdf-ocr/' | relative_url }})
