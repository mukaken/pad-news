---
layout: start
title: "PAD for beginners 2: Install PAD and sign in"
short: "Install PAD and sign in"
date: 2027-01-01 08:01:00 +0900
step: 2
categories: [start]
summary: "Check whether PAD is already on your PC, and if it isn't, install it from the Microsoft Store or with the installer. Also covers your first sign-in and what to check if you get stuck."
sources:
  - title: "Install Power Automate (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/install"
  - title: "Get started with Power Automate in Windows 11 (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/getting-started-windows-11"
  - title: "Prerequisites and limitations (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/requirements"
---

PAD comes with Windows 11. First, check whether you already have it.

## Check whether it's installed

1. Select the Windows Start button.
2. Type `Power Automate`.
3. If "Power Automate" appears, open it and go to "Sign in" below. If it doesn't, install it in one of the following ways.

## If you don't have it, install it one of these ways

| | Microsoft Store version | Installer version |
|---|---|---|
| Best suited to | Your own PC | A PC managed by a company |
| Admin rights | Not required | Required |
| Updates | Automatic | Manual (automatic if you set it up) |

If you aren't sure, choose the Microsoft Store version. You can't install both at the same time. On a company PC, ask your IT department first.

**Microsoft Store version**

1. Open "Microsoft Store" in Windows.
2. Search for `Power Automate`, and choose the app published by Microsoft.
3. Select the button to install it, and wait until it finishes.

**Installer version**

1. On the [official installation page](https://learn.microsoft.com/en-us/power-automate/desktop-flows/install), select "Download the Power Automate installer" and save the file.
2. Open the saved `Setup.Microsoft.PowerAutomate.exe` and follow the instructions.
3. When you choose what to install, "Power Automate for desktop" is all you need for this guide.
4. Read the terms of use, and install the app if you agree to them.

If the app's name is "Power Automate", it's the Store version. If it's "Power Automate for desktop", it's the installer version.

## Sign in

1. Open Power Automate.
2. Sign in with the email address and password of the account you chose in part 1.
3. When the screen called the console opens, you're ready.

With a work or school account, you might be asked to create a database. If you aren't sure whether you should, ask your administrator.

## Take the tour first

"Home" in the console offers a tour. It shows you, inside the app, what's where. If you stop partway, you can start it again from "Help".

## If something goes wrong

- **You can't sign in**: {% include en-link.html to="/errors/sign-in-error/" text="An error occurred during sign-in" %}
- **You can't install or update it**: {% include en-link.html to="/errors/install-update-error/" text="Can't install or update Power Automate for desktop" %}
- **It doesn't open, or shows a communication error**: {% include en-link.html to="/errors/app-communication-error/" text="Power Automate won't start, or shows a communication error" %}

## Learn more

- [Installation, updates, and browser extensions]({{ '/en/features/pad-features-install/' | relative_url }}): Also explains how to add the browser extension you need for web pages. This guide doesn't use it, so it can wait.
