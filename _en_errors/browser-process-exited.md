---
layout: post
title: "The browser closes right after it starts, or won't start"
date: 2026-12-25 16:23:00 +0900
group: web
categories: [errors]
summary: "These errors appear when a browser with the same profile is running somewhere else, or when the browser or the web driver is missing."
messages:
  - "Failed to assume control of … (The process exited after it started). Exit code: …."
  - "Failed to launch …. Make sure that it's installed correctly on your computer."
  - "Can't assume control of the … browser. The required web driver is missing or outdated."
sources:
  - title: "Failed to assume control of Edge or Chrome or Firefox error (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error"
---

These errors appear when the browser window doesn't open, or opens for a moment and then closes.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Our translation of messages in the Japanese app. The English app may word them differently. "…" stands for a name or a value:

- Failed to assume control of … (The process exited after it started). Exit code: ….
- Failed to launch …. Make sure that it's installed correctly on your computer.
- Can't assume control of the … browser. The required web driver is missing or outdated.

## Possible causes and fixes

1. **A browser with the same profile is running in another session.** Edge and Chrome can't use the same profile in two places at once. Check whether the browser is open in another session of the same user, such as picture-in-picture and your own desktop, or two remote connections, and close it. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error), in-app help)
2. **You want to start the browser with a different profile.** To run in picture-in-picture, set "User data folder" in the launch action to "Picture-in-Picture default" or "Custom". (in-app help) To use the browser in two places at once in other situations, start it with a different profile by adding `--user-data-dir` in "Run application", and then connect with "Attach to running instance". A new profile doesn't have the extension, so you need to install it again. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error), our note)
3. **The browser isn't installed.** If you use the Firefox or Chrome actions, make sure that the PC that runs the flow has that browser. (in-app help)
4. **The web driver is missing or outdated.** This error appears when "Browser interaction method" is set to "WebDriver". Check that a driver that matches the browser version is in `%localappdata%\Microsoft\Power Automate Desktop\WebDrivers` or in the location you specified. You can also run a diagnostic from "Troubleshooter" under "Help". (in-app help)

## Related errors

- [Failed to assume control of the browser]({{ '/en/errors/browser-control-failed/' | relative_url }})
- [Communication with the browser failed (browser extension errors)]({{ '/en/errors/browser-extension/' | relative_url }})
- [Errors on a virtual desktop or in picture-in-picture]({{ '/en/errors/virtual-desktop/' | relative_url }})

## Related feature articles

- [PAD actions: Browser automation and HTTP]({{ '/en/features/pad-actions-browser-http/' | relative_url }})
