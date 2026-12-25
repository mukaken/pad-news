---
layout: post
title: "PAD actions: Work queues, logging, and testing"
date: 2026-12-24 11:59:00 +0900
group: actions
categories: [features]
summary: "Covers 11 actions for processing waiting data in order with work queues, writing to run logs, and testing flows."
sources:
  - title: "Work queues actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/workqueues"
  - title: "Log message action (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/logging"
  - title: "Testing actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/testing"
  - title: "Power Automate for desktop 2610 release notes (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2610"
---

These groups help you run large volumes of work reliably.

The screenshots show each action's settings dialog just after you open the action in version 2612, in the Japanese version of the app. Select an image to enlarge it.

## Work queues

This is a premium feature. Create the work queue in the Power Automate portal first.

- **Process work queue items**: Takes items from the queue one at a time and repeats the actions in its block until no items are left. If you enter a FetchXML expression in "Filter rows", you can change the order and conditions for taking items. In that case, settings such as expiration dates are no longer applied automatically, so write the conditions you need yourself.
  {% include shot.html file="features/work-queues/01-process-work-queue-items.webp" alt="Settings dialog of the Process work queue items action, in Japanese" w="582" h="393" %}
- **Update work queue item**: Changes the status of an item after you handle it, for example to processed or error.
  {% include shot.html file="features/work-queues/02-update-work-queue-item.webp" alt="Settings dialog of the Update work queue item action, in Japanese" w="582" h="414" %}
- **Add work queue item**: Adds one item. You can also set a priority and an expiration.
  {% include shot.html file="features/work-queues/03-add-work-queue-item.webp" alt="Settings dialog of the Add work queue item action, in Japanese" w="582" h="776" %}
- **Add multiple work queue items**: Adds items in bulk from a data table. The data table must have the eight columns that the official page defines. The same page has code that creates this table, which you can paste into the designer.
  {% include shot.html file="features/work-queues/04-add-multiple-work-queue-items.webp" alt="Settings dialog of the Add multiple work queue items action, in Japanese" w="582" h="393" %}
- **Requeue item with delay**: Returns an item being processed to the queue and puts it on hold until the date and time you specify.
  {% include shot.html file="features/work-queues/05-requeue-item-with-delay.webp" alt="Settings dialog of the Requeue item with delay action, in Japanese" w="582" h="440" %}
- **Update work queue item processing notes**: Updates only the processing notes, without changing the status.
  {% include shot.html file="features/work-queues/06-update-work-queue-item-processing-notes.webp" alt="Settings dialog of the Update work queue item processing notes action, in Japanese" w="582" h="393" %}
- **Get work queue items by filter**: Gets a list of the items that match a FetchXML condition. In the FetchXML, you have to write not only the condition but also the columns to return and the sort order. By default, it gets up to 5,000 items.
  {% include shot.html file="features/work-queues/07-get-work-queue-items-by-filter.webp" alt="Settings dialog of the Get work queue items by filter action, in Japanese" w="582" h="434" %}

## Logging

In the Japanese version of the app, the group name is displayed as 「ログイン中」 (meaning "logging in"). The group has nothing to do with signing in; it's for recording logs.

- **Log message**: Leaves a message marked as info, warning, or error in the run details. Messages can be up to 128 characters long. This is a premium feature, and messages aren't sent when you run the flow from the designer.
  {% include shot.html file="features/logging/01-log-message.webp" alt="Settings dialog of the Log message action, in Japanese" w="620" h="362" %}

## Testing

Use these actions inside test cases. A premium license is required.

- **Test a desktop flow**: Runs a flow and returns its output variables.
  {% include shot.html file="features/testing/03-test-desktop-flow.webp" alt="Settings dialog of the Test a desktop flow action, in Japanese" w="582" h="393" %}
- **Test a subflow of a desktop flow**: Runs only one subflow in a flow. It was added in 2605, and global subflows are supported as of 2610. The official page for the action still says that only local subflows are supported, but the release notes are more recent.
  {% include shot.html file="features/testing/02-test-subflow-of-desktop-flow.webp" alt="Settings dialog of the Test a subflow of a desktop flow action, in Japanese" w="582" h="393" %}
- **Assert**: Checks with an expression whether the result is as expected. If it isn't, the action shows a message and fails the test.
  {% include shot.html file="features/testing/01-assert.webp" alt="Settings dialog of the Assert action, in Japanese" w="582" h="393" %}

For how work queues work, see [the article on work queues and monitoring]({{ '/en/features/pad-features-work-queue-monitor/' | relative_url }}). For how to create test cases, see [the article on debugging and testing]({{ '/en/features/pad-features-debug-test/' | relative_url }}).
