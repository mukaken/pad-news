---
layout: post
title: "Error codes you see when a cloud flow runs a desktop flow"
date: 2026-12-25 17:12:00 +0900
group: run
categories: [errors]
summary: "Look up codes from the run history, such as WindowsIdentityIncorrect and NoCandidateMachine, to see what they mean and what to do first."
messages:
  - "WindowsIdentityIncorrect"
  - "NoCandidateMachine"
  - "SessionExistsForTheUserWhenUnattended"
  - "AttendedUserSessionNotActive"
  - "AttendedUserNotLoggedIn"
  - "UIFlowAlreadyRunning"
  - "UnsupportedRpaScriptSchemaVersion"
  - "DesktopFlowsActionTimeout"
  - "ConnectionNotEstablished"
  - "ExpiredDesktopFlowConnection"
  - "SessionHasLoggedOff"
  - "AgentNotReachable"
  - "UIFlowAgentNotAvailable"
  - "RDPIsNotEnabled"
  - "AccountLockedOut"
  - "InvalidUIFlowsCertificates"
  - "NoListenerConnected"
  - "MachineNotFound"
  - "DesktopFlowsActionThrottled"
  - "SessionCreationWinLogonFailure"
  - "SessionCreationInvalidCredentials"
  - "RdpPermissionNotGranted"
sources:
  - title: "Error code occurs when running an attended or unattended desktop flow (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-errors-running-attended-or-unattended-desktop-flows"
  - title: "ExpiredDesktopFlowConnection When Using or Testing a Desktop Flow Connection (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-expired-desktop-flow-connection"
  - title: "Agent-related error codes when running an attended or unattended desktop flow (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/agent-connectivity-issues-pad"
---

When a cloud flow runs a desktop flow and the run fails, you see an error code. These are codes you're likely to see, chosen from the table on Microsoft's page. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-errors-running-attended-or-unattended-desktop-flows))

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

| Code | Meaning | What to do first |
|---|---|---|
| `WindowsIdentityIncorrect` | The user name or password in the connection is wrong | See [Credential errors (WindowsIdentityIncorrect)]({{ '/en/errors/credentials-invalid/' | relative_url }}) |
| `SessionCreationInvalidCredentials` | Can't create the session for an unattended run (the credentials are wrong) | Same as above. Also check how the user name is written |
| `AccountLockedOut` | The account was locked after repeated failed sign-ins | Ask your admin to unlock it, and correct the password in the connection |
| `RdpPermissionNotGranted` | The user doesn't have permission for remote connections | Add the user to the Remote Desktop Users group |
| `RDPIsNotEnabled` | Remote Desktop is off | Turn it on in Windows Settings |
| `NoCandidateMachine` | No machine became available within the waiting time | See [No machine is available (NoCandidateMachine)]({{ '/en/errors/queue-no-machine/' | relative_url }}) |
| `UIFlowAlreadyRunning` | Another flow is running | Wait for it to finish, or stop it |
| `SessionExistsForTheUserWhenUnattended` | The user for the unattended run is still signed in | See [Can't create a session for an unattended run]({{ '/en/errors/unattended-session/' | relative_url }}) |
| `AttendedUserSessionNotActive` | It's an attended run, but the session is locked or disconnected | Keep the session unlocked |
| `AttendedUserNotLoggedIn` | The user in the connection isn't signed in | Sign in as that user |
| `SessionCreationWinLogonFailure` | Can't create a Windows session | Restart the machine |
| `SessionHasLoggedOff` | The session was signed out during the run | Check whether something in the flow or in your company's settings signs the user out |
| `UIFlowAgentNotAvailable` | The Power Automate service isn't running | Start it in "Services" in Windows |
| `AgentNotReachable` | The service can no longer communicate with the session that's running the flow | Update PAD, and check that the CPU has capacity to spare |
| `NoListenerConnected` | The machine isn't connected to the cloud | Check the power and the network |
| `ConnectionNotEstablished` | Something is blocking the communication along the way | Ask your admin to check the firewall |
| `MachineNotFound` | The registration is gone, or the environment was moved | Check the registration and the connection |
| `ExpiredDesktopFlowConnection` | The connection expired | Edit the connection and enter the information again ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-expired-desktop-flow-connection)) |
| `UnsupportedRpaScriptSchemaVersion` | The flow is newer than the PAD on the machine | Update PAD on the machine |
| `InvalidUIFlowsCertificates` | PAD's certificate expired | Update PAD |
| `DesktopFlowsActionTimeout` | The run didn't finish within the set time | Increase the time, or split the flow |
| `DesktopFlowsActionThrottled` | One connection is being used too much | Use separate connections |

The explanation of `AgentNotReachable` is on a different Microsoft page. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/agent-connectivity-issues-pad))

If a code isn't here, look for it in [the list on Microsoft's page](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-errors-running-attended-or-unattended-desktop-flows).

## Related errors

- [No machine is available (NoCandidateMachine)]({{ '/en/errors/queue-no-machine/' | relative_url }})
- [Can't create a session for an unattended run]({{ '/en/errors/unattended-session/' | relative_url }})
- [Credential errors (WindowsIdentityIncorrect)]({{ '/en/errors/credentials-invalid/' | relative_url }})

## Related feature articles

- [PAD features: Machines, hosted RPA, credentials, and connections]({{ '/en/features/pad-features-machines/' | relative_url }})
- [PAD features: Ways to run a flow]({{ '/en/features/pad-features-run/' | relative_url }})
