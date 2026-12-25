---
layout: post
title: "Twice-yearly release plans give way to an always-on roadmap: how to look up what's planned for PAD has changed"
date: 2026-08-25 09:00:00 +0900
categories: [blog, roadmap]
summary: "Since September 2026, plans for new Power Platform features have been published continuously on the same roadmap as Microsoft 365. This article also shows how to follow only the PAD items."
sources:
  - title: "One always-on roadmap: Dynamics 365, Power Platform, and Dataverse join the AI at Work roadmap (Microsoft Dynamics 365 Blog, August 25, 2026)"
    url: "https://www.microsoft.com/en-us/dynamics-365/blog/business-leader/2026/08/25/one-always-on-roadmap-dynamics-365-power-platform-and-dataverse-join-the-ai-at-work-roadmap/"
  - title: "Microsoft Copilot Roadmap (Microsoft 365 roadmap)"
    url: "https://www.microsoft.com/en-us/microsoft-365/roadmap"
---

*The date is the day the original post was published. This article was written on December 25, 2026.*

Microsoft announced that it's bringing the plans for new features in Power Platform, Dynamics 365, and Dataverse into the same roadmap as Microsoft 365. The "release wave" plans, published twice a year, end with 2026 release wave 1.

## What changed

| | Until now | From September 2026 |
|---|---|---|
| When plans are published | Twice a year, all at once | Item by item, as soon as each plan is decided |
| Where | Release plans on Microsoft Learn, and Release Planner | The Microsoft 365 roadmap |
| Status shown | Preview and general availability dates | In development, Rolling out, Launched |

- Microsoft said that **Release Planner** would be retired by November 15, 2026. Saved views don't carry over.
- **The release plans on Learn** stay as a historical record, but no new plans are added.
- Items with a preview or general availability date of June 1, 2026 or later are the ones that move to the new roadmap.

The post also says that this doesn't change how products are built or released. New versions of PAD have kept coming out almost every month through December, as before.

The blog calls it the "AI at Work roadmap", but when we opened the page on December 25, its title was "Microsoft Copilot Roadmap". Even though the title says Copilot, this is where the PAD items are.

## How to follow the PAD items

1. Open the [roadmap](https://www.microsoft.com/en-us/microsoft-365/roadmap), and select **Power Automate** under **Products**.
2. Select **Desktop** under **Platform** to narrow the list down mostly to PAD items.
3. To keep following it, subscribe to the RSS feed, or export the list to CSV and compare it with your previous export.

There are two things to watch out for.

- **"Desktop" alone misses some items**: Scheduled triggers and AI-assisted UI automation repair are classified under "Web". Typing "desktop flows" in the search box doesn't find items whose description lacks those words. The reliable way is to set only Products to "Power Automate" and look through all the items. As of December 25, there are about 30.
- **An item can be "Launched" while its documentation still says preview**: Scheduled triggers are an example (as of December 25). Check the actual stage on the Learn page as well.

There's also an MCP server for looking up the roadmap from AI tools (the Release Communications MCP Server).

## How this site covers it

We made [a roadmap list]({{ '/en/2026/12/25/pad-roadmap/' | relative_url }}) that brings the PAD items together. To see what became of the last release plan, see [the results of 2026 release wave 1]({{ '/en/2026/12/25/pad-2026-wave-1-results/' | relative_url }}).
