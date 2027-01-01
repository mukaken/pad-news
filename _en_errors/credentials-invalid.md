---
layout: post
title: "Credential errors (WindowsIdentityIncorrect)"
date: 2026-12-25 17:13:00 +0900
group: run
categories: [errors]
summary: "You can't use a PIN. The right user name format depends on how the PC is joined to your organization. This article also lists what each number means."
messages:
  - "The credentials provided with the request are invalid."
  - "There's an issue with your credentials. Check your credentials or use different credentials to connect to the machine."
  - "A user has requested a type of logon (for example, interactive or network) that has not been granted."
  - "WindowsIdentityIncorrect"
  - "-1073741715"
  - "-1073741730"
  - "-1073741477"
  - "-1073445812"
  - "-1073741062"
sources:
  - title: "Invalid credentials error running desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/invalid-credentials-errors-running-desktop-flows"
  - title: "Error code occurs when running an attended or unattended desktop flow (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-errors-running-attended-or-unattended-desktop-flows"
  - title: "Logon type has not been granted with error code -1073741477 (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/logon-type-has-not-been-granted"
---

These errors appear when the user name and password entered in a desktop flow connection can't be used to sign in to the PC.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

English text quoted on Microsoft's pages:

- `The credentials provided with the request are invalid.`
- `There's an issue with your credentials. Check your credentials or use different credentials to connect to the machine.`
- `A user has requested a type of logon (for example, interactive or network) that has not been granted.`

## Possible causes and fixes

1. **You entered a PIN.** You can't use a Windows Hello PIN. Enter the account's password. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/invalid-credentials-errors-running-desktop-flows))
2. **The user name is in the wrong format.** Run `dsregcmd /status` at a command prompt to see how the PC is joined. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/invalid-credentials-errors-running-desktop-flows))
   - Joined to Microsoft Entra (including PCs that are also joined to an on-premises domain): the `user@domain.com` format
   - Joined only to an on-premises domain: the `DOMAIN\user` format
   - A local account that exists only on the PC: the `user` or `.\user` format ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-errors-running-attended-or-unattended-desktop-flows))
3. **The password changed or expired.** Edit the connection and enter the new password. If the flow worked before, check this first. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/invalid-credentials-errors-running-desktop-flows))
4. **The user isn't allowed to sign in.** This is the case for `-1073741477`. Ask an administrator to check in Local Security Policy that the user or their group is on the lists for "Allow log on locally", "Allow log on through Remote Desktop Services", and related policies. Also check that they aren't on the lists for the matching "Deny" policies. If they're on both, "Deny" normally takes precedence. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/logon-type-has-not-been-granted))
5. **The PC can't reach its domain or Microsoft Entra ID.** Either the PC isn't joined properly, or a network problem keeps it from reaching the service that checks the sign-in. Check the network connection, and run `dsregcmd /status` to see how the PC is joined. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/invalid-credentials-errors-running-desktop-flows))

## How to check

From another PC, try to sign in through Remote Desktop with the same user name and password that you entered in the connection. Microsoft's page calls this the best test. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/invalid-credentials-errors-running-desktop-flows))

## What the numbers mean

| Number | Meaning |
|---|---|
| `-1073741715` | The user name or password is wrong |
| `-1073741730` | The domain can't be reached, or the user name format is wrong |
| `-1073741477` | The user isn't allowed to sign in that way |
| `-1073445812` | `user@domain.com` and `DOMAIN\user` are the wrong way around |
| `-1073741062` | The PC requires a smart card, which isn't supported |

([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/invalid-credentials-errors-running-desktop-flows))

## Related errors

- [Error codes you see when a cloud flow runs a desktop flow]({{ '/en/errors/desktop-flow-codes/' | relative_url }})
- [Can't create a session for an unattended run]({{ '/en/errors/unattended-session/' | relative_url }})
- [Failed to get credential]({{ '/en/errors/credential-get-failed/' | relative_url }})

## Related feature articles

- [PAD features: Machines, hosted RPA, credentials, and connections]({{ '/en/features/pad-features-machines/' | relative_url }})
