---
layout: post
title: "New features for running and reusing PAD flows: direct triggers, libraries, remote monitoring, and a built-in vault (roadmap)"
date: 2026-12-25 11:10:00 +0900
categories: [roadmap]
summary: "This article introduces nine features planned to start rolling out in March 2027, including direct triggers that start flows without a cloud flow in between, libraries for sharing subflows, and remote monitoring of unattended runs."
sources:
  - title: "Microsoft Copilot Roadmap (Microsoft 365 roadmap)"
    url: "https://www.microsoft.com/en-us/microsoft-365/roadmap"
  - title: "Set a run owner on a desktop flow connection (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/set-runowner-desktopflowconnection"
---

Besides AI, the official roadmap has a number of features for people who run PAD as a team. The nine introduced here are all planned to **start rolling out in March 2027**. This is what we saw on December 25, 2026, and the timing is Microsoft's plan, so it can change.

Each official description is only a few lines long, and the detailed requirements and licensing aren't given yet. Some feature names here are shortened from the roadmap titles.

## Changes to how flows run

- **[Direct triggers](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=579975)** (preview January 2027): When a supported event occurs, a desktop flow can start without a cloud flow in between. The roadmap doesn't say yet which events are supported. This follows [scheduled triggers]({{ '/en/2026/11/10/power-platform-october-november-2026-update/' | relative_url }}), which run flows at set times.
- **[Bring your own connection in cloud-triggered runs](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=579907)** (no preview listed): When you run a shared flow that includes connector operations, attended or unattended, you no longer have to embed the connection references in the flow.
- **[Remote monitoring and control of unattended runs](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=579909)** (preview January 2027): From Power Automate, you can watch the screen of a flow that's running unattended and, if needed, operate it on the spot. You can look into why a flow stopped without accessing the machine directly.

As for connections, the official documentation was updated on December 9, and [its explanation has already changed]({{ '/en/2026/12/25/pad-learn-updates/' | relative_url }}): if the connection has an explicit run owner, you can also use connection references that aren't embedded. It doesn't say whether this is the same change as the roadmap item.

## Making flows easier to build and protect

- **[Libraries](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=579910)** (preview January 2027): You can publish processing you use often as reusable subflows, and use them from multiple flows.
- **[Auto-recovery](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=580473)** (no preview listed): After an unexpected failure, it's easier to get back edits you hadn't saved. This item was added only recently, on December 23.

Libraries have a different role from the templates added in [2610]({{ '/en/2026/10/15/pad-2610-release/' | relative_url }}). A flow created from a template is an independent copy, so it doesn't change when you edit the original. How an edit to a library's subflow reaches the flows that use it is something we'd like to check once the feature is out.

## Credentials

- **[Built-in Power Automate credential vault](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=579908)**: You can manage the credentials that desktop flows use within Power Automate, without setting up an external service. You can also keep using the integrations with Azure Key Vault and CyberArk. The preview is listed as "January 2026", which looks like a typo (speculation).
- **[Integration with Delinea Secret Server](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=579974)** (no preview listed): You can use credentials managed in Delinea to sign in to machines and to retrieve credentials within a flow.

## Moving from preview to general availability

- **[Self-healing](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=579906)**: When an element can't be found, AI creates an alternative selector and the flow continues. In the current preview, you turn it on for each action. At general availability, Microsoft plans to add a flow-level setting that only logs the selector that would work, without applying the fix.
- **[AI-assisted UI automation repair](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=577869)**: During debugging, this feature checks the selectors one by one. For any that no longer match, it proposes a replacement after you capture the element again. The preview began in [2607]({{ '/en/2026/07/16/pad-2607-release/' | relative_url }}).

## What you can prepare now

This is our own view.

- Count the **cloud flows that only call a desktop flow**, separating the ones that run at set times from the ones that run on events. This shows you how many could probably be replaced by scheduled triggers and direct triggers.
- List the **subflows you've copied again and again**. They're candidates for a library.
- Make a table of **where your credentials are kept**. It will be easier to decide whether to move them to the built-in vault.

You don't need to rebuild your production flows now, because preview features aren't meant for production use.

The other items are in [the roadmap list]({{ '/en/2026/12/25/pad-roadmap/' | relative_url }}).
