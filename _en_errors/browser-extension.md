---
layout: post
title: "Communication with the browser failed (browser extension errors)"
date: 2026-12-25 16:22:00 +0900
group: web
categories: [errors]
summary: "An outdated extension, an extension that doesn't match the app version, two kinds of PAD installed, and more. The fixes are sorted by the text in parentheses."
messages:
  - "Failed to assume control of … (Communication with browser failed. Try reloading extension)."
  - "Failed to assume control of … (communication with Power Automate web extension failed)"
  - "Failed to assume control of … (Communication with browser failed. Make sure that the add-on is installed)."
  - "Failed to assume control of … (Communication with browser failed. An old version of the web extension is in use)"
  - "Can't communicate with the web browser. The message host of the web extension you're using doesn't match Power Automate."
  - "Failed to assume control of Microsoft Edge/ Chrome / Firefox (communication with Power Automate web extension failed)"
  - "Negotiation failed"
sources:
  - title: "Failed to assume control of Edge or Chrome or Firefox error (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error"
  - title: "Web Automation Fails When Machine Runtime and MSIX Versions Are Different (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/machine-runtime-msix-errors"
  - title: "Web Automation Fails in Unattended Mode (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/web-automation-unattended-failures"
  - title: "What to check when PAD can't control the browser (Qiita, by maekawawawa, December 2022, in Japanese)"
    url: "https://qiita.com/maekawawawa/items/4eaaec0d542fdd383c60"
---

These errors appear when the browser is running but PAD can't talk to the extension. The text in parentheses is a hint about what to fix.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts. "…" stands for a name or a value:

- Failed to assume control of … (Communication with browser failed. Try reloading extension).
- Failed to assume control of … (communication with Power Automate web extension failed)

Our translation of messages in the Japanese app. The English app may word them differently:

- Failed to assume control of … (Communication with browser failed. Make sure that the add-on is installed).
- Failed to assume control of … (Communication with browser failed. An old version of the web extension is in use)
- Can't communicate with the web browser. The message host of the web extension you're using doesn't match Power Automate.

English text quoted on Microsoft's pages:

- `Failed to assume control of Microsoft Edge/ Chrome / Firefox (communication with Power Automate web extension failed)`
- `Negotiation failed`

## Possible causes and fixes

1. **The message says "Make sure that the add-on is installed".** Check that the extension is installed and turned on in the browser you use. If you switch between browser profiles, the extension might be installed only in another profile. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error), our note)
2. **The message says "Try reloading extension".** On the browser's extensions page, turn the Power Automate extension off and on again, or restart the browser. If that doesn't work, remove the extension and install it again. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error), our note)
3. **The message says "An old version of the web extension is in use".** Update the extension to the latest version. The browser's extensions page has an update button. (in-app help)
4. **The message says "doesn't match" or `Negotiation failed`.** This happens when both the Microsoft Store version and the MSI version of PAD are installed and their versions differ. Microsoft's page doesn't recommend installing both. Uninstall one of them, or make the versions the same. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/machine-runtime-msix-errors))
5. **The message says "communication with Power Automate web extension failed".** Check that the extension is installed and turned on. Increase "Timeout" under "Advanced" in the launch action, and make sure that nothing closes the browser partway through. You can also run the diagnostic for UI and web automation from "Help" > "Troubleshooter", or change "Browser interaction method" to "WebDriver". (in-app help)
6. **The error appears only in unattended runs.** Sign in as the user who runs the flow, and install the extension in that user's browser too. The PC's CPU might also be at 100%, which keeps the extension from starting. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/web-automation-unattended-failures))
7. **Another extension is interfering.** Temporarily turn off all extensions other than Power Automate, and try again. ([user post](https://qiita.com/maekawawawa/items/4eaaec0d542fdd383c60))

## Related errors

- [Failed to assume control of the browser]({{ '/en/errors/browser-control-failed/' | relative_url }})
- [Power Automate won't start, or shows a communication error]({{ '/en/errors/app-communication-error/' | relative_url }})
- [Element with the selector not found]({{ '/en/errors/web-element-not-found/' | relative_url }})

## Related feature articles

- [PAD actions: Browser automation and HTTP]({{ '/en/features/pad-actions-browser-http/' | relative_url }})
- [PAD features: Installation, updates, and browser extensions]({{ '/en/features/pad-features-install/' | relative_url }})
