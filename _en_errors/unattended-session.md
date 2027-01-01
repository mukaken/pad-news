---
layout: post
title: "Can't create a session for an unattended run"
date: 2026-12-25 17:14:00 +0900
group: run
categories: [errors]
summary: "The same user is still signed in, a notice appears at sign-in, or there's a time limit. Where to look when only unattended runs fail."
messages:
  - "SessionExistsForTheUserWhenUnattended"
  - "UnattendedUserSessionLocked"
  - "UnattendedUserSessionDisconnected"
  - "SessionCreationError"
  - "SessionCreationTimeout"
  - "SessionHasLoggedOff"
  - "MaxRDSessionDurationReached"
sources:
  - title: "Troubleshoot desktop flow run queue-based errors (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors"
  - title: "Session creation error codes in unattended desktop flow runs (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-session-creation-errrors"
  - title: "Desktop flow fails with SessionCreationTimeout error code (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/sessioncreationtimeout-error-code"
  - title: "Troubleshoot SessionHasLoggedOff error code (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/session-has-logged-off-troubleshooting"
  - title: "MaxRDSessionDurationReached or SessionHasLoggedOffWithMaxIdleTime Error (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/desktop-flow-max-session-duration-error"
  - title: "Set screen resolution on unattended mode (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/set-screen-resolution-unattended-mode"
---

In an unattended run, Power Automate signs in to Windows by itself and creates a new session to run the flow in. You get these errors when it can't create that session, or when the session ends partway through.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

English codes shown in the run history:

- `SessionExistsForTheUserWhenUnattended`
- `UnattendedUserSessionLocked`
- `UnattendedUserSessionDisconnected`
- `SessionCreationError`
- `SessionCreationTimeout`
- `SessionHasLoggedOff`
- `MaxRDSessionDurationReached`

## Possible causes and fixes

1. **The same user is still signed in.** This applies to `SessionExistsForTheUserWhenUnattended` and similar codes. Locking or disconnecting the session isn't enough. You have to sign out. After you use Remote Desktop, sign out instead of closing the window with the X. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors))
2. **An extra screen appears at sign-in.** A company legal notice or third-party authentication software can keep the sign-in from going any further. Ask your administrator whether it can be removed. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-session-creation-errrors))
   - For `SessionCreationError`, if the user name in the connection is in the `DOMAIN\user` format, the cause might be that the PC can't reach your company's domain. If the PC is joined to Microsoft Entra, change the user name to the `user@domain.com` format and try again. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-session-creation-errrors))
3. **Sign-in takes a long time.** `SessionCreationTimeout` is the code for when the session couldn't be created within 3 minutes. Update PAD. If that doesn't help, extend the timeout: set `SessionCreationTimeoutSeconds` in the registry, and then restart the Power Automate service. Do this together with your administrator. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/sessioncreationtimeout-error-code), our note)
4. **The session is signed out partway through.** Check whether the flow itself signs out or restarts the machine, and whether Windows was updated. For `MaxRDSessionDurationReached`, ask your administrator to change the time limit for remote sessions. ([Microsoft 1](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/session-has-logged-off-troubleshooting), [Microsoft 2](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/desktop-flow-max-session-duration-error), our note)
5. **The flow succeeds when you run it by hand.** The screen size might be different. If images or web elements can't be found, set the resolution for unattended runs. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/set-screen-resolution-unattended-mode))

## Narrow down the cause

From another PC, connect with Remote Desktop as the user for the unattended run, and run the flow by hand. This also lets you see any screens that appear during sign-in. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-session-creation-errrors), our note)

## Related errors

- [Error codes you see when a cloud flow runs a desktop flow]({{ '/en/errors/desktop-flow-codes/' | relative_url }})
- [Credential errors (WindowsIdentityIncorrect)]({{ '/en/errors/credentials-invalid/' | relative_url }})
- [Can't do something in noninteractive mode]({{ '/en/errors/non-interactive/' | relative_url }})

## Related feature articles

- [PAD features: Machines, hosted RPA, credentials, and connections]({{ '/en/features/pad-features-machines/' | relative_url }})
- [PAD features: Ways to run a flow]({{ '/en/features/pad-features-run/' | relative_url }})
