---
layout: post
title: "PAD actions: PDF and OCR"
date: 2026-12-24 11:53:00 +0900
group: actions
categories: [features]
summary: "Covers 8 actions that extract text, tables, and images from PDF files, split and merge PDF files, and read text on the screen and in images."
sources:
  - title: "PDF actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/pdf"
  - title: "OCR actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/ocr"
---

The screenshots show each action's settings dialog just after you open the action in version 2612, in the Japanese version of the app. Select an image to enlarge it.

## PDF

These actions also support password-protected PDF files.

- **Extract text from PDF**: Extracts text from all pages, a single page, or a range of pages. There's also a setting that adapts the extraction to table-like layouts.
  {% include shot.html file="features/pdf/01-extract-text-from-pdf.webp" alt="Settings dialog of the Extract text from PDF action, in Japanese" w="582" h="394" %}
- **Extract tables from PDF**: Finds tables and extracts them. It can combine a table that spans multiple pages into one. It doesn't use OCR, so it can't extract tables from PDF files made of scanned images. The results can also include data that isn't a table.
  {% include shot.html file="features/pdf/02-extract-tables-from-pdf.webp" alt="Settings dialog of the Extract tables from PDF action, in Japanese" w="582" h="394" %}
- **Extract images from PDF**: Saves images as PNG files.
  {% include shot.html file="features/pdf/03-extract-images-from-pdf.webp" alt="Settings dialog of the Extract images from PDF action, in Japanese" w="582" h="429" %}
- **Extract PDF file pages to new PDF file**: Creates a new PDF file from only the pages you select, for example `1,3,17-24`.
  {% include shot.html file="features/pdf/04-extract-pdf-file-pages-to-new-pdf-file.webp" alt="Settings dialog of the Extract PDF file pages to new PDF file action, in Japanese" w="582" h="465" %}
- **Merge PDF files**: Merges multiple PDF files into one. Bookmarks in the original PDF files aren't kept. Don't specify one of the original files as the save destination, because the original file might be lost.
  {% include shot.html file="features/pdf/05-merge-pdf-files.webp" alt="Settings dialog of the Merge PDF files action, in Japanese" w="582" h="417" %}

## OCR

All text recognition happens on your PC, with no connection to the cloud.

- **Extract text with OCR**: Reads text from the screen, the foreground window, or an image file. You can also limit the area to read.
  {% include shot.html file="features/ocr/03-extract-text-with-ocr.webp" alt="Settings dialog of the Extract text with OCR action, in Japanese" w="582" h="417" %}
- **If text on screen (OCR)**: Branches the flow depending on whether the specified text is on the screen.
  {% include shot.html file="features/ocr/02-if-text-on-screen-ocr.webp" alt="Settings dialog of the If text on screen (OCR) action, in Japanese" w="582" h="559" %}
- **Wait for text on screen (OCR)**: Waits until the specified text appears on the screen or disappears from it.
  {% include shot.html file="features/ocr/01-wait-for-text-on-screen-ocr.webp" alt="Settings dialog of the Wait for text on screen (OCR) action, in Japanese" w="582" h="606" %}

You can choose between 2 engines.

- **Windows OCR**: The default engine. It requires the Windows language pack for the language you want to read. Select the language to read in "OCR engine settings". According to the official reference, the default is English, so check this setting before you read Japanese.
- **Tesseract**: English, German, Spanish, French, and Italian are included from the start. For Japanese and other languages, you need to provide the language data files and specify them. It requires a CPU that supports AVX2.

## Related recipes

- [Get the invoice number and amount from a PDF]({{ '/en/recipes/pdf-extract-fields/' | relative_url }})
- [Put a table from a PDF into Excel]({{ '/en/recipes/pdf-table-to-excel/' | relative_url }})
- [Merge PDFs, or take out only the pages you need]({{ '/en/recipes/pdf-merge-split/' | relative_url }})
- [Read text from the screen or an image with OCR]({{ '/en/recipes/app-ocr-read/' | relative_url }})

## Related errors

- [Can't extract text or tables from a PDF]({{ '/en/errors/pdf-extract-failed/' | relative_url }})
- [OCR language isn't installed, or failed to create the OCR engine]({{ '/en/errors/ocr-language/' | relative_url }})
- [Image or text not found on screen]({{ '/en/errors/image-text-not-found/' | relative_url }})
