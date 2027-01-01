---
layout: post
title: "Fill in names and amounts in a Word template"
date: 2026-12-25 16:38:00 +0900
group: doc
categories: [recipes]
summary: "Replace markers such as [Name] in a template with values from Excel. You can save the result as both Word and PDF."
sources:
  - title: "Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "Loop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "Word actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/word"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

Use this for documents in which only a few parts change, such as invitations and contracts. It creates one for each person on a list.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Before you start

In the Word template, put markers where you want to fill in values. Write them in a way that doesn't appear in the body text, such as `[Company]`, `[Name]`, and `[Amount]`.

## Steps

1. Use **Launch Excel** and **Read from Excel worksheet** to read the list with column names.
2. **For each**: Process `%ExcelData%` one row at a time.
   1. **Launch Word**: Change "Launch Word" to "and open the following document", and open the template.
      {% include shot.html file="features/word/01-launch-word.webp" alt="Settings dialog of the Launch Word action, in Japanese" w="582" h="393" %}
   2. **Find and replace words in Word document**: Enter `[Name]` in "Text to find" and `%CurrentItem['Name']%` in "Text to replace with". Turn on "All matches". Add one of these actions for each marker.
      {% include shot.html file="features/word/08-find-and-replace-words-in-word-document.webp" alt="Settings dialog of the Find and replace words in Word document action, in Japanese" w="582" h="535" %}
   3. **Save Word**: Change "Save mode" to "Save document as", and enter `C:\Letters\%CurrentItem['Name']%.docx` in "Document path".
      {% include shot.html file="features/word/03-save-word.webp" alt="Settings dialog of the Save Word action, in Japanese" w="582" h="393" %}
   4. **Close Word**: You've already saved the document, so leave it set to "Do not save document".

## Save as a PDF

If you end the "Document path" in step 2.3 with `.pdf`, the document is saved as a PDF. When "Document format" is at its default, the file extension determines the format. If you need both, use two "Save Word" actions in a row.

## Settings that matter

- Convert amounts and dates to text in the format you want before you fill them in.
- To add an image, use "Insert image in Word document", which lets you specify the position before or after the marker text.

## Watch out for

- **"All matches" is off by default**. If the same marker appears in two places, only the first one changes.
- **Make sure you don't overwrite the template**. If "Save mode" in "Save Word" is still set to "Save document", the template itself changes. Keep a copy of the template somewhere else just in case.
- **If you turn on "Open as ReadOnly", you can't replace text**.
- **The official documentation doesn't say whether markers in headers, footers, and text boxes are replaced**. If you use them there, create one document and check.
- If a name contains a character that can't be used in a file name, such as `/`, saving fails. It's safer to use something like an employee ID as the file name.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})
- [PAD actions: Word, PowerPoint, Access, and databases]({{ '/en/features/pad-actions-word-access-database/' | relative_url }})

## Related recipes

- [Process Excel one row at a time]({{ '/en/recipes/excel-loop-rows/' | relative_url }})
- [Save an Excel workbook as a PDF]({{ '/en/recipes/excel-to-pdf/' | relative_url }})
- [Send one email to each address in an Excel list]({{ '/en/recipes/mail-send-list/' | relative_url }})
