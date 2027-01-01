---
layout: post
title: "Failed to launch Outlook"
date: 2026-12-25 16:50:00 +0900
group: office
categories: [errors]
summary: "You're using the new Outlook, an earlier Outlook is still running, or the first-time setup isn't finished. Start with these three."
messages:
  - "Failed to launch Outlook"
  - "Outlook instance is uninitialized. Please double-check that a proper Outlook instance has been specified, and that it's used after 'Launch Outlook' and before the Outlook instance is closed"
sources:
  - title: "Outlook actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook"
  - title: "Leftover Excel and Outlook processes, and the new Outlook (Qiita, by spc_nmurata, August 2024, in Japanese)"
    url: "https://qiita.com/spc_nmurata/items/a0d7d35d2bf0ba007082"
  - title: "Power Automate Desktop fails to open Outlook (Microsoft Q&A question and answer)"
    url: "https://learn.microsoft.com/en-us/answers/questions/1189383/power-automate-desktop-fail-to-open-outlook"
---

You get this error when "Launch Outlook" can't start Outlook.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- Failed to launch Outlook

Our translation of messages in the Japanese app. The English app may word them differently:

- Outlook instance is uninitialized. Please double-check that a proper Outlook instance has been specified, and that it's used after 'Launch Outlook' and before the Outlook instance is closed

## Possible causes and fixes

1. **You're using the new Outlook.** The Outlook actions don't support the new Outlook. Turn off the "New Outlook" toggle in the upper-right corner of the window to go back to classic Outlook. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook), [user post](https://qiita.com/spc_nmurata/items/a0d7d35d2bf0ba007082))
2. **Classic Outlook isn't installed.** The Outlook that comes with Windows is the new one. You need classic Outlook, which is included in Office, such as Microsoft 365. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook), our note)
3. **Outlook from an earlier run is still there.** Look for `OUTLOOK.EXE` in Task Manager, and end it if it's still running with no window. Outlook sometimes can't be launched when it's already running, and users describe ending it first and then launching it. Before you end it, make sure there are no unfinished emails. ([user post 1](https://learn.microsoft.com/en-us/answers/questions/1189383/power-automate-desktop-fail-to-open-outlook), [user post 2](https://qiita.com/spc_nmurata/items/a0d7d35d2bf0ba007082))
4. **This Windows user has never used Outlook.** With a user account for unattended runs, for example, open Outlook by hand once, and finish the account setup and the first-run prompts. (our note)
5. **The message says "uninitialized".** Check that the flow doesn't use Outlook after "Close Outlook", and that no path through the flow skips the launch. The idea is the same as in [Excel instance isn't initialized]({{ '/en/errors/excel-instance-lost/' | relative_url }}). (in-app help)

## Related errors

- [Failed to find an Outlook account or mail folder]({{ '/en/errors/outlook-folder-not-found/' | relative_url }})
- [Failed to send email]({{ '/en/errors/mail-send-failed/' | relative_url }})
- [Failed to launch Excel]({{ '/en/errors/excel-launch-failed/' | relative_url }})

## Related feature articles

- [PAD actions: Email (IMAP/SMTP, Outlook, and Exchange Server)]({{ '/en/features/pad-actions-mail/' | relative_url }})
