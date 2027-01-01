---
layout: post
title: "PAD actions: Cloud connectors, Power Apps, and custom actions"
date: 2026-12-24 12:00:00 +0900
group: actions
categories: [features]
summary: "Covers cloud connectors such as SharePoint and Teams, calling Power Apps, and custom actions that you build yourself."
sources:
  - title: "Cloud connectors as Power Automate for desktop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/cloudconnectors"
  - title: "SharePoint (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/sharepoint"
  - title: "Office 365 Outlook (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/office365outlook"
  - title: "Run Power App (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/power-platform"
  - title: "Custom actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/custommodule"
  - title: "Assets library (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/assets-library"
---

These groups let you use cloud services and Power Apps directly from a desktop flow.

## Cloud connectors

{% include plan-line.html plan="mixed" text="Standard connectors work with the free version. Premium connectors need Power Automate Premium." %}

The same connectors that cloud flows use are available as actions in desktop flows. You don't need to create a separate cloud flow. The official page lists the following 11 connectors as preloaded.

- Microsoft Dataverse
- SharePoint
- Excel Online (Business)
- Microsoft Forms
- Microsoft Teams
- Office 365 Outlook
- OneDrive
- OneDrive for work or school (OneDrive for Business)
- OneNote (Business)
- RSS
- Word Online (Business)

According to later release notes, Microsoft Copilot Studio and Standard approvals were added, and OneDrive and RSS were removed. You can add the removed connectors, and other connectors, from the "Assets library" in the designer. It lists the connectors that are publicly available in Power Automate, not custom connectors that you built yourself.

Premium connectors require an attended RPA license (Power Automate Premium). With a free work or school account, you can use only standard connectors. Of the 11 above, Microsoft Dataverse and Word Online (Business) are premium.

A flow that uses connectors can run from the cloud only if it uses the Power Automate v2 schema. If the flow is shared, also embed all the connection references in the flow.

Before you pass a file, convert it with "Convert file to binary data". Save a file you receive with "Convert binary data to file".

### Dataverse

{% include plan-line.html plan="paid" text="This is a premium connector." %}

You can use 11 operations.

- Add a new row to selected environment
- Update a row in selected environment
- Delete a row from selected environment
- Get a row by ID from selected environment
- List rows from selected environment
- Relate rows in selected environment
- Unrelate rows in selected environment
- Upload a file or an image to selected environment
- Download a file or an image from selected environment
- Perform a bound action in selected environment
- Perform an unbound action in selected environment

### SharePoint

{% include plan-line.html plan="free" text="This is a standard connector. You need a work or school account." %}

The official page presents the following operations, using a folder download and a file upload as examples.

- Get folder metadata using path
- List folder
- Get file content using path
- Create file

### Office 365 Outlook

{% include plan-line.html plan="free" text="This is a standard connector. You need a work or school account." %}

The official page shows how to send attachments with "Send an email (V2)". Convert the files you want to attach to binary data first.

SharePoint and Office 365 Outlook have many other operations. The full lists are on the connector pages in Learn.

## Power Platform

{% include plan-line.html plan="unclear" text="You need access to Power Apps in the same environment. The official page doesn't state whether it needs Premium." %}

The screenshot shows the action's settings dialog just after you open the action in version 2612, in the Japanese version of the app. Select an image to enlarge it.

- **Run Power App**: Opens a Power Apps app from a desktop flow. The app can call the flow's subflows and receive the results, so you can build input screens however you like. The action ends when the app is closed. The app can call only local subflows, and their names must start with a letter and use only Latin characters (subflows with spaces or Japanese characters in their names don't appear on the app side). The PC that runs the flow needs the Microsoft Edge WebView2 Runtime. The action was introduced in 2605 and became generally available in 2608.
  {% include shot.html file="features/power-platform/01-run-power-app.webp" alt="Settings dialog of the Run Power App action, in Japanese" w="582" h="821" %}

## Custom actions

{% include plan-line.html plan="paid" %}

Custom actions let your company build and use its own actions that PAD doesn't include by default. You need version 2.32 or later and a premium license. For how to build and distribute them, see [the article on extending PAD]({{ '/en/features/pad-features-extend/' | relative_url }}).
