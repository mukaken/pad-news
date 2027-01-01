---
layout: post
title: "Blocked by a policy"
date: 2026-12-25 16:10:00 +0900
group: design
categories: [errors]
summary: "Company rules, such as a DLP policy, can block an action. Instead of trying to fix it yourself, gather what your administrator needs to know."
messages:
  - "Module '…' is blocked by policy '…'"
  - "Action '…' of module '…' is blocked by policy '…'"
  - "The value provided for argument '…' is or contains a UNC path, which isn't allowed. This restriction is enforced by an administrator policy. Contact your administrator for more information."
  - "Data loss prevention (DLP) policies couldn't be retrieved, so the flow was stopped to prevent it from running without policy enforcement."
sources:
  - title: "Governance in Power Automate for desktop (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/governance"
---

Nothing is broken. The flow stopped because your company's administrator decides what you can use. Don't look for a way around it. Talk to your administrator.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Our translation of messages in the Japanese app. The English app may word them differently. "…" stands for a name or a value:

- Module '…' is blocked by policy '…'
- Action '…' of module '…' is blocked by policy '…'
- The value provided for argument '…' is or contains a UNC path, which isn't allowed. This restriction is enforced by an administrator policy. Contact your administrator for more information.
- Data loss prevention (DLP) policies couldn't be retrieved, so the flow was stopped to prevent it from running without policy enforcement.

## Possible causes and fixes

1. **The action isn't allowed.** See if you can do the same thing with actions that are allowed. If your work can't do without it, request an exception. (in-app help)
2. **Network paths (`\\server\...`) aren't allowed.** An administrator sets this rule in the registry. Ask your administrator which locations you can save to. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/governance), in-app help)
3. **PAD couldn't get the policy information.** The fourth message appears when PAD couldn't connect to check the policies. Check your network, wait a while, and try again. (in-app help, our note)

## What to tell your administrator

- The full error message (some of these messages include the name of the policy)
- The name of the environment you use, and the name of the flow
- What you want to do with the action, and whether you've tried another way

(our note)

## Related errors

- [An error occurred during sign-in]({{ '/en/errors/sign-in-error/' | relative_url }})
- [Can't save or create a flow, or the flow isn't listed]({{ '/en/errors/save-create-error/' | relative_url }})
- [Failed to start the flow]({{ '/en/errors/flow-not-start/' | relative_url }})

## Related feature articles

- [PAD features: Admin settings, data loss prevention, and ALM]({{ '/en/features/pad-features-admin/' | relative_url }})
- [PAD actions: Cryptography, credentials, and environment variables]({{ '/en/features/pad-actions-security-environment/' | relative_url }})
