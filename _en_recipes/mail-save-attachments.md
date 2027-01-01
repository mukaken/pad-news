---
layout: post
title: "Save Outlook attachments in bulk"
date: 2026-12-25 16:31:00 +0900
group: mail
categories: [recipes]
summary: "Filter by subject or sender, and save the attachments to a folder as you retrieve the emails."
sources:
  - title: "Outlook actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook"
  - title: "Loop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "File actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "Variable data type properties (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

Collect the PDF invoices you get from suppliers, without opening each email. A single action both retrieves the emails and saves the attachments.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. **Launch Outlook**: This creates `%OutlookInstance%`.
2. **Retrieve email messages from Outlook**:
   {% include shot.html file="features/outlook/02-retrieve-email-messages-from-outlook.webp" alt="Settings dialog of the Retrieve email messages from Outlook action, in Japanese" w="582" h="758" %}
   - In "Account", enter the Outlook account name (usually your email address). In "Mail folder", enter the folder name as it appears in Outlook.
   - Change "Retrieve" to "Unread email messages only".
   - Enter a word such as `Invoice` in "Subject contains" to filter the emails.
   - Change "Attachments" to "Save attachments", and specify a folder in "Save attachments into".
3. **For each**: Go through `%RetrievedEmails%` one email at a time.
   - The list of saved files is `%CurrentItem.Attachments%`, the sender is `%CurrentItem.From%`, and the subject is `%CurrentItem.Subject%`.
4. Add **Close Outlook**.

## Settings that matter

- For a folder inside the inbox, join the names with `\`, as in `Inbox\Invoices`.
- If you want to keep only PDFs, run another For each inside step 3 and check the files in `%CurrentItem.Attachments%` one by one. Delete the ones whose `%CurrentItem2.Extension.ToLower%` isn't `.pdf`. `ToLower` converts the text to lowercase. Without it, you might delete `.PDF` files too.
- If you want a separate folder for each sender, save everything in one place first, and then use **Move file(s)** inside step 3.

## Watch out for

- **The new Outlook isn't supported**. You need the classic Outlook desktop app.
- **Retrieved emails are marked as read**. To leave them unread, turn off "Mark as read".
- **Filtering by sender can return 0 emails**. Addresses inside your organization don't match if they're stored in a different format. In that case, filter by subject and check the sender inside the loop.
- **Images in signatures might also be saved as attachments**. Use the file extension to separate them.
- The official documentation doesn't say whether a file is overwritten when an attachment with the same name arrives. To be safe, create a new folder for each run and save the attachments there.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Email (IMAP/SMTP, Outlook, and Exchange Server)]({{ '/en/features/pad-actions-mail/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})
- [PAD actions: Files, folders, and compression]({{ '/en/features/pad-actions-file-folder/' | relative_url }})

## Related recipes

- [Process only unread email, then move it to a folder]({{ '/en/recipes/mail-unread-move/' | relative_url }})
- [Sort files into folders by name]({{ '/en/recipes/file-sort-folder/' | relative_url }})
- [Get the invoice number and amount from a PDF]({{ '/en/recipes/pdf-extract-fields/' | relative_url }})

## Related errors

- [There are emails, but the result is 0]({{ '/en/errors/outlook-no-mail/' | relative_url }})
- [Failed to find an Outlook account or mail folder]({{ '/en/errors/outlook-folder-not-found/' | relative_url }})
- [Failed to launch Outlook]({{ '/en/errors/outlook-launch-failed/' | relative_url }})
