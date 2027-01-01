---
layout: post
title: "Export a table on a web page to Excel"
date: 2026-12-25 16:24:00 +0900
group: web
categories: [recipes]
summary: "Right-click the table and choose it, and that's all it takes to extract it. You can also collect a list that's split across many pages in one go."
sources:
  - title: "Browser automation actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/webautomation"
  - title: "Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "Automate webpages (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/automation-web"
---

This replaces copying a table from a web page and pasting it. You choose what to extract while you look at the actual page.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. **Launch new Microsoft Edge**: Enter the address of the page in "Initial URL".
2. **Extract data from web page**: With the action's settings window still open, bring the browser window to the front. A window called "Live web helper" appears.
   {% include shot.html file="features/browser-automation-web-data-extraction/01-extract-data-from-web-page.webp" alt="Settings dialog of the Extract data from web page action, in Japanese" w="582" h="408" %}
   1. Right-click the table and select "Extract entire HTML table".
   2. If there's a button that goes to the next page, right-click it and select "Set element as pager".
   3. Select "Finish" to go back to the settings window.
3. Leave "Store data mode" set to "Variable". The result goes into `%DataFromWebPage%`.
4. Open the workbook with **Launch Excel**, and use **Write to Excel worksheet** to write `%DataFromWebPage%` to "Column" `A`, "Row" `2`. Assume that the headings aren't added automatically, and write them in row 1 beforehand.
5. **Close Excel**: Close it with "Save document". Add **Close web browser** too.

## Settings that matter

- **You can also extract a list that isn't laid out as a table**. Select two items of the same kind one after the other, and PAD finds the rest.
- When you set a pager, a field appears where you decide how many pages to collect. Start with a small number of pages.
- If you set "Store data mode" to "Excel spreadsheet", the data goes straight into Excel. The workbook isn't saved, so follow up with "Save Excel", using `%ExcelInstance%`. Because it's a new workbook, change "Save mode" to "Save document as", and enter where to save it in "Document path".

## Watch out for

- **You need the browser extension**. If no options appear when you right-click, check that the Power Automate extension is turned on.
- **If you close "Live web helper" without selecting "Finish", your selections are lost**.
- **The first row of the extracted table might already contain the headings**. If you end up with two heading rows, change "Row" in step 4 to `1`.
- **On a page where the table appears later than the rest, you might extract it while it's still empty**. Put "Wait for web page content" before step 2.
- Some sites prohibit automated data collection in their terms. Check the site's terms of use before you use this.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Browser automation and HTTP]({{ '/en/features/pad-actions-browser-http/' | relative_url }})
- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})

## Related recipes

- [Wait for a web page to appear before you act]({{ '/en/recipes/web-wait-load/' | relative_url }})
- [Add a row below the last row in Excel]({{ '/en/recipes/excel-append-row/' | relative_url }})
- [Call a web API and read values from the JSON]({{ '/en/recipes/web-api-json/' | relative_url }})

## Related errors

- [Can't select from a drop-down list, or extract web data]({{ '/en/errors/web-dropdown-extract/' | relative_url }})
- [Communication with the browser failed (browser extension errors)]({{ '/en/errors/browser-extension/' | relative_url }})
