---
layout: post
title: "Failed to find an Outlook account or mail folder"
date: 2026-12-25 16:51:00 +0900
group: office
categories: [errors]
summary: "How to write the account name, and how to write the path of a subfolder. For both, use the names exactly as Outlook shows them."
messages:
  - "Failed to find Outlook account …"
  - "Failed to retrieve email messages from Outlook"
  - "Mail folder … doesn't exist in Outlook"
  - "Failed to find mail folder … in Outlook"
sources:
  - title: "Outlook actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook"
  - title: "Outlook account error (Microsoft Q&A question and answers, May 2026)"
    url: "https://learn.microsoft.com/en-us/answers/questions/5905016/outlook-account-error"
---

You get these errors when Outlook started, but the name you entered in "Account" or "Mail folder" doesn't match.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts. "…" stands for a name or a value:

- Failed to find Outlook account …
- Failed to retrieve email messages from Outlook

Our translation of messages in the Japanese app. The English app may word them differently:

- Mail folder … doesn't exist in Outlook
- Failed to find mail folder … in Outlook

## Possible causes and fixes

1. **The account name is wrong.** Enter the top name in the list on the left side of Outlook, exactly as it appears. Microsoft's documentation says that the account name is the name of the data file. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook), our note)
   - An answer to a user's question says to use the name shown on the "Data Files" tab in "Account Settings". ([user post](https://learn.microsoft.com/en-us/answers/questions/5905016/outlook-account-error))
2. **The folder name is wrong.** The inbox has a different name when Outlook runs in another language. In Japanese Outlook, for example, it's `受信トレイ`, and the action might not find `Inbox`. (our note)
3. **The subfolder is written the wrong way.** Join the names with `\`. For an "Invoices" folder in the inbox, write `Inbox\Invoices`. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook))
4. **It's a shared mailbox.** First check that the mailbox appears in the list on the left side of Outlook and that you can open it by hand. (our note)

## Related errors

- [Failed to launch Outlook]({{ '/en/errors/outlook-launch-failed/' | relative_url }})
- [There are emails, but the result is 0]({{ '/en/errors/outlook-no-mail/' | relative_url }})
- [Failed to send email]({{ '/en/errors/mail-send-failed/' | relative_url }})

## Related feature articles

- [PAD actions: Email (IMAP/SMTP, Outlook, and Exchange Server)]({{ '/en/features/pad-actions-mail/' | relative_url }})
