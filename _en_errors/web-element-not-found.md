---
layout: post
title: "Element with the selector not found"
date: 2026-12-25 16:24:00 +0900
group: web
categories: [errors]
summary: "The flow worked when you built it, but stops the next day. How to fix a selector that no longer matches, one of the most common causes of web page errors."
messages:
  - "Element with selector '…' not found"
  - "Button with selector … not found"
  - "Element not found"
  - "Form field with selector '…' not found."
  - "Check box with selector … not found."
  - "Radio button with selector … not found."
sources:
  - title: "Web element not found (Yahoo! Chiebukuro, January 2025, in Japanese)"
    url: "https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q11309453696"
  - title: "Web automation action fails during runtime (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/web-automation-action-fails-runtime"
  - title: "Handling an Id that changes every time (note, by chisato_mom, June 2026, in Japanese)"
    url: "https://note.com/forbabygirl/n/n50bc467655bd"
  - title: "Web Automation Fails in Unattended Mode (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/web-automation-unattended-failures"
---

This error appears when PAD can't find the button or text box you specified on the page. A selector is the text that PAD uses as a marker to find an element on the screen.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts. "…" stands for a name or a value:

- Element with selector '…' not found
- Button with selector … not found
- Element not found

Our translation of messages in the Japanese app. The English app may word them differently:

- Form field with selector '…' not found.
- Check box with selector … not found.
- Radio button with selector … not found.

## Possible causes and fixes

1. **The page hasn't finished loading.** Add "Wait for web page content" before you click or enter text, and wait until the next element you need appears. (in-app help, [user post](https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q11309453696))
2. **The marker text changes every time.** On some pages, `id` or `class` contains a number that changes each time you open the page. After the error, capture the same element again, compare the new selector with the old one, and look for the part that changed. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/web-automation-action-fails-runtime))
   - Remove only the part that changes, and switch to an operator such as "Starts with" or "Contains". For example, change `div[class="some_class123"]` to `div[class^="some_class"]`.
   - Find the element by the text that shows on the page. For example, `a:contains("Sign in")`.
   - If an element higher up in the selector contains text that changes, remove that level.
3. **Clear the checkbox for `id`.** One user had a page where the `id` changed on every load, and fixed the error by using only `class` instead of `id`. ([user post](https://note.com/forbabygirl/n/n50bc467655bd))
4. **The page's structure changed.** After a site is redesigned, capture the element again or repair the selector. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/web-automation-action-fails-runtime), in-app help)
5. **The flow is looking at a different tab or page.** Check that "Web browser instance" is the one for the tab you want to work with. The site might also have sent you back to the sign-in page. (our note)
6. **The element is missing only in unattended runs.** A different screen resolution can change the page layout, for example by collapsing a menu. Set the resolution for unattended runs to match the one you used when you built the flow. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/web-automation-unattended-failures))

## Make it less likely

- After you fix a selector, check it with "Test" in the selector builder before you save it. Reload the page and test again, and you'll notice any markers that change. (in-app help, our note)

## Related errors

- [Can't click a link or press a button on a web page]({{ '/en/errors/web-click-failed/' | relative_url }})
- [Can't select from a drop-down list, or extract web data]({{ '/en/errors/web-dropdown-extract/' | relative_url }})
- [Failed to get UI element]({{ '/en/errors/ui-element-not-found/' | relative_url }})

## Related recipes

- [Wait for a web page to appear before you act]({{ '/en/recipes/web-wait-load/' | relative_url }})

## Related feature articles

- [PAD actions: Browser automation and HTTP]({{ '/en/features/pad-actions-browser-http/' | relative_url }})
- [PAD features: UI elements, selectors, and images]({{ '/en/features/pad-features-ui-elements/' | relative_url }})
