---
layout: post
title: "Microsoft's free official training for PAD: five courses, and what happened to the certification"
date: 2027-01-01 08:05:00 +0900
categories: [tips]
summary: "Microsoft Learn has free training that takes you through PAD step by step. This article covers what's in the five courses, how long they take, and how to choose. PL-500, the certification dedicated to PAD, ended in June 2026."
sources:
  - title: "Get started with Power Automate desktop app (Microsoft Learn training)"
    url: "https://learn.microsoft.com/en-us/training/paths/pad-get-started/"
  - title: "Microsoft Learn frequently asked questions (FAQs) (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/training/support/faq"
  - title: "Exam and assessment lab retirement (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams"
  - title: "Study guide for Exam PL-900: Microsoft Power Platform Fundamentals (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/pl-900"
---

Training on Microsoft Learn is **free, and you can read it without signing in**. If you sign in, it keeps a record of your progress. There are five courses that cover only PAD, about 13 hours in total.

We checked the times and the number of modules in the official catalog on January 1, 2027.

## The five courses

| Order | Course | What you learn | Time |
|---|---|---|---|
| 1 | [Get started with Power Automate desktop app](https://learn.microsoft.com/en-us/training/paths/pad-get-started/) | The console and the designer, and the basics of variables, conditionals, and loops | 67 minutes (2 modules) |
| 2 | [Work with Power Automate desktop app](https://learn.microsoft.com/en-us/training/paths/pad-work/) | Variables, loops, conditionals, recording your steps (the recorder), and error handling | 220 minutes (6) |
| 3 | [Implement advanced logic in Power Automate for desktop](https://learn.microsoft.com/en-us/training/paths/pad-implement-advanced-logic/) | Messages, text manipulation, mouse and keyboard, and system actions | 107 minutes (5) |
| 4 | [Work with different technologies in Power Automate desktop app](https://learn.microsoft.com/en-us/training/paths/pad-work-different-technologies/) | Files, the web, app windows, Excel, and email | 257 minutes (6) |
| 5 | [Build expertise with Power Automate desktop app](https://learn.microsoft.com/en-us/training/paths/pad-build-expertise/) | Working with cloud flows, databases, Active Directory, scripts, and OCR | 153 minutes (5) |

Courses 3 and 4 have one module in common. Courses 2 and 3 also overlap by one module.

## How to choose by goal

- **You're completely new to PAD**: All of course 1. In about an hour, you get as far as building and running a flow.
- **You want to cut down on Excel work**: Course 1, then the [Excel module](https://learn.microsoft.com/en-us/training/modules/pad-excel-automation/) in course 4 (52 minutes)
- **You want to cut down on web data entry**: Course 1, then the [web module](https://learn.microsoft.com/en-us/training/modules/pad-web/) in course 4 (66 minutes)
- **You want flows that don't stop**: The [error handling module](https://learn.microsoft.com/en-us/training/modules/pad-exception-handling/) in course 2 (30 minutes)
- **You want to run flows from the cloud**: The [module on combining desktop and cloud flows](https://learn.microsoft.com/en-us/training/modules/pad-powerautomate/) in course 5 (42 minutes)

There are also sample flows under "Examples" in the PAD console. Just copying one and looking inside is a good way to learn how flows are written.

## Things to know as you read

- **Reading is free, but some modules need a license to try things out.** "Combine Power Automate desktop and cloud flows" in course 5 requires a paid or trial Power Automate license and an environment with Dataverse. The module on unattended runs, which is outside the five courses, requires a paid unattended license, and the page says there's no trial version.
- **The explanations of the gateway are out of date.** Some modules outside the five courses, such as "Connect a cloud flow to desktop flows in Power Automate for desktop", still have steps for setting up an on-premises data gateway. Gateways for desktop flows are no longer supported. Use [machine registration]({{ '/en/features/pad-features-machines/' | relative_url }}) now.
- **The steps for creating a practice environment with the developer plan should no longer work.** The reason is in [the article on the deletion of developer environments]({{ '/en/2027/01/01/developer-environment-deletion/' | relative_url }}).

## The one-day course "Automation in a Day" has been renewed

The materials for this free, instructor-led course were rebuilt in November 2026. They went from 8 modules and 329 minutes to 6 modules and 289 minutes.

The content changed too. It used to center on PAD, but now **only one module is about PAD**, and the focus is on cloud flows and Copilot Studio. In the PAD module, you build a flow that reads order data from a CSV file and adds it to Dataverse. If you want to concentrate on learning PAD, the five courses above are a better fit (our view).

You can read the materials on [the online workshop page](https://learn.microsoft.com/en-us/training/paths/robotic-process-automation-online-workshop/).

## What happened to the certification

- **PL-500 (Power Automate RPA Developer Associate)**: **It ended on June 30, 2026.** You can no longer take the exam, and there's no renewal assessment either. If you earned the certification, the record stays in your Microsoft Learn profile.
- **Successor**: We didn't find a new certification dedicated to RPA on the official pages.
- **PL-900 (Power Platform Fundamentals)**: Of the exams you can take now, this is the only one we could confirm covers desktop flows. The skills measured from December 18 (for the English version of the exam) include when to use cloud flows and desktop flows, and creating and modifying desktop flows with AI. Microsoft says that exams in other languages are updated about eight weeks after that. There's a fee to take the exam.

If you just want to test yourself, this site also has 200 practice questions, in Japanese only.
