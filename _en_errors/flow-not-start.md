---
layout: post
title: "Failed to start the flow"
date: 2026-12-25 17:08:00 +0900
group: run
categories: [errors]
summary: "The flow is already running, a temporary file is corrupted, or some actions can't be loaded. What to check when you select Run and nothing starts."
messages:
  - "Failed to start the flow"
  - "Failed to initialize the robot. This flow already has an active run in progress."
  - "An error occurred while initializing the desktop flow modules."
sources:
  - title: "Fix Desktop Flow Failures from Cache Issues (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/binary-caching-issues"
  - title: "Actions are unavailable or invisible (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/actions-not-available"
---

You get these errors when the flow stops before it reaches the first action. The cause lies in the preparation for the run, rather than in what the flow does.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Our translation of messages in the Japanese app. The English app may word them differently:

- Failed to start the flow
- Failed to initialize the robot. This flow already has an active run in progress.
- An error occurred while initializing the desktop flow modules.

## Possible causes and fixes

1. **The same flow is already running.** The previous run might be waiting on a window you can't see. Check the status in the console, and stop the flow if it's running. (in-app help, our note)
2. **A temporary glitch.** Exit PAD from its icon in the notification area, and open it again. If that doesn't help, restart the computer. (our note)
3. **Temporary files are corrupted.** If the flow fails only when it's run from the cloud, with errors about file conflicts or corrupted files, clear the cache. The location depends on the account that runs the Power Automate service. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/binary-caching-issues))
   - With the default configuration, delete `storage` and `metadata` in `C:\Windows\ServiceProfiles\UIFlowService\AppData\Local\Cache`, and then restart Power Automate service (its actual service name is UIFlowService) in "Services" in Windows.
4. **Some actions are missing.** If your company's network blocks the endpoints used to check certificates, actions might not be loaded. Microsoft's page lists the endpoints to allow. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/actions-not-available))
5. **The flow no longer complies with a DLP policy.** When an administrator changes the rules, a flow that worked yesterday might no longer start. See [Blocked by a policy]({{ '/en/errors/policy-blocked/' | relative_url }}). (our note)

## Related errors

- [Errors from a flow called with "Run desktop flow"]({{ '/en/errors/child-flow-failed/' | relative_url }})
- [Power Automate won't start, or shows a communication error]({{ '/en/errors/app-communication-error/' | relative_url }})
- [Error codes you see when a cloud flow runs a desktop flow]({{ '/en/errors/desktop-flow-codes/' | relative_url }})

## Related feature articles

- [PAD features: Ways to run a flow]({{ '/en/features/pad-features-run/' | relative_url }})
