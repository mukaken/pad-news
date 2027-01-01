---
layout: post
title: "PAD features: Admin settings, data loss prevention, and ALM"
date: 2026-12-24 11:39:00 +0900
group: functions
categories: [features]
summary: "What you need when you roll out PAD in your company: usage restrictions, registry settings, data loss prevention, roles, and how to move flows from development to production."
sources:
  - title: "Governance in Power Automate for desktop (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/governance"
  - title: "Data loss prevention (DLP) policies (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/data-loss-prevention"
  - title: "Manage security for Power Automate (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/desktop-flows-security"
  - title: "Power Automate v2 schema (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/schema"
  - title: "Diagnostic data collection in Power Automate (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/diagnostic-data"
  - title: "Overview for configuring ALM for desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/alm/alm-intro"
  - title: "Add a cloud flow, desktop flow and connection reference to a solution (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/alm/alm-solution"
  - title: "Compare your desktop flow changes (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/alm/alm-diff"
  - title: "Create a connection with a service principal (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/alm/alm-connection"
  - title: "Application lifecycle management (ALM) for Power Automate v2 schema (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/alm-schema"
  - title: "Desktop flow action logs configuration (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/configure-desktop-flow-logs"
---

## What admins can control

You can configure the following through the registry, which you can deploy with Group Policy.

**Users and sign-in**

- Block sign-in with personal Microsoft accounts, with work accounts that have no license, or with all work accounts
- Choose whether users can switch organizations
- Use the Windows Web Account Manager (WAM) as a fallback sign-in method
- Set the region to connect to
- Set how strictly PAD checks for revoked certificates

**Updates and startup**

- Prevent users from updating manually
- Prevent users from changing the automatic startup setting
- Keep the machine runtime's service account after an update

**Network**

- Specify a proxy server, bypass the proxy, or exclude only certain addresses
- Use the current user's credentials or Windows credentials for proxy authentication

**Logs and records**

- Don't take a screenshot when an error occurs
- Don't send action logs to the cloud
- Keep logs of designer runs on the PC
- Keep run details and log files instead of deleting them
- Change where log files are stored
- Turn verbose logging on or off
- Choose whether to send optional diagnostic data
- Turn video logs on or off, and set their subtitles, length, and save location

**Runs and features**

- Choose how notifications are shown
- For runs started from a URL or shortcut, always show the confirmation dialog, or block the runs altogether
- Remove the confirmation shown the first time a shared flow runs
- Stop flows that contain cloud connectors from running
- Hide the list of examples and Developer tools
- Prevent actions from using network paths (UNC paths)
- Allow operations that need admin rights in runs started from the cloud too (when this is on, the entire agent process runs with admin rights, not just the actions that need them)
- Allow flows to automate apps that run with admin rights (UI access)

**Machine registration**

- Allow users to register a machine to another tenant or switch its registration

Outside the registry, you can use AppLocker to restrict whether PAD can start at all. You can turn off Copilot's answers and feedback in the admin center or in the tenant settings.

## Data loss prevention (DLP)

{% include plan-line.html plan="unclear" text="An official page lists it as a feature of managed environments, which need a license such as Premium. It doesn't say whether it works with the free version." %}

As a company policy, you set which actions people may use.

- If you classify action groups as "Business" and "Non-business", a single flow can no longer mix the two.
- You can block specific actions.
- For browser, desktop app, and HTTP actions, you can limit the targets that a flow may work with.

A flow that violates a policy is suspended and doesn't run until you fix it, for example by deleting or disabling the actions that violate it. Cloud flows that use it are suspended too. After you fix it, select the desktop flow again in the cloud flow, and check that the cloud flow is turned on again. Violations in child flows called with "Run desktop flow" aren't checked.

## Roles (security roles)

- **Environment Maker**: Can create flows and connections.
- **Desktop Flows Machine Owner**: Manages machines and machine groups.
- **Desktop Flows Machine User**: Only uses the flows and machines shared with them.
- **Desktop Flows Machine User Can Share**: Uses flows and machines shared with them, and can also share those machines with other people.
- **Desktop Flows Machine Configuration Admin**: Manages the virtual machine images (VM images) and virtual networks used for hosted RPA.

## Storage format (v2 schema)

This is the current standard format for storing desktop flows in Dataverse. It has been the default since October 1, 2024, and the older v1 is deprecated. It requires version 2.29 or later. It saves capacity, and features such as tags, version control, and UI elements collections need it. You can't move a flow back to v1 if it uses features that only v2 has. A flow definition can have up to 16 million characters, and you can't save a flow that exceeds this. Don't put large data directly in places such as a variable's default value. Pass it as an input variable, or split the flow into child flows.

## From development to production (ALM)

{% include plan-line.html plan="paid" text="Using multiple environments needs Premium." %}

You package flows in a solution and move them through the development, test, and production environments.

- Put cloud flows, desktop flows, and connection references in the same solution.
- Managed solutions are recommended for moving flows to production. Before you export, open the flow's menu in the solution and select "Advanced" > "Add required objects" so that no components are left out.
- Azure DevOps pipelines can automate exporting, recording changes, and deploying to production.
- A flow definition is a text file, so you can compare it with the previous version.
- You can also create connections with a service principal instead of a person's account. You can't do this in the portal, so you use the Web API.

For more about sharing desktop flows and permissions, see also [the console article]({{ '/en/features/pad-features-console/' | relative_url }}).

## Related errors

- [Blocked by a policy]({{ '/en/errors/policy-blocked/' | relative_url }})
- [Can't save or create a flow, or the flow isn't listed]({{ '/en/errors/save-create-error/' | relative_url }})
