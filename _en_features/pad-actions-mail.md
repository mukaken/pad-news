---
layout: post
title: "PAD actions: Email (IMAP/SMTP, Outlook, and Exchange Server)"
date: 2026-12-24 11:50:00 +0900
group: actions
categories: [features]
summary: "Covers 14 actions that retrieve, send, reply to, and organize email, arranged by the type of email you use."
sources:
  - title: "Email actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/email"
  - title: "Outlook actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook"
  - title: "Exchange Server actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/exchange"
  - title: "Deprecation of Basic authentication in Exchange Online (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/deprecation-of-basic-authentication-exchange-online"
  - title: "Reminder: SMTP AUTH Basic Authentication Will Be Disabled by Default Soon"
    url: "https://techcommunity.microsoft.com/blog/exchange/reminder-smtp-auth-basic-authentication-will-be-disabled-by-default-soon/4583078"
---

There are 3 groups that handle email. Choose one based on the email you use.

- **Email**: Email accounts whose IMAP and SMTP servers you can connect to with a user name and password. Microsoft 365 (Exchange Online) has discontinued IMAP access with only a password. Password authentication for sending (SMTP) will also be turned off by default, gradually from around the end of January 2027. Administrators can request an exemption for up to 50 mailboxes, which can then keep using it until March 31, 2027.
- **Outlook**: The classic Outlook app installed on your PC
- **Exchange Server**: An Exchange server hosted on your company's premises

In all 3 groups, the action that retrieves messages marks them as read by default. To leave them unread, turn off "Mark as read".

To work directly with Microsoft 365 email in the cloud, you can also use Office 365 Outlook, one of the [cloud connectors]({{ '/en/features/pad-actions-cloud-custom/' | relative_url }}).

The screenshots show each action's settings dialog just after you open the action in version 2612, in the Japanese version of the app. Select an image to enlarge it.

## Email

- **Retrieve email messages**: Retrieves messages from an IMAP server. You can filter by unread status, sender, subject, body, and more, and you can also save attachments.
  {% include shot.html file="features/email/01-retrieve-email-messages.webp" alt="Settings dialog of the Retrieve email messages action, in Japanese" w="582" h="559" %}
- **Process email messages**: Moves the retrieved messages, deletes them, or marks them as unread.
  {% include shot.html file="features/email/02-process-email-messages.webp" alt="Settings dialog of the Process email messages action, in Japanese" w="582" h="523" %}
- **Send email**: Sends a message through an SMTP server. It supports CC, BCC, an HTML body, and attachments.
  {% include shot.html file="features/email/03-send-email.webp" alt="Settings dialog of the Send email action, in Japanese" w="582" h="476" %}

## Outlook

These actions require the classic Outlook app. They don't support the new Outlook for Windows.

- **Launch Outlook**: Launches Outlook and attaches to it.
  {% include shot.html file="features/outlook/01-launch-outlook.webp" alt="Settings dialog of the Launch Outlook action, in Japanese" w="582" h="393" %}
- **Retrieve email messages from Outlook**: Retrieves messages from the account and folder you specify. Write a subfolder as `Inbox\Work`, for example. When you filter by sender or recipient, an ordinary email address doesn't match messages whose addresses are stored in x.500 format.
  {% include shot.html file="features/outlook/02-retrieve-email-messages-from-outlook.webp" alt="Settings dialog of the Retrieve email messages from Outlook action, in Japanese" w="582" h="758" %}
- **Send email through Outlook**: Sends a message. You can also send from a shared mailbox.
  {% include shot.html file="features/outlook/03-send-email-message-through-outlook.webp" alt="Settings dialog of the Send email through Outlook action, in Japanese" w="582" h="785" %}
- **Respond to Outlook mail message**: Replies to a message, replies to all, or forwards it.
  {% include shot.html file="features/outlook/06-respond-to-outlook-message.webp" alt="Settings dialog of the Respond to Outlook mail message action, in Japanese" w="582" h="550" %}
- **Process email messages in Outlook**: Moves messages, deletes them, or marks them as unread.
  {% include shot.html file="features/outlook/04-process-email-messages-in-outlook.webp" alt="Settings dialog of the Process email messages in Outlook action, in Japanese" w="582" h="440" %}
- **Save Outlook email messages**: Saves messages to files in formats such as .msg, .txt, and .html.
  {% include shot.html file="features/outlook/05-save-outlook-email-messages.webp" alt="Settings dialog of the Save Outlook email messages action, in Japanese" w="582" h="523" %}
- **Close Outlook**: Closes the Outlook instance that you launched.
  {% include shot.html file="features/outlook/07-close-outlook.webp" alt="Settings dialog of the Close Outlook action, in Japanese" w="582" h="393" %}

## Exchange Server

These actions support Exchange 2010 through 2013 SP1. For Exchange Online, the official guidance is to use the Office 365 connectors in cloud flows.

- **Connect to Exchange server**: Connects to the server. Run it before the other actions.
  {% include shot.html file="features/exchange-server/01-connect-to-exchange-server.webp" alt="Settings dialog of the Connect to Exchange server action, in Japanese" w="582" h="465" %}
- **Retrieve Exchange email messages**: Retrieves messages from a personal or shared mailbox. By default, it retrieves only unread messages.
  {% include shot.html file="features/exchange-server/02-retrieve-exchange-email-messages.webp" alt="Settings dialog of the Retrieve Exchange email messages action, in Japanese" w="582" h="760" %}
- **Send Exchange email message**: Sends a message.
  {% include shot.html file="features/exchange-server/03-send-exchange-email-message.webp" alt="Settings dialog of the Send Exchange email message action, in Japanese" w="582" h="675" %}
- **Process Exchange email messages**: Moves messages, deletes them, or marks them as unread.
  {% include shot.html file="features/exchange-server/04-process-exchange-email-messages.webp" alt="Settings dialog of the Process Exchange email messages action, in Japanese" w="582" h="487" %}

## Related recipes

- [Save Outlook attachments in bulk]({{ '/en/recipes/mail-save-attachments/' | relative_url }})
- [Process only unread email, then move it to a folder]({{ '/en/recipes/mail-unread-move/' | relative_url }})
- [Send one email to each address in an Excel list]({{ '/en/recipes/mail-send-list/' | relative_url }})
- [Send an Excel table in the body of an email]({{ '/en/recipes/mail-html-table/' | relative_url }})

## Related errors

- [Failed to launch Outlook]({{ '/en/errors/outlook-launch-failed/' | relative_url }})
- [Failed to find an Outlook account or mail folder]({{ '/en/errors/outlook-folder-not-found/' | relative_url }})
- [There are emails, but the result is 0]({{ '/en/errors/outlook-no-mail/' | relative_url }})
- [Can't sign in to or connect to the IMAP server]({{ '/en/errors/mail-auth-failed/' | relative_url }})
- [Failed to send email]({{ '/en/errors/mail-send-failed/' | relative_url }})
