---
layout: post
title: "Work in a browser tab that's already open"
date: 2026-12-25 16:28:00 +0900
group: web
categories: [recipes]
summary: "Attach to a tab that's already there instead of opening a new one. This works for a page where a person has already signed in, or a page that opened in another tab."
sources:
  - title: "Browser automation actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/webautomation"
  - title: "Handle links that open new tabs (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/links-open-new-tabs"
  - title: "Automate webpages (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/automation-web"
---

Use this when a person handles two-factor authentication and you want to automate only what comes after it, or when selecting a link opens a new tab.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. **Launch new Microsoft Edge**: Change "Launch mode" to "Attach to running instance".
   {% include shot.html file="features/browser-automation/06-launch-new-microsoft-edge.webp" alt="Settings dialog of the Launch new Microsoft Edge action, in Japanese" w="582" h="471" %}
2. In "Attach to Microsoft Edge tab", choose how to find the tab.

   | Choice | When to use it |
   |---|---|
   | By title | The name shown on the tab is always the same |
   | By URL | The address is always the same |
   | Use foreground window | You want to use the frontmost tab as it is |

3. If you set "Microsoft Edge tab match mode" to "Partial", you can find the tab with only part of its title or address. Enter the text to look for in "Tab title" or "Tab URL".
4. The tab you attached to goes into `%Browser%`. Specify it as the "Web browser instance" in the actions that follow.

## When a new tab opens

After the action that selects the link, add step 1 again and attach to the new tab by its title or address. If you rename the variable to `NewTab`, you can use it alongside the original tab.

## Watch out for

- **`%Browser%` keeps pointing to the tab you attached to first**. Even if what you see on the screen switches to the new tab, your actions still work on the original one.
- **You can attach only to a browser opened by the same user who is running PAD**. Attaching fails for a browser opened as an administrator, for example.
- **If several tabs match, you can't tell which one you'll be attached to**. Close the unrelated tabs, or be more specific.
- If you set the match mode to "Mixed" and search with "By URL", the action looks for exactly the same address for the first half of the timeout, and for a partial match in the second half. A longer timeout can therefore also mean a longer wait before you're attached.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Browser automation and HTTP]({{ '/en/features/pad-actions-browser-http/' | relative_url }})

## Related recipes

- [Sign in to a website without writing the password in the flow]({{ '/en/recipes/web-login/' | relative_url }})
- [Wait for a web page to appear before you act]({{ '/en/recipes/web-wait-load/' | relative_url }})
- [Start an app and wait for its window before you act]({{ '/en/recipes/app-launch-wait/' | relative_url }})

## Related errors

- [Failed to assume control of the browser]({{ '/en/errors/browser-control-failed/' | relative_url }})
- [Communication with the browser failed (browser extension errors)]({{ '/en/errors/browser-extension/' | relative_url }})
