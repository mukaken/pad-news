---
layout: post
title: "Power Automate won't start, or shows a communication error"
date: 2026-12-25 17:06:00 +0900
group: run
categories: [errors]
summary: "Covers the errors about the console not starting properly and about a named pipe. First, check whether two kinds of PAD are installed."
messages:
  - "Power Automate console didn't start properly. Restart Power Automate."
  - "The connection between Power Automate components couldn't be established. A required named pipe is in use by another application. Contact your IT administrator."
  - "An error occurred during initialization. Close Power Automate, go to the path …, delete the cache folder, and then try again."
sources:
  - title: "Failed connection between Power Automate components (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/failed-connection-between-power-automate-components"
  - title: "Communication error when launching Power Automate for desktop (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/communication-error-console"
---

These errors appear right after you open PAD. PAD runs as several separate components, and it can't start if they can't talk to each other.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- Power Automate console didn't start properly. Restart Power Automate.
- The connection between Power Automate components couldn't be established. A required named pipe is in use by another application. Contact your IT administrator.

Our translation of messages in the Japanese app. The English app may word them differently. "…" stands for a name or a value:

- An error occurred during initialization. Close Power Automate, go to the path …, delete the cache folder, and then try again.

## Possible causes and fixes

1. **Both the Microsoft Store version and the MSI version are installed.** In Windows, go to "Settings" > "Apps" > "Installed apps" and look for "Power Automate". If there are two, uninstall one of them. Having two different versions installed together isn't supported. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/failed-connection-between-power-automate-components))
2. **An earlier PAD session is still running.** Exit PAD from its icon in the notification area, check in Task Manager that no process starting with `PAD.` is left, and then open PAD again. (our note)
3. **Other software is blocking the communication channel.** This is the other possible cause when the message mentions a "named pipe". Microsoft's pages explain how to find that software with a free Microsoft tool. When you find it, stop it. ([Microsoft 1](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/communication-error-console), [Microsoft 2](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/failed-connection-between-power-automate-components))
4. **You need to use PAD anyway.** PAD might work if you run it as an administrator. However, a confirmation prompt appears every time you start it, and this doesn't work for unattended runs. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/communication-error-console))
5. **The message tells you to delete the cache folder.** Close PAD, and then delete the folder at the location shown in the message. You might have to sign in again. (in-app help, our note)

## Related errors

- [An error occurred during sign-in]({{ '/en/errors/sign-in-error/' | relative_url }})
- [Can't install or update Power Automate for desktop]({{ '/en/errors/install-update-error/' | relative_url }})
- [Communication with the browser failed (browser extension errors)]({{ '/en/errors/browser-extension/' | relative_url }})

## Related feature articles

- [PAD features: Installation, updates, and browser extensions]({{ '/en/features/pad-features-install/' | relative_url }})
