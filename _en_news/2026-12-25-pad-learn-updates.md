---
layout: post
title: "Updates to the PAD documentation on Microsoft Learn (October to December 2026)"
date: 2026-12-25 10:30:00 +0900
categories: [docs]
summary: "Between October 1 and December 25, 36 pages of the official PAD documentation were updated. This article shows the 15 pages where we could confirm a change in content, with the before and after side by side."
sources:
  - title: "Introduction to desktop flows (Microsoft Learn, Japanese version)"
    url: "https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/introduction"
  - title: "Introduction to desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction"
---

We looked at about 230 pages of the PAD (desktop flows) documentation on Microsoft Learn. Between October 1 and December 25, 2026, the English versions of **36 pages** were updated, and we could confirm a change in content on **15 pages** of those.

| What we found | Pages |
|---|---|
| The content had changed | 15 |
| Only wording and similar touch-ups | 10 |
| The earlier text wasn't available, so we can't tell what changed | 11 |

These three are especially worth a look.

- **Running from the cloud**: If the connection has an explicit run owner, you can now also use connection references that aren't embedded.
- **Self-healing**: The AI model has changed, and administrators no longer need to turn on Anthropic.
- **Registry settings for administrators**: Descriptions were added for three settings: running with administrator rights, where logs are saved, and Developer tools.

"After" is a short restatement of the official page, and "Impact on your work" includes our own views.

## Six pages with the biggest impact

### [Share desktop flows that contain connector actions](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/share-desktop-flows-that-contain-connector-actions)

Updated: December 9 ([Japanese version](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/how-to/share-desktop-flows-that-contain-connector-actions): December 9)

| Item | Details |
|---|---|
| <span style="white-space:nowrap">Before</span> | In the January 2026 version, for a co-owner to run a flow from the cloud, **all** the connection references that the flow uses had to be embedded in the flow. |
| <span style="white-space:nowrap">After</span> | The page now says that if a run owner (such as a service principal) is explicitly set on the connection, connection references that aren't embedded can also be used. The condition is that the run owner has access to each of the connections that aren't embedded. The page also adds a limitation: importing a solution can remove the embedding. |
| <span style="white-space:nowrap">Impact on<br>your work</span> | If your team moves flows to a production environment through pipelines, check whether you need a step where the owner of the connections embeds them again after the import. The embedding stays only when a person who owns all the connections does the import manually. |

### [Set a run owner on a desktop flow connection](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/set-runowner-desktopflowconnection)

Updated: December 9 ([Japanese version](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/how-to/set-runowner-desktopflowconnection): December 22)

| Item | Details |
|---|---|
| <span style="white-space:nowrap">Before</span> | The October 2025 version said that a connection with an explicit run owner couldn't be used to run desktop flows with cloud connections that aren't embedded. |
| <span style="white-space:nowrap">After</span> | This limitation is gone. Instead, you need to share the connections that aren't embedded with the run owner. |
| <span style="white-space:nowrap">Impact on<br>your work</span> | If you embedded all your connections to get around this limitation, you can now rethink your setup. Two things haven't changed: only certificate-based authentication is supported, and the service principal must be in the same tenant. |

### [Self-healing (preview)](https://learn.microsoft.com/en-us/power-automate/desktop-flows/self-healing)

Updated: November 23 ([Japanese version](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/self-healing): December 3)

| Item | Details |
|---|---|
| <span style="white-space:nowrap">Before</span> | In the October 29 version, the feature used two AI models, GPT-4.1 mini and Claude Sonnet 4.5, and an administrator had to turn on Anthropic models. The information passed to the AI included an image of the entire desktop. |
| <span style="white-space:nowrap">After</span> | The model changed to GPT-6 Luna, and the step to turn on Anthropic is gone. The page says that an image of the parent window that contains the target element is passed to the AI instead of an image of the entire desktop. As before, an image of the element itself and the title of the parent window are passed too. You can also now see the selector used for the repair in the action logs in the portal. |
| <span style="white-space:nowrap">Impact on<br>your work</span> | If you have setup instructions, or internal documents that explain what information is passed to the AI, these are the places to correct. Because the model has changed, it's safer to test your important flows again to see whether the right element is selected. Two things are the same as before: you need version 2.66 or later and an organization premium account, and the feature is in preview. Administrators still have some settings to turn on. In environments outside the United States, such as Japan, "Move data across regions" must be on, and Copilot in Power Automate must be on too. |

### [Repair flow automation errors (to be deprecated)](https://learn.microsoft.com/en-us/power-automate/desktop-flows/repair-at-runtime)

Updated: November 23 ([Japanese version](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/repair-at-runtime): December 3)

| Item | Details |
|---|---|
| <span style="white-space:nowrap">Before</span> | The page was marked "preview". |
| <span style="white-space:nowrap">After</span> | The label is now "to be deprecated", and the page says that the feature will be replaced by self-healing, described above. |
| <span style="white-space:nowrap">Impact on<br>your work</span> | If you're about to start using one of them, self-healing looks like the better one to try. No end date is given. The title of the Japanese version says "deprecated", but the English version says "to be deprecated". |

### [Governance in Power Automate for desktop](https://learn.microsoft.com/en-us/power-automate/desktop-flows/governance)

Updated: November 23 ([Japanese version](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/governance): December 10)

| Item | Details |
|---|---|
| <span style="white-space:nowrap">Before</span> | The July 2026 version had no description of the following three registry settings. |
| <span style="white-space:nowrap">After</span> | The page now describes `LaunchAgentAsAdmin` (runs flows started from the cloud with administrator rights), `ExecutionLogsPath` (changes where action run logs are saved), and `DisableDevTools` (hides Developer tools). |
| <span style="white-space:nowrap">Impact on<br>your work</span> | You can set up the administrator features introduced in [2609]({{ '/en/2026/09/17/pad-2609-release/' | relative_url }}) and [2610]({{ '/en/2026/10/15/pad-2610-release/' | relative_url }}) with the official documentation at hand. `LaunchAgentAsAdmin` gives administrator rights to the whole run mechanism, not just to the actions that need them, so it's safer to limit the machines you use it on. |

### [Hosted machine group](https://learn.microsoft.com/en-us/power-automate/desktop-flows/hosted-machine-groups)

Updated: December 4 ([Japanese version](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/hosted-machine-groups): December 22)

| Item | Details |
|---|---|
| <span style="white-space:nowrap">Before</span> | The August Japanese version had no note on the difference between the Azure "Reader" role and the permission to create a network connection. |
| <span style="white-space:nowrap">After</span> | The page now says that the Reader role determines only whether you can find and select a virtual network. Whether you can create a network connection is determined by the **Create** permission on the Flow Machine Network table in Dataverse. |
| <span style="white-space:nowrap">Impact on<br>your work</span> | If you want to limit who can create network connections, removing the Reader role isn't enough. By default, the Environment Maker role includes this Create permission. Check the Dataverse security roles as well. |

## Nine other pages that changed

### [Install Power Automate](https://learn.microsoft.com/en-us/power-automate/desktop-flows/install)

Updated: November 25 ([Japanese version](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/install): December 10)

| Item | Details |
|---|---|
| <span style="white-space:nowrap">Before</span> | The August version said relatively little about how to choose between the MSI version and the Microsoft Store version. |
| <span style="white-space:nowrap">After</span> | The page now starts with how to choose: the Store version if you don't have administrator rights, and the MSI version if you need the machine runtime. For MSI versions earlier than 2.54, the update procedure has changed: you get the installer in a browser from "Download" in the notification, and run it yourself. |
| <span style="white-space:nowrap">Impact on<br>your work</span> | It's now easier to add the reason for distributing one version or the other to your internal setup instructions. On machines that still have an old MSI version, updating requires administrator rights. |

### [Manage machines](https://learn.microsoft.com/en-us/power-automate/desktop-flows/manage-machines)

Updated: November 25 ([Japanese version](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/manage-machines): December 10)

| Item | Details |
|---|---|
| <span style="white-space:nowrap">Before</span> | The October 29 version didn't clearly say when you need to register a machine. |
| <span style="white-space:nowrap">After</span> | The page now says that you don't need to register a machine just to install PAD and try it out, but you do need to when you run flows from the cloud. It also says that the Store version doesn't include the machine runtime. |
| <span style="white-space:nowrap">Impact on<br>your work</span> | When someone tells you "my machine doesn't appear in the list", it's probably quickest to check first whether they have the Store version. Even with the Store version, someone with administrator rights can add just the machine runtime from the MSI installer. This is a more detailed explanation, not a change in the feature. |

### [Power Automate console](https://learn.microsoft.com/en-us/power-automate/desktop-flows/console)

Updated: November 23 ([Japanese version](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/console): December 3)

| Item | Details |
|---|---|
| <span style="white-space:nowrap">Before</span> | In the August version, tags were marked "preview". |
| <span style="white-space:nowrap">After</span> | The "preview" label on tags is gone, and the page now says that you can check for a new version on the "Updates" tab in the settings. |
| <span style="white-space:nowrap">Impact on<br>your work</span> | Tags became generally available in [2509]({{ '/en/2025/09/22/pad-2509-release/' | relative_url }}) in September 2025, and the documentation has now caught up. If you haven't been using them because they were in preview, there's no need to wait any longer. They work with a work or school account and with flows that use the v2 schema. |

### [Manage desktop flows](https://learn.microsoft.com/en-us/power-automate/desktop-flows/manage)

Updated: November 23 ([Japanese version](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/manage): December 3)

| Item | Details |
|---|---|
| <span style="white-space:nowrap">Before</span> | Earlier versions had no procedure for sharing a flow from the PAD console. |
| <span style="white-space:nowrap">After</span> | The page now has a procedure for opening "Share" from the list of flows in the console. |
| <span style="white-space:nowrap">Impact on<br>your work</span> | This is the official procedure for the sharing dialog introduced in [2611]({{ '/en/2026/11/10/pad-2611-release/' | relative_url }}). You can share a flow without opening the portal. |

### [Database actions](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/database)

Updated: November 23 ([Japanese version](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/actions-reference/database): December 2)

| Item | Details |
|---|---|
| <span style="white-space:nowrap">Before</span> | The July 2025 version had no option for choosing the type of connection. |
| <span style="white-space:nowrap">After</span> | "Connection type" was added to "Open SQL connection" and "Execute SQL statement". You can choose from OLE DB/ODBC (the default), Microsoft SQL Server, and Oracle. An exception named "Native database provider unavailable" was also added. |
| <span style="white-space:nowrap">Impact on<br>your work</span> | The default is OLE DB/ODBC. Oracle is available from [2609]({{ '/en/2026/09/17/pad-2609-release/' | relative_url }}), and SQL Server from [2611]({{ '/en/2026/11/10/pad-2611-release/' | relative_url }}). For Oracle, you have to provide the Oracle client library yourself. If you connect directly, it's safer to include the new exception in your error handling too. |

### [Mouse and keyboard actions](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/mouseandkeyboard)

Updated: November 23 ([Japanese version](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/actions-reference/mouseandkeyboard): December 2)

| Item | Details |
|---|---|
| <span style="white-space:nowrap">Before</span> | The Japanese version we saw in October had no description of the action that switches the keyboard layout. |
| <span style="white-space:nowrap">After</span> | A description of "Set keyboard identifier" was added. Besides selecting a layout from the list, you can specify one with a decimal number or a variable. |
| <span style="white-space:nowrap">Impact on<br>your work</span> | You can try it when symbols come out wrong in an environment that mixes Japanese and English keyboards. |

### [AI Builder actions (preview)](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/aibuilder)

Updated: November 23 ([Japanese version](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/actions-reference/aibuilder): December 2)

| Item | Details |
|---|---|
| <span style="white-space:nowrap">Before</span> | Earlier versions didn't have the following three actions. |
| <span style="white-space:nowrap">After</span> | Descriptions of "Extract standard entities", "Process documents", and "Recognize text in image or document" were added. All of them are in preview. |
| <span style="white-space:nowrap">Impact on<br>your work</span> | This tells us the action names that weren't in the [2611]({{ '/en/2026/11/10/pad-2611-release/' | relative_url }}) release notes. For the two actions that take an image or a document, you need to convert it to a format called base64 first. |

### [Power Automate environment actions](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/powerautomateenvironment)

Updated: November 23 ([Japanese version](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/actions-reference/powerautomateenvironment): December 2)

| Item | Details |
|---|---|
| <span style="white-space:nowrap">Before</span> | The February 2026 version had only one action, which retrieves a single environment variable. |
| <span style="white-space:nowrap">After</span> | The page now has four actions, with the addition of "Get environment metadata", which gets information about the environment; "Get flow metadata", which gets the flow name, the run ID, and so on; and an action that retrieves environment variables in bulk. |
| <span style="white-space:nowrap">Impact on<br>your work</span> | If you include the run ID in logs or emails, it's easier to find a run that failed. The run ID is available from [2611]({{ '/en/2026/11/10/pad-2611-release/' | relative_url }}) on. In the Japanese version, the action that retrieves one variable and the action that retrieves several have the same heading, so tell them apart by their English names (Retrieve environment variable and Retrieve environment variables). |

### [Install Power Automate browser extensions](https://learn.microsoft.com/en-us/power-automate/desktop-flows/install-browser-extensions)

Updated: October 29 ([Japanese version](https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/install-browser-extensions): December 2)

| Item | Details |
|---|---|
| <span style="white-space:nowrap">Before</span> | The August 2025 version had no links for downloading the extension files directly. |
| <span style="white-space:nowrap">After</span> | Direct links to the latest extension files for Edge, Chrome, and Firefox were added. |
| <span style="white-space:nowrap">Impact on<br>your work</span> | This makes it easier to prepare the files when you install the extension on company PCs that can't open the store. With PAD 2.27 or later, the extension files are also in the `BrowserExtensions` folder where PAD is installed. |

## Ten pages with only touch-ups

These were mainly changes to wording and links, and we found no changes to features or procedures.

- Action references: Scripting, Variables, Excel, Outlook, Flow control, Web automation
- Feature descriptions: Hosted machines, using Copilot to analyze run activity, premium features, recording with Copilot

## What we couldn't confirm

- **Changes on 11 pages**: The earlier text wasn't available. The pages are: running flows from URLs and shortcuts, user mapping, the flowchart-style designer (preview), variable data types, RPA for Dynamics 365 Customer Service, the Power Platform actions, the Power Fx actions, and four pages about capacity.
- **The exact dates of the changes**: The update date is the day the page was last updated. Each change was made sometime between the date of the older version we compared and the update date.
- **Actual behavior**: These results come from comparing documents. We didn't run PAD to check them.

The Japanese versions include machine translation, and in some places the meaning differs from the English version. For example, on the page about sharing, the English text for connections that aren't embedded is translated as 「埋め込み接続」 ("embedded connections"). Where there was a difference, this article follows the English version.
