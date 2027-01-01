---
layout: post
title: "An error occurred during sign-in"
date: 2026-12-25 17:05:00 +0900
group: run
categories: [errors]
summary: "You can't sign in to PAD, or the sign-in window keeps appearing. Check the stored sign-in data, the region, and the network, in that order."
messages:
  - "There was an issue during sign in. Try again later or contact an administrator."
  - "An error occurred during sign in. Try again and if the issue persists contact your administrator."
  - "There was an authentication issue during sign in. Run the troubleshooter and if the issue persists contact your network administrator."
  - "We can't sign you in. Your browser is currently set to block cookies. You need to allow cookies to use this service."
sources:
  - title: "Can't sign in to Power Automate for desktop (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-sign-in-to-power-automate-for-desktop"
---

This article is for when PAD opens but you get stuck at sign-in.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- There was an issue during sign in. Try again later or contact an administrator.

Our translation of messages in the Japanese app. The English app may word them differently:

- An error occurred during sign in. Try again and if the issue persists contact your administrator.
- There was an authentication issue during sign in. Run the troubleshooter and if the issue persists contact your network administrator.

English text quoted on Microsoft's pages:

- `We can't sign you in. Your browser is currently set to block cookies. You need to allow cookies to use this service.`

## Possible causes and fixes

1. **Find out whether the problem is your account or the computer.** In a browser on the same computer, try to sign in to the Power Automate portal. If you can get into the portal but not into PAD, the cause is in the settings of the computer or the network. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-sign-in-to-power-automate-for-desktop))
2. **The stored sign-in data is corrupted.** Exit PAD (also from its icon in the notification area at the bottom right of the screen), delete the file `msalcache.bin3`, and open PAD again. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-sign-in-to-power-automate-for-desktop))
   - MSI version: `%localappdata%\Microsoft\Power Automate Desktop\Cache\MSI`
   - Store version: `%localappdata%\Microsoft\Power Automate Desktop\Cache\Store`
3. **The region is wrong.** Check "Change region" on the sign-in screen. Ordinary companies and individuals use the default setting. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-sign-in-to-power-automate-for-desktop), our note)
4. **Cookies are blocked.** This applies when the message mentions cookies. In "Internet Options" in Control Panel, add the sign-in addresses, such as `login.microsoftonline.com`, to the trusted sites. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-sign-in-to-power-automate-for-desktop))
5. **Your company's proxy or firewall is blocking the connection.** Run the diagnostics in the troubleshooter, and give the results to your admin. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-sign-in-to-power-automate-for-desktop), in-app help)
6. **The sign-in window keeps coming back.** Other software might be using the same communication channel (a named pipe) as PAD. See [Power Automate won't start, or shows a communication error]({{ '/en/errors/app-communication-error/' | relative_url }}). ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-sign-in-to-power-automate-for-desktop))

## Related errors

- [Power Automate won't start, or shows a communication error]({{ '/en/errors/app-communication-error/' | relative_url }})
- [Can't save or create a flow, or the flow isn't listed]({{ '/en/errors/save-create-error/' | relative_url }})
- [SSL trust and proxy (407) errors]({{ '/en/errors/web-ssl-proxy/' | relative_url }})

## Related feature articles

- [PAD features: Installation, updates, and browser extensions]({{ '/en/features/pad-features-install/' | relative_url }})
- [PAD features: Admin settings, data loss prevention, and ALM]({{ '/en/features/pad-features-admin/' | relative_url }})
