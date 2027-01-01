---
layout: post
title: "Put a table from a PDF into Excel"
date: 2026-12-25 16:37:00 +0900
group: doc
categories: [recipes]
summary: "Extract all the tables from a PDF and write them to Excel one after another."
sources:
  - title: "PDF actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/pdf"
  - title: "Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "Loop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "Variable data type properties (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

Use this for PDFs laid out as tables, such as itemized statements and price lists. The tables that are found come back as a list, so you write them out in order.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. **Extract tables from PDF**: Specify the file in "PDF file". The result goes into `%ExtractedPDFTables%`.
   {% include shot.html file="features/pdf/02-extract-tables-from-pdf.webp" alt="Settings dialog of the Extract tables from PDF action, in Japanese" w="582" h="394" %}
2. **Launch Excel**: Open the workbook you want to write to.
3. **For each**: Process `%ExtractedPDFTables%` one item at a time.
   1. **Get first free column or row from Excel worksheet**: Find the first empty row.
      {% include shot.html file="features/excel/37-get-first-free-column-or-row.webp" alt="Settings dialog of the Get first free column or row from Excel worksheet action, in Japanese" w="618" h="418" %}
   2. **Write to Excel worksheet**: Enter `%CurrentItem.DataTable%` in "Value to write", `A` in "Column", and `%FirstFreeRow%` in "Row".
      {% include shot.html file="features/excel/14-write-to-excel-worksheet.webp" alt="Settings dialog of the Write to Excel worksheet action, in Japanese" w="618" h="468" %}
4. **Close Excel**: Close it with "Save document".

## Information about each table

You can also get the following information from each table.

| Expression | Meaning |
|---|---|
| `%CurrentItem.DataTable%` | The contents of the table |
| `%CurrentItem.TableStartingPage%` | The page the table starts on |
| `%CurrentItem.TableOrderInPage%` | The table's position among the tables on that page |

If you already know which table you want, check these with If and write only the ones that match.

## Settings that matter

- "First line contains column names" under "Advanced" is on by default. If you leave it on, expect the first row of each table to become the column names and not be written to Excel. Turn it off when you want the headings in Excel too, or when the table has no headings.
- "Merge tables that cross page margins" is also on. A table that runs across pages is joined into one.

## Watch out for

- **You can't extract tables from a scanned PDF**. This is because the action doesn't use OCR.
- **Parts that aren't tables can get mixed in**. An address inside a ruled box is one example. Check the number of rows with `%CurrentItem.DataTable.RowsCount%` and skip anything too small.
- **In tables with many merged cells, the columns can shift**. Try a few files first, and if the result is off, get the contents as text with "Extract text from PDF".

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: PDF and OCR]({{ '/en/features/pad-actions-pdf-ocr/' | relative_url }})
- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})

## Related recipes

- [Get the invoice number and amount from a PDF]({{ '/en/recipes/pdf-extract-fields/' | relative_url }})
- [Add a row below the last row in Excel]({{ '/en/recipes/excel-append-row/' | relative_url }})
- [Export a table on a web page to Excel]({{ '/en/recipes/web-table-to-excel/' | relative_url }})

## Related errors

- [Can't extract text or tables from a PDF]({{ '/en/errors/pdf-extract-failed/' | relative_url }})
