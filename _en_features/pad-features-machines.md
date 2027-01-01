---
layout: post
title: "PAD features: Machines, hosted RPA, credentials, and connections"
date: 2026-12-24 11:36:00 +0900
group: functions
categories: [features]
summary: "How to register and group the PCs that run flows from the cloud, the hosted options that need no PC of your own, how to store passwords, and the types of connections."
sources:
  - title: "Manage machines (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/manage-machines"
  - title: "Silent registration for machines (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/machines-silent-registration"
  - title: "Manage machine groups (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/manage-machine-groups"
  - title: "Machine group certificate renewal (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/machine-group-certificates"
  - title: "Introduction to the Power Automate hosted RPA (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/hosted-rpa-overview"
  - title: "Hosted machines (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/hosted-machines"
  - title: "Hosted machine group (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/hosted-machine-groups"
  - title: "Hosted RPA Best Practices and FAQ (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/hosted-rpa-faq"
  - title: "Create an Azure Key Vault credential (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-azurekeyvault-credential"
  - title: "Create a CyberArk credential (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-cyberark-credential"
  - title: "Configure certificate-based authentication (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/configure-certificate-based-auth"
  - title: "Create a machine mapping credential (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-machine-mapping"
  - title: "Create a user mapping credential (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-user-mapping"
  - title: "Manage desktop flow connections (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/desktop-flow-connections"
  - title: "Allow list your Power Automate tenant to allow registration and connect with sign-in (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/allowlist-tenant-for-connect-with-sign-in-and-registration"
---

This article covers what you set up to run flows from the cloud. These features are for full-scale use in a company, and they need Power Automate Premium.

## Machines

A machine is a PC or server that runs flows. It's registered when you sign in to the "Power Automate machine runtime" app. The person who registers it needs the Environment Maker or Desktop Flows Machine Owner role.

- You can't register a Windows Home PC.
- A machine can run flows from the cloud in only one environment at a time. If you switch the environment, all of the machine's current connections are removed.
- When you share a machine, you choose the other person's permission: co-owner or user.
- **Maintenance mode**: Stops new runs while you work on the machine.
- **Silent registration**: Registers many PCs together by using commands.

## Machine groups

A machine group combines several machines and assigns flows to whichever one is free. Use it when you have busy hours, or when you want work to continue even if one machine stops. The certificate for secure connections is renewed automatically. By default, it's valid for 5 years, and your machines must be online at least once during the 6 months before it expires (you can change both periods). If no machine in a group connects during those 6 months, the group can no longer be used, and you have to create it again.

When you add a machine to a group, connections that target that machine stop working. Change them to target the group.

## Hosted RPA

Flows run on Windows in Microsoft's cloud, so you don't have to provide a PC. You need a Power Automate Hosted Process license. In Japan, the Japan East region is supported.

- **Hosted machines**: Virtual PCs that you use individually. You can use them to build flows, and for both attended and unattended runs. You also need Windows, Intune, and Microsoft Entra ID licenses. Only the person who created the machine can sign in and open it.
- **Hosted machine groups**: For unattended runs only. The number of machines goes up and down automatically with the number of waiting flows. A group can have up to 50 machines, and an environment can have up to 10 groups. A group with no committed bots (the number of machines that is always guaranteed) is deleted automatically if you don't use it for more than 28 days.

## Credentials

Credentials let you use user names and passwords without writing them directly in a flow.

- **Azure Key Vault**: Uses secrets stored in an Azure vault.
- **CyberArk**: Uses secrets stored in CyberArk.
- **Certificate-based authentication**: Uses a certificate to sign in to Windows, for companies that require multifactor authentication. It requires 2.49 or later and machines joined to Microsoft Entra ID. You store the certificate in Azure Key Vault.
- **Machine mapping**: Switches the account to use depending on the machine that runs the flow. It requires 2.50 or later.
- **User mapping**: Switches the account used to sign in to an app depending on the person who runs the flow. It requires 2.71 or later, and became generally available in 2611.

You can use Azure Key Vault and CyberArk credentials both in connections from cloud flows and inside a flow. You choose which when you create the credential. Certificate-based authentication and machine mapping are only for connections, and user mapping is only for use inside a flow. To use credentials inside a flow, the PC must be registered as a machine, even when you run the flow from the console or the designer. You retrieve them with the "Get credential" action. It's covered in the [article on cryptography and credentials]({{ '/en/features/pad-actions-security-environment/' | relative_url }}).

## Connections

A connection is the setting that a cloud flow uses to connect to a machine.

- **Username and password**: Enter a Windows account, or select a credential.
- **Connect with sign-in**: Sign in with a Microsoft Entra ID account. It works only for attended runs. The PC must be joined to Microsoft Entra ID or an on-premises Active Directory. When a flow runs, someone must be signed in to the PC with the same account. For PCs that are joined only to an on-premises Active Directory, allowlist the tenant first.

## Related errors

- [An error occurred while registering your machine]({{ '/en/errors/machine-registration-failed/' | relative_url }})
- [Credential errors (WindowsIdentityIncorrect)]({{ '/en/errors/credentials-invalid/' | relative_url }})
- [No machine is available (NoCandidateMachine)]({{ '/en/errors/queue-no-machine/' | relative_url }})
- [Failed to get credential]({{ '/en/errors/credential-get-failed/' | relative_url }})
- [Can't create a session for an unattended run]({{ '/en/errors/unattended-session/' | relative_url }})
- [Error codes you see when a cloud flow runs a desktop flow]({{ '/en/errors/desktop-flow-codes/' | relative_url }})
