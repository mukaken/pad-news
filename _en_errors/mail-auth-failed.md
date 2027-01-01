---
layout: post
title: "Can't sign in to or connect to the IMAP server"
date: 2026-12-25 16:54:00 +0900
group: office
categories: [errors]
summary: "Errors from Retrieve email messages. With Microsoft 365 and Gmail, it's getting harder to sign in with just a password."
messages:
  - "Authentication failed on IMAP Server …"
  - "Failed to connect to IMAP server"
  - "Specified mail-folder doesn't exist"
---

"Retrieve email messages" connects directly to the mail server with a protocol called IMAP. These errors appear when the server refuses that first step.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts. "…" stands for a name or a value:

- Authentication failed on IMAP Server …

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- Failed to connect to IMAP server
- Specified mail-folder doesn't exist

## Possible causes and fixes

1. **It's a Microsoft 365 mailbox.** Exchange Online no longer accepts basic authentication (just a user name and password) for IMAP. Switch to the Outlook actions or the Office 365 Outlook connector. It's a standard connector, so it also works with a free work or school account (version 2.64 or later). ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/cloudconnectors), our note)
2. **You use two-step verification.** Gmail and some other services need an app password instead of your regular password. Your company's admin may also have turned app passwords off. (our note)
3. **IMAP is turned off.** Turn on IMAP in your mail settings. (our note)
4. **The server name or port is wrong.** Most services use port `993` with "Enable SSL" turned on. (our note)
5. **You see "Failed to connect to IMAP server".** Ask your admin whether the company network is blocking the connection. (our note)
6. **The folder name is wrong.** In IMAP, the inbox is `INBOX`. Folder names can differ from the ones you see in Outlook. (our note)

## Related errors

- [Failed to send email]({{ '/en/errors/mail-send-failed/' | relative_url }})
- [Failed to find an Outlook account or mail folder]({{ '/en/errors/outlook-folder-not-found/' | relative_url }})
- [SSL trust and proxy (407) errors]({{ '/en/errors/web-ssl-proxy/' | relative_url }})

## Related feature articles

- [PAD actions: Email (IMAP/SMTP, Outlook, and Exchange Server)]({{ '/en/features/pad-actions-mail/' | relative_url }})
