---
layout: post
title: "Power Platform Monitor alerts are generally available: spot trouble in desktop flows and work queues early"
date: 2026-04-08 09:00:00 +0900
categories: [blog]
summary: "Monitor alerts, which tell you when the health of your flows drops, are now generally available, and work queue alerts have been added in preview. This article sorts out the difference between the alerts that are on from the start and the ones you create yourself."
sources:
  - title: "Power Platform Monitor Alerts Are Now Generally Available (Microsoft Power Platform Blog, April 8, 2026)"
    url: "https://www.microsoft.com/en-us/power-platform/blog/power-apps/power-platform-monitor-alerts-are-now-generally-available/"
  - title: "New enhancements to work queues that will transform how your teams manage and monitor automated workflows (Microsoft Power Platform Blog, March 4, 2026)"
    url: "https://www.microsoft.com/en-us/power-platform/blog/power-automate/new-enhancements-to-work-queues-that-will-transform-how-your-teams-manage-and-monitor-automated-workflows/"
  - title: "Create alerts for your resources (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/admin/monitoring/alerts"
  - title: "Metrics and recommendations for Power Automate (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/admin/monitoring/monitor-power-automate"
---

*The date is the day the original post was published. This article was written on December 25, 2026.*

Alerts in Monitor, the monitoring feature of the Power Platform admin center, are now generally available. Along with apps, agents, and cloud flows, they also cover **desktop flows**. Alerts for **work queues**, introduced in a March post, have been added in preview.

## Two types of alerts

| | Predefined alerts (on from the start) | Alerts you create |
|---|---|---|
| Who creates them | Microsoft | A tenant or environment administrator |
| Condition for desktop flows | The success rate of flows that run 100 or more times a day falls below 90% | You choose the metric and the threshold |
| Environments | All environments | Managed environments only |
| Email | Not sent (shown in the admin center) | Sent if you choose email as the notification type |

The conditions in the table come from the official documentation, which was updated in November. You can't edit predefined alerts or turn them off yet.

**If you want to be notified by email, you need to create an alert yourself and choose email under "Notification type".** The documentation says you can add up to four recipients besides yourself.

## Metrics for desktop flows

The official documentation lists these two metrics for desktop flows.

- **Time in queue**: The time a flow waits before a machine is assigned to it. This isn't an average. It shows the minimum number of seconds that the slowest 10% of flows had to wait. When the time is long, the documentation recommends reviewing the number of machines and the priorities.
- **Run queue errors count**: The total number of errors that occurred before runs started.

Both metrics are about what happens before a flow starts, so they're mainly useful for seeing **whether you have enough machines** (our view). We couldn't tell from the documentation's metrics table whether you can create an email alert for desktop flows that is based on the success rate.

## Alerts for work queues

For work queues, an alert tells you when the number of items that missed their deadline (SLA) goes over the value you set. It's useful for work queues that have a deadline.

The March post also introduced a view in the automation center that shows several work queues together. Operators can see the overall state without opening the queues one by one.

## Alerts don't arrive right away

As a rule, alerts are checked **once a day**. They aren't designed to tell you the moment something stops, so for urgent flows it's safer to also keep a way of sending a notification yourself from the flow's error handling.

In November, a preview of alerts that are checked every hour began. However, these alerts cover cloud flows, apps, and agents, and **don't include desktop flows**.

## What was added later

In November, a trigger that runs when an alert fires was added in preview. You can use it to post to Teams, for example. You need a tenant administrator account to use it. In the alert itself, you also have to choose a notification type that includes the connector ("Connector" or "Email and connector"). The trigger doesn't work yet with predefined alerts or with the hourly alerts.

For a description of work queues and the monitoring screens themselves, see [the article on work queues and monitoring features]({{ '/en/features/pad-features-work-queue-monitor/' | relative_url }}).
