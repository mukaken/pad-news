---
layout: post
title: "PAD features: Work queues and run monitoring"
date: 2026-12-24 11:37:00 +0900
group: functions
categories: [features]
summary: "How work queues process data in order, and the screens where you check the status of runs, failures, and the queue of waiting runs."
sources:
  - title: "Work queues overview (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/work-queues"
  - title: "Manage work queues (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/work-queues-manage"
  - title: "Bulk-import work queue data (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/work-queues-bulk-import"
  - title: "Process work queues (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/work-queues-process"
  - title: "Trigger work queues processing (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/work-queues-trigger"
  - title: "Known limitations for work queues (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/work-queues-known-limitations"
  - title: "Desktop flow activity (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/desktop-flow-activity"
  - title: "Monitor desktop flow runs (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/monitor-desktop-flow-runs"
  - title: "Monitor run details (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/monitor-run-details"
  - title: "Monitor desktop flow queues (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/monitor-desktop-flow-queues"
  - title: "Desktop flow action logs configuration (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/configure-desktop-flow-logs"
  - title: "Delete desktop flow run history data (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/delete-desktop-flow-run-history"
---

You use both of these features in the Power Automate portal.

## Work queues

A work queue stores the data you want to process as individual "items", and you work through them in order. When you process 100 invoices, for example, add all 100 as items, and if the work stops partway, you can continue with the rest. You can split the work among several robots, or have a person check items.

- **Priority and expiration**: Urgent items are processed first.
- **Status**: Each item has a status, such as queued, processing, on hold, processed, or exception.
- **Automatic retry**: If the error is on the system side, the item can be retried automatically.
- **Unique key**: Prevents the same data from being added twice.
- **Input validation**: Can reject data that doesn't match a JSON or XSD schema.
- **SLA**: Finds items that won't be done within the time you set.

### Ways to add data

- Desktop flow actions
- Cloud flows
- Import from Excel or CSV
- Manual entry in the Power Automate portal
- Power Platform dataflows

### What starts the processing

Choose from manual, automated (event-based), scheduled, instant, and UI-based triggers.

### Limits

- For a single queue, up to 5 parallel dequeue operations (taking items out) are recommended.
- Work queues aren't suited to processing many items per second.

The actions are in the [list of work queue actions]({{ '/en/features/pad-actions-workqueue-log-test/' | relative_url }}).

## Run monitoring

- **Desktop flow activity**: Shows recent runs, errors, machines, and running flows in charts. A Power BI template is also available.
- **Desktop flow runs**: A list of runs. You can see the status, the time, and the cloud flow that called the run.
- **Run details**: Shows whether each action succeeded and how long it took, and the values passed to and returned from the flow.
- **Run queue**: You can see the order of waiting runs, and do things such as change the priority, move a run to the top, or cancel it together with the cloud flow that called it.

## Log formats

- **V1**: The original format, and the default.
- **V2**: A format suited to large volumes of logs. It's said to keep up to about 10 million actions in a single run, and you can also set how long logs are kept. You can also watch a run in progress in near real time. It's available only for runs started from a cloud flow.

For each environment, administrators can choose to keep logs, keep them only when a run fails, or not keep them.
