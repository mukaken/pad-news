---
layout: post
title: "Can't run a JavaScript function on a web page"
date: 2026-12-25 16:27:00 +0900
group: web
categories: [errors]
summary: "Sometimes you get an error, and sometimes nothing happens and there's no error. Also check whether other extensions are interfering."
messages:
  - "Failed to run JavaScript."
  - "Failed to run JavaScript function on web page."
  - "This operation isn't supported in Firefox. Use Microsoft Edge or Google Chrome."
  - "Failed to run JavaScript function on web page (An error occurred while communicating with the browser)."
sources:
  - title: "Run JavaScript Function on Web Page Action Fails to Execute (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/js-not-executed"
---

These errors come from "Run JavaScript function on web page".

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- Failed to run JavaScript.

Our translation of messages in the Japanese app. The English app may word them differently:

- Failed to run JavaScript function on web page.
- This operation isn't supported in Firefox. Use Microsoft Edge or Google Chrome.
- Failed to run JavaScript function on web page (An error occurred while communicating with the browser).

## Possible causes and fixes

1. **There's no error, but nothing happens.** A third-party extension may be blocking JavaScript that comes from PAD. Temporarily turn off every extension except Power Automate, and try again. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/js-not-executed))
2. **You can't turn off the extension.** If a company policy or something else prevents it, drop the JavaScript and use "Click link on web page" with "Send physical click" instead. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/js-not-executed))
3. **You're using Firefox.** Switch to Edge or Chrome. (in-app help)
4. **The code can't find the element.** Run the same code in the browser's developer tools and see whether it gives an error. If the element that `getElementById` looks for isn't on the page yet, add a wait action first. (our note)
5. **The code isn't in the form of a function.** Keep the `function ExecuteScript() { ... }` that's in the settings from the start, and write your code inside it. To return a value, use `return`. (our note)
6. **A company policy restricts screenshots in Edge.** This restriction can keep JavaScript from running. In version 2612 and later, the web automation diagnostic under "Help" > "Troubleshooter" checks for it. If it finds the restriction, talk to your administrator. ([Microsoft](https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2612))

## Related errors

- [Can't click a link or press a button on a web page]({{ '/en/errors/web-click-failed/' | relative_url }})
- [Communication with the browser failed (browser extension errors)]({{ '/en/errors/browser-extension/' | relative_url }})
- [Element with the selector not found]({{ '/en/errors/web-element-not-found/' | relative_url }})

## Related feature articles

- [PAD actions: Browser automation and HTTP]({{ '/en/features/pad-actions-browser-http/' | relative_url }})
- [PAD actions: Scripting, CMD session, and terminal emulation]({{ '/en/features/pad-actions-scripting/' | relative_url }})
