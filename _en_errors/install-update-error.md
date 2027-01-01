---
layout: post
title: "Can't install or update Power Automate for desktop"
date: 2026-12-25 17:16:00 +0900
group: run
categories: [errors]
summary: "PAD needs an update but can't apply it, or its service fails to start. Where to look depends on whether you have the Store version or the MSI version."
messages:
  - "Power Automate needs an update, but we're unable to apply the update right now."
  - "Unable to load DLL 'uiflowsclient.dll'"
  - "Service 'Power Automate service' (UIFlowService) failed to start. Verify that you have sufficient privileges to start system services."
sources:
  - title: "Power Automate needs an update but we're unable to apply the update right now (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-update-power-automate-for-desktop"
  - title: "Installation Issues in Power Automate for Desktop (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/power-automate-desktop-installation-issues"
  - title: "Failed connection between Power Automate components (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/failed-connection-between-power-automate-components"
---

These errors appear when you install or update PAD.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

English text quoted on Microsoft's pages:

- `Power Automate needs an update, but we're unable to apply the update right now.`
- `Unable to load DLL 'uiflowsclient.dll'`
- `Service 'Power Automate service' (UIFlowService) failed to start. Verify that you have sufficient privileges to start system services.`

## When PAD won't update (Store version)

1. **The Windows Update service isn't running.** In "Services" in Windows, enable "Windows Update", and then open PAD again. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-update-power-automate-for-desktop))
2. **Windows Update isn't working properly.** Go to "Settings" > "System" > "Troubleshoot" > "Other troubleshooters", and select Windows Update. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-update-power-automate-for-desktop))
3. **It still won't move forward.** Uninstall PAD, and then install it again from the Microsoft Store. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-update-power-automate-for-desktop))
4. **It's a company computer.** Your admin may have blocked updates. (our note)

## When the installation stops partway (MSI version)

1. **You don't have administrator permissions, or the installer is old.** You need administrator permissions to install the MSI version. Download the latest installer, and restart the computer before you install. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/power-automate-desktop-installation-issues))
2. **`uiflowsclient.dll` can't be loaded.** Uninstall "Microsoft Visual C++ 2015-2022 Redistributable", and then reinstall PAD. The PAD installer puts the required component back. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/power-automate-desktop-installation-issues))
3. **The service doesn't have permission to start.** A company policy may be blocking the account that the service uses. Show your admin this part of the Microsoft page. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/power-automate-desktop-installation-issues))

## When PAD stops working after an update

- Check whether both the Store version and the MSI version are installed. For the steps, see [Power Automate won't start, or shows a communication error]({{ '/en/errors/app-communication-error/' | relative_url }}). ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/failed-connection-between-power-automate-components))
- Update the browser extension to the latest version too. (in-app help)

## Related errors

- [Power Automate won't start, or shows a communication error]({{ '/en/errors/app-communication-error/' | relative_url }})
- [This flow was made with a newer Power Automate version]({{ '/en/errors/newer-version-flow/' | relative_url }})
- [An error occurred while registering your machine]({{ '/en/errors/machine-registration-failed/' | relative_url }})

## Related feature articles

- [PAD features: Installation, updates, and browser extensions]({{ '/en/features/pad-features-install/' | relative_url }})
