---
layout: post
title: "Send one email to each address in an Excel list"
date: 2026-12-25 16:32:00 +0900
group: mail
categories: [recipes]
summary: "Fill in names and amounts, and send each person their own attachment. At first, save the emails as drafts and check them."
sources:
  - title: "Excel actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "Outlook actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook"
  - title: "Loop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "File actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

Instead of one bulk email, send one email to each person with their name in it. You can't take back an email sent by mistake, so build in a step that checks drafts first.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Before you start

In Excel, create the headings `Company`, `Name`, `Email`, and `Attachment`. In `Attachment`, enter the full path of the file.

## Steps

1. Use **Launch Excel** and **Read from Excel worksheet** to read the list with column names.
2. Add **Launch Outlook**.
3. **For each**: Process `%ExcelData%` one row at a time.
   1. **If file exists**: Change "If file" to "Doesn't exist", and check `%CurrentItem['Attachment']%`. If the file isn't there, record it and skip to the next row with **Next loop**.
      {% include shot.html file="features/file/01-if-file-exists.webp" alt="Settings dialog of the If file exists action, in Japanese" w="658" h="318" %}
   2. **Send email through Outlook**:
      {% include shot.html file="features/outlook/03-send-email-message-through-outlook.webp" alt="Settings dialog of the Send email through Outlook action, in Japanese" w="582" h="785" %}
      - Enter your own address in "Account" and `%CurrentItem['Email']%` in "To".
      - Write the text in "Subject" and "Body", and put `%CurrentItem['Name']%` where the name goes.
      - Enter `%CurrentItem['Attachment']%` in "Attachment(s)".
      - Turn on "Save as draft".
4. Add **Close Outlook** and **Close Excel**. If you wrote `Done` in Excel, choose "Save document".

Open the drafts in Outlook, and check that the recipient, name, and attachment match in each one. If everything is right, turn off "Save as draft" and send.

## Settings that matter

- To send to 2 or more recipients, separate the addresses with semicolons.
- To attach 2 or more files, enclose each one in `"` and put one space between them.
- To send from a shared address, change "Send email from" to "Other mailbox", and enter the shared address in "Send from".

## Watch out for

- **Don't set automatic retries on the action that sends the email**. The email might have been sent even if an error appears, so the same email could arrive twice.
- **If the flow stops partway through and you run it again from the beginning, people who already got the email get it again**. Write `Done` to Excel after each email, and add **Save Excel** right after that. The next time you run the flow, skip the rows marked `Done`. If you don't save, `Done` isn't kept when the flow stops partway through, and the same person gets two emails. Add these steps only after you've finished checking the drafts. If `Done` is saved during the draft check, the real run skips everyone.
- **If you have a lot of emails to send, check the sending limits of your company and your plan**.
- The new Outlook isn't supported.
- Marketing emails are subject to rules, such as getting the recipient's consent and explaining how to unsubscribe.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }})
- [PAD actions: Email (IMAP/SMTP, Outlook, and Exchange Server)]({{ '/en/features/pad-actions-mail/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})
- [PAD actions: Files, folders, and compression]({{ '/en/features/pad-actions-file-folder/' | relative_url }})

## Related recipes

- [Process Excel one row at a time]({{ '/en/recipes/excel-loop-rows/' | relative_url }})
- [Send an Excel table in the body of an email]({{ '/en/recipes/mail-html-table/' | relative_url }})
- [Write each result back to the same row in Excel]({{ '/en/recipes/excel-write-status/' | relative_url }})

## Related errors

- [Failed to launch Outlook]({{ '/en/errors/outlook-launch-failed/' | relative_url }})
- [Failed to find an Outlook account or mail folder]({{ '/en/errors/outlook-folder-not-found/' | relative_url }})
