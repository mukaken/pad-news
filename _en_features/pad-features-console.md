---
layout: post
title: "PAD features: Console"
date: 2026-12-24 11:28:00 +0900
group: functions
categories: [features]
summary: "What you can do in the console: list, run, and share flows, and use tags, templates, version control, and more."
sources:
  - title: "Power Automate console (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/console"
  - title: "Create desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-flow"
  - title: "Create and manage desktop flow templates (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-desktop-flow-templates"
  - title: "Tags in desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/tags"
  - title: "Manage desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/manage"
  - title: "Version control in Power Automate for desktop (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/version-control"
  - title: "Run-only user role (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-only-user-role"
  - title: "Share/export a desktop flow (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/share-export-desktop-flows"
  - title: "Power Automate for desktop 2508 release notes (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2508"
---

The console is the first screen you see when you open PAD. You use it to find flows, run them, and change settings.

## What's on the screen

The screenshots come from version 2612 in the Japanese version of the app. Names, such as flow names and environment names, are hidden in gray. Select an image to enlarge it.

{% include shot.html file="features/screens/console-home.webp" alt="The Home page of the console" w="1512" h="762" max="1000" %}

Use Home, Flows, Templates, Tests, and Examples on the left to switch pages.

{% include shot.html file="features/screens/console-my-flows.webp" alt="The Flows page of the console, with the list of your flows, the filter, and the search box" w="1512" h="762" max="1000" %}

- **Home**: The first screen. It shows getting-started guides.
- **My flows**: The list of flows you created. It's under Flows.
- **Shared with me**: The list of flows other people have shared with you. It's also under Flows.
- **Examples**: Sample flows. You can copy one and use it as your own flow.
- **Tests**: The list of test cases.
- **Templates**: The list of flow templates, divided into your own and those shared with you.
- **Environment switcher**: Selects the environment to use. If you have more than one organization, you can switch organizations too.
- **Search and filters**: Finds flows by name or tag. Starting with 2508, you can also filter by modified date and status.

## Create a flow

Select "New flow" on the Home page, or "New" at the upper left and then "Flow", and give the flow a name. At this point you can also choose whether to enable Power Fx. You can also copy an example or create a flow from a template.

{% include shot.html file="features/screens/console-new-menu.webp" alt="The New menu: flow, flow from a template, template, and test case" w="300" h="155" max="300" %}

The examples are divided into categories such as Excel and web.

{% include shot.html file="features/screens/console-examples.webp" alt="The Examples page, with eight categories of sample flows such as Excel automation and web automation" w="1512" h="762" max="1000" %}

- **Templates**: Added in 2610. You can turn a flow with standardized error handling and logging into a template and use it again and again. A flow created from a template is an independent copy, so it doesn't change if you edit the template later. You need a work or school account, and you can only use templates that have been published.

## Run a flow

Select the run button in the flow's row. If the flow has input variables, a screen appears where you enter their values. The status column shows whether the flow is running. For other ways to run a flow, see [the article on running flows]({{ '/en/features/pad-features-run/' | relative_url }}).

## Flow properties

- **Name and description**: You can also have Copilot write the description.
- **Keyboard shortcut**: Sets the keys that run the flow.
- **Tags**: Labels for categorizing flows. You can filter by more than one tag. You can't rename a tag later.
- **On error**: Sets what happens when the flow fails. There's also a setting that saves a screenshot in the logs.
- **Flow timeout**: Stops the flow when it runs longer than the time you set. It's off by default.
- **Details**: Shows the owner, creation date, ID, and run URL.
- **Dependencies**: Lists the connections, environment variables, credentials, child flows, and work queues that the flow uses. Added in 2612.

Tags, the timeout, and descriptions written by Copilot are available only with a work or school account. Tags, the timeout, and the setting that saves a screenshot in the logs apply only to flows stored in the new storage format (v2 schema).

## Settings

Open them from "Settings" at the upper right. They're divided into three tabs: general, updates, and data collection.

{% include shot.html file="features/screens/console-settings.webp" alt="The general tab of the settings: appearance, monitoring/notifications, hotkeys, and confirmation for external runs" w="267" h="737" max="267" %}

- **Appearance**: Choose light, dark, or match the system.
- **Monitoring/Notifications**: Choose Windows notifications, a dedicated monitoring window, or none.
- **Hotkeys**: Set the keys that pause and resume a flow, and the keys that stop it.
- **Confirmation for external runs**: Choose whether to show a confirmation dialog when a flow is run from a URL or shortcut.
- **Data collection**: Choose whether to send diagnostic data to Microsoft. Only admins can change this.
- **Updates**: Check for updates.

## Sharing

{% include plan-line.html plan="paid" %}

You need an organization premium account to share flows.

- **User**: Can run the flow locally and use it in a cloud flow. They can't edit, delete, or share the original flow, but they can use "Save as" to make a copy and work on that copy.
- **Co-owner**: Can also edit, share, and delete the flow.

Starting with 2611, you can grant, change, and revoke access to a flow inside the console. There's also a role called "Desktop Flows Machine User" that only allows running flows, so you can separate the people who build flows from the people who use them. However, users who also have another role, such as Environment Maker, might still be able to build flows.

## Version control

{% include plan-line.html plan="unclear" text="The official page doesn't state whether it needs a paid plan." %}

You can keep drafts and published versions separately. The published version is the one that runs from the console or the cloud, so select "Publish" in the designer to put your changes into effect. You can view an earlier version, restore it, or compare two versions side by side.

- You need 2.62 or later and an environment that stores flows in the format called the v2 schema. The feature reaches environments gradually, and admins can check for it in the environment settings in the Power Platform admin center.
- Old versions are deleted after 12 months. The last published version is kept.
- According to the official documentation, you can't turn the feature off once it reaches your environment. On the other hand, the 2606 release notes say that an organization-level opt-out was added.

## Related errors

- [Power Automate won't start, or shows a communication error]({{ '/en/errors/app-communication-error/' | relative_url }})
- [Failed to start the flow]({{ '/en/errors/flow-not-start/' | relative_url }})
- [Can't save or create a flow, or the flow isn't listed]({{ '/en/errors/save-create-error/' | relative_url }})
