---
layout: post
title: "PAD features: Installation, updates, and browser extensions"
date: 2026-12-24 11:27:00 +0900
group: functions
categories: [features]
summary: "The differences between the two ways to install PAD, automatic updates, how to install on many PCs, and how to set up browser extensions and WebDriver."
sources:
  - title: "Install Power Automate (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/install"
  - title: "Install Power Automate silently (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/install-silently"
  - title: "Configure automatic updates for Power Automate for desktop (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/auto-update"
  - title: "Install Power Automate browser extensions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/install-browser-extensions"
  - title: "Migration to Manifest V3 (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/manifest"
  - title: "Update or roll back Power Automate for desktop (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/update_power_automate"
  - title: "Configure proxy settings for Power Automate for desktop (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/proxy-settings"
  - title: "Run Power Automate with elevated rights (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/run-power-automate-elevated-rights"
  - title: "Enable UI Access to automate elevated applications (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/enable-ui-access"
---

## Two ways to install

| | Installer version (MSI) | Microsoft Store version |
|---|---|---|
| Admin rights | Required | Not required |
| Updates | Manual. In 2.54 and later, automatic if you set it up | Automatic |
| Machine runtime for runs from the cloud | Can be installed along with the app | Installed separately |
| Silent installation for many PCs | Yes | No |
| Best suited to | PCs managed by a company | Personal PCs |

You can't install both at the same time. To switch, uninstall the one you have first. Starting with 2.69, the installer version needs the .NET 10 runtime, which is downloaded automatically if it's missing.

## Automatic updates

The installer version has two types of automatic updates.

- **Regular automatic updates**: Install new versions when the PC is idle. They're off by default, and you enable them in the registry.
- **Emergency automatic updates**: Deliver fixes for critical security issues and bugs. They're on by default.

Automatic updates don't run in some cases, such as when the machine isn't registered, while a flow is running, or when you've changed the service account (a setting available from 2.69 can handle this). You can also check whether you have the latest version in the console settings.

## Silent installation

In a command prompt opened as administrator, run the installer with `-Silent -Install -ACCEPTEULA` to install without any on-screen steps. `-ACCEPTEULA` means that you accept the terms of use. You can also specify the installation location and whether to create a shortcut.

## Browser extensions

To automate Edge, Chrome, or Firefox, install the Power Automate extension. You can also install it from "Tools" > "Browser extensions" in the designer.

- For Edge and Chrome, Microsoft advises turning off the setting that keeps apps running in the background.
- Versions 2.27 and later use the extension built on the new platform (Manifest V3). The old extension is the one labeled "Legacy".
- "Run JavaScript function on web page" doesn't work if the browser's developer tools are disabled, for example by company policy. It isn't available in Firefox.

## WebDriver

Instead of the extension, you can also use WebDriver to automate a browser. Put the 64-bit version that matches your browser version in the folder given in the official instructions. WebDriver can only automate browsers that the flow launched. It can't attach to a browser you opened by hand.

## Other setup

- **Proxy**: By default, the Windows proxy settings are used. To use a different proxy or bypass the proxy, edit the four configuration files or set registry values. If even one proxy setting exists in the registry, the configuration files are ignored.
- **Firewall**: For the domains you need to allow, see [the list of PAD endpoints]({{ '/en/2027/01/01/pad-network-endpoints/' | relative_url }}).
- **Run as administrator**: To work with apps that run with admin rights or with protected folders, start Power Automate as an administrator too. However, this has no effect when a flow is run from a cloud flow. Starting with 2.68, a registry setting (UI access) lets you automate apps that run with admin rights without starting Power Automate as an administrator. With this setting, capturing elements in those apps with Ctrl and left-click doesn't work as expected, so capture them from "Inspect UI elements" in the "Tools" menu instead. Starting with 2.72, there's also a setting that runs flows with administrator privileges. Both are off by default.

## Related errors

- [Can't install or update Power Automate for desktop]({{ '/en/errors/install-update-error/' | relative_url }})
- [Power Automate won't start, or shows a communication error]({{ '/en/errors/app-communication-error/' | relative_url }})
- [Communication with the browser failed (browser extension errors)]({{ '/en/errors/browser-extension/' | relative_url }})
- [Failed to assume control of the browser]({{ '/en/errors/browser-control-failed/' | relative_url }})
- [This flow was made with a newer Power Automate version]({{ '/en/errors/newer-version-flow/' | relative_url }})
