---
layout: post
title: "Get the invoice number and amount from a PDF"
date: 2026-12-25 16:35:00 +0900
group: doc
categories: [recipes]
summary: "Pull all the text out of a PDF, then use markers such as the label Invoice number to pick out only the parts you need."
sources:
  - title: "PDF actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/pdf"
  - title: "Text actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "Conditional actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

Use this when you receive many PDFs in the same layout. First extract the text from just one file and see how it's arranged, then decide how to pick out the parts you need.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. **Extract text from PDF**: Specify the file in "PDF file". If you need only the first page, change "Page(s) to extract" to "Single" and enter `1` in "Single page number".
   {% include shot.html file="features/pdf/01-extract-text-from-pdf.webp" alt="Settings dialog of the Extract text from PDF action, in Japanese" w="582" h="394" %}
2. Run the flow once at this point, open the variable `%ExtractedPDFText%`, and check how the text is arranged.
3. **Parse text**: Enter `%ExtractedPDFText%` in "Text to Parse" and a pattern like the following in "Text to Find", and turn on "Is regular expression". Add one action for each item, and rename the result variables for each item, for example `InvoiceNo` and `InvoiceNoPos`.
   {% include shot.html file="features/text/15-parse-text.webp" alt="Settings dialog of the Parse text action, in Japanese" w="582" h="523" %}

   | What to get | Text to Find |
   |---|---|
   | Invoice number | `(?<=Invoice number:\s*)\S+` |
   | Invoice date | `(?<=Invoice date:?\s*)[A-Z][a-z]+ [0-9]{1,2}, [0-9]{4}` |
   | Amount due | `(?<=Amount due:?\s*\$?\s*)[0-9,]+(\.[0-9]{2})?` |

4. **If**: Check the position variable for each item (such as `%InvoiceNoPos%`). If any of them is `-1`, that item wasn't found, so record the file as "Needs review".
5. Write the results to Excel.

## Settings that matter

- If the text inside a table comes out in the wrong order, turn on "Optimize for structured data" under "Advanced" and repeat step 2.
- To process every PDF in a folder, put these steps inside the loop from "Process the files in a folder one by one".
- If each company uses a different layout, use **Switch** to branch by sender or file name. If there are too many layouts, you can also [have AI read them]({{ '/en/examples/invoice-to-excel/' | relative_url }}).

## Watch out for

- **You can't get text from a PDF that was scanned from paper**. If the result is empty, open the PDF and check whether you can select the text. If you can't, use OCR.
- **Text that looks side by side on the page can end up far apart once it's extracted**. Choose your markers by looking at the text you actually extracted.
- **The amount is still text**. Before you calculate with it, remove the commas and use "Convert text to number".
- Where a wrong amount would cause trouble, keep a step in which a person checks the totals and the number of items.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: PDF and OCR]({{ '/en/features/pad-actions-pdf-ocr/' | relative_url }})
- [PAD actions: Text and date time]({{ '/en/features/pad-actions-text-datetime/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})

## Related recipes

- [Pick phone numbers and invoice numbers out of text]({{ '/en/recipes/text-regex-extract/' | relative_url }})
- [Read text from the screen or an image with OCR]({{ '/en/recipes/app-ocr-read/' | relative_url }})
- [Save Outlook attachments in bulk]({{ '/en/recipes/mail-save-attachments/' | relative_url }})

## Related errors

- [Can't extract text or tables from a PDF]({{ '/en/errors/pdf-extract-failed/' | relative_url }})
- [Can't convert text into a valid number]({{ '/en/errors/number-convert/' | relative_url }})
