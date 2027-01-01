---
layout: post
title: "Fill in a web form from an Excel list, one row at a time"
date: 2026-12-25 16:26:00 +0900
group: web
categories: [recipes]
summary: "Take one Excel row at a time, fill in the text boxes, drop-down lists, and check boxes, and submit the form. The result is written back to Excel."
sources:
  - title: "Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "Browser automation actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/webautomation"
  - title: "Loop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "Automate webpages (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/automation-web"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

This replaces typing dozens of entries into the same page by hand. It's easier to build if you first make the flow work for a single entry, and then wrap it in a loop.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. Use **Launch Excel** and **Read from Excel worksheet** to read the list with column names. Under "Advanced", set "Get cell(s) contents as" to "Plain text".
2. **Launch new Microsoft Edge**: Enter the address of the form page in "Initial URL".
   {% include shot.html file="features/browser-automation/06-launch-new-microsoft-edge.webp" alt="Settings dialog of the Launch new Microsoft Edge action, in Japanese" w="582" h="471" %}
3. **For each**: Process `%ExcelData%` one row at a time.
   1. **Wait for web page content**: Wait until the first text box appears.
      {% include shot.html file="features/browser-automation/02-wait-for-web-page-content.webp" alt="Settings dialog of the Wait for web page content action, in Japanese" w="582" h="442" %}
   2. **Populate text field on web page**: Specify the text box in "UI element" and enter `%CurrentItem['Name']%` in "Text". Add one of these for each text box.
      {% include shot.html file="features/browser-automation-web-form-filling/02-populate-text-field-on-web-page.webp" alt="Settings dialog of the Populate text field on web page action, in Japanese" w="582" h="481" %}
   3. **Set drop-down list value on web page**: Change "Operation" to "Select options by name" and enter `%CurrentItem['Department']%` in "Option names".
      {% include shot.html file="features/browser-automation-web-form-filling/05-set-drop-down-list-value-on-web-page.webp" alt="Settings dialog of the Set drop-down list value on web page action, in Japanese" w="582" h="393" %}
   4. **Set check box state on web page**: Combine this with If so that it runs only when you need it.
   5. **Press button on web page**: Press the submit button.
   6. **Wait for web page content**: Wait until text such as "Your entry has been saved" appears.
   7. **Write to Excel worksheet**: Write `Done` in the result column of that row. To see how to keep track of the row number, see "Write each result back to the same row in Excel".
   8. **Go to web page**: Return to the address of the form page.
4. **Close Excel**: Change "Before closing Excel" to "Save document". Add **Close web browser** too.

## Settings that matter

- If you add **Save Excel** right after step 3.7 and make the flow skip rows marked `Done`, you can pick up where you left off even if it stops partway through. If you don't save, `Done` isn't kept, and the flow submits the same data again.
- At first, disable the action that presses the submit button, and check only that the form is filled in correctly. Next, run the flow to the end with a list that has just one entry.

## Watch out for

- **The default for "Operation" is "Clear all options"**. If you don't change it, the action only clears the selection.
- **If a page doesn't register what you entered, change the way you enter it**. If you turn on "Populate text using physical keystrokes" under "Advanced", the page responds as if someone actually typed the text. While this happens, the browser comes to the front.
- **Don't set an automatic retry on the action that presses the submit button**. If the entry was already saved and only the page is slow to respond, the same data is submitted twice.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
- [PAD actions: Browser automation and HTTP]({{ '/en/features/pad-actions-browser-http/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})

## Related recipes

- [Write each result back to the same row in Excel]({{ '/en/recipes/excel-write-status/' | relative_url }})
- [Wait for a web page to appear before you act]({{ '/en/recipes/web-wait-load/' | relative_url }})
- [Carry on with the rest when one item fails]({{ '/en/recipes/flow-skip-error/' | relative_url }})

## Related errors

- [Can't select from a drop-down list, or extract web data]({{ '/en/errors/web-dropdown-extract/' | relative_url }})
- [Element with the selector not found]({{ '/en/errors/web-element-not-found/' | relative_url }})
- [Can't click a link or press a button on a web page]({{ '/en/errors/web-click-failed/' | relative_url }})
