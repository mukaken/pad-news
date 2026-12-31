---
layout: post
title: "Free developer environments will be deleted in phases starting January 15, 2027: check yours first if you keep PAD flows there"
date: 2027-01-01 08:30:00 +0900
categories: [docs]
summary: "Unmanaged developer environments, such as those created through the Power Apps Developer Plan, will be deleted in phases starting January 15. This article covers how to check whether you keep desktop flows in one and how to save them."
sources:
  - title: "Important changes (deprecations) coming in Power Platform (Microsoft Learn, updated December 14, 2026)"
    url: "https://learn.microsoft.com/en-us/power-platform/important-changes-coming"
  - title: "Licensing requirements for managed environments (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/admin/managed-environment-licensing"
---

Microsoft is retiring **unmanaged developer environments**. This includes the environments that are created when you sign up for the free Power Apps Developer Plan. Deletion starts on **January 15, 2027**.

The official text says "apps, flows, agents, and data" and doesn't mention desktop flows by name. However, desktop flows that you create with a work or school account are stored in the environment's Dataverse, so it's safest to assume that **if the environment goes, your desktop flows go with it** (our view).

## Schedule

| Phase | Start date | What happens |
|---|---|---|
| Creation ends | November 15, 2026 | You can no longer create an unmanaged developer environment by any route. Signing up for the Developer Plan no longer creates an environment. |
| Suspended status appears | December 15, 2026 | The admin center shows the environment as "Suspended". This is only a warning. Flows still run, and you can still edit them. |
| Deletion | January 15, 2027 | The environment is deleted. A tenant admin can recover it for 28 days. |
| Permanent deletion | 28 days after deletion | The environment can no longer be recovered. |

The dates are when each phase **starts**. Each phase rolls out region by region over a few weeks, so the exact day when environments in Japan will be deleted isn't given. The safest approach is to finish everything by January 15.

## Which environments are affected

- **Affected**: Environments whose type is "Developer" and that aren't managed environments
- **Not affected**: Developer environments that have been made managed environments, and production, sandbox, trial, and default environments

## Check your own environment

Admins can list the affected environments with these steps.

1. Open the [Power Platform admin center](https://admin.powerplatform.microsoft.com).
2. Go to **Manage** > **Environments**.
3. Filter the list to environments where **Type** is "Developer" and **Managed** is "No".
4. Use the **Last activity** column to find the environments that are still in use.

If you can't open the admin center, look at the upper right of the PAD console for the name of the environment where you keep your flows, and ask your admin what type it is.

Tenant admins and the environment's system administrators get an email seven days before the deletion and another when the environment is deleted. **No email is sent before the environment is permanently deleted.**

## How to keep your flows

| Method | When it fits | Note |
|---|---|---|
| Convert it to a managed environment | You want to keep using the environment | The people who use it need a paid license, such as Power Automate Premium. The Developer Plan doesn't include one. |
| Move your solutions to another environment | You have somewhere else to put them, such as a sandbox | Add your flows to a solution, and then export it. **The data in your tables isn't included in the solution.** Export any data you want to keep separately. |
| Move to a trial environment | You only need to try things out for a while | It has an expiration date. You need to export again before it ends. |

You can still convert or move an environment that's shown as suspended. From now on, each person can create only one new managed developer environment.

### When you move desktop flows

This section is our own view. We haven't tested it by actually moving flows.

- **First, look for flows that aren't in a solution.** You can export only what you've added to a solution.
- **Machine registrations, connections, credentials, and the contents of work queues** may need to be re-created or checked in the new environment.
- **If you call the desktop flow from a cloud flow**, add the calling cloud flow to the same solution, and you'll have less to reconnect.
- After the move, run the flows once in the new environment before you delete the original one.

## If your environment has already been deleted

Within 28 days, a tenant admin can recover it in the admin center. If you only recover it, it's still subject to deletion. **After you recover it, convert it to a managed environment.** Cloud flows in a solution are turned off after the recovery, so turn them back on and check their connections.

## If you used the environment for learning

Some of Microsoft's official training materials still include steps for creating an environment through the Developer Plan (confirmed on a page updated on December 31, 2026). Microsoft says that since November 15, signing up doesn't create an environment. If you just want to practice on your own, you can start with [what PAD lets you do for free]({{ '/en/features/pad-features-overview/' | relative_url }}). For training materials, see [the article on free official training]({{ '/en/2027/01/01/pad-free-training/' | relative_url }}).
