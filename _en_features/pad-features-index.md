---
layout: post
title: "PAD feature guide: every feature and all 463 actions"
date: 2026-12-24 11:25:00 +0900
group: index
categories: [features]
summary: "An entry point to every article on the features of Power Automate for desktop and the 463 actions in the 56 groups of the official list."
sources:
  - title: "Actions reference (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference"
  - title: "Introduction to desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction"
---

This guide covers everything you can do with Power Automate for desktop (PAD), following the lists in the official documentation. Start with whatever you want to know about. The content was put together in December 2026.

## Browse by feature

- [Overview, differences by account, and system requirements]({{ '/en/features/pad-features-overview/' | relative_url }})
- [Installation, updates, and browser extensions]({{ '/en/features/pad-features-install/' | relative_url }})
- [Console]({{ '/en/features/pad-features-console/' | relative_url }})
- [Flow designer]({{ '/en/features/pad-features-designer/' | relative_url }})
- [Recorder, and app, web, and virtual desktop automation]({{ '/en/features/pad-features-recorder/' | relative_url }})
- [UI elements, selectors, and images]({{ '/en/features/pad-features-ui-elements/' | relative_url }})
- [Variables, data types, expressions, and Power Fx]({{ '/en/features/pad-features-variables/' | relative_url }})
- [Error handling, debugging, and testing]({{ '/en/features/pad-features-debug-test/' | relative_url }})
- [Copilot and AI features]({{ '/en/features/pad-features-copilot/' | relative_url }})
- [Ways to run a flow]({{ '/en/features/pad-features-run/' | relative_url }})
- [Machines, hosted RPA, credentials, and connections]({{ '/en/features/pad-features-machines/' | relative_url }})
- [Work queues and run monitoring]({{ '/en/features/pad-features-work-queue-monitor/' | relative_url }})
- [Custom actions and extensions]({{ '/en/features/pad-features-extend/' | relative_url }})
- [Admin settings, data loss prevention, and ALM]({{ '/en/features/pad-features-admin/' | relative_url }})

## Browse by action

The official list of actions has 56 groups, including those that appear only in the table of contents on the left, and 463 actions in total. Similar groups are combined in one article.

| Article | Groups | Actions |
|---|---|---|
| [Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }}) | Variables (36) | 36 |
| [Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }}) | Conditionals (6), Loops (5), Flow control (14), Run flow (1) | 26 |
| [System, workstation, and Windows services]({{ '/en/features/pad-actions-system/' | relative_url }}) | System (8), Workstation (13), Windows services (6) | 27 |
| [Scripting, CMD session, and terminal emulation]({{ '/en/features/pad-actions-scripting/' | relative_url }}) | Scripting (6), CMD session (5), Terminal emulation (8) | 19 |
| [Files, folders, and compression]({{ '/en/features/pad-actions-file-folder/' | relative_url }}) | File (16), Folder (10), Compression (2) | 28 |
| [UI automation and triggers]({{ '/en/features/pad-actions-ui-automation/' | relative_url }}) | UI automation (33), Triggers (1) | 34 |
| [Browser automation and HTTP]({{ '/en/features/pad-actions-browser-http/' | relative_url }}) | Browser automation (23), HTTP (3) | 26 |
| [Excel (41 actions)]({{ '/en/features/pad-actions-excel/' | relative_url }}) | Excel (41) | 41 |
| [Word, PowerPoint, Access, and databases]({{ '/en/features/pad-actions-word-access-database/' | relative_url }}) | Word (8), Access (5), Database (3) | 16 |
| [Email (IMAP/SMTP, Outlook, and Exchange Server)]({{ '/en/features/pad-actions-mail/' | relative_url }}) | Email (3), Outlook (7), Exchange Server (4) | 14 |
| [Message boxes, mouse and keyboard, and clipboard]({{ '/en/features/pad-actions-dialog-mouse-clipboard/' | relative_url }}) | Message boxes (7), Mouse and keyboard (13), Clipboard (3) | 23 |
| [Text and date time]({{ '/en/features/pad-actions-text-datetime/' | relative_url }}) | Text (19), Date time (3) | 22 |
| [PDF and OCR]({{ '/en/features/pad-actions-pdf-ocr/' | relative_url }}) | PDF (5), OCR (3) | 8 |
| [Cryptography, credentials, and environment variables]({{ '/en/features/pad-actions-security-environment/' | relative_url }}) | Cryptography (8), PGP Cryptography (2), CyberArk (1), Power Automate secret variables (1), Power Automate environment (4) | 16 |
| [XML and FTP]({{ '/en/features/pad-actions-xml-ftp/' | relative_url }}) | XML (10), FTP (15) | 25 |
| [Active Directory, AWS, and Azure]({{ '/en/features/pad-actions-ad-aws-azure/' | relative_url }}) | Active Directory (15), AWS (15), Azure (20) | 50 |
| [AI Builder, local LLM, and cognitive services]({{ '/en/features/pad-actions-ai/' | relative_url }}) | AI Builder (7), Google Cognitive (9), IBM Cognitive (5), Microsoft Cognitive (8), Cognitive (overview) | 29 |
| [SAP automation]({{ '/en/features/pad-actions-sap/' | relative_url }}) | SAP automation (11) | 11 |
| [Work queues, logging, and testing]({{ '/en/features/pad-actions-workqueue-log-test/' | relative_url }}) | Work queues (7), Logging (1), Testing (3) | 11 |
| [Cloud connectors, Power Apps, and custom actions]({{ '/en/features/pad-actions-cloud-custom/' | relative_url }}) | Cloud connectors, SharePoint, Office 365 Outlook, Power Platform (1), Custom actions | 1 |

Of the 56 groups, the counts leave out "Cognitive actions overview", which is only a guide and has no actions; cloud connectors, SharePoint, and Office 365 Outlook, where the available operations differ by connector; and custom actions, which you build yourself.

## Actions not yet in the official list

There are 17 actions that were announced in the release notes but don't appear in the official list of actions yet. The related articles introduce them with a note that they aren't in the official reference yet.

- [Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }}): Filter list, Evaluate Power Fx expression
- [UI automation and triggers]({{ '/en/features/pad-actions-ui-automation/' | relative_url }}): Get UI control, If virtual desktop available, Wait for virtual desktop
- [Browser automation and HTTP]({{ '/en/features/pad-actions-browser-http/' | relative_url }}): Get web control
- [Word, PowerPoint, Access, and databases]({{ '/en/features/pad-actions-word-access-database/' | relative_url }}): Launch PowerPoint, Attach to running PowerPoint, Add slide to PowerPoint, Delete slide from PowerPoint, Copy and paste slide in PowerPoint, Move PowerPoint slide, Read from PowerPoint, Write to PowerPoint, Save PowerPoint, Close PowerPoint
- [AI Builder, local LLM, and cognitive services]({{ '/en/features/pad-actions-ai/' | relative_url }}): Invoke Local LLM

## How names are written

- The Japanese version of this site shows action names as they appear in the Japanese version of the app (2612).
- This English version uses the English names in the official documentation.
- For some actions, no Japanese display name could be confirmed. The Japanese version also gives only the English name for these.
- The Japanese pages on Learn are machine translated, so their names can differ from what the app shows.

## Browse by task

There's also a [collection of links]({{ '/en/features/pad-howto-links/' | relative_url }}) to the official how-to articles, sorted by purpose.

## Related recipes

- [All PAD recipes]({{ '/en/recipes/' | relative_url }})

## Related errors

- [PAD error guide: all articles]({{ '/en/errors/' | relative_url }})
