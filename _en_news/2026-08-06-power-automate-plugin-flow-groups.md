---
layout: post
title: "The official blog's July and August update: the Power Automate plugin for AI coding tools can run PAD flows too"
date: 2026-08-06 09:00:00 +0900
categories: [blog]
summary: "Microsoft introduced an official plugin that lets you work with Power Automate from GitHub Copilot CLI and Claude Code. You can list and run desktop flows with it, but you can't edit what's in them."
sources:
  - title: "What's new in Power Platform: July/August 2026 feature update (Microsoft Power Platform Blog, August 6, 2026)"
    url: "https://www.microsoft.com/en-us/power-platform/blog/2026/08/06/whats-new-in-power-platform-july-august-2026-feature-update/"
  - title: "Get started with the Power Automate plugin for GitHub Copilot CLI and Claude Code (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/power-automate-plugin-external-tools"
  - title: "Share Process license capacity with flow groups (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/flow-groups"
  - title: "Important changes (deprecations) coming in Power Platform (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/important-changes-coming"
---

*The date is the day the original post was published. This article was written on December 25, 2026.*

This update has two Power Automate topics, and both are mainly about cloud flows. The plugin, though, also has to do with desktop flows.

## The Power Automate plugin

When you add the plugin to GitHub Copilot CLI or Claude Code, you can work with Power Automate through a conversation in the terminal. You can ask it to create, edit, and run cloud flows, investigate failures, and more.

**What you can do with desktop flows is limited.** The official documentation says the following.

| Task | Supported? |
|---|---|
| List desktop flows | Yes |
| Run a desktop flow | Yes |
| Work with machine groups | Yes |
| Edit what's in a desktop flow | No |

For desktop flows, there's a command named `/manage-desktop-flows`.

To get started, you need the following.

- Node.js 18 or later
- Azure CLI, signed in with your work account
- GitHub Copilot CLI or Claude Code
- A Power Automate license that fits the flows and connectors you use

The plugin acts with the permissions of the account you signed in with. A newly created cloud flow is saved in a **stopped state**, so you check it before you turn it on. The documentation recommends trying the plugin first in a test environment with nonproduction data.

The 2612 files also contained components for creating and editing desktop flows from GitHub Copilot CLI. They didn't work when we tried them, and we haven't found an official announcement. For details, see [the article on 2612]({{ '/en/2026/12/24/pad-2612-release/' | relative_url }}).

### What happened next

On December 29, 2026, [an MCP server for PAD]({{ '/en/2027/01/01/pad-mcp-server/' | relative_url }}) that can also build what's inside a desktop flow was added to the roadmap. Its preview is planned for February 2027.

Copilot in the cloud flow designer and "Describe it to design it", which creates a flow from text, were **retired on November 30, 2026**. For people who want to keep building cloud flows from text, Microsoft's notice names this plugin as the option to move to. Flows you've already built aren't affected.

We found nothing in this notice that says the Copilot that creates flows from text inside PAD is ending. Separately, the Copilot that recorded your steps as you talked through them has already been retired ([the article on the recorder]({{ '/en/features/pad-features-recorder/' | relative_url }})).

## Flow groups

Flow groups let up to 25 cloud flows share the capacity of one Process license (250,000 actions a day). Each flow must be in a solution. Adding a parent flow doesn't add its child flows automatically. For a child flow to use the shared capacity too, you have to add it separately, and it counts toward the 25.

**Desktop flows aren't eligible.** In an organization with many cloud flows that call PAD, flow groups may help when you review licenses on the cloud side.

## New features in PAD itself

This post had no new features for PAD itself. For PAD updates from the same period, see the articles on [2607]({{ '/en/2026/07/16/pad-2607-release/' | relative_url }}) and [2608]({{ '/en/2026/08/19/pad-2608-release/' | relative_url }}).
