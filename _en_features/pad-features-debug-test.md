---
layout: post
title: "PAD features: Error handling, debugging, and testing"
date: 2026-12-24 11:33:00 +0900
group: functions
categories: [features]
summary: "How to decide what happens when a flow fails, how to run a flow step by step to investigate it, plus test cases, the flow checker, and troubleshooting tools."
sources:
  - title: "Handle errors in desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors"
  - title: "Debug a desktop flow (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/debugging-flow"
  - title: "Create and manage test cases for desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/test-desktop-flows"
  - title: "Flow checker (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/static-analysis"
  - title: "Troubleshooter (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/troubleshooter"
  - title: "Safe stop (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/safe-stop"
  - title: "Troubleshoot desktop flows runtime (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/troubleshoot"
  - title: "Power Automate for desktop 2606 release notes (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2606"
  - title: "Power Automate for desktop 2608 release notes (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2608"
  - title: "Power Automate for desktop 2602 release notes (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2602"
---

## Error handling

There are two kinds of errors: "design-time errors", where a configuration mistake prevents the flow from running, and "run-time errors", which occur while the flow is running. Problems that aren't serious enough to stop the flow appear as "warnings".

### Settings for each action

You configure these under "On error" in the action.

- **Retry**: Tries the action again, with the number of times and the interval you set.
- **Continue flow run**: Choose from going to the next action, repeating the action until it succeeds, or going to a label.
- **New rule**: Adds one of two steps: setting a variable or running a subflow.
- **Advanced**: Sets a different response for each type of error.

### Settings for a group of actions

Wrap actions in "On block error" to apply the same handling to all of them at once. You can also retry from the beginning of the block. If an action inside the block has its own error handling, that comes first. If you configure it to, the block also catches errors that don't come from an action, such as going past the end of a list.

## Debugging

The screenshots come from version 2612 in the Japanese version of the app. Select an image to enlarge it.

{% include shot.html file="features/screens/debug-menu.webp" alt="The Debug menu, with run, run next action, stepping mode, and more" w="560" h="370" max="560" %}

| Command | Key | What it does |
|---|---|---|
| Run | F5 | Runs the flow |
| Pause | Ctrl + Pause | Pauses the flow partway |
| Stop | Shift + F5 | Stops the flow completely |
| Run next action | F10 | Runs one action at a time |
| Step over | F11 | Finishes the current action and pauses at the next one. Runs a subflow as a whole |
| Step out | Shift + F11 | Finishes the current subflow and pauses after the "Run subflow" action that called it |

To use Step over and Step out, turn on "Stepping Mode" in the designer's "Debug" menu.

- **Breakpoints**: Click to the left of a line number to add a red mark. The flow pauses there. In the image below, line 7 has one.
- **Run from here**: Runs the flow from an action partway through.
- **Run delay**: Sets how long to wait between actions.
- **Errors pane**: At the bottom of the designer. Shows the list of errors and warnings and their details.
- **Variables pane**: Shows the values at the point where you paused the flow.
- **Developer tools**: Show HTTP traffic and diagnostic logs. 2611 added a view where you can follow logs in real time (available only while verbose logging is on).

{% include shot.html file="features/screens/debug-breakpoint.webp" alt="A red breakpoint dot to the left of line 7" w="923" h="455" %}

{% include shot.html file="features/screens/debug-error-list.webp" alt="The errors pane with no errors and no warnings" w="923" h="159" %}

## Test cases

{% include plan-line.html plan="paid" %}

This feature runs a flow or subflow and automatically checks that the result is what you expect. After you change a flow, you can check that it still works as before. It requires 2.54 or later and a Power Automate Premium license.

1. In "Tests" in the console, create a new test case.
2. Add an action that tests a flow.
3. In "Assert", write the result you expect, such as `%Sum = 25%`.
4. Run the test case to see whether it passed or failed.

For the actions to use, see [the list of testing actions]({{ '/en/features/pad-actions-workqueue-log-test/' | relative_url }}).

## Flow checker (static analysis)

{% include plan-line.html plan="paid" text="It works in a managed environment, which requires Premium, or in a pay-as-you-go environment." %}

The flow checker finds potential problems in how a flow is built, without running it, and shows warnings. Select the "Flow checker" button on the right side of the designer to see the problems it found and how to fix them. According to the official documentation, it's available only in Managed Environments. The 2606 release notes say that it's now also available in pay-as-you-go environments if premium features are enabled and you have the required permissions. The official page lists the following rules.

{% include shot.html file="features/screens/flow-checker.webp" alt="The flow checker. The flow passed 94% of the static analysis checks and has one warning about an unused variable" w="336" h="275" max="336" %}

- **Security**: Unsafe handling of passwords
- **Design**: Subflows that call each other, an empty "On block error", an If with no content, loops that never end
- **Maintainability**: Variable names longer than 40 characters, input/output variables without default values, more than 25 input/output variables, If actions nested more than 5 levels deep, actions that never run, unnecessary subflows (empty ones, or ones that typically have fewer than 5 actions)
- **Performance**: More than 10 waits, long waits of more than 600 seconds

Updates sometimes extend what the checker can find. For example, starting with 2604, it also finds unreachable parts after a custom error. For each environment, admins and users with the required permissions can turn rules on or off and change their severity and thresholds. In the Power Automate portal, select "Flow checker" on the "Desktop flows" page.

## Safe stop

This feature asks a running flow to stop at a convenient point. The flow checks for the request where you place "If safe stop requested", and it can clean up before it stops. You can request a safe stop from the console, the designer, or the run details in the portal. It works only on parent flows, and it isn't the same as pausing.

## Troubleshooter

This tool helps you find the cause when PAD isn't working properly. Open it from "Help". It can check the following areas.

- Internet connectivity
- Sign-in
- Dataverse
- UI and web automation
- Picture-in-picture
- Installation
- Connectivity for runs from the cloud
- Clearing the cache, which is temporarily stored data (from 2602; this also closes any running Power Automate processes)
- Time taken to sign in to Windows (from 2608)

It can also collect detailed logs (verbose logs). This slows PAD down, so turn it on only while you reproduce the problem. For problems with runs from the cloud, you can also use the diagnostics in the machine runtime app.

## Related recipes

- [Carry on with the rest when one item fails]({{ '/en/recipes/flow-skip-error/' | relative_url }})
- [Try again a few times until it works]({{ '/en/recipes/flow-retry/' | relative_url }})
- [Email yourself a screenshot when the flow fails]({{ '/en/recipes/flow-notify-error/' | relative_url }})
- [Keep a text log of what the flow did and when]({{ '/en/recipes/flow-log-file/' | relative_url }})

## Related errors

- [How to read an error message and get the details]({{ '/en/errors/how-to-read/' | relative_url }})
- [Build a flow that doesn't stop (error handling basics)]({{ '/en/errors/error-handling/' | relative_url }})
- [Syntax error]({{ '/en/errors/syntax-error/' | relative_url }})
- [The End statement is missing]({{ '/en/errors/block-end-missing/' | relative_url }})
