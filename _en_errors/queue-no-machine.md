---
layout: post
title: "No machine is available (NoCandidateMachine)"
date: 2026-12-25 17:15:00 +0900
group: run
categories: [errors]
summary: "This error appears when a run has waited in the queue for 12 hours. Check the computer's power, its sign-in state, and how busy it is."
messages:
  - "NoCandidateMachine"
  - "No machine able to run the desktop flow has been found."
  - "UIFlowAlreadyRunning"
sources:
  - title: "Troubleshoot desktop flow run queue-based errors (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors"
---

When no computer can run the flow, the flow waits in a queue. If it still hasn't started 12 hours after it was requested, it ends with this error. Nothing inside the flow has run yet. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors))

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

English text quoted on Microsoft's pages:

- `NoCandidateMachine`
- `No machine able to run the desktop flow has been found.`
- `UIFlowAlreadyRunning`

## Where to look first

Open the details of the run in the Power Automate portal. The queue events show when the run couldn't start, and why. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors))

## Possible causes and fixes

1. **The computer is turned off or offline.** Check its status in the list of machines. Also set the computer so that it never goes to sleep. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors), our note)
2. **It's an attended run, but nobody is signed in.** Sign in as the same user as the connection, and leave the computer unlocked. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors))
   - If the run fails even though you're signed in, ask an administrator to check whether `NT SERVICE\UIFlowService` is in the Windows group Remote Desktop Users. If it isn't, they need to add it and restart the computer. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors))
3. **It's an unattended run, but the same user is signed in.** Sign out. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors))
4. **The previous flow doesn't finish.** For example, it's stopped at a message box or stuck in an endless loop. Cancel the run that's stuck. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors), our note)
5. **There are too many requests.** If runs pile up at the same time, spread them out or add more computers. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors))
6. **The group has no computers in it.** Check what's in the machine group. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors))
7. **The company network is blocking the connection.** A proxy or firewall can keep the computer from being reached. Ask your administrator to check. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors))

## Related errors

- [Error codes you see when a cloud flow runs a desktop flow]({{ '/en/errors/desktop-flow-codes/' | relative_url }})
- [Can't create a session for an unattended run]({{ '/en/errors/unattended-session/' | relative_url }})
- [An error occurred while registering your machine]({{ '/en/errors/machine-registration-failed/' | relative_url }})

## Related feature articles

- [PAD features: Machines, hosted RPA, credentials, and connections]({{ '/en/features/pad-features-machines/' | relative_url }})
- [PAD features: Ways to run a flow]({{ '/en/features/pad-features-run/' | relative_url }})
