---
layout: post
title: "Failed to send email"
date: 2026-12-25 16:53:00 +0900
group: office
categories: [errors]
summary: "Errors from Send email, which uses SMTP. Check the server name and port, the authentication, and the plan to retire basic authentication."
messages:
  - "Failed to send email"
  - "Attachment not found"
  - "Invalid email address"
  - "Email address … in the … field is invalid."
sources:
  - title: "Planned retirement of basic authentication for SMTP (Exchange Team Blog, December 2026)"
    url: "https://techcommunity.microsoft.com/blog/exchange/reminder-smtp-auth-basic-authentication-will-be-disabled-by-default-soon/4583078"
  - title: "Error sending email using Power Automate (Microsoft Q&A question and answers, February 2026)"
    url: "https://learn.microsoft.com/en-us/answers/questions/5786855/error-sending-email-using-power-automate"
---

These errors appear when "Send email" (SMTP) can't send a message. It works differently from the action that sends email from Outlook.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- Failed to send email

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- Attachment not found
- Invalid email address

Our translation of messages in the Japanese app. The English app may word them differently. "…" stands for a name or a value:

- Email address … in the … field is invalid.

## Possible causes and fixes

1. **The server name or port is wrong.** Check your mail provider's instructions. For Microsoft 365, the basic setup is `smtp.office365.com`, port `587`, and "Enable SSL" turned on. "SMTP Server needs authentication" is also off by default, so turn it on and enter the user name and password. (our note)
2. **The password is wrong, or your regular password isn't accepted.** Mail accounts that use two-step verification may need an app password. (our note)
3. **Basic authentication for SMTP is blocked in Microsoft 365.** Microsoft has announced that it will gradually turn off basic authentication for SMTP (sending with a user name and password) starting at the end of January 2027. An admin can request an exemption for up to 50 mailboxes, but even those can use it only until March 31, 2027. ([Microsoft](https://techcommunity.microsoft.com/blog/exchange/reminder-smtp-auth-basic-authentication-will-be-disabled-by-default-soon/4583078)) If you're building something new, use the Outlook actions or the Office 365 Outlook connector. The connector requires a trial or premium license. (in-app help, our note)
4. **The connection is blocked.** If the connection attempt times out, a company firewall or antivirus software may be blocking SMTP. One person who asked about this error solved it by switching to the Outlook connector. ([user post](https://learn.microsoft.com/en-us/answers/questions/5786855/error-sending-email-using-power-automate))
5. **An address isn't in the right format.** Separate multiple addresses with `;` (a semicolon). Also look for empty values, full-width characters (which Japanese and other East Asian input methods can produce), and spaces before or after the address. (in-app help, our note)
6. **The attachment is missing.** Check the path in the attachment field, the same way as in [File or folder not found]({{ '/en/errors/file-not-found/' | relative_url }}). (in-app help)

## Related errors

- [Can't sign in to or connect to the IMAP server]({{ '/en/errors/mail-auth-failed/' | relative_url }})
- [Failed to launch Outlook]({{ '/en/errors/outlook-launch-failed/' | relative_url }})
- [SSL trust and proxy (407) errors]({{ '/en/errors/web-ssl-proxy/' | relative_url }})

## Related feature articles

- [PAD actions: Email (IMAP/SMTP, Outlook, and Exchange Server)]({{ '/en/features/pad-actions-mail/' | relative_url }})
