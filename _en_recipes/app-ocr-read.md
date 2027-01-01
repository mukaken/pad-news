---
layout: post
title: "Read text from the screen or an image with OCR"
date: 2026-12-25 16:42:00 +0900
group: app
categories: [recipes]
summary: "Get text, including Japanese, from screens where you can't select it and from scanned images. The trick is to keep the area you read small."
sources:
  - title: "UI automation actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/uiautomation"
  - title: "OCR actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/ocr"
  - title: "Text actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
---

On screens where you can't copy the text, use OCR (a feature that reads text from images). It can misread characters, so choose it only when there's no other way.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. When you read from the screen, use **Focus window** to bring the window you want to the front.
2. **Extract text with OCR**:
   {% include shot.html file="features/ocr/03-extract-text-with-ocr.webp" alt="Settings dialog of the Extract text with OCR action, in Japanese" w="582" h="417" %}
   - Leave "OCR engine" set to "Windows OCR engine".
   - Open "OCR engine settings" and set "Windows OCR language" to the language of the text, such as "Japanese".
   - In "OCR source", choose what to read. For the screen, choose "Screen" or "Foreground window". For an image file, choose "Image on disk".
   - To read only part of the screen, change "Search mode" to "Specific subregion only" and specify the area.
3. The result goes into `%OcrText%`. Use **Replace text** to remove extra spaces.

## Settings that matter

- **The smaller the area, the fewer the mistakes**. Don't read the whole screen. If you need the amount, read only the amount field.
- For small text, setting "Image width multiplier" and "Image height multiplier" to `2` or `3` makes it easier to read. According to the official documentation, values above 3 can lead to more mistakes.
- If you only need to wait until some text appears, you can use "Wait for text on screen (OCR)".

## Watch out for

- **The language is set to English at first**. Unless you change it, OCR can't read text in a language such as Japanese.
- **If Windows doesn't have the language pack for the language you read, you get an error**. The pack for the language that Windows itself uses is normally installed already.
- **Spaces can appear between characters**. Remove the extra ones in step 3 before you compare or search the text.
- **`0` and `O`, and `1` and `l`, are especially easy to mix up**. For numbers and amounts, add a step that checks the number of digits or the total.
- **If you lock the PC's screen partway through, the flow can no longer read text from the screen**. An unattended run gets its own separate screen, but its resolution can be different, which can shift the area you read. Either test it with an unattended run first, or read from an image file instead.
- The "OCR engine variable" option is to be deprecated. Don't use it in new flows.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: UI automation and triggers]({{ '/en/features/pad-actions-ui-automation/' | relative_url }})
- [PAD actions: PDF and OCR]({{ '/en/features/pad-actions-pdf-ocr/' | relative_url }})
- [PAD actions: Text and date time]({{ '/en/features/pad-actions-text-datetime/' | relative_url }})

## Related recipes

- [Remove extra spaces and line breaks]({{ '/en/recipes/text-cleanup/' | relative_url }})
- [Get the invoice number and amount from a PDF]({{ '/en/recipes/pdf-extract-fields/' | relative_url }})
- [Work an app with the keyboard when you can't select its buttons]({{ '/en/recipes/app-keyboard/' | relative_url }})

## Related errors

- [OCR language isn't installed, or failed to create the OCR engine]({{ '/en/errors/ocr-language/' | relative_url }})
- [Image or text not found on screen]({{ '/en/errors/image-text-not-found/' | relative_url }})
