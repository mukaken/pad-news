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

This article covers what you set up to run flows from the cloud. These features are for full-scale use in a company, and many of them are paid.

## Machines

A machine is a PC or server that runs flows. It's registered when you sign in to the "Power Automate machine runtime" app.

- You can't register a Windows Home PC.
- A machine can run flows from the cloud in only one environment at a time.
- When you share a machine, you choose the other person's permission: co-owner or user.
- **Maintenance mode**: Stops new runs while you work on the machine.
- **Silent registration**: Registers many PCs together by using commands.

## Machine groups

A machine group combines several machines and assigns flows to whichever one is free. Use it when you have busy hours, or when you want work to continue even if one machine stops. The certificate for secure connections is renewed automatically. It's valid for 5 years, and your machines must be online at least once during the 6 months before it expires.

## Hosted RPA

Flows run on Windows in Microsoft's cloud, so you don't have to provide a PC. You need a Power Automate Hosted Process license. In Japan, the Japan East region is supported.

- **Hosted machines**: Virtual PCs that you use individually. You can use them to build flows, and for both attended and unattended runs.
- **Hosted machine groups**: For unattended runs only. The number of machines goes up and down automatically with the number of waiting flows. A group can have up to 50 machines.

## Credentials

Credentials let you use user names and passwords without writing them directly in a flow.

- **Azure Key Vault**: Uses secrets stored in an Azure vault.
- **CyberArk**: Uses secrets stored in CyberArk.
- **Certificate-based authentication**: Uses a certificate to sign in to Windows, for companies that require multifactor authentication.
- **Machine mapping**: Switches the account to use depending on the machine that runs the flow. It requires 2.50 or later.
- **User mapping**: Switches the account used to sign in to an app depending on the person who runs the flow. It requires 2.71 or later, and became generally available in 2611.

You use certificate-based authentication and machine mapping in connections from cloud flows. You can retrieve Azure Key Vault, CyberArk, and user mapping credentials inside a flow with the "Get credential" action. It's covered in the [article on cryptography and credentials]({{ '/en/features/pad-actions-security-environment/' | relative_url }}).

## Connections

A connection is the setting that a cloud flow uses to connect to a machine.

- **Username and password**: Enter a Windows account, or select a credential.
- **Connect with sign-in**: Sign in with a Microsoft Entra ID account. It works only for attended runs. For PCs that are joined only to an on-premises Active Directory, allowlist the tenant first.
