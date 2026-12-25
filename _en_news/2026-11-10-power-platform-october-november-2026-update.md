---
layout: post
title: "The official blog's October and November update: three PAD features (templates, scheduled triggers, and flowchart mode)"
date: 2026-11-10 10:00:00 +0900
categories: [blog]
summary: "This article covers the three new PAD features introduced in the October/November Power Platform update post. For scheduled triggers, which run flows on time without a cloud flow, we also added the requirements and cautions from the official documentation."
sources:
  - title: "What's new in Power Platform: October/November 2026 feature update (Microsoft Power Platform Blog, November 10, 2026)"
    url: "https://www.microsoft.com/en-us/power-platform/blog/power-apps/whats-new-in-power-platform-october-2026-feature-update/"
  - title: "Schedule desktop flows with Scheduled triggers (preview) (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/schedule-desktop-flows"
  - title: "Create and manage desktop flow templates (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-desktop-flow-templates"
  - title: "Use flowchart mode in Power Automate for desktop (preview) (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/flowchart-flow-designer"
  - title: "581784 Export Monitor metrics via API or PAC CLI (roadmap)"
    url: "https://www.microsoft.com/en-us/microsoft-365/roadmap?id=581784"
---

*The date is the day the original post was published. This article was written on December 25, 2026.*

Of the monthly update posts in 2026, this one had the most about PAD. All three items in the Power Automate section were desktop flow features.

| Feature | Stage | In a few words |
|---|---|---|
| Flow templates | Not marked as preview | Create flows from a set pattern |
| Scheduled triggers | Public preview | Run flows on time without a cloud flow |
| Flowchart mode | Public preview | Build flows as a diagram |

## Scheduled triggers

Until now, to run a desktop flow at a set time, you had to create a cloud flow that called it. With scheduled triggers, you set the time and the recurrence directly in the automation center in the portal. You can repeat by the minute, hour, day, week, or month, and you can also see a list of upcoming runs. To create one, go to "Automation center" and select "Scheduled triggers (Preview)" under "Manage". Unless you turn on "Enable" when you create it, the trigger is saved as disabled and doesn't run.

To use them, you need the following.

- A work or school account
- A **published** desktop flow that you own or co-own
- A machine or machine group registered in the same environment, and a connection reference for it
- The license required for attended or unattended runs

There are four cautions worth knowing beforehand.

- **Missed runs don't happen later**: Runs that were due while the service was down, or while the trigger was turned off, aren't run afterward.
- **If you choose days of the week, create the schedule seven days ahead**: Unless you create a weekly schedule at least seven days before the first day you want it to run, the first run might be skipped.
- **You choose the time zone yourself**: To run a flow on Japan time, select the time zone for Japan.
- **Turn triggers off before you restore an environment**: Schedules aren't synchronized automatically after a restore, so the documentation tells you to turn all of them off first.

The feature is rolling out gradually, so it might not appear in your environment yet. The roadmap says it launched in October, but the official documentation **still says preview as of December 25**. For work that can't be allowed to stop, it's safer to keep the runs from a cloud flow in place.

## Flow templates

You can turn a set pattern, such as error handling, logging, or reporting, into a template and create new flows from it. You can either start from a blank template or save an existing flow as a template.

- **You need to publish them**: Only published templates appear in the template picker.
- **The flows you create are independent copies**: If you edit the template later, flows you've already created don't change.
- **You can't run them as they are**: You can't run a template directly from the console or from a cloud flow.
- **You can share them**: In the Power Automate portal, you share a template with someone either as a co-owner or as a user with read-only access.

In PAD, templates were added in [2610]({{ '/en/2026/10/15/pad-2610-release/' | relative_url }}).

## Flowchart mode

This editing view shows actions as boxes in a diagram and the flow of execution as lines. Choose it when you create a new flow, or switch an existing flow from the "View" menu. During debugging, the path that was taken and the success or failure of each action appear on the diagram.

- Before you switch, you need to clear any errors in the flow.
- Sequence mode (the conventional view) and flowchart mode are two ways of looking at the same flow, so an edit in one also shows up in the other.
- Dragging a box changes only where it appears. To change the order of execution, use "Reorder".

It has been in PAD as a preview since [2607]({{ '/en/2026/07/16/pad-2607-release/' | relative_url }}). [The article on the flow designer]({{ '/en/features/pad-features-designer/' | relative_url }}) also explains how to use it.

## Related updates for administrators

The same post also introduced two new features of Power Platform monitoring (Monitor), both in preview. As of December, only tenant administrators can use them.

- **You can choose where alerts go**: A trigger that runs when an alert fires has been added, so you can post to Teams or create a work item in Azure DevOps, for example.
- **You can export monitoring data**: You can keep the data in your own storage for longer than the 30 days it stays in Monitor. According to the roadmap, desktop flows are covered too.

For the basics of alerts, see [the April article on Monitor alerts]({{ '/en/2026/04/08/monitor-alerts-desktop-flows-work-queues/' | relative_url }}).
