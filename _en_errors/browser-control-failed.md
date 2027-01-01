---
layout: post
title: "Failed to assume control of the browser"
date: 2026-12-25 16:21:00 +0900
group: web
categories: [errors]
summary: "The error you see most often with Launch new Microsoft Edge and similar actions. Check the troubleshooter, the extension, the wait time, and the user, in that order."
messages:
  - "Failed to assume control of … (Internal error or communication failure)."
  - "Failed to assume control of … (Navigation to the specified URL failed)."
  - "Failed to assume control of Microsoft Edge (Internal error or communication failure)."
sources:
  - title: "Failed to assume control of Edge or Chrome or Firefox error (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error"
  - title: "What to check when PAD can't control the browser (Qiita, by maekawawawa, December 2022, in Japanese)"
    url: "https://qiita.com/maekawawawa/items/4eaaec0d542fdd383c60"
---

This error appears when PAD can't connect to the browser. The "…" stands for the name of the browser, such as Microsoft Edge or Chrome.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts. "…" stands for a name or a value:

- Failed to assume control of … (Internal error or communication failure).

Our translation of messages in the Japanese app. The English app may word them differently:

- Failed to assume control of … (Navigation to the specified URL failed).

English text quoted on Microsoft's pages:

- `Failed to assume control of Microsoft Edge (Internal error or communication failure).`

## Possible causes and fixes

1. **Run the troubleshooter first.** In PAD, open "Troubleshooter" from "Help", and choose the diagnostic for UI and web automation. If it finds a problem, a button to fix it appears. Microsoft's page tells you to try this first. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error))
2. **The extension isn't installed or is turned off.** Install it from "Browser extensions" under "Tools" in the flow designer, and turn it on in the browser. Even if it looks installed, remove it, install it again, and restart the browser. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error))
3. **The browser takes a long time to start.** This is a likely cause if the flow works sometimes and fails at other times. Under "Advanced" in the launch action, increase "Timeout for webpage to load" and "Timeout" to 120 seconds, for example. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error))
4. **PAD and the browser run as different Windows users.** In version 2.38 and later, both must run as the same user. Also check that you didn't start just one of them with "Run as administrator". ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error), our note)
5. **The cache or cookies are causing trouble.** Clear them in the browser settings, and then restart the browser. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error))
6. **A browser you thought was closed is still running in the background.** A user's post mentions reports that people avoided the error by turning off the browser setting that keeps things running in the background after the browser is closed. This can affect other extensions, so change it as a trial first. ([user post](https://qiita.com/maekawawawa/items/4eaaec0d542fdd383c60))
7. **PAD can't use the command prompt.** PAD's web automation needs the command prompt (`cmd.exe`). Check that the environment variable `ComSpec` exists and that its value is `C:\WINDOWS\system32\cmd.exe`. If a company setting blocks the command prompt, talk to your administrator. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error), in-app help)

## If that doesn't fix it

- Launch and attach in separate steps. Start the browser with a first action, and set its error handling to "Go to next action". In a second action, set "Launch mode" to "Attach to running instance" and choose to attach "By URL". Give the variable it produces the same name as in the first action. Set the second action to retry 20 times at 5-second intervals, so that it waits until it can connect. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error))
- In version 2.62 and later, you can choose "WebDriver" under "Browser interaction method". This method doesn't use the extension. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error))

## Related errors

- [Communication with the browser failed (browser extension errors)]({{ '/en/errors/browser-extension/' | relative_url }})
- [The browser closes right after it starts, or won't start]({{ '/en/errors/browser-process-exited/' | relative_url }})
- [Element with the selector not found]({{ '/en/errors/web-element-not-found/' | relative_url }})

## Related feature articles

- [PAD actions: Browser automation and HTTP]({{ '/en/features/pad-actions-browser-http/' | relative_url }})
- [PAD features: Installation, updates, and browser extensions]({{ '/en/features/pad-features-install/' | relative_url }})
