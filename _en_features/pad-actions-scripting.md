---
layout: post
title: "PAD actions: Scripting, CMD session, and terminal emulation"
date: 2026-12-24 11:44:00 +0900
group: actions
categories: [features]
summary: "Covers 19 actions that run code such as PowerShell and Python, work with the command prompt, and operate mainframe terminals."
sources:
  - title: "Scripting actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/scripting"
  - title: "CMD session actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/cmd"
  - title: "Terminal emulation actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/terminalemulation"
  - title: "Power Automate for desktop 2607 release notes (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2607"
  - title: "How to configure the open terminal session action (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/terminal-emulation-open-new-session"
---

When the standard actions aren't enough, you can fill the gap with code and commands.

The screenshots show each action's settings dialog just after you open the action in version 2612, in the Japanese version of the app. Select an image to enlarge it.

## Scripting

If you write `%VariableName%` in a script, it's replaced with the value of the flow variable before the script runs.

- **Run DOS command**: Runs a command without showing a window, and returns the output, errors, and exit code. If the text is garbled, you can change the encoding.
  {% include shot.html file="features/scripting/01-run-dos-command.webp" alt="Settings dialog of the Run DOS command action, in Japanese" w="618" h="518" %}
- **Run VBScript**: Runs VBScript and returns the output of `WScript.Echo`. VBScript is set to be removed from Windows, so PowerShell is the safer choice for anything new.
  {% include shot.html file="features/scripting/02-run-vbscript.webp" alt="Settings dialog of the Run VBScript action, in Japanese" w="618" h="518" %}
- **Run JavaScript**: Runs JavaScript on Windows. This is different from the action that runs JavaScript inside a web page.
  {% include shot.html file="features/scripting/03-run-javascript.webp" alt="Settings dialog of the Run JavaScript action, in Japanese" w="618" h="518" %}
- **Run PowerShell script**: Runs PowerShell and returns the output of `Write-Output`.
  {% include shot.html file="features/scripting/04-run-powershell-script.webp" alt="Settings dialog of the Run PowerShell script action, in Japanese" w="618" h="518" %}
- **Run Python script**: Runs Python and returns the output of `print`. In addition to the built-in IronPython 2.7 (the default) and 3.4, starting with 2607 you can also use CPython 3.7 or later that you installed yourself. To use it, select CPython as the Python version in the action, and then specify the path to your Python installation.
  {% include shot.html file="features/scripting/05-run-python-script.webp" alt="Settings dialog of the Run Python script action, in Japanese" w="618" h="518" %}
- **Run .NET script**: Runs C# or VB.NET code. The supported versions are C# 5.0 and VB.NET 11.0. You can define your own input and output parameters, and you can also load DLLs. Always assign a value to output parameters in the code, because the script fails if one is left as null.
  {% include shot.html file="features/scripting/06-run-net-script.webp" alt="Settings dialog of the Run .NET script action, in Japanese" w="618" h="529" %}

In the PowerShell, VBScript, DOS, Python, and JavaScript actions, you can also describe what you want to do in plain language and have Copilot create the code. This feature is available for environments in 18 countries and regions, including Japan, and requires a work or school account.

## CMD session

Use these actions when you want to keep a command prompt open and interact with it several times in a row.

- **Open CMD session**: Starts a command prompt session.
  {% include shot.html file="features/cmd-session/01-open-cmd-session.webp" alt="Settings dialog of the Open CMD session action, in Japanese" w="582" h="393" %}
- **Write to CMD session**: Sends a command to the open session.
  {% include shot.html file="features/cmd-session/03-write-to-cmd-session.webp" alt="Settings dialog of the Write to CMD session action, in Japanese" w="582" h="393" %}
- **Wait for text on CMD session**: Waits until the specified text appears in the output. You can also use regular expressions.
  {% include shot.html file="features/cmd-session/04-wait-for-text-on-cmd-session.webp" alt="Settings dialog of the Wait for text on CMD session action, in Japanese" w="582" h="429" %}
- **Read from CMD session**: Reads the output. You can also receive the error output separately.
  {% include shot.html file="features/cmd-session/02-read-from-cmd-session.webp" alt="Settings dialog of the Read from CMD session action, in Japanese" w="582" h="393" %}
- **Close CMD session**: Closes the session.
  {% include shot.html file="features/cmd-session/05-close-cmd-session.webp" alt="Settings dialog of the Close CMD session action, in Japanese" w="620" h="295" %}

## Terminal emulation

These actions operate terminal software for mainframes and AS/400 (IBM i). There are two ways to connect: Micro Focus Reflection and HLLAPI. With some terminal software, you can't connect the next time if you forget to close the session, so always close it at the end.

- **Open terminal session**: Connects to the terminal software. For software other than Micro Focus Reflection, select HLLAPI and specify the HLLAPI DLL in the software's installation folder. With HLLAPI, the terminal software doesn't start automatically, so start it first. You can also attach to a session that is already open.
  {% include shot.html file="features/terminal-emulation/01-open-terminal-session.webp" alt="Settings dialog of the Open terminal session action, in Japanese" w="582" h="476" %}
- **Close terminal session**: Closes the connected session.
  {% include shot.html file="features/terminal-emulation/02-close-terminal-session.webp" alt="Settings dialog of the Close terminal session action, in Japanese" w="582" h="393" %}
- **Move cursor on terminal session**: Moves the cursor to the row and column you specify.
  {% include shot.html file="features/terminal-emulation/03-move-cursor-on-terminal-session.webp" alt="Settings dialog of the Move cursor on terminal session action, in Japanese" w="582" h="393" %}
- **Get text from terminal session**: Reads text from a field, the entire screen, the cursor position, or a specific position.
  {% include shot.html file="features/terminal-emulation/04-get-text-from-terminal-session.webp" alt="Settings dialog of the Get text from terminal session action, in Japanese" w="582" h="429" %}
- **Set text on terminal session**: Enters text in a field or at the cursor position. An "@" is sent as a special character, so turn on "Treat @ character as literal" to enter it as is.
  {% include shot.html file="features/terminal-emulation/05-set-text-on-terminal-session.webp" alt="Settings dialog of the Set text on terminal session action, in Japanese" w="582" h="573" %}
- **Send key to terminal session**: Sends terminal control keys, such as Enter and the function keys.
  {% include shot.html file="features/terminal-emulation/06-send-key-to-terminal-session.webp" alt="Settings dialog of the Send key to terminal session action, in Japanese" w="582" h="393" %}
- **Wait for text on terminal session**: Waits until the specified text appears on the screen.
  {% include shot.html file="features/terminal-emulation/07-wait-for-text-on-terminal-session.webp" alt="Settings dialog of the Wait for text on terminal session action, in Japanese" w="582" h="429" %}
- **Search for text on terminal session**: Searches for text on the screen and returns every location where it's found as a table.
  {% include shot.html file="features/terminal-emulation/08-search-for-text-on-terminal-session.webp" alt="Settings dialog of the Search for text on terminal session action, in Japanese" w="582" h="417" %}

## Related recipes

- [Save an Excel workbook as a PDF]({{ '/en/recipes/excel-to-pdf/' | relative_url }})

## Related errors

- [Failed to run PowerShell script]({{ '/en/errors/powershell-failed/' | relative_url }})
- [Failed to run Python script]({{ '/en/errors/python-failed/' | relative_url }})
- [Can't run VBScript]({{ '/en/errors/vbscript-failed/' | relative_url }})
- [Can't run a JavaScript function on a web page]({{ '/en/errors/javascript-not-run/' | relative_url }})
