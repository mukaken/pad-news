---
layout: post
title: "Computer use in Copilot Studio is generally available: when to use it and when to use PAD, based on Microsoft's own guidance"
date: 2026-05-26 09:00:00 +0900
categories: [blog]
summary: "Computer-using agents, AI agents that work by looking at the screen, are now generally available. Microsoft recommends a combination: keep routine work in RPA, and leave screens that change often to AI."
sources:
  - title: "New and improved: Computer-using agents, a new workflows experience, and real-time voice experiences (Microsoft Copilot Blog, May 26, 2026)"
    url: "https://www.microsoft.com/en-us/copilot/blog/copilot-studio/new-and-improved-computer-using-agents-a-new-workflows-experience-and-real-time-voice-experiences/"
  - title: "Computer-using agents now deliver more secure UI automation at scale (Microsoft Copilot Blog, February 24, 2026)"
    url: "https://www.microsoft.com/en-us/microsoft-copilot/blog/copilot-studio/computer-using-agents-now-deliver-more-secure-ui-automation-at-scale/"
  - title: "Automate web and desktop apps with computer use (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/microsoft-copilot-studio/computer-use"
  - title: "Configure where computer use runs (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/microsoft-copilot-studio/configure-where-computer-use-runs"
---

*The date is the day the original post was published. This article was written on December 25, 2026.*

**Computer-using agents** in Copilot Studio are now generally available. With this feature, AI looks at the screen and operates websites and desktop apps that have no API. It isn't a PAD feature, but what it can do overlaps with PAD, so this article uses Microsoft's own explanations to sort out how the two relate.

## How Microsoft recommends dividing the work

The February post says that computer use extends your existing RPA rather than replacing it.

| Situation | What to use |
|---|---|
| The screen doesn't change, and the steps are fixed | Your existing RPA (PAD) |
| The screen changes often, or the layout shifts | Computer-using agents |
| The decisions get complex | Computer-using agents |

In the example given, the RPA stays as it is, and only the part where an input form tends to change is handed to an agent. The post explains that this reduces the work of fixing selectors every time a screen changes.

## What was added on the way to general availability

- **Choice of models**: You can choose from OpenAI and Anthropic models. To use Anthropic models, an administrator has to turn on access to external models for the environment. Some models, such as Claude Opus 4.6, are experimental.
- **Credentials**: You can store the credentials for sites and apps within Power Platform or in Azure Key Vault. Microsoft says they're never passed to the AI model.
- **Records**: You can look back at the steps taken and images of the screen. Audit logs can be sent to Microsoft Purview.
- **Where it runs**: Besides your own machines, you can use a managed pool of Cloud PCs (a Cloud PC pool). However, Cloud PC pools are still in preview as of December 25. To use your own machine, install PAD 2.61.132.25266 or later, and also the browser extension if you want to work with websites. Then register the machine in Power Automate and turn on "Enable for computer use" in the machine's settings.
- **Use in workflows**: The ability to include computer use in a multi-step workflow is in preview.

The February post was aimed at US-based Copilot Studio environments. In the current official documentation, we found no mention of the regions where it's available. If you plan to use it in an environment in Japan, first check whether you can select it there.

## The cost works differently from PAD

According to the official documentation (updated December 4), the cost is calculated **per step**, in Copilot Credits.

- Standard models: 5 credits per step
- Premium models: 15 credits per step

One step may include several clicks or entries. For routine work that repeats many times every day, it's a good idea to estimate the cost first.

## A similar feature is planned for PAD

The roadmap includes a plan to use computer use as an action in PAD. It differs from the Copilot Studio feature in the following ways.

| | Copilot Studio | PAD action (planned) |
|---|---|---|
| Status (December 25) | Generally available | Preview planned for January 2027 |
| Where you use it | Agents and workflows | Inside a desktop flow |
| Model | Choose from the models provided | Bring your own and connect to it |
| Cost | Copilot Credits | No additional license needed. You pay for model usage yourself |

For details on the PAD side, see [the AI features planned for preview in January 2027]({{ '/en/2026/12/25/pad-roadmap-ai-2027/' | relative_url }}).
