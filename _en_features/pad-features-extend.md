---
layout: post
title: "PAD features: Custom actions and extensions"
date: 2026-12-24 11:38:00 +0900
group: functions
categories: [features]
summary: "How to build and distribute your own actions, plus adding connectors, templates for Dynamics 365, and a migration tool."
sources:
  - title: "Custom actions in desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/custom-actions"
  - title: "Create Power Automate for desktop actions using the Actions SDK (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-custom-actions"
  - title: "Uploading custom actions to an environment (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/upload-custom-actions"
  - title: "Using custom actions in desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/use-custom-actions"
  - title: "Assets library (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/assets-library"
  - title: "Use connector actions in desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/use-connector-actions"
  - title: "Share desktop flows that contain connector actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/share-desktop-flows-that-contain-connector-actions"
  - title: "Process migrator for Softomotive products (preview) (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/softomotive-migrator"
  - title: "Overview of RPA templates and Dynamics 365 (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/dynamics365-rpa-overview"
  - title: "Create orders on Dynamics 365 Supply Chain Management (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/dynamics365-scm-rpa"
  - title: "Use RPA with Dynamics 365 Finance (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/dynamics365-fin-rpa"
  - title: "Use RPA with Dynamics 365 Customer Service (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/dynamics365-cs-rpa"
---

## Custom actions

{% include plan-line.html plan="paid" %}

You can use C# to create actions that aren't included by default, and distribute them within your organization. They're a good fit for automating internal systems or for combining steps you use often into a single action.

### Create

1. In Visual Studio, create a .NET Framework 4.7.2 class library and add the official Actions SDK.
2. Write the action's inputs, outputs, and behavior.
3. Add the name and description to display.
4. Sign the DLL you built and every other DLL it depends on with a certificate that your organization trusts.
5. Package it into a .cab file with the official PowerShell script, and sign that file too.

### Distribute

Upload from "Data" > "Custom actions" in the Power Automate portal. The person who uploads them, and any co-owners, need the "Desktop Flow Module Developer" role. A group can be up to 30 MB. For each user, you can choose one of these permissions: use only, use and share, or co-owner.

### Use

Open "Assets library" at the upper right of the designer and add custom actions on the "Custom actions" tab. They then appear in the actions pane. Install the certificate under "Trusted Root Certification Authorities" both on the PCs where you build flows and on the PCs that run them. You need a premium license and 2.32 or later. Moving flows that use custom actions to another environment with solutions (ALM) isn't fully supported.

{% include shot.html file="features/screens/assets-custom-actions.webp" alt="The custom actions tab of the assets library before any custom actions are available" w="783" h="500" max="783" %}

The screenshots come from version 2612 in the Japanese version of the app. Select an image to enlarge it. This environment doesn't have any custom actions yet.

## Add connectors

{% include plan-line.html plan="mixed" text="Standard connectors also work with a free work or school account. Premium connectors and sharing flows need Power Automate Premium." %}

From "Connectors" in the assets library, you can add actions for cloud services. Choose one from the list and select "Add". When you share a flow that uses connectors, the connections themselves aren't shared. Run-only users run the flow from the console with their own connections. They can't run it from a cloud flow. You can also embed your connection in the flow so that co-owners can use it. For details, see [the cloud connectors article]({{ '/en/features/pad-actions-cloud-custom/' | relative_url }}).

{% include shot.html file="features/screens/assets-connectors.webp" alt="The connectors tab of the assets library, with the list and the Add button on the left and a description on the right" w="783" h="500" max="783" %}

## Templates for Dynamics 365

{% include plan-line.html plan="unclear" text="The official page only tells you to try it with a trial license. You need Dynamics 365 separately." %}

Microsoft provides solutions that automate work in Dynamics 365.

- **Supply Chain Management**: Create quality orders (instructions for quality inspections)
- **Finance**: Create closing reports
- **Customer Service**: Verify the identity of customers who contact you

## Migrate from Softomotive products

{% include plan-line.html plan="unclear" text="We couldn't confirm the terms." %}

This tool converts flows from the earlier WinAutomation and ProcessRobot products to desktop flows. It was deprecated in November 2023. It's still in preview, and it only works properly in an environment that uses the old storage format (v1 schema).
