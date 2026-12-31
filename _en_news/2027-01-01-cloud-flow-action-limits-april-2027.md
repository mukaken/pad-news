---
layout: post
title: "Cloud flow limits become per user starting in April 2027: PAD actions don't count"
date: 2027-01-01 08:10:00 +0900
categories: [docs]
summary: "Starting in April 2027, the daily action limit for cloud flows changes in phases from per flow to per user. Actions inside desktop flows aren't counted, but you should check the cloud flows that call PAD."
sources:
  - title: "Requests limits and allocations (Microsoft Learn, updated November 11, 2026)"
    url: "https://learn.microsoft.com/en-us/power-platform/admin/api-request-limits-allocations"
  - title: "Power Automate licensing FAQ (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/faqs"
---

Cloud flows have a limit on how many actions they can run in 24 hours. Right now, during a "transition period", more generous limits apply **per flow**. This transition period ends **in phases starting in April 2027**. After it ends, the official limits apply **per user**.

## What it means for PAD

**Actions inside a desktop flow don't count toward this limit.** The official documentation says so clearly. Even if you loop tens of thousands of times in PAD, it has nothing to do with this limit.

What counts is the cloud flow side. The action that calls a desktop flow counts in the same way as any other action in the cloud flow.

Watch out for setups like these.

- A loop in a cloud flow calls a desktop flow for one item at a time
- One person owns a large number of cloud flows
- You have many scheduled flows that run at short intervals

## How the limits change

| License | Now (transition period) | After the transition period |
|---|---|---|
| Power Automate Premium | 200,000 per flow | 40,000 per person |
| Free, or included with Microsoft 365 | 10,000 per flow | 6,000 per person |

All of the numbers are per 24 hours. There's no fixed reset time. The count covers the previous 24 hours. The April change applies to flows that run under a user's license. According to Microsoft, flows with a Process license assigned keep using their assigned capacity (the official limit is 250,000 per license).

In the official example, a person with Premium who owns three flows that each run 15,000 actions a day reaches a total of 45,000, which is over 40,000. That isn't a problem now, because each flow is counted separately, but the flows might slow down after your organization is switched over.

Today's transition period limits have a rule too: a flow that stays over the limit for 14 days is turned off. Microsoft doesn't clearly say whether the same number of days applies after the switch.

## Whose limit is used

- **Automated flows and scheduled flows**: The limit of the flow's **owner**
- **Flows run by hand**: The limit of the **person** who ran the flow
- Flows that use the same limit of the same person are **added together, even across different environments**.
- **Flows run from Power Apps** count under the Power Apps license. Even if you have Power Automate Premium, the limit is 6,000 without Power Apps Premium.

## What you can do now

1. In the Power Platform admin center, go to **Licensing** > **Power Automate** > **Usage**, and look for the flows with the highest usage.
2. On the flow's **Analytics** page, check the number of actions per day.
3. For flows with a high count, rethink how they're built. If a cloud flow calls a desktop flow for one item at a time, you can pass the whole list at once and move the loop into the desktop flow, which reduces the number of actions that count (our view). There's a [2 MB limit]({{ '/en/features/pad-features-run/' | relative_url }}) on the size of the input you can pass.
4. If a flow still doesn't have enough capacity, assign a Process license to it. The flow must be in a solution. You can also use [flow groups]({{ '/en/2026/08/06/power-automate-plugin-flow-groups/' | relative_url }}), which let up to 25 flows share the capacity.

## What we don't know yet

The change is applied in phases, so the timing differs by organization. Microsoft doesn't say when your organization will be switched over. According to Microsoft, the licenses you need don't change.
