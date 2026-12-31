---
layout: post
title: "Where PAD connects: the domains to allow in your company's firewall"
date: 2027-01-01 08:15:00 +0900
categories: [docs]
summary: "A list of domains you can hand straight to your IT department when your company network blocks machine registration or runs from the cloud. It's divided into the four you need at a minimum and tables by purpose."
sources:
  - title: "IP address configuration for Power Automate (Microsoft Learn, updated December 1, 2026)"
    url: "https://learn.microsoft.com/en-us/power-automate/ip-address-configuration"
  - title: "Troubleshoot desktop flows runtime (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/troubleshoot"
  - title: "Power Automate for desktop architecture (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/pad-architecture"
  - title: "Direct connectivity issues in Power Automate for desktop (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-direct-connectivity-issues"
  - title: "Limits of automated, scheduled, and instant flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/limits-and-config"
  - title: "Power Platform URLs and IP address ranges (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/admin/online-requirements"
  - title: "Run unattended desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-unattended-desktop-flows"
  - title: "Configure proxy settings for Power Automate for desktop (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/proxy-settings"
---

When you can't register a machine, or a flow won't run from a cloud flow, the cause is sometimes your company's firewall or proxy. We went through the official documentation and grouped the domains you need to allow by purpose. This is what we saw on January 1, 2027. The clouds for government agencies and for China aren't included.

## The four to check first

To run flows on a PC from the cloud, a Windows service on the PC needs to be able to reach these four.

```
*.dynamics.com
*.servicebus.windows.net
*.gateway.prod.island.powerapps.com
*.api.powerplatform.com
```

`*.api.powerplatform.com` has been required since 2.52. It may be missing if your company set up its allowlist from older material.

- **Direction**: Only outbound, from the PC. You don't need to open any ports for inbound connections to the PC.
- **Port**: 443 (HTTPS).

## The list by purpose

### PCs that run flows

| Domain | Purpose |
|---|---|
| `*.servicebus.windows.net` | Connection between the machine and the cloud |
| `*.gateway.prod.island.powerapps.com` | Connection between the machine and the cloud |
| `*.api.powerplatform.com` | Power Platform APIs. Also required to use cloud connectors in a flow |
| `*.dynamics.com` | Dataverse. Also required to use custom actions |
| `server.events.data.microsoft.com` | Sending usage data (in Europe, the Middle East, and Africa, it's `emea.events.data.microsoft.com`) |
| `msedgedriver.azureedge.net`<br>`chromedriver.storage.googleapis.com` | Downloading WebDriver, which automates Edge and Chrome |

### Installation and updates (MSI version)

| Domain | Purpose |
|---|---|
| `go.microsoft.com`<br>`download.microsoft.com` | Checking for updates and downloading the installer |
| `aka.ms`<br>`builds.dotnet.microsoft.com` | Downloading .NET (when it isn't on the PC) |

The official table says .NET 8. The installation page, on the other hand, says 2.69 and later require .NET 10. **You can't tell from the official table whether .NET 10 is downloaded from the same place.** If you're concerned, the reliable approach is to install the .NET 10 Windows desktop runtime beforehand, **both x64 and x86**. You need the x86 version even on a 64-bit PC.

This table doesn't list where the Microsoft Store version is downloaded from.

### Sign-in and the portal

| Domain | Purpose |
|---|---|
| `login.microsoft.com`<br>`login.windows.net`<br>`login.microsoftonline.com`<br>`login.live.com`<br>`secure.aadcdn.microsoftonline-p.com` | Sign-in |
| `graph.microsoft.com` | User information, such as the profile photo |
| `*.flow.microsoft.com`<br>`*.powerautomate.com`<br>`*.logic.azure.com` | Power Automate site |
| `*.powerapps.com` | Power Apps site |
| `*.azure-apim.net`<br>`*.azure-apihub.net` | Connectors |
| `api.bap.microsoft.com`<br>`*.api.bap.microsoft.com`<br>`*.api.powerplatformusercontent.com` | Power Platform APIs |
| `*.azureedge.net`<br>`*.azurefd.net` | Components of the site's pages |
| `*.blob.core.windows.net` | Location of exported flows |
| `login.partner.microsoftonline.cn` | How PAD finds out which type of cloud to use |

The last one is a Chinese domain, but it's in the official table that applies to everyone. We left out of this table the domains used for surveys, for switching early features on and off, for links in emails, and for page headers and images. However, `config.edge.skype.com` is required when you do unattended runs with a Microsoft Entra ID username and password and Network Level Authentication (NLA). If you want to allow everything, use [the official list](https://learn.microsoft.com/en-us/power-automate/ip-address-configuration). In addition, the guidance for Power Platform as a whole asks you to allow `*.cloud.microsoft`, `*.static.microsoft`, and `*.usercontent.microsoft` as well ([official page](https://learn.microsoft.com/en-us/power-platform/admin/online-requirements)).

### If you use hosted machines

Add the following to the lists above for PCs that run flows and for installation.

| Domain | Purpose |
|---|---|
| `go.microsoft.com` | Installing PAD during provisioning |
| `enterpriseregistration.windows.net`<br>`device.login.microsoftonline.com`<br>`login.microsoftonline.com` | Joining Microsoft Entra |

If you connect to your own virtual network, you also need to meet the Windows 365 network requirements.

## If you can't allow all of `*.servicebus.windows.net`

You can instead allow the namespaces in the official list one by one.

- The official instruction is to allow "**all**" the namespaces. It doesn't say that the ones for Japan alone are enough.
- The list can change, so the official page tells you to review it regularly.
- For a machine that's already registered, the diagnostic report in the machine runtime app shows the two namespaces that the machine uses. Allowing just those two is also an accepted method. In that case, use the official script (GetNamespaceInfo.ps1) to find the DNS names of the gateways for the two namespaces as well, and allow all of them on port 443. You can't use this method before you register the machine.

## If it still doesn't connect after you allow the domains

- **The traffic doesn't come from the person who's signed in.** It comes from the "Power Automate service" (`NT SERVICE\UIFlowService`). A proxy that lets traffic through based on a person's credentials may block it.
- **A device that cuts off long-lived connections** can drop the connection partway through. Allow WebSocket too.
- **Allow domain names, not IP addresses.** The official instructions also recommend allowing DNS names on port 443.
- **How to check**: In PowerShell, run `Test-NetConnection <domain name> -Port 443` and see whether `TcpTestSucceeded` is `True`. You can't test names that contain `*` as they are, so use the names shown in the diagnostic report.
- In the PAD console, "Help" > "Troubleshooter" also has diagnostics for the connection to the cloud.

Proxy settings are covered in [the article on installation]({{ '/en/features/pad-features-install/' | relative_url }}) and [the article on administration]({{ '/en/features/pad-features-admin/' | relative_url }}).

## What you'll see in older material

For the certificate-checking endpoints such as `ocsp.digicert.com` and `crl3.digicert.com` (port 80), the official table says they're needed when connecting through the on-premises data gateway. Gateways for desktop flows are no longer supported, so these aren't among the requirements if you connect the current way.

This article summarizes documentation. We haven't tested it on an actual firewall.
