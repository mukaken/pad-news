---
layout: post
title: "Send an Excel table in the body of an email"
date: 2026-12-25 16:34:00 +0900
group: mail
categories: [recipes]
summary: "Build the table in HTML and put it in the body of the email. Recipients can see what's in it right away, without opening an attachment."
sources:
  - title: "Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "Variable actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "Loop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "Outlook actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

Send a daily summary or a list of unprocessed items as a table in the body of an email. You build it by adding HTML text one row at a time.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. Open the workbook with **Launch Excel**, and read the table with column names by using **Read from Excel worksheet**. Set "Get cell(s) contents as" to "Plain text", and add **Close Excel** once the data has been read.
2. **Set variable**: Set the variable `Rows` to `%""%`.
3. **For each**: Process `%ExcelData%` one row at a time, and place **Set variable** inside. Set the variable `Rows` to the following value.

   ```html
   %Rows%<tr><td>%CurrentItem['Customer']%</td><td align="right">%CurrentItem['Amount']%</td></tr>
   ```

4. Add **Launch Outlook** and **Send email through Outlook**. Enter the following in "Body", and turn on "Body is HTML".
   {% include shot.html file="features/outlook/03-send-email-message-through-outlook.webp" alt="Settings dialog of the Send email through Outlook action, in Japanese" w="582" h="785" %}

   ```html
   <p>Hello, here is today's list.</p>
   <table border="1" cellspacing="0" cellpadding="6">
   <tr><th>Customer</th><th>Amount</th></tr>
   %Rows%
   </table>
   ```

5. At first, turn on "Save as draft" and check how the email looks.

## Settings that matter

- Write colors and widths inside each tag, as in `<td style="background-color:#fff2cc">`. Email apps sometimes ignore styles that are defined together in one place.
- If you want to design a standard message in a visual editor, you can use "Create HTML content". Put the resulting `%HtmlContent%` in the body.
- When there are 0 items, don't send the table. Send a message such as "Nothing to report today" instead, so that people also know the flow ran.

## Watch out for

- **If "Body is HTML" is off, the tags arrive as plain text**.
- **If the data contains `<` or `&`, the table breaks**. Inside the loop in step 3, place two "Replace text" actions before "Set variable". The first changes `&` in `%CurrentItem['Customer']%` to `&amp;`, and the second changes `<` in that result to `&lt;`. Name the result variable `SafeName` in both, and use `%SafeName%` in the HTML row. It doesn't work if you reverse the order.
- **Empty `Rows` before the loop**. If you do it inside the loop, only the last row remains.
- To write a width such as `width="50%"`, double the `%` to make it `%%`.
- The new Outlook isn't supported.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})
- [PAD actions: Email (IMAP/SMTP, Outlook, and Exchange Server)]({{ '/en/features/pad-actions-mail/' | relative_url }})

## Related recipes

- [Send one email to each address in an Excel list]({{ '/en/recipes/mail-send-list/' | relative_url }})
- [Copy only the rows that match a condition to another sheet]({{ '/en/recipes/excel-filter-rows/' | relative_url }})
- [Email yourself a screenshot when the flow fails]({{ '/en/recipes/flow-notify-error/' | relative_url }})

## Related errors

- [Failed to launch Outlook]({{ '/en/errors/outlook-launch-failed/' | relative_url }})
- [Syntax error]({{ '/en/errors/syntax-error/' | relative_url }})
