---
layout: post
title: "PAD features: Recorder, and app, web, and virtual desktop automation"
date: 2026-12-24 11:30:00 +0900
group: functions
categories: [features]
summary: "The recorder that turns what you do into a flow, and how to automate desktop apps, web pages, Citrix, and Remote Desktop."
sources:
  - title: "Record desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/recording-flow"
  - title: "Automate desktop applications (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/desktop-automation"
  - title: "Automate webpages (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/automation-web"
  - title: "Automate on virtual desktops (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/virtual-desktops"
  - title: "Record with Copilot for desktop flows (deprecated) (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-flow-using-ai-recorder"
  - title: "Automate Java applications (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/java"
  - title: "Using Power Automate for desktop with remote desktop applications (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/handle-issues-when-using-remote-desktop-applications"
---

## Recorder

The recorder records your mouse and keyboard operations and turns them into actions. Start it from "Recorder" in the designer. You can also pause the recording, add comments, and delete steps you don't need. When you finish, the actions and UI elements are added to your flow.

The screenshots come from version 2612 in the Japanese version of the app. Select an image to enlarge it.

{% include shot.html file="features/screens/recorder.webp" alt="The recorder window. Start with the Record button and select Done when you finish" w="315" h="629" max="315" %}

You can't record conditionals or loops. Rather than using a recording as it is, it's best to treat it as a draft and fix it afterward.

### Recording methods

Choose one under "Capture mode" in the menu (the three dots) at the upper right of the recorder.

{% include shot.html file="features/screens/recorder-menu.webp" alt="The menu at the upper right of the recorder, for launching a new web browser and choosing the capture mode" w="315" h="629" max="315" %}

- **UI Automation (UIA)**: The default method, suited to most of today's Windows apps.
- **MSAA**: Use this with older apps when elements can't be captured properly.
- **UIA3 Raw**: For advanced cases where you need the detailed hierarchy of elements.
- **Image-based recording**: For apps that don't expose information about their elements. To use it, choose "Image recording". It finds locations by using screen images and OCR.

### Web recording

Open Edge, Chrome, Firefox, or Internet Explorer from the same menu, or record in a browser that's already open.

### Record with Copilot (deprecated)

Record with Copilot, the feature that built a flow as you performed the steps and talked through them, has been retired and is no longer available. As alternatives, Microsoft points to the Copilot feature that creates flows from text (preview, US environments only) or the computer use feature in Copilot Studio.

## Desktop app automation

You combine [UI automation]({{ '/en/features/pad-actions-ui-automation/' | relative_url }}) actions with UI elements. Some actions work on a whole window, and others use the buttons and input fields inside it. You can also automate apps that run on Java 7 or later if you install the dedicated files. Select them in the PAD installer, or add them later by opening the troubleshooter from "Help" and running "Troubleshoot UI/Web automation issues".

## Web page automation

You use the [browser automation]({{ '/en/features/pad-actions-browser-http/' | relative_url }}) actions. First you open a browser, and then you enter text, click, and extract data. Even when a table is split across several pages, you can extract all of it at once if you specify the element that leads to the next page. There are also HTTP actions that call an API without using a browser.

## Virtual desktop automation

A flow on your local PC can also work with elements inside a remote screen.

- **Supported**: Only Citrix Desktop, Citrix Virtual Apps, Windows Remote Desktop (RDP), and RemoteApp. Other virtual desktop platforms aren't supported.
- **Setup**: Install the "Power Automate agent for virtual desktops" on the remote side and keep it running. If its version differs from your local PAD, select "Sync" when you're prompted at the start of recording or capturing. While a flow is running, the versions are synced automatically.
- **Unsupported combinations**: Windows Home. The Microsoft Store version of PAD doesn't work as it is either, and Microsoft's guidance is to install the Microsoft Visual C++ Redistributable.
- **Note**: If you minimize the remote window, elements can't be found. Use the "Focus window" action first to bring that window to the front. Captured elements are tied to the machine they were captured on, so to use them on another machine, you need to capture them again there.
- **Remote control software**: If you operate the PC that runs PAD through software that injects its own libraries into PAD, such as TeamViewer or Quick Assist, PAD might freeze. Microsoft recommends alternatives such as Remote Desktop Connection.

## Related errors

- [Errors on a virtual desktop or in picture-in-picture]({{ '/en/errors/virtual-desktop/' | relative_url }})
- [Can't capture the elements of a Java app]({{ '/en/errors/java-elements/' | relative_url }})
