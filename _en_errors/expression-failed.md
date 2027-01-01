---
layout: post
title: "Expression couldn't be evaluated, or division by 0"
date: 2026-12-25 16:08:00 +0900
group: design
categories: [errors]
summary: "If it happens only on another computer, a password entered directly might be the cause. This article also covers what to check before you divide."
messages:
  - "Expression couldn't be evaluated"
  - "Division by 0 isn't allowed"
  - "Failed with error: Expression couldn't be evaluated"
sources:
  - title: "Expression Couldn't be Evaluated Error When Using Encrypted Text (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/error-expression-could-not-be-evaluated"
  - title: "Handle errors in desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors"
---

These errors mean that the expression is written correctly, but it couldn't be calculated when the flow ran.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- Expression couldn't be evaluated

Our translation of messages in the Japanese app. The English app may word them differently:

- Division by 0 isn't allowed

English text quoted on Microsoft's pages:

- `Failed with error: Expression couldn't be evaluated`

## If you see "Expression couldn't be evaluated"

1. **The flow was made on one computer and run on another.** A value you enter directly in a password field or a similar field is saved in a form that only that computer can decrypt. If you run the flow on another computer, you get this error. Change the flow to use a variable marked as sensitive, or a credential. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/error-expression-could-not-be-evaluated))
2. **The variable doesn't contain what you expect.** Pause the run just before the line with the error, and check the variables used in the expression one by one. (our note)

## If you see "Division by 0 isn't allowed"

1. **The number you divided by was 0.** Before you divide by a count or a total, use "If" to check that it isn't 0. (our note)
2. **You want error handling to catch it.** The "On error" setting of an action can't catch this error. Wrap the actions in "On block error", and turn on "Handle flow terminating errors". ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors))

## Related errors

- [The types don't match, or an operator can't be applied]({{ '/en/errors/type-mismatch/' | relative_url }})
- [How to read an error message and get the details]({{ '/en/errors/how-to-read/' | relative_url }})
- [Index is out of range]({{ '/en/errors/index-out-of-range/' | relative_url }})

## Related feature articles

- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})
- [PAD actions: Cryptography, credentials, and environment variables]({{ '/en/features/pad-actions-security-environment/' | relative_url }})
