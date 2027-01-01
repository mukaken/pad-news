---
layout: post
title: "Download a file from the web to a set folder"
date: 2026-12-25 16:29:00 +0900
group: web
categories: [recipes]
summary: "If you know the address, save the file directly. If pressing a button is the only way, wait for the file in the Downloads folder and then move it."
sources:
  - title: "HTTP actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/web"
  - title: "System actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/system"
  - title: "Browser automation actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/webautomation"
  - title: "File actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "Automate webpages (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/automation-web"
  - title: "Automate browser prompts (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/automate-browser-prompts"
---

There are two ways to build this, depending on whether the file has a fixed address. Start with the first one.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

## When you know the address

1. **Download from web**: Enter the address of the file in "URL".
   - Change "Save response" to "Save to disk (for files)".
   - Specify where to save the file in "Destination folder". The result goes into `%DownloadedFile%`.

If you want to choose the name yourself too, change "File name" to "Specify full path (destination folder + custom file name)".

## When you download by pressing a button

1. **Get Windows environment variable**: Enter `USERPROFILE` in "Environment variable name". `%EnvironmentVariableValue%\Downloads` is the usual download location.
2. **Press button on web page**: Press the download button.
3. **Wait for file**: Wait until the file you want appears in the folder from step 1. Turn on "Fail with timeout error".
4. **Move file(s)**: Move the file to where you want to keep it. If the name is the same every time, change "If file exists" to "Overwrite". With the default, "Do nothing", the file isn't moved from the second run on and stays where it is.

If the file name changes every time, combine this with "Use only the newest file".

## Watch out for

- **With the first method, you might not be able to get a file that requires you to sign in**. The action fetches the file separately from the browser, so it doesn't share the browser's sign-in. Check that what you got isn't the HTML of the sign-in page.
- **If a "Save as" dialog appears, the browser actions can't work with it**. In the browser's settings, turn off the option that asks where to save each file before downloading.
- **Don't use "Click download link on web page"**. It works only in Internet Explorer, which is no longer supported.
- **If the file from last time is still there, you end up using the old one**. The wait in step 3 ends right away, and the new file is left behind with `(1)` added to its name. Before step 2, move or delete any old file with the same name.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Browser automation and HTTP]({{ '/en/features/pad-actions-browser-http/' | relative_url }})
- [PAD actions: System, workstation, and Windows services]({{ '/en/features/pad-actions-system/' | relative_url }})
- [PAD actions: Files, folders, and compression]({{ '/en/features/pad-actions-file-folder/' | relative_url }})

## Related recipes

- [Wait until a file is ready]({{ '/en/recipes/file-wait/' | relative_url }})
- [Use only the newest file]({{ '/en/recipes/file-latest/' | relative_url }})
- [Sign in to a website without writing the password in the flow]({{ '/en/recipes/web-login/' | relative_url }})
