---
layout: post
title: "Save an Excel workbook as a PDF"
date: 2026-12-25 16:09:00 +0900
group: excel
categories: [recipes]
summary: "PAD has no option for saving an Excel workbook as a PDF. Call the feature in Excel itself from PowerShell instead."
sources:
  - title: "Variable actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "Scripting actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/scripting"
  - title: "File actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "Convert Excel to PDF using VBScript (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/convert-excel-pdf-vbscript"
  - title: "VBScript deprecation: Frequently asked questions (Windows IT Pro Blog)"
    url: "https://techcommunity.microsoft.com/blog/windows-itpro-blog/vbscript-deprecation-frequently-asked-questions/4581478"
---

PDF isn't one of the formats you can choose in "Save Excel". Instead, you call the PDF export feature that Excel already has from PowerShell.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. **Set variable**: Set the variable `ExcelFile` to the full path of the source workbook. Example: `C:\Reports\Monthly report.xlsx`
2. **Set variable**: Set the variable `PdfFile` to the full path of the PDF to create. Example: `C:\Reports\Monthly report.pdf`
3. **Run PowerShell script**: Enter the following code in "PowerShell code to run".
   {% include shot.html file="features/scripting/04-run-powershell-script.webp" alt="Settings dialog of the Run PowerShell script action, in Japanese" w="618" h="518" %}

   ```powershell
   $excel = New-Object -ComObject Excel.Application
   $excel.DisplayAlerts = $false
   try {
     $book = $excel.Workbooks.Open('%ExcelFile%')
     $book.ActiveSheet.ExportAsFixedFormat(0, '%PdfFile%')
     $book.Close($false)
   }
   finally {
     $excel.Quit()
     [void][System.Runtime.InteropServices.Marshal]::ReleaseComObject($excel)
   }
   ```

4. **If file exists**: Enter `%PdfFile%` in "File path" to check that the PDF was created.
   {% include shot.html file="features/file/01-if-file-exists.webp" alt="Settings dialog of the If file exists action, in Japanese" w="658" h="318" %}

## Settings that matter

- PAD replaces `%ExcelFile%` and `%PdfFile%` with their values before the script runs.
- To put all the sheets in one PDF, change `$book.ActiveSheet` to `$book`.
- Page breaks and margins come straight from the print settings in Excel. If you want everything to fit on one page, set that up in the workbook.

## Watch out for

- **If the workbook is still open in PAD, close it first**. Save what you wrote, and then run this script.
- **Overwriting a PDF while it's open fails**. If you're creating it again under the same name, close the PDF first.
- **Even when the script fails, the action itself might not raise an error**. In the PowerShell action's settings, open "Variables produced" and turn on `ScriptError` (it's off at first). Look at both its contents and the check in step 4.
- **If a PDF from an earlier run is still there, the check in step 4 passes even when the script fails**. Before the script, place "If file exists" and "Delete file(s)" to delete the old PDF.
- The official how-to article uses VBScript, but VBScript is set to be removed from Windows. Here, the same process is rewritten in PowerShell.

For Word documents, you don't need a script. You can choose PDF in "Save Word".

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})
- [PAD actions: Scripting, CMD session, and terminal emulation]({{ '/en/features/pad-actions-scripting/' | relative_url }})
- [PAD actions: Files, folders, and compression]({{ '/en/features/pad-actions-file-folder/' | relative_url }})

## Related recipes

- [Fill in names and amounts in a Word template]({{ '/en/recipes/word-template/' | relative_url }})
- [Merge PDFs, or take out only the pages you need]({{ '/en/recipes/pdf-merge-split/' | relative_url }})
- [Add today's date to a file name]({{ '/en/recipes/file-add-date/' | relative_url }})

## Related errors

- [Failed to run PowerShell script]({{ '/en/errors/powershell-failed/' | relative_url }})
- [Can't run VBScript]({{ '/en/errors/vbscript-failed/' | relative_url }})
