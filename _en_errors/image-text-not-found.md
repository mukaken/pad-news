---
layout: post
title: "Image or text not found on screen"
date: 2026-12-25 16:36:00 +0900
group: ui
categories: [errors]
summary: "Errors from actions that use an image or OCR text as a marker. Check the scaling, overlapping windows, tolerance, and wait time, in that order."
messages:
  - "Text not found on screen"
  - "Image not found on screen"
  - "Not enough Image occurrences found on screen"
  - "Timeout error"
  - "The requested text wasn't found within … seconds."
sources:
  - title: "Use image recognition on machines with different screen resolutions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/image-recognition-screen-resolution"
---

These actions rely on how the screen looks, so even a small change in appearance can make them miss the target.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- Text not found on screen

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- Image not found on screen
- Not enough Image occurrences found on screen
- Timeout error

Our translation of messages in the Japanese app. The English app may word them differently. "…" stands for a name or a value:

- The requested text wasn't found within … seconds.

## Possible causes and fixes

1. **The display scaling or resolution is different.** In Windows, go to "System" > "Display" and check that the scaling is the same as when you captured the image. It often changes when you connect an external monitor to a laptop. Make the resolution the same too. If it's different, use "Set screen resolution" to change it to the resolution of the PC where you captured the image. However, this action has no effect in remote sessions, such as unattended runs that use Remote Desktop. If you need to, capture the image again for each scaling level and resolution. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/image-recognition-screen-resolution), in-app help)
2. **Another window or a pop-up is covering it.** Add "Focus window" before the action. The whole marker has to be visible. (in-app help)
3. **It isn't on the screen yet.** Add "Wait for image" or "Wait for text on screen (OCR)". (in-app help, our note)
4. **Slight differences aren't allowed.** Raise "Tolerance" a little at a time. As a guide, use 10 when "Image matching algorithm" is "Basic" and 4 when it's "Advanced". If you raise it too far, the flow clicks a similar-looking spot somewhere else. If the image still isn't found, switch to the other algorithm and try again. (in-app help, our note)
5. **The image wasn't captured well.** Leave out text that changes and selection colors. Capture a small part that always looks the same, such as just the icon. (our note)
6. **OCR is misreading the text.** Check the language setting, and use a short, easy-to-read word as the marker. (our note)

## Related errors

- [Failed to get UI element]({{ '/en/errors/ui-element-not-found/' | relative_url }})
- [OCR language isn't installed, or failed to create the OCR engine]({{ '/en/errors/ocr-language/' | relative_url }})
- [Can't do something in noninteractive mode]({{ '/en/errors/non-interactive/' | relative_url }})

## Related recipes

- [Read text from the screen or an image with OCR]({{ '/en/recipes/app-ocr-read/' | relative_url }})

## Related feature articles

- [PAD actions: Message boxes, mouse and keyboard, and clipboard]({{ '/en/features/pad-actions-dialog-mouse-clipboard/' | relative_url }})
- [PAD actions: PDF and OCR]({{ '/en/features/pad-actions-pdf-ocr/' | relative_url }})
