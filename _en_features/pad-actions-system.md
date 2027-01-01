---
layout: post
title: "PAD actions: System, workstation, and Windows services"
date: 2026-12-24 11:43:00 +0900
group: actions
categories: [features]
summary: "Covers 27 actions for starting apps and working with processes, environment variables, printing, screenshots, screen resolution, and Windows services."
sources:
  - title: "System actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/system"
  - title: "Workstation actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/workstation"
  - title: "Windows services actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/services"
---

These actions control Windows itself. To control services or start apps that need administrator rights, run Power Automate as an administrator too.

The screenshots show each action's settings dialog just after you open the action in version 2612, in the Japanese version of the app. Select an image to enlarge it.

## System

- **Run application**: Starts an app. If you pass the path of a document, it opens in the associated app. You can set the action to wait until the app has loaded or closed, and you can also get the window's number (handle).
  {% include shot.html file="features/system/03-run-application.webp" alt="Settings dialog of the Run application action, in Japanese" w="618" h="506" %}
- **Terminate process**: Ends a running process immediately. Be careful: if you specify the process by name, every process with that name ends.
  {% include shot.html file="features/system/04-terminate-process.webp" alt="Settings dialog of the Terminate process action, in Japanese" w="618" h="418" %}
- **If process**: Branches depending on whether a process is running.
  {% include shot.html file="features/system/01-if-process.webp" alt="Settings dialog of the If process action, in Japanese" w="618" h="418" %}
- **Wait for process**: Waits until a process starts or ends.
  {% include shot.html file="features/system/02-wait-for-process.webp" alt="Settings dialog of the Wait for process action, in Japanese" w="618" h="418" %}
- **Ping**: Checks whether a computer on the network can be reached, and returns the round-trip time.
  {% include shot.html file="features/system/05-ping.webp" alt="Settings dialog of the Ping action, in Japanese" w="618" h="418" %}
- **Set Windows environment variable**: Sets the value of a user or system environment variable.
  {% include shot.html file="features/system/06-set-windows-environment-variable.webp" alt="Settings dialog of the Set Windows environment variable action, in Japanese" w="618" h="418" %}
- **Get Windows environment variable**: Reads the value of an environment variable.
  {% include shot.html file="features/system/07-get-windows-environment-variable.webp" alt="Settings dialog of the Get Windows environment variable action, in Japanese" w="618" h="418" %}
- **Delete Windows environment variable**: Deletes an environment variable.
  {% include shot.html file="features/system/08-delete-windows-environment-variable.webp" alt="Settings dialog of the Delete Windows environment variable action, in Japanese" w="618" h="418" %}

## Workstation

- **Print document**: Prints a file on the default printer.
  {% include shot.html file="features/workstation/01-print-document.webp" alt="Settings dialog of the Print document action, in Japanese" w="618" h="418" %}
- **Get default printer**: Gets the name of the default printer.
  {% include shot.html file="features/workstation/02-get-default-printer.webp" alt="Settings dialog of the Get default printer action, in Japanese" w="618" h="418" %}
- **Set default printer**: Changes the default printer.
  {% include shot.html file="features/workstation/03-set-default-printer.webp" alt="Settings dialog of the Set default printer action, in Japanese" w="618" h="418" %}
- **Show desktop**: Minimizes all windows. You can also restore them.
  {% include shot.html file="features/workstation/04-show-desktop.webp" alt="Settings dialog of the Show desktop action, in Japanese" w="658" h="314" %}
- **Lock workstation**: Locks the screen.
  {% include shot.html file="features/workstation/05-lock-workstation.webp" alt="Settings dialog of the Lock workstation action, in Japanese" w="618" h="246" %}
- **Play sound**: Plays a system sound or a WAV file. This is handy for signaling that processing has finished.
  {% include shot.html file="features/workstation/06-play-sound.webp" alt="Settings dialog of the Play sound action, in Japanese" w="618" h="418" %}
- **Empty recycle bin**: Deletes everything in the recycle bin.
  {% include shot.html file="features/workstation/07-empty-recycle-bin.webp" alt="Settings dialog of the Empty recycle bin action, in Japanese" w="618" h="246" %}
- **Take screenshot**: Captures all screens, the primary screen, a screen you select, or the foreground window, and saves the image to the clipboard or a file. Eight formats are available, including PNG and JPG.
  {% include shot.html file="features/workstation/08-take-screenshot.webp" alt="Settings dialog of the Take screenshot action, in Japanese" w="618" h="418" %}
- **Control screen saver**: Enables, disables, starts, or stops the screen saver.
  {% include shot.html file="features/workstation/09-control-screen-saver.webp" alt="Settings dialog of the Control screen saver action, in Japanese" w="658" h="314" %}
- **Get screen resolution**: Gets the width, height, color depth, and frequency of a monitor.
  {% include shot.html file="features/workstation/10-get-screen-resolution.webp" alt="Settings dialog of the Get screen resolution action, in Japanese" w="618" h="418" %}
- **Set screen resolution**: Changes the resolution of a monitor. It has no effect in remote sessions, such as unattended runs that use Remote Desktop. When you run the flow from a cloud flow, you must be connected to the machine's console session, for example through its physical screen.
  {% include shot.html file="features/workstation/11-set-screen-resolution.webp" alt="Settings dialog of the Set screen resolution action, in Japanese" w="618" h="472" %}
- **Log off user**: Signs out the current user. The flow ends there too.
  {% include shot.html file="features/workstation/13-log-off-user.webp" alt="Settings dialog of the Log off user action, in Japanese" w="618" h="418" %}
- **Shutdown computer**: Shuts down, restarts, suspends, or hibernates the computer. The flow ends there too. You're asked to confirm only when you run the flow from the flow designer. When it runs from the console or a cloud flow, there's no confirmation. The same applies to "Log off user".
  {% include shot.html file="features/workstation/12-shutdown-computer.webp" alt="Settings dialog of the Shutdown computer action, in Japanese" w="618" h="418" %}

## Windows services

All you specify is the service name. Always make sure that a service is safe to stop before you use these actions.

- **If service**: Branches depending on whether a service is running, stopped, paused, or installed.
  {% include shot.html file="features/windows-services/01-if-service.webp" alt="Settings dialog of the If service action, in Japanese" w="582" h="393" %}
- **Wait for service**: Waits until a service starts, stops, or pauses.
  {% include shot.html file="features/windows-services/02-wait-for-service.webp" alt="Settings dialog of the Wait for service action, in Japanese" w="582" h="393" %}
- **Start service**: Starts a stopped service.
  {% include shot.html file="features/windows-services/03-start-service.webp" alt="Settings dialog of the Start service action, in Japanese" w="582" h="393" %}
- **Stop service**: Stops a running service.
  {% include shot.html file="features/windows-services/04-stop-service.webp" alt="Settings dialog of the Stop service action, in Japanese" w="582" h="393" %}
- **Pause service**: Pauses a running service.
  {% include shot.html file="features/windows-services/05-pause-service.webp" alt="Settings dialog of the Pause service action, in Japanese" w="582" h="393" %}
- **Resume service**: Resumes a paused service.
  {% include shot.html file="features/windows-services/06-resume-service.webp" alt="Settings dialog of the Resume service action, in Japanese" w="582" h="393" %}

## Related recipes

- [Start an app and wait for its window before you act]({{ '/en/recipes/app-launch-wait/' | relative_url }})

## Related errors

- [Can't run an application or open a file]({{ '/en/errors/run-application-failed/' | relative_url }})
- [Can't print document]({{ '/en/errors/print-failed/' | relative_url }})
- [Failed to take screenshot]({{ '/en/errors/screenshot-failed/' | relative_url }})
