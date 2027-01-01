---
layout: post
title: "Failed to run Python script"
date: 2026-12-25 17:01:00 +0900
group: script
categories: [errors]
summary: "In 2612, you can choose Python 3.7 or later installed on your computer. Check which Python version is selected and whether its path is right."
messages:
  - "Failed to run Python script"
  - "CPython installation path can't be empty. Provide a valid path to the Python installation directory, python.exe, or the Python DLL."
  - "Python executable not found at: …"
  - "Network paths (UNC) aren't supported for the Python installation. Install Python locally (for example, C:\\Python312) or use a mapped network drive (for example, Z:\\Python312)."
  - "The agent failed to start within … seconds. Check the Python installation and the logs."
sources:
  - title: "python module error in power automate desktop (question on Microsoft Q&A)"
    url: "https://learn.microsoft.com/en-us/answers/questions/5379333/python-module-error-in-power-automate-desktop"
  - title: "Run Python scripts using current Python versions in desktop flows (Microsoft release plan)"
    url: "https://learn.microsoft.com/en-us/power-platform/release-plan/2026wave1/power-automate/run-python-scripts-using-current-python-versions-desktop-flows"
  - title: "Use variables and the % notation (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation"
---

These errors come from "Run Python script". In 2612, the action lets you choose the Python version (the engine that runs the script), and your choice changes what you can write.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- Failed to run Python script

Our translation of messages in the Japanese app. The English app may word them differently. "…" stands for a name or a value:

- CPython installation path can't be empty. Provide a valid path to the Python installation directory, python.exe, or the Python DLL.
- Python executable not found at: …
- Network paths (UNC) aren't supported for the Python installation. Install Python locally (for example, C:\\Python312) or use a mapped network drive (for example, Z:\\Python312).
- The agent failed to start within … seconds. Check the Python installation and the logs.

## What each Python version choice means

- "IronPython 2.7 (built-in)" and "IronPython 3.4 (built-in)": The Python that comes with PAD. You can't use pandas and similar libraries.
- "CPython (3.7+)": Uses the Python that you installed on your computer yourself.

## Possible causes and fixes

1. **You're running newer syntax or libraries on a built-in engine.** If `import pandas` or an f-string causes an error, switch to "CPython (3.7+)". In one user's question, loading pandas with one of the older Python versions in PAD ended in a `SyntaxError`. ([Microsoft](https://learn.microsoft.com/en-us/power-platform/release-plan/2026wave1/power-automate/run-python-scripts-using-current-python-versions-desktop-flows), [user post](https://learn.microsoft.com/en-us/answers/questions/5379333/python-module-error-in-power-automate-desktop))
2. **The path to Python is wrong.** For the Python installation path, enter the folder that contains `python.exe`. To find it, type `where python` at a command prompt. A `python.exe` inside `WindowsApps` might only be a shortcut that opens the Store, so choose a different location. (in-app help, our note)
3. **Python is in a network location.** Install it on the computer itself, or map a drive letter to the location. (in-app help)
4. **The flow doesn't work on another computer.** If you choose "CPython (3.7+)", the computer that runs the flow also needs Python and the libraries. Install the same version in the same location. ([Microsoft](https://learn.microsoft.com/en-us/power-platform/release-plan/2026wave1/power-automate/run-python-scripts-using-current-python-versions-desktop-flows), our note)
5. **The result of `print` is empty.** Script errors go into `%ScriptError%`. This variable is off by default, so turn it on under "Variables produced" in the action before you use it. Output the result with `print`, and get it from `%PythonScriptOutput%`. (our note)
6. **The script contains `%`.** For the `%` used in remainder calculations and string formatting, write two: `%%`. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation))

## Related errors

- [Failed to run PowerShell script]({{ '/en/errors/powershell-failed/' | relative_url }})
- [Can't run VBScript]({{ '/en/errors/vbscript-failed/' | relative_url }})
- [Can't run an application or open a file]({{ '/en/errors/run-application-failed/' | relative_url }})

## Related feature articles

- [PAD actions: Scripting, CMD session, and terminal emulation]({{ '/en/features/pad-actions-scripting/' | relative_url }})
