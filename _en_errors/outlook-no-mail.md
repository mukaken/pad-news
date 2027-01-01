---
layout: post
title: "There are emails, but the result is 0"
date: 2026-12-25 16:52:00 +0900
group: office
categories: [errors]
summary: "No error, but no emails either. A sender filter might not match when you use the address of someone inside your company."
sources:
  - title: "Retrieve Email Messages from Outlook Doesn't Work (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/outlook/retrieve-emails-filtering"
---

This article covers what to check when "Retrieve email messages from Outlook" finishes without an error but returns 0 messages.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Possible causes and fixes

1. **You're filtering emails from someone inside your company by address.** In companies that use Exchange, the address of an internal sender is sometimes stored in the form `/o=.../cn=...` instead of the usual form. An email address in "From contains" then doesn't match. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/outlook/retrieve-emails-filtering))
   - To keep using the filter, enter the address in the form `/o=.../cn=...` in "From contains". An administrator can look it up in `legacyExchangeDN` in Exchange.
   - If you don't know that form of the address, retrieve the messages without the filter, and then use "For each" and "If" to pick out the ones you want by the sender's name or other details.
2. **The emails are already marked as read.** With "Unread email messages only", you don't get emails that you opened by hand. The same goes for emails that an earlier run marked as read. (our note)
3. **There are too many filters.** Remove the subject, body, and sender filters one at a time, and see which one brings the result to 0. (our note)
4. **The emails haven't arrived yet.** Right after Outlook starts, it might not have finished receiving. Wait a little before you retrieve the messages. (our note)
5. **The emails were moved to another folder.** Check the rules that sort your inbox. (our note)

## Related errors

- [Failed to find an Outlook account or mail folder]({{ '/en/errors/outlook-folder-not-found/' | relative_url }})
- [Index is out of range]({{ '/en/errors/index-out-of-range/' | relative_url }})
- [Can't sign in to or connect to the IMAP server]({{ '/en/errors/mail-auth-failed/' | relative_url }})

## Related recipes

- [Process only unread email, then move it to a folder]({{ '/en/recipes/mail-unread-move/' | relative_url }})

## Related feature articles

- [PAD actions: Email (IMAP/SMTP, Outlook, and Exchange Server)]({{ '/en/features/pad-actions-mail/' | relative_url }})
