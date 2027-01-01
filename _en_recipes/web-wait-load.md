---
layout: post
title: "Wait for a web page to appear before you act"
date: 2026-12-25 16:25:00 +0900
group: web
categories: [recipes]
summary: "Instead of waiting a fixed number of seconds, wait until the part you need appears. The flow finishes sooner and stops less often."
sources:
  - title: "Browser automation actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/webautomation"
  - title: "Automate webpages (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/automation-web"
---

Most "button not found" errors happen because the flow moved on before the page had finished appearing. Wait for the part you want to work with to show up.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. **Launch new Microsoft Edge**: Enter the address of the page in "Initial URL".
2. **Wait for web page content**:
   {% include shot.html file="features/browser-automation/02-wait-for-web-page-content.webp" alt="Settings dialog of the Wait for web page content action, in Japanese" w="582" h="442" %}
   - Enter `%Browser%` in "Web browser instance".
   - Leave "Wait for web page to" set to "Contain element".
   - In "UI element", specify the button or text box that you'll use next.
   - Turn on "Fail with timeout error" and decide how many seconds to wait.
3. Add the action for the next step.

## How to choose what to wait for

| Situation | What to choose |
|---|---|
| Wait for a button or table to appear | Contain element |
| Wait for text such as "Search results" to appear | Contain text |
| Wait for a "Loading" indicator to disappear | Not contain element |
| Wait for the text "Processing" to disappear | Not contain text |

## Settings that matter

- The actions that launch the browser and fill in fields also have "Wait for page to load" under "Advanced", and it's on by default. However, on sites where the content appears bit by bit after the page opens, this alone might not be enough.
- Use "On error" to decide what happens on a timeout. You can also set it up to reload the page and try again.

## Watch out for

- **If "Fail with timeout error" is off, the action waits forever**. Always turn it on.
- **If you check for a "Loading" indicator before it appears, the action decides that it's already gone**. Waiting for the results to appear is the more reliable way. You can also wait for the indicator itself to appear, with a short timeout, but in that case choose "Continue flow run" in "On error". Otherwise, the flow stops when the indicator disappears right away.
- **Waiting a fixed number of seconds with "Wait" is a last resort**. It isn't long enough on slow days, and it wastes time on fast ones.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Browser automation and HTTP]({{ '/en/features/pad-actions-browser-http/' | relative_url }})

## Related recipes

- [Fill in a web form from an Excel list, one row at a time]({{ '/en/recipes/web-form-from-excel/' | relative_url }})
- [Try again a few times until it works]({{ '/en/recipes/flow-retry/' | relative_url }})
- [Start an app and wait for its window before you act]({{ '/en/recipes/app-launch-wait/' | relative_url }})

## Related errors

- [Element with the selector not found]({{ '/en/errors/web-element-not-found/' | relative_url }})
