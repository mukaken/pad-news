---
layout: post
title: "Official PAD MCP server planned for preview in February 2027: build desktop flows from Claude Code, Codex, and more"
date: 2027-01-01 08:25:00 +0900
categories: [roadmap]
summary: "The roadmap now includes an official MCP server that lets you build, fix, and investigate desktop flows from AI coding tools. The flows run as PAD actions, just as they do today."
sources:
  - title: "582581 Build and maintain desktop flows with AI coding assistants using the Power Automate for desktop MCP server (roadmap, December 29, 2026)"
    url: "https://www.microsoft.com/en-us/microsoft-365/roadmap?id=582581"
  - title: "Get started with the Power Automate plugin for GitHub Copilot CLI and Claude Code (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/power-automate-plugin-external-tools"
---

An **MCP server for Power Automate for desktop** has been added to Microsoft's official roadmap. The entry was added on December 29, 2026 (UTC). It connects AI coding tools to PAD, so you'll be able to build and fix desktop flows by asking in your own words.

- **Preview**: February 2027
- **Rollout start**: March 2027

This is what we saw on January 1, 2027. Both the timing and the content are Microsoft's plans, so they can change. The roadmap doesn't say which version of PAD it will be in.

MCP (Model Context Protocol) is a common standard for connecting AI to outside apps.

## Tools you can use

The roadmap names these five tools.

- GitHub Copilot CLI
- Claude Code
- Codex
- Cursor
- OpenCode

## What you'll be able to do

- **Build flows with words**: You write what you want to do, and the AI puts the actions together. You spend less time setting them up one by one.
- **Investigate and fix**: The AI reads an existing flow, looks into problems, and changes the flow the way you ask.
- **Capture UI elements**: With an AI model that can operate the screen, the AI opens the app's screen, finds the controls, captures their selectors, and turns them into UI automation actions.
- **Terminal in the designer**: You can open the AI tool inside the designer, so you can ask for things without switching between windows.

## No AI needed when the flow runs

This is the most important point. AI is used **when you build the flow**, and the result runs as ordinary actions. The AI doesn't think through the same operation all over again.

The official description lists two benefits: you use less AI when a flow runs repeatedly, and you can keep using your current Power Automate license as is. It's natural to assume that you'll need a separate contract for the AI tool and have to pay for its usage (our view).

## How it differs from the existing Power Automate plugin

This is separate from [the official plugin]({{ '/en/2026/08/06/power-automate-plugin-flow-groups/' | relative_url }}) introduced in August.

| | Power Automate plugin (available now) | PAD MCP server (planned) |
|---|---|---|
| Main target | Cloud flows | Desktop flows |
| List and run desktop flows | Yes | Not mentioned in the description |
| Edit what's in a desktop flow | No | Planned |
| Tools you can use | GitHub Copilot CLI, Claude Code | The five listed above |

GitHub already has a number of MCP servers for PAD made by individuals. They're separate from this one, so even if the names are similar, check who made them and what they can do.

## How it relates to the AI features planned for January

The roadmap has two other items that look very similar. Both are planned for preview in January 2027.

- **[AI-assisted authoring]({{ '/en/2026/12/25/pad-roadmap-ai-2027/' | relative_url }})**: While you build a flow, AI finds problems, guides you through fixing them, and adds or changes the steps you ask for. The roadmap doesn't say whether you need an external tool.
- **[Invoke computer use action]({{ '/en/2026/12/25/pad-roadmap-ai-2027/' | relative_url }})**: **While the flow is running**, AI looks at the screen and operates it. The MCP server uses AI only while you build, so the idea is the opposite.

A good way to divide the work seems to be actions built with the MCP server when you operate the same screen every time, and computer use only for the parts where the screen changes often (our view).

The 2612 files contained [components for creating desktop flows from GitHub Copilot CLI]({{ '/en/2026/12/24/pad-2612-release/' | relative_url }}). They didn't work when we tried them. They look like preparation for this feature (speculation).

## What to decide before the preview

This is also our own view.

- **Where to test**: Don't let the AI change your production flows directly. Test with a copy of the flow.
- **Information passed to the AI**: The contents of your flow and what appears on the screen might be sent to the AI tool. Check that you haven't written passwords or personal information directly in the flow.
- **How to check the result**: Keep the version from before the AI's changes, so that you can compare the two afterward. The article on [how to compare versions]({{ '/en/2026/06/11/version-compare-run-power-app/' | relative_url }}) can help too.

The other two items added on the same day are covered in the article on [run replay and external logs]({{ '/en/2027/01/01/pad-run-replay-external-logs/' | relative_url }}).
