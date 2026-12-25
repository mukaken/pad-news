---
layout: post
title: "The results of 2026 release wave 1 (April to September): how many of the 19 PAD items shipped?"
date: 2026-12-25 11:05:00 +0900
categories: [roadmap]
summary: "We compared plans and results for the 19 desktop flow items in 2026 release wave 1, the last half-year plan that Microsoft published. As of December 25, there were three we couldn't confirm as available."
sources:
  - title: "What's new and planned for Power Automate, 2026 release wave 1 (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/previous-versions/power-platform/release-plan/2026wave1/power-automate/planned-features"
  - title: "Change history for 2026 release wave 1 (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/release-plan/2026wave1/change-history"
  - title: "MC1472191 Power Automate - Create and manage custom dashboard tiles (a site that republishes Message Center posts)"
    url: "https://mc.merill.net/message/MC1472191"
  - title: "2026 release wave 1 plans for Microsoft Dynamics 365, Microsoft Power Platform, and Copilot Studio offerings (official blog, March 18, 2026)"
    url: "https://www.microsoft.com/en-us/dynamics-365/blog/business-leader/2026/03/18/2026-release-wave-1-plans-for-microsoft-dynamics-365-microsoft-power-platform-and-copilot-studio-offerings/"
  - title: "Enable UI Access to automate elevated applications (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/enable-ui-access"
---

Microsoft used to publish a plan for new features every half year. The last of these is "2026 release wave 1", which covers April to September 2026. We looked at whether the 19 desktop flow items came out as planned.

The plan's page was last updated on **September 1, 2026**, and since October it has been an archived page that is no longer updated. For what happened after that, we used the release articles on this site and the new roadmap (checked on December 25).

## Features we could confirm as available (16)

| Feature (name in the plan) | Date on the plan's page | Stage | Related article |
|---|---|---|---|
| Enable version control for desktop flows | May 13, 2026 | Generally available | [2604]({{ '/en/2026/04/14/pad-2604-release/' | relative_url }}) |
| Compare flow versions | May 13, 2026 | Generally available | [2605]({{ '/en/2026/05/13/pad-2605-release/' | relative_url }}) |
| Test subflows with test suite | May 13, 2026 | Generally available | [2605]({{ '/en/2026/05/13/pad-2605-release/' | relative_url }}) |
| Automate administrator-level desktop applications in unattended runs | May 18, 2026 | Generally available | None |
| Debug flows using variable default values | June 23, 2026 | Generally available | [2606]({{ '/en/2026/06/23/pad-2606-release/' | relative_url }}) |
| Encrypt and decrypt data with PGP | July 16, 2026 | Generally available | [2607]({{ '/en/2026/07/16/pad-2607-release/' | relative_url }}) |
| Configure notifications for desktop flow checker in admin portal | July 16, 2026 | Generally available | [2607]({{ '/en/2026/07/16/pad-2607-release/' | relative_url }}) |
| Measure time and cost savings for desktop flows | July 16, 2026 | Generally available | None |
| Export work queue items to CSV | July 31, 2026 | Generally available | None |
| Capture video logs in unattended runs | April 30, 2026 | Preview | [2603]({{ '/en/2026/04/01/pad-2603-release/' | relative_url }}) |
| Connect to local AI models from desktop flows | June 30, 2026 | Preview | [2606]({{ '/en/2026/06/23/pad-2606-release/' | relative_url }}) |
| Run Python scripts using current Python versions in desktop flows | July 31, 2026 | Preview | [2607]({{ '/en/2026/07/16/pad-2607-release/' | relative_url }}) |
| Automate PowerPoint presentations in desktop flows | July 31, 2026 | Preview | [2607]({{ '/en/2026/07/16/pad-2607-release/' | relative_url }}) |
| Build better forms with integrated Power Apps | Preview May 29, 2026; general availability planned for September | Generally available | [2608]({{ '/en/2026/08/19/pad-2608-release/' | relative_url }}) |
| Visualize desktop flows with flow chart view | Preview planned for August | Preview | [2607]({{ '/en/2026/07/16/pad-2607-release/' | relative_url }}) |
| Schedule desktop flows directly | Preview planned for August | Preview | [October and November update]({{ '/en/2026/11/10/power-platform-october-november-2026-update/' | relative_url }}) |

The dates are the ones recorded on the plan's page, and some are slightly different from the day the new version of PAD came out. Version control, for example, was already described as generally available in the April release notes for 2604.

**Automating administrator-level applications** works by giving only the UI automation component a permission called "UI access". You can operate an app that was opened with administrator rights without running PAD itself as an administrator. The name in the plan says "unattended runs", but the official documentation says it works in attended runs too. It's off by default, so you turn it on in the registry of a machine that has PAD 2.68 or later.

## Features we couldn't confirm as available (3)

As of September 1, these three weren't marked as shipped, and they aren't on the roadmap as of December 25 either. One of them was announced as postponed. For the other two, we couldn't confirm whether they shipped, were delayed, or were dropped.

- **Reference previous prompts in Copilot for Power Automate desktop**: General availability was planned for May 2026. The preview began in June 2025.
- **Create and manage custom dashboard tiles**: Preview was planned for September 2026. In a Message Center notice of September 22 (MC1472191, checked on a site that republishes the posts), it was postponed, with no new date given.
- **View machine and flow utilization in dashboards**: General availability was planned for September 2026.

## Features removed from the plan

The change history also lists two removals related to desktop flows.

- **View unattended run video logs in portal** (removed August 17): The entry says it was moved to the next release wave. We don't see it on the current roadmap.
- **Capture a VM image on a hosted machine to use as a template** (removed June 2): The entry says it was deprioritized and won't be delivered.

## How much did the timing move?

In the change history, the planned month changed for eight items: the flowchart view, scheduled triggers, Python, PowerPoint, the two dashboard items, the Power Apps integration, and subflow testing. That's about 40% of the 19.

It seems best to treat the months on the roadmap as a guide. If you put them into your company's plans, leave a little room.

## Where to look from now on

This is the last of the half-year plans. Since September 2026, they've been replaced by a roadmap that's updated continuously. For details, see [the article on the roadmap change]({{ '/en/2026/08/25/release-waves-to-always-on-roadmap/' | relative_url }}), and for the current plans, see [the roadmap list]({{ '/en/2026/12/25/pad-roadmap/' | relative_url }}).
