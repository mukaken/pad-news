---
layout: post
title: "PAD features: Copilot and AI features"
date: 2026-12-24 11:34:00 +0900
group: functions
categories: [features]
summary: "The features that use AI, such as creating flows from text, answering questions, summarizing, and adapting automatically to screen changes, and the conditions for using them."
sources:
  - title: "Get started with Copilot in Power Automate for desktop (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/copilot-in-power-automate-for-desktop"
  - title: "Use copilot to analyze desktop flow activity (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/use-copilot-to-analyze-desktopflow-activity"
  - title: "Self-healing (preview) (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/self-healing"
  - title: "AI-assisted UI automation repair (preview) (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/ai-assisted-ui-automation-repair"
  - title: "Repair flow automation errors (to be deprecated) (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/repair-at-runtime"
  - title: "Natural language to Power Fx (preview) (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/natural-language-powerfx"
  - title: "Record with Copilot for desktop flows (deprecated) (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-flow-using-ai-recorder"
  - title: "Scripting actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/scripting"
  - title: "Power Automate console (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/console"
  - title: "Power Automate for desktop 2606 release notes (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2606"
---

The accounts and regions you need for the AI features differ from feature to feature. You can't use them with a personal Microsoft account. The conditions change often, so check the source pages for the latest.

## Copilot in PAD

{% include plan-line.html plan="unclear" text="It works with a work or school account. The official page doesn't state whether it needs a paid plan." %}

Open it from "Copilot" at the upper right of the console, or from the Copilot icon on the right edge of the designer.

{% include shot.html file="features/screens/copilot-console.webp" alt="Copilot in the console, with examples for creating a flow and asking a question, and the text box" w="299" h="700" max="299" %}

Choose what you want it to do in the menu above the text box. In the designer, there are three choices: create or edit a flow, ask a question, and summarize.

{% include shot.html file="features/screens/copilot-designer-modes.webp" alt="The Copilot menu in the designer: create or edit a flow, ask about desktop flows, and summarize actions and subflows" w="382" h="702" max="382" %}

The screenshots come from version 2612 in the Japanese version of the app. Select an image to enlarge it. The email address in the example is hidden in gray. The table below shows the regions where each feature is available.

| Feature | What it does | Regions listed on the official pages |
|---|---|---|
| Create a flow (preview) | Creates a flow that you describe in text | United States |
| Add and change steps (preview) | Adds actions that you describe in text to the current flow, or changes the flow (changes available from 2605) | United States |
| Answer questions | Answers questions about using PAD and points you to the official documentation | 18 countries and regions, including Japan |
| Summarize actions and subflows | Describes in text what the selected part does | Same as answering questions |
| Generate scripts | Writes code in PowerShell, Python, and other languages | Same as answering questions |
| Generate SQL (preview) | Writes SQL | United States |
| Generate Power Fx expressions (preview) | Writes expressions | United States |
| Generate flow descriptions | Creates a description from the contents of the flow | Same as answering questions |

- The features expect English text, and support for other languages is described as limited. Starting with 2606, answers to questions come back in the language that PAD is set to use.
- Always have a person check what Copilot generates before you use it.
- Flow creation covers only some actions, such as those for Excel, email, files, and variables. For screen operations, it only adds placeholders that you then record with the recorder.

## Self-healing (preview)

{% include plan-line.html plan="paid" text="There's no extra cost if you have an organization premium account." %}

When a UI element or window can't be found during a run, AI looks for a replacement element so that the run can continue.

- It requires 2.66 or later, an organization premium account, and activation by an admin. For environments outside the United States, such as Japan, an admin must also allow data to move across regions.
- During a repair, it captures an image of the missing element, along with an image and the title of its window, so that AI can look for the element. Check that nothing you want to keep private appears there.
- You turn it on for each action in the error handling settings.
- It doesn't work in runs from the designer.
- It can pick the wrong element, so for important operations, combine it with a way to check the result.

## AI-assisted UI automation repair (preview)

{% include plan-line.html plan="paid" text="There's no extra cost if you have an organization premium account." %}

When an element can't be found while you're debugging a flow you're building, AI uses the element you recapture to propose a selector that is less likely to break. You can test it and then decide whether to use it. To start, select the arrow next to "Run" in the designer, and then "Run with AI-assisted UI Automation Repair". The changes aren't permanent until you save the flow. It requires 2.70 or later, an organization premium account, and setup by an admin.

{% include shot.html file="features/screens/run-menu.webp" alt="The menu next to Run, with Run and the AI-assisted UI automation repair (preview)" w="420" h="115" max="420" %}

## Run activity analysis (preview)

{% include plan-line.html plan="unclear" text="The official page doesn't state whether it needs a paid plan. The run monitoring it's based on is a paid feature." %}

On the "Desktop flow activity" page in the portal, ask Copilot something like "Which flows failed yesterday?" and it answers with tables and charts about runs, errors, and machines. It can return wrong or incomplete answers, so check the results. You need an environment in the United States.

## Features that are ending

- **Repair flow automation errors**: A preview feature in which Copilot suggests, during a run, how to fix a selector. It's to be deprecated, and the documentation says that self-healing will replace it.
- **Record with Copilot**: No longer available.

## Actions that use AI

For writing text with GPT, translating, reading documents, and calling a local LLM, see [the list of AI actions]({{ '/en/features/pad-actions-ai/' | relative_url }}).
