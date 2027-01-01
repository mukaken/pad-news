---
layout: post
title: "How to read an error message and get the details"
date: 2026-12-25 16:00:00 +0900
group: first
categories: [errors]
summary: "Which action failed, and what went wrong? How to use the errors pane, the error details, and the Get last error action."
sources:
  - title: "Handle errors in desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors"
---

When an error appears, pin down three things before you look for a fix: where, what, and since when. That alone narrows down the cause a lot.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## See where the flow stopped

- **Errors while you edit.** The subflow name, line number, and description appear at the bottom of the flow designer. Double-click a row to open a dialog with the location (subflow, line, and action) and the error message. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors))
- **Errors when you run the flow.** Double-click the error's row at the bottom to open the error details. Besides the location and a long description, this window sometimes shows guidance on how to fix the problem. That guidance is what these articles mark as (in-app help). ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors))

A button in the error details copies the full text. The part in parentheses, or a number such as `HRESULT: 0x...`, gives you a clue to search for. (in-app help)

## Think about when it started

- **It's the first run.** The problem is in the settings or in how something is written. Start with missing values and wrong paths.
- **It worked until yesterday.** Suspect a change on the outside, such as the app or site you automate, a password, or a file name.
- **It happens now and then.** Usually, either the wait time is too short or the flow collides with another process.
- **It happens only on another computer.** Look for differences in display scaling, installed apps, permissions, and passwords typed directly into the flow.

(our note)

## Keep the error details from every run

"Get last error" stores the error details in the variable `%LastError%`. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors))

- `%LastError.Message%`: the error message
- `%LastError.ActionName%`: the name of the action that failed
- `%LastError.SubflowName%` and `%LastError.ActionIndex%`: the subflow name and the line number
- `%LastError.ErrorDetails%`: the detailed description

If you write these to a log file, you can investigate later even when a flow fails while nobody is watching. (our note)

## Related errors

- [Build a flow that doesn't stop (error handling basics)]({{ '/en/errors/error-handling/' | relative_url }})
- [Power Automate won't start, or shows a communication error]({{ '/en/errors/app-communication-error/' | relative_url }})
- [Error codes you see when a cloud flow runs a desktop flow]({{ '/en/errors/desktop-flow-codes/' | relative_url }})

## Related feature articles

- [PAD features: Error handling, debugging, and testing]({{ '/en/features/pad-features-debug-test/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})
