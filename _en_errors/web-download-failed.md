---
layout: post
title: "Failed to download from the web"
date: 2026-12-25 16:30:00 +0900
group: web
categories: [errors]
summary: "Sometimes the sign-in page is saved instead of the file. Check the URL, the destination folder, and whether the page requires sign-in."
messages:
  - "Downloading files with a browser other than Internet Explorer is not supported. Consider using the automation browser."
  - "Download from web error"
  - "Failed to download from web …."
  - "Failed to click download link."
---

These errors come from "Download from web" and "Click download link on web page".

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- Downloading files with a browser other than Internet Explorer is not supported. Consider using the automation browser.

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- Download from web error

Our translation of messages in the Japanese app. The English app may word them differently. "…" stands for a name or a value:

- Failed to download from web ….
- Failed to click download link.

## Possible causes and fixes

1. **The page requires sign-in.** "Download from web" makes its own connection, separate from the browser. Even if you're signed in to the site in your browser, the action doesn't use that session. Change the flow so that it clicks the link in the browser to save the file. If a file is saved but turns out to be the HTML of a sign-in page when you open it, the cause is the same. (our note) This action also doesn't work with sites that use NTLM authentication, one of the ways to verify Windows users. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/web#downloadfromweb))
2. **You're using "Click download link on web page" with Edge or Chrome.** This action is meant for the automation browser (Internet Explorer). Switch to "Click link on web page", and wait for the file to appear in the Downloads folder. (in-app help, our note)
3. **The destination folder doesn't exist.** Add "Create folder" before the download. (in-app help)
4. **A certificate or a proxy is blocking the download.** See [SSL trust and proxy (407) errors]({{ '/en/errors/web-ssl-proxy/' | relative_url }}).

## Make it less likely

- To wait for the download to finish, use "Wait for file" and specify the name that the finished file will have. (our note)

## Related errors

- [Failed to invoke web service]({{ '/en/errors/web-service-failed/' | relative_url }})
- [Can't click a link or press a button on a web page]({{ '/en/errors/web-click-failed/' | relative_url }})
- [File or folder not found]({{ '/en/errors/file-not-found/' | relative_url }})

## Related recipes

- [Download a file from the web to a set folder]({{ '/en/recipes/web-download-file/' | relative_url }})

## Related feature articles

- [PAD actions: Browser automation and HTTP]({{ '/en/features/pad-actions-browser-http/' | relative_url }})
