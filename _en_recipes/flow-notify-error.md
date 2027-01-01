---
layout: post
title: "Email yourself a screenshot when the flow fails"
date: 2026-12-25 16:45:00 +0900
group: flow
categories: [recipes]
summary: "Wrap the whole flow in error handling. If it fails, send the screenshot, the error message, and the location in one email."
sources:
  - title: "Flow control actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "Date time actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/datetime"
  - title: "Text actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "Workstation actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/workstation"
  - title: "Outlook actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook"
  - title: "File actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "Handle errors in desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors"
  - title: "Variable data type properties (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

This is for the mornings when you come in, find that the flow has stopped, and have no idea why. If you have the screen from the moment it stopped, you spend less time looking for the cause.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Create the notification subflow

Create a new subflow named `NotifyError`, and add these actions in order.

1. **Get last error**: The result goes into `%LastError%`.
   {% include shot.html file="features/flow-control/12-get-last-error.webp" alt="Settings dialog of the Get last error action, in Japanese" w="658" h="314" %}
2. Use **Get current date and time** and **Convert datetime to text** to create text in the format `yyyyMMdd_HHmmss`. Change "Format to use" to "Custom", and enter this format in "Custom Format".
3. **Take screenshot**:
   {% include shot.html file="features/workstation/08-take-screenshot.webp" alt="Settings dialog of the Take screenshot action, in Japanese" w="618" h="418" %}
   - Leave "Capture" set to "All screens".
   - Change "Save screenshot to" to "File", and enter `C:\Logs\error_%FormattedDateTime%.png` in "Image file".
   - Change "Image format" to "PNG".
4. **Launch Outlook** and **Send email through Outlook**: Send the email to yourself. Attach the image from step 3 in "Attachment(s)", and enter the following in "Body". For how to send the email when there's no image, see "Watch out for" below.

   ```
   Location: %LastError.SubflowName%, line %LastError.ActionIndex%
   Action: %LastError.ActionName%
   Details: %LastError.Message%
   ```

5. **Stop flow**: Change "End flow" to "With error message", and enter `%LastError.Message%` in "Error message".
   {% include shot.html file="features/flow-control/07-stop-flow.webp" alt="Settings dialog of the Stop flow action, in Japanese" w="658" h="314" %}

## Wrap the main flow

1. Place **On block error** at the very top of Main, and put all the actions inside it.
   {% include shot.html file="features/flow-control/08-on-block-error.webp" alt="Settings dialog of the On block error action, in Japanese" w="668" h="539" %}
2. Under "New rule", select "Run subflow" and specify `NotifyError`.
3. Turn on "Handle flow terminating errors".

## Watch out for

- **Use "Stop flow" at the end to finish with an error**. Without it, the run might look successful in the run history.
- **Errors can happen inside the notification subflow too**. For both saving the image and sending the email, select "Continue flow run" under "On error". However, if you try to attach an image that doesn't exist, sending the email fails as well. Use **If file exists** to check whether the image is there. If it is, attach it. If it isn't (Else), send the email without an attachment.
- **The image might show personal information or confidential company screens**. Limit where you send and save it, and delete old images regularly.
- **You might not be able to take a screenshot while the screen is locked**. If you handle the two cases separately as described above, you still get the error details.
- The new Outlook isn't supported.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})
- [PAD actions: Text and date time]({{ '/en/features/pad-actions-text-datetime/' | relative_url }})
- [PAD actions: System, workstation, and Windows services]({{ '/en/features/pad-actions-system/' | relative_url }})
- [PAD actions: Email (IMAP/SMTP, Outlook, and Exchange Server)]({{ '/en/features/pad-actions-mail/' | relative_url }})
- [PAD actions: Files, folders, and compression]({{ '/en/features/pad-actions-file-folder/' | relative_url }})

## Related recipes

- [Carry on with the rest when one item fails]({{ '/en/recipes/flow-skip-error/' | relative_url }})
- [Keep a text log of what the flow did and when]({{ '/en/recipes/flow-log-file/' | relative_url }})
- [Send an Excel table in the body of an email]({{ '/en/recipes/mail-html-table/' | relative_url }})

## Related errors

- [Build a flow that doesn't stop (error handling basics)]({{ '/en/errors/error-handling/' | relative_url }})
- [Failed to take screenshot]({{ '/en/errors/screenshot-failed/' | relative_url }})
- [Failed to launch Outlook]({{ '/en/errors/outlook-launch-failed/' | relative_url }})
