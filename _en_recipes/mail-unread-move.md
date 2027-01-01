---
layout: post
title: "Process only unread email, then move it to a folder"
date: 2026-12-25 16:33:00 +0900
group: mail
categories: [recipes]
summary: "Retrieve only unread emails, process them, and move the finished ones to a Processed folder. Emails that fail stay in the inbox, so you can find them later."
sources:
  - title: "Outlook actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook"
  - title: "Loop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "Flow control actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "Variable data type properties (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

If unread status is your only marker, emails that failed partway through are marked as read too, and the flow doesn't pick them up next time. If you move the finished emails to another folder, whatever is left is your list of unprocessed emails.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. Create a folder named `Processed` inside your Outlook inbox.
2. Add **Launch Outlook**.
3. **Retrieve email messages from Outlook**: Set "Retrieve" to "Unread email messages only", and filter by subject or other criteria. Turn off "Mark as read".
   {% include shot.html file="features/outlook/02-retrieve-email-messages-from-outlook.webp" alt="Settings dialog of the Retrieve email messages from Outlook action, in Japanese" w="582" h="758" %}
4. **For each**: Process `%RetrievedEmails%` one email at a time.
   1. Wrap steps 4.2 and 4.3 in **On block error**. Select "Continue flow run", and then choose "Go to end of block". Also turn on "Handle flow terminating errors". With "Go to next action", step 4.3 would move emails that failed too.
      {% include shot.html file="features/flow-control/08-on-block-error.webp" alt="Settings dialog of the On block error action, in Japanese" w="668" h="539" %}
   2. Do the processing you need, using the body `%CurrentItem.Body%` and so on.
   3. **Process email messages in Outlook**: Enter `%CurrentItem%` in "Email messages to process". Leave "Operation" set to "Move email messages to mail folder", and enter `Inbox\Processed` in "Mail folder".
      {% include shot.html file="features/outlook/04-process-email-messages-in-outlook.webp" alt="Settings dialog of the Process email messages in Outlook action, in Japanese" w="582" h="440" %}
5. Add **Close Outlook**.

## Settings that matter

- **The flow doesn't pick up an email that someone opened first, because it's already marked as read**. If people also read this inbox, leave "Retrieve" in step 3 set to "All email messages". Finished emails move to another folder, so nothing is processed twice.
- To get a number or an amount out of the body, use "Parse text".
- If the body looks garbled because it's HTML, use `%CurrentItem.BodyText%`. It contains the body as text only.

## Watch out for

- **"Mark as read" is on by default**. If you leave it that way, just retrieving the emails marks them all as read.
- **Put step 4.3 after step 4.2, once the processing is finished**. If you move the email first, emails that failed end up in the Processed folder.
- **You might not be able to work with an email again after you move it**. Reply to it or save it before you move it.
- Write folder names exactly as they appear in Outlook. If Outlook is in English, the inbox is `Inbox`.
- The new Outlook isn't supported.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Email (IMAP/SMTP, Outlook, and Exchange Server)]({{ '/en/features/pad-actions-mail/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})

## Related recipes

- [Save Outlook attachments in bulk]({{ '/en/recipes/mail-save-attachments/' | relative_url }})
- [Carry on with the rest when one item fails]({{ '/en/recipes/flow-skip-error/' | relative_url }})
- [Pick phone numbers and invoice numbers out of text]({{ '/en/recipes/text-regex-extract/' | relative_url }})

## Related errors

- [There are emails, but the result is 0]({{ '/en/errors/outlook-no-mail/' | relative_url }})
- [Failed to find an Outlook account or mail folder]({{ '/en/errors/outlook-folder-not-found/' | relative_url }})
- [Failed to launch Outlook]({{ '/en/errors/outlook-launch-failed/' | relative_url }})
