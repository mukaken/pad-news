---
layout: post
title: "Can't save or create a flow, or the flow isn't listed"
date: 2026-12-25 17:07:00 +0900
group: run
categories: [errors]
summary: "Syntax errors, size limits, environment permissions, and the network. Also covers how to back up your work so you don't close the flow without saving it."
messages:
  - "An error occurred while saving the flow. Try again and if the issue persists contact your administrator."
  - "The flow can't be saved as it has exceeded the allowed size limit."
  - "You aren't permitted to view or create flows in this environment. Contact your administrator or switch to the default environment, or an environment where you have sufficient permissions."
  - "Flow initialization failed. Please make sure there is an active internet connection and contact your administrator."
  - "Can't save flow"
sources:
  - title: "Environment load fails with insufficient permissions in version 2.46 or later (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/environment-load-fails-insufficient-permissions-after-2-46"
  - title: "Can't create or edit or save or view desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-sign-in-create-edit-save-view-desktop-flows"
  - title: "Power Automate for desktop console not showing any flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/console-not-show-desktop-flows"
---

If you can't save the flow, back up its contents before you close it. Select all the actions, copy them, and paste them into Notepad. You can paste them back into PAD later. This copies only the subflow that's open, so if the flow has subflows, do the same for each one. (our note)

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- An error occurred while saving the flow. Try again and if the issue persists contact your administrator.
- The flow can't be saved as it has exceeded the allowed size limit.
- You aren't permitted to view or create flows in this environment. Contact your administrator or switch to the default environment, or an environment where you have sufficient permissions.
- Flow initialization failed. Please make sure there is an active internet connection and contact your administrator.

Our translation of messages in the Japanese app. The English app may word them differently:

- Can't save flow

## Possible causes and fixes

1. **Some actions are still marked in red.** You can't save a flow that has syntax errors. See [Syntax error]({{ '/en/errors/syntax-error/' | relative_url }}) to fix them. (in-app help)
2. **The flow is too large.** This happens in flows with many images and UI elements. Move part of the flow into another flow, and call it with "Run desktop flow". Deleting images and UI elements you don't use also helps. (in-app help, our note)
3. **You don't have permission to create flows in that environment.** Switch environments at the top right of the window. Follow your company's rules on which environment to use. (in-app help)
   - In 2.46 or later, if you suddenly can't use an environment that worked before, ask your admin to check the read permission (prvReadSolution) for the "Solution" table. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/environment-load-fails-insufficient-permissions-after-2-46))
4. **The network is blocking it.** Try the same operation in the Power Automate portal. If it works in the portal but not in PAD, either a required service is blocked, or proxy authentication is stopping the connection. Give your admin the list of services from Microsoft's page. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-sign-in-create-edit-save-view-desktop-flows))
5. **Nothing appears in the list.** Select the refresh button, and check that you have the right environment and account. If the flows appear in the portal but not in PAD, suspect the network, as in 4. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/console-not-show-desktop-flows), our note)

## Related errors

- [Syntax error]({{ '/en/errors/syntax-error/' | relative_url }})
- [Blocked by a policy]({{ '/en/errors/policy-blocked/' | relative_url }})
- [An error occurred during sign-in]({{ '/en/errors/sign-in-error/' | relative_url }})

## Related feature articles

- [PAD features: Ways to run a flow]({{ '/en/features/pad-features-run/' | relative_url }})
- [PAD features: Admin settings, data loss prevention, and ALM]({{ '/en/features/pad-features-admin/' | relative_url }})
