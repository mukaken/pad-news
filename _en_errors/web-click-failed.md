---
layout: post
title: "Can't click a link or press a button on a web page"
date: 2026-12-25 16:25:00 +0900
group: web
categories: [errors]
summary: "The element is found, but the click has no effect. How to handle physical clicks, upload buttons, and Save dialog boxes."
messages:
  - "Click link on web page failed."
  - "Button-press failed"
  - "Click link on web page failed (error communicating with browser)."
  - "Button-press failed (error communicating with browser)."
sources:
  - title: "Send physical clicks on a web element (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/send-physical-clicks-web-element"
  - title: "Press Button or Click Link on Web Page Doesn't Work with File Uploader (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/file-uploader-click-issues"
  - title: "Can't automate Save as or Open or Upload dialog box within a web browser (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/automate-save-as-open-upload-dialog-box-web-browser"
  - title: "When a click gets no response (note, by king_pyramid, December 2021, in Japanese)"
    url: "https://note.com/king_pyramid/n/ne602de2016df"
---

Sometimes you get an error, and sometimes nothing happens and there's no error. You check both cases the same way.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- Click link on web page failed.
- Button-press failed

Our translation of messages in the Japanese app. The English app may word them differently:

- Click link on web page failed (error communicating with browser).
- Button-press failed (error communicating with browser).

## Possible causes and fixes

1. **The page only responds to a real mouse action.** In the "Advanced" settings of "Click link on web page", turn on "Send physical click". When the flow runs, the browser comes to the front and the mouse actually moves. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/send-physical-clicks-web-element))
   - "Press button on web page" doesn't have this setting, so replace it with "Click link on web page". (in-app help)
2. **The button opens a file picker.** For security reasons, browsers sometimes don't let a scripted click open a file selection button. Use "Send physical click", or switch to "Press button in window" and capture the button again as a desktop UI element. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/file-uploader-click-issues))
3. **You're trying to press a button in a Save or "Open" dialog box.** The dialog box isn't part of the web page, so web actions can't reach it. Use the desktop recorder or the UI automation actions. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/automate-save-as-open-upload-dialog-box-web-browser))
4. **Something else covers the element.** If an announcement or a cookie consent prompt is showing, close it first. (our note)
5. **It still doesn't respond.** One user reports that switching to one of these worked: a click that uses an image as a marker, the `Tab` and `Enter` keys, or JavaScript. ([user post](https://note.com/king_pyramid/n/ne602de2016df))
6. **The message says "error communicating with browser".** The problem is the connection, not the click. Check whether the tab was closed, and try the steps in [Failed to assume control of the browser]({{ '/en/errors/browser-control-failed/' | relative_url }}). (our note)

## Related errors

- [Element with the selector not found]({{ '/en/errors/web-element-not-found/' | relative_url }})
- [Failed to assume control of the browser]({{ '/en/errors/browser-control-failed/' | relative_url }})
- [Can't run a JavaScript function on a web page]({{ '/en/errors/javascript-not-run/' | relative_url }})

## Related feature articles

- [PAD actions: Browser automation and HTTP]({{ '/en/features/pad-actions-browser-http/' | relative_url }})
- [PAD actions: UI automation and triggers]({{ '/en/features/pad-actions-ui-automation/' | relative_url }})
