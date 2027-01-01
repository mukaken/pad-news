---
layout: post
title: "PAD features: Ways to run a flow"
date: 2026-12-24 11:35:00 +0900
group: functions
categories: [features]
summary: "Every way to run a flow: the console, shortcuts, URLs, cloud flows, unattended runs, picture-in-picture, and more."
sources:
  - title: "Trigger desktop flows from cloud flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/trigger-desktop-flows"
  - title: "Run unattended desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-unattended-desktop-flows"
  - title: "Run desktop flows sequentially (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-desktop-flows-sequentially"
  - title: "Run desktop flows concurrently (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-desktop-flows-concurrently"
  - title: "Best practices (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-desktop-flows-best-practices"
  - title: "Run desktop flows via URL or desktop shortcuts (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-desktop-flows-url-shortcuts"
  - title: "Run desktop flows via keyboard shortcuts (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-desktop-flows-via-keyboard-shortcuts"
  - title: "Runtime notifications (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/runtime-notifications"
  - title: "Run desktop flows in picture-in-picture (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-desktop-flows-pip"
  - title: "Set screen resolution on unattended mode (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/set-screen-resolution-unattended-mode"
  - title: "Power Automate for desktop 2607 release notes (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2607"
  - title: "Schedule desktop flows with Scheduled triggers (preview) (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/schedule-desktop-flows"
---

## Run flows on your own PC

{% include plan-line.html plan="free" %}

- **Console**: Run a flow with the run button in its row. You can run only one flow directly on your own PC at a time.
- **Designer**: Select "Run" at the top. Use it to try a flow while you build it. The arrow next to it also lets you [run with AI-assisted repair]({{ '/en/features/pad-features-copilot/' | relative_url }}).
- **Keyboard shortcuts**: Assign keys in the flow's properties, and you can run it from anywhere. There are also keys to pause, resume, and stop.
- **Desktop shortcut**: Right-click a flow to create one.
- **URL**: Run a flow from a browser, the Windows "Run" dialog, the command prompt, Task Scheduler, and so on. The format is as follows.

```
ms-powerautomate:/console/flow/run?workflowId=[workflowId]
```

A ready-made URL that also includes the environment ID is under "Details" in the flow's properties, so you can copy it. You can add values to the URL for text, numeric, and Boolean input variables. When you run a flow from a URL or shortcut, a confirmation dialog appears. It's there to prevent flows from being run without your knowledge, so it's safer to leave it on.

### What you see during a run

When you run a flow from the console, you can follow its progress in Windows notifications or in a dedicated flow monitoring window. The monitoring window shows the names of the subflow and action that are running.

### Picture-in-picture

This feature runs a flow on a separate screen while you carry on with your own work. In the designer, open the "Debug" menu, point to the picture-in-picture item at the bottom, and choose one of the two modes below.

{% include shot.html file="features/screens/picture-in-picture-menu.webp" alt="The picture-in-picture item in the Debug menu, with the child session mode and the virtual desktop mode" w="620" h="400" %}

The screenshots come from version 2612 in the Japanese version of the app. Select an image to enlarge it.

- **Child session**: Opens another Windows screen. Mouse and keyboard operations also work.
- **Virtual desktop**: Runs each flow in its own isolated space. It became generally available in 2607. Physical mouse and key operations, actions that use images, and screenshots aren't supported.

You can use it on the Pro or Enterprise edition of Windows 10 and 11, or on Windows Server. You need administrator rights to enable it the first time. You can't open the same browser profile, or Office apps, on both screens at the same time. For runs started from a cloud flow, only attended runs in child session mode are supported.

## Run flows with scheduled triggers (preview)

{% include plan-line.html plan="paid" text="This is for attended runs. Unattended runs need a Process license." %}

You can run a desktop flow repeatedly at set times without creating a cloud flow. You create the trigger in the automation center in the Power Automate portal. You need a published flow and a registered machine or machine group. The feature is rolling out region by region, so you might not see it yet. For details, see the [article on the October and November update]({{ '/en/2026/11/10/power-platform-october-november-2026-update/' | relative_url }}).

## Run flows from a cloud flow

{% include plan-line.html plan="paid" text="Unattended runs also need a Process license." %}

Add the "Run a flow built with Power Automate for desktop" action to a cloud flow, and you can run a desktop flow on a schedule, when an email arrives, and so on. You can pass input variables and receive output variables. You need a premium license. The license must be held by the person who created the desktop flow connection.

- **Attended runs**: Run on a PC where someone is signed in.
- **Unattended runs**: Power Automate signs in to a PC where nobody is signed in, and runs the flow. You need a separate Process license.

Before an unattended run, check the following points.

- All users are signed out. On Windows 10 and 11, flows don't run if a user is still signed in, even with the screen locked.
- The account you use can connect through Remote Desktop
- The screen resolution. If it's different from when you built the flow, elements might not be found. You can set a fixed resolution in the flow's details.

There are also "video logs", which keep a video of what happened just before an unattended run failed. They require 2.66 or later. Turn on "Video logs" in the advanced parameters of the cloud flow action. By default, the last 60 seconds before the failure are saved on the machine that ran the flow. For log settings and the replay feature planned for January 2027, see [the article on run replay and logs]({{ '/en/2027/01/01/pad-run-replay-external-logs/' | relative_url }}).

### Limits

- One connection can start up to 70 runs per minute.
- The input you pass can be up to 2 MB.

## Run many flows

{% include plan-line.html plan="paid" %}

- **Run in sequence**: Flows that overlap on the same PC wait in order of priority and time. They can wait up to 12 hours (up to 1 hour for connections that use "Connect with sign-in").
- **Run at the same time**: On Windows Server, you can run flows at the same time under different users. To run three or more at the same time, you need Remote Desktop Services (RDS).
- **Machine groups**: Distribute work across several PCs. For details, see the [article on machines]({{ '/en/features/pad-features-machines/' | relative_url }}).

For long flows, such as ones that take more than 24 hours, extend the timeout of the action in the cloud flow.

## Related recipes

- [Don't run the flow on weekends and holidays]({{ '/en/recipes/date-skip-holiday/' | relative_url }})

## Related errors

- [Failed to start the flow]({{ '/en/errors/flow-not-start/' | relative_url }})
- [Can't create a session for an unattended run]({{ '/en/errors/unattended-session/' | relative_url }})
- [Can't do something in noninteractive mode]({{ '/en/errors/non-interactive/' | relative_url }})
- [No machine is available (NoCandidateMachine)]({{ '/en/errors/queue-no-machine/' | relative_url }})
- [Error codes you see when a cloud flow runs a desktop flow]({{ '/en/errors/desktop-flow-codes/' | relative_url }})
