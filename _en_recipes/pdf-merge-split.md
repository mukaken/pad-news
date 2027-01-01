---
layout: post
title: "Merge PDFs, or take out only the pages you need"
date: 2026-12-25 16:36:00 +0900
group: doc
categories: [recipes]
summary: "How to join the PDFs in a folder in name order, and how to save only certain pages as a separate PDF."
sources:
  - title: "Folder actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/folder"
  - title: "PDF actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/pdf"
  - title: "Loop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "Variable data type properties (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

There's a dedicated action for each of these. What matters is how you decide the order and where you save the result.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Merge into one file

1. **Get files in folder**: Enter `*.pdf` in "File filter". Under "Advanced", set "Sort by" to "Name".
2. **Merge PDF files**:
   {% include shot.html file="features/pdf/05-merge-pdf-files.webp" alt="Settings dialog of the Merge PDF files action, in Japanese" w="582" h="417" %}
   - Enter `%Files%` in "PDF files".
   - In "Merged PDF path", enter a full path in a different folder from the original files.

The result goes into `%MergedPDF%`.

## Take out only the pages you need

1. **Extract PDF file pages to new PDF file**:
   {% include shot.html file="features/pdf/04-extract-pdf-file-pages-to-new-pdf-file.webp" alt="Settings dialog of the Extract PDF file pages to new PDF file action, in Japanese" w="582" h="465" %}
   - Specify the original file in "PDF file".
   - In "Page selection", enter the pages to keep. `1` keeps only the cover page, and `1,3,17-24` selects separate pages and a run of consecutive pages together.
   - In "Extracted PDF path", enter the full path of the new file.

To save each page as a separate file, put this action inside a **Loop**, and use `%LoopIndex%` for "Page selection" and `Statement_%LoopIndex%.pdf` for the file name. In "End to", enter the number of pages you want to split out.

## Settings that matter

- If a file with the same name already exists, by default the new file gets a different name with a sequential number. To recreate the file under the same name every time, set "If file exists" to "Overwrite".
- For a password-protected PDF, specify the password under "Advanced".

## Watch out for

- **Never save the merged PDF over one of the original files**. Microsoft's documentation says that this can make the action fail or cause the original file to be lost.
- **If you save to the same folder as the originals, the merged PDF is included in the files to merge the next time you run the flow**.
- **In name order, `10.pdf` can come before `2.pdf`**. Use the same number of digits in every name, as in `02.pdf`.
- **Bookmarks aren't carried over**.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Files, folders, and compression]({{ '/en/features/pad-actions-file-folder/' | relative_url }})
- [PAD actions: PDF and OCR]({{ '/en/features/pad-actions-pdf-ocr/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})

## Related recipes

- [Process the files in a folder one by one]({{ '/en/recipes/file-loop-folder/' | relative_url }})
- [Save an Excel workbook as a PDF]({{ '/en/recipes/excel-to-pdf/' | relative_url }})
- [Add today's date to a file name]({{ '/en/recipes/file-add-date/' | relative_url }})

## Related errors

- [Can't extract text or tables from a PDF]({{ '/en/errors/pdf-extract-failed/' | relative_url }})
