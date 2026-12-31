---
layout: start
title: "PAD for beginners 1: What it can do, and which PC and account you need"
short: "What it can do, and which PC and account you need"
date: 2027-01-01 08:00:00 +0900
step: 1
categories: [start]
summary: "Before you start, check what Power Automate for desktop can do, how far you can go for free, and whether your PC and account will work."
sources:
  - title: "Get started with Power Automate in Windows 11 (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/getting-started-windows-11"
  - title: "Prerequisites and limitations (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/requirements"
  - title: "Get started with a Microsoft account (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/getting-started-msa"
  - title: "Get started with a work or school account (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/getting-started-freeorg"
---

Power Automate for desktop (PAD) is a Windows app that does the things you usually do on your PC by hand. You line up the steps once, and one button runs them from start to finish. You don't need any programming experience.

## Three words to learn first

- **Flow**: The steps, in order. Like a recipe, it runs one step at a time from the top.
- **Action**: One step in a flow. There are more than 400 ready-made ones, such as "Launch Excel" and "Display message".
- **Variable**: A named box that stores a value so that the flow can use it later. You use your first one in part 4.

## What it can do

- Open Excel, and read from it or write to it
- Find, copy, and rename files and folders
- Fill in web pages and extract tables from them
- Select buttons and enter text in the apps you already use
- Work with PDFs and email

## Good and bad first tasks

Your first flow goes better if you pick a good task for it. This table is this site's own view.

| | Examples |
|---|---|
| **Good** | You do it the same way every week, you could write the steps on paper, and a mistake is easy to fix |
| **Not so good** | It takes a judgment call every time, the screens or steps often change, or it can't be undone, like sending or paying |

## How far you can go for free

You can use PAD at no extra cost with a personal Microsoft account or with a work or school account. You can build flows and run them on your own PC. This guide stays within what's free. Part 6 also needs Excel on your PC.

You need a paid plan (organization premium) to do these things:

- Run a flow from a cloud flow, for example on a schedule
- Share flows with other people
- Run flows on a PC that nobody is signed in to (this needs another license as well)

## Which PC you need

- **OS**: Windows 10 or Windows 11. The Home edition works too. There's no app for Mac.
- **Performance**: At least 2 GB of memory; 4 GB or more is recommended. An ordinary office PC is enough.
- **Processor**: ARM PCs aren't supported. In Windows, go to "Settings" > "System" > "About". If "System type" mentions ARM, you can't use PAD on that PC.
- **Internet**: You need a connection.

## Which account to start with

| Account | Where flows are stored | Best for |
|---|---|---|
| Personal Microsoft account | Your OneDrive | Trying PAD on your own PC |
| Work or school account | Your organization's environment (Dataverse) | Work tasks on a company PC |

A work or school account needs some preparation on the organization's side: a database in the default environment. Before you install PAD on a company PC or work with company data, check your company's rules.

## Learn more

- [Overview, differences by account, and system requirements]({{ '/en/features/pad-features-overview/' | relative_url }}): License types and a comparison of features
