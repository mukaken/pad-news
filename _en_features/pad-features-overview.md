---
layout: post
title: "PAD features: Overview, differences by account, and system requirements"
date: 2026-12-24 11:26:00 +0900
group: functions
categories: [features]
summary: "An overview of what PAD can do, how the free version and Premium differ, the licenses you need, and the PC requirements."
sources:
  - title: "Introduction to desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction"
  - title: "Get started with Power Automate in Windows 11 (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/getting-started-windows-11"
  - title: "Prerequisites and limitations (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/requirements"
  - title: "Premium RPA features (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/premium-features"
  - title: "Power Automate for desktop architecture (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/pad-architecture"
  - title: "Get started with a Microsoft account (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/getting-started-msa"
  - title: "Get started with a work or school account (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/getting-started-freeorg"
  - title: "Get started with an organization premium account (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/getting-started-org"
  - title: "Create a Microsoft Dataverse database (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-database"
  - title: "End of AI Builder credits (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/ai-builder/endofaibcredits"
  - title: "Desktop flow action logs configuration (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/configure-desktop-flow-logs"
---

Power Automate for desktop (PAD) is an app that automates work on Windows. It's preinstalled on Windows 11. You build operations on web pages, desktop apps, Excel, files, email, and more into a "desktop flow" that you can run again and again.

## The main features

- **Console**: The first screen, where you see your flows, run them, and change settings.
- **Flow designer**: The screen where you arrange actions to build a flow.
- **Actions**: The building blocks of what a flow does. The official list has 56 groups and 463 actions.
- **Recorder**: Records what you do and turns it into actions.
- **UI elements and images**: Information that identifies what a flow works on.
- **Variables and expressions**: Hold data for calculations and processing.
- **Error handling, debugging, and testing**: Features that help you build flows that don't stop unexpectedly.
- **Cloud integration**: Running from cloud flows, scheduling, monitoring, and sharing. Most of these need Premium.

## What changes by account

You can use the app with these three types of accounts.

| | Microsoft account | Work or school account | Organization premium account |
|---|---|---|---|
| Where flows are stored | OneDrive (personal) | Dataverse of the default environment | Dataverse of each environment |
| Standard actions and runs | Yes | Yes | Yes |
| Recorder | Yes | Yes | Yes |
| Error handling | Yes | Yes | Yes |
| Running from cloud flows and scheduling | No | No | Yes |
| Sharing flows | No | No | Yes |
| Centralized management of run records | No | No | Yes |
| AI Builder, premium connectors, unattended runs (separate license) | No | No | Yes |

To use the app with a work or school account, you need a Dataverse database in the default environment. If you use the app for free, the database is created automatically the first time you sign in after installation.

## Premium features

These are the premium RPA features in the official list.

- Automatic and scheduled runs from cloud flows
- Premium connectors and custom connectors
- AI Builder
- Process mining
- Custom actions
- UI elements collections
- Sharing and co-editing flows
- Using multiple environments
- Centralized flow management and detailed run logs
- Run monitoring
- Management and prioritization of the run queue
- Management of machines and machine groups, and hosted RPA
- Usage analytics
- Microsoft support
- Work queues
- Credentials

## Licenses

- **Power Automate Premium**: Lets you use the premium features, except unattended runs and hosted RPA.
- **Power Automate Process**: Required for "unattended runs", which run with nobody present.
- **AI Builder**: Uses up credits according to how much you use it. You used to be able to buy dedicated credits as an add-on, and Premium also included some, but this ended on November 1, 2026. You can use the credits you already have until the end of your contract term. After that, you need Copilot credits.
- **Pay-as-you-go**: Uses your Azure subscription, and you pay only for what you use. It is turned on per environment, and most of the premium features are available within that environment.
- **Trial**: Available for 90 days.

Prices can change, so check Microsoft's pricing page.

## How to read the marks on articles
{: #plan-marks}

Feature articles and recipes have a mark that shows which Power Automate plan you need to use the feature. The articles themselves are all free to read.

- {% include plan-chip.html plan="free" %}: The free version of PAD is enough. You can build flows and run them on your own PC with a personal Microsoft account or a free work or school account. If only one of them works, the article says so.
- {% include plan-chip.html plan="mixed" %}: Some parts work with the free version and some need Premium. The start of the article and the lines under the headings say which.
- {% include plan-chip.html plan="paid" %}: You need Power Automate Premium. You can also try it with the 90-day trial. In a pay-as-you-go environment, you can use many of these features and pay for what you use instead. When you need something else, such as a Process license for unattended runs, a Hosted Process license for hosted RPA, or credits for AI Builder, the article says so.
- {% include plan-chip.html plan="unclear" %}: We checked the official pages, but they don't state the terms. This mark appears only under headings.

"Also needs" lists what you need besides PAD. Even when the mark says "Free version OK", products such as Excel and Outlook aren't included. We checked the marks against Microsoft's official pages on {{ site.data.plans.checked | date: "%B %-d, %Y" }}. Terms can change, so check the sources in each article before you use a feature at work.

## System requirements

- **OS**: Windows 10 and 11 (Home, Pro, Enterprise), and Windows Server 2016, 2019, 2022, and 2025. ARM processors aren't supported.
- **Windows Home limitations**: You can build flows and run them locally, but you can't run them from the cloud.
- **Minimum hardware**: CPU of 1 GHz or faster with 2 or more cores (4 or more cores for unattended runs), 2 GB of memory, 1 GB of free storage
- **Recommended hardware**: CPU of 1.6 GHz or faster, 4 GB of memory, 2 GB of free storage

## Limitations to know about

- Up to 10,000 actions are logged in a single run. Actions beyond that still run, but they aren't logged (for runs started from a cloud flow, you can keep many more if an admin switches the logs to the newer V2 format).
- An older version might not be able to open a flow that was built in a newer version.
- Using a desktop flow as a tool in Microsoft Copilot Studio isn't supported.

## How it works

When a flow runs from the cloud, a Windows service on the PC called "UIFlowService" receives the instructions from the cloud. The PC initiates the connection to Azure Relay, so you don't need to open any inbound ports. The on-premises data gateway that was used in the past is no longer supported.
