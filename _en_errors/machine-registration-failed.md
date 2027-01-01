---
layout: post
title: "An error occurred while registering your machine"
date: 2026-12-25 17:11:00 +0900
group: run
categories: [errors]
summary: "Permissions, network, a wrong clock, or a stopped service. Where to look first for each error message."
messages:
  - "Error during machine registration. Check your internet connection and try again. If the issue persists, contact your administrator."
  - "An error occurred while registering your machine. Power Automate may have not been installed properly. Follow the steps in the learn more sections."
  - "There was an error connecting to the Power Automate cloud services."
  - "An error occurred while registering your machine. You don't have sufficient permissions to register the machine. Contact your environment administrator."
  - "An error occurred while registering your machine. The date and time of your machine might not be set correctly."
  - "An error occurred while registering your machine. The Power Automate service has stopped. Restart the service and try again."
sources:
  - title: "Power Automate machine registration failure (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/desktop-flow-machine-registration-troubleshooting"
  - title: "Power Automate service doesn't start automatically after restarting (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/windows-services-not-start-after-restart"
  - title: "Temporary profile error during machine registration (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/temporary-profile-error-machine-registration"
---

To run a flow from the cloud, you register your computer with Power Automate. These errors appear when that registration fails.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- Error during machine registration. Check your internet connection and try again. If the issue persists, contact your administrator.
- An error occurred while registering your machine. Power Automate may have not been installed properly. Follow the steps in the learn more sections.
- There was an error connecting to the Power Automate cloud services.

Our translation of messages in the Japanese app. The English app may word them differently:

- An error occurred while registering your machine. You don't have sufficient permissions to register the machine. Contact your environment administrator.
- An error occurred while registering your machine. The date and time of your machine might not be set correctly.
- An error occurred while registering your machine. The Power Automate service has stopped. Restart the service and try again.

## Possible causes and fixes

1. **"You don't have sufficient permissions".** Ask your environment admin to give you a role that can register machines. (in-app help)
2. **"Check your internet connection" or "There was an error connecting".** Ask your admin whether the company network allows traffic to `*.dynamics.com`, `*.servicebus.windows.net`, and `*.gateway.prod.island.powerapps.com`. Version 2.52 and later also need `*.api.powerplatform.com`. For the other domains, see [the list of domains to allow]({{ '/en/2027/01/01/pad-network-endpoints/' | relative_url }}). If your company uses a proxy, you also need to configure it in the machine runtime app. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/desktop-flow-machine-registration-troubleshooting))
   - Sometimes registration fails even though the browser can connect. That's because registration doesn't connect as your own user, but with the account of the "Power Automate service". If that account can't connect to the outside, go to the "Troubleshoot" tab of the machine runtime app and change the service account to one that can. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/desktop-flow-machine-registration-troubleshooting))
3. **"The date and time of your machine might not be set correctly".** In Windows, go to "Settings" > "Time & language" and have the time set automatically. (in-app help)
4. **"The Power Automate service has stopped".** Open "Services" in Windows and start Power Automate service (its actual service name is UIFlowService). After a Windows update, it sometimes doesn't start automatically. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/windows-services-not-start-after-restart), in-app help)
5. **"Power Automate may have not been installed properly".** The cause is something left over from an earlier installation. The Microsoft page has steps to remove PAD and install it again. They involve changing the registry, so do this with your admin. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/temporary-profile-error-machine-registration))
6. **"A cloud process needed for machine registration has been deactivated in Dataverse".** The process used for registration, `RegisterFlowMachine`, is turned off in the environment. Ask your environment admin to activate it again in Dataverse. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/verify-dataverse-process-registerflowmachine))

## Related errors

- [No machine is available (NoCandidateMachine)]({{ '/en/errors/queue-no-machine/' | relative_url }})
- [Credential errors (WindowsIdentityIncorrect)]({{ '/en/errors/credentials-invalid/' | relative_url }})
- [An error occurred during sign-in]({{ '/en/errors/sign-in-error/' | relative_url }})

## Related feature articles

- [PAD features: Machines, hosted RPA, credentials, and connections]({{ '/en/features/pad-features-machines/' | relative_url }})
- [PAD features: Admin settings, data loss prevention, and ALM]({{ '/en/features/pad-features-admin/' | relative_url }})
