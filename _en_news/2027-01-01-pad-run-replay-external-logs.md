---
layout: post
title: "Replaying finished runs in the designer is due to start rolling out in January, along with links to external logs (roadmap)"
date: 2027-01-01 08:20:00 +0900
categories: [roadmap]
summary: "Two features are due to start rolling out in January 2027: one retraces a past run in the designer with its actions, variable values, and video, and the other takes you from the run history to your company's own logging system. This article also covers the log settings to check beforehand."
sources:
  - title: "582582 Replay desktop flow runs in the designer (roadmap, December 29, 2026)"
    url: "https://www.microsoft.com/en-us/microsoft-365/roadmap?id=582582"
  - title: "582583 Access desktop flow execution logs from external logging systems (roadmap, December 29, 2026)"
    url: "https://www.microsoft.com/en-us/microsoft-365/roadmap?id=582583"
  - title: "Desktop flow action logs configuration (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/configure-desktop-flow-logs"
---

Microsoft has added two features to its official roadmap that make it easier to investigate a run after it finishes. Both are planned to **start rolling out in January 2027**. The roadmap doesn't give a preview date. This is what we saw on January 1, 2027, and the timing can change.

## 1. Replay finished runs in the designer

Today, when an unattended run fails in the middle of the night, you often end up reading the logs in the portal, finding the same place in the designer, and opening the video separately. With this feature, you can see all of that on one screen.

- **Open it from the portal**: When you go from the run history to the designer, **the same version of the flow that ran at the time** opens in replay mode. Even if you've fixed the flow since then, you can investigate it as it was.
- **Go step by step**: As you follow the run, the actions in the designer are highlighted in step with the logs.
- **See the values**: You can check the inputs, outputs, and variable values at points along the way.
- **Video alongside**: If you kept video logs for an unattended run, you can also play back what happened on the screen.
- **View only**: It doesn't run the flow again, and it doesn't change any actions.

## 2. Go to external logs from the run history

This feature is for companies that collect logs in their own system.

1. An administrator registers the address of the external logs in the environment settings in the Power Platform admin center.
2. Power Automate shows a link for each desktop flow run.
3. When you open the link, it uses the environment and run IDs to take you directly to the logs for that run.

You set it up once per environment, and it applies to every run in that environment. The roadmap doesn't say which products it supports or how you send logs to them.

## Log settings to check beforehand

From here on, the information comes from the current official documentation. Replay is based on logs, so **you probably won't be able to retrace a run in detail if its logs weren't kept** (our inference). It helps to check the following settings before the rollout starts.

You'll find them in the Power Platform admin center under **Manage** > **Environments** > the environment you use > **Settings** > **Product** > **Features**.

### Whether to keep logs

| Setting | What it does |
|---|---|
| Enabled (default) | Always keeps logs. |
| On run failure | Keeps logs only for runs that had an error. For those runs, it keeps all of them, including the actions that succeeded. |
| Disabled | Doesn't keep action logs. |

### Where logs are stored

| | V1 (default) | V2 |
|---|---|---|
| Storage | Dataverse file capacity | Dataverse log capacity |
| Approximate limit | Up to 50,000 to 80,000 actions in a single run (the requirements page says up to 10,000, so the official pages don't agree) | At least 100,000 actions, and up to 10 million depending on the conditions |
| Automatic deletion of old logs | Not available | You can set how long to keep logs, in minutes |
| Runs it works with | All | Only runs started from a cloud flow |

There's also a "Both" setting that keeps logs in both places. Because it uses both file and log capacity, it's meant for debugging or testing. For V2 capacity, allow about 3 KB per action. That comes to about 29 MB for 10,000 actions.

### Level of detail (V2)

There are five levels, from most to least detailed: Full (default), Debug, Custom, Warning, and Error. You can also change the level for each flow, but only to one that's more detailed than the environment setting.

### Video logs

Video of unattended runs requires 2.66 or later, and you turn it on in the cloud flow action. [The article on running flows]({{ '/en/features/pad-features-run/' | relative_url }}) explains how.

## Points to watch

- **Variable values are visible.** For variables that hold passwords and the like, select "Mark as sensitive".
- **Who can see them** depends on permissions for the run records. This is the same for V1 and V2.

The other item added on the same day is [the MCP server for PAD]({{ '/en/2027/01/01/pad-mcp-server/' | relative_url }}). Other plans are in [the roadmap list]({{ '/en/2026/12/25/pad-roadmap/' | relative_url }}).
