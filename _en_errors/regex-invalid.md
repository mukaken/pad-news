---
layout: post
title: "The regular expression isn't valid"
date: 2026-12-25 16:47:00 +0900
group: data
categories: [errors]
summary: "The main causes are a missing closing bracket and a missing \\ before a symbol. Also covers how to write an expression that contains %."
messages:
  - "Provided regular expression is invalid"
  - "The regular expression isn't valid."
  - "The provided regular expression is an invalid …."
sources:
  - title: "Use variables and the % notation (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation"
---

This error appears when "Parse text", "Replace text", "Split text", or a similar action contains an expression that can't be read as a regular expression.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- Provided regular expression is invalid

Our translation of messages in the Japanese app. The English app may word them differently. "…" stands for a name or a value:

- The regular expression isn't valid.
- The provided regular expression is an invalid ….

## Possible causes and fixes

1. **A bracket isn't closed.** Count the `(`, `[`, and `{` characters. (our note)
2. **You wanted to find a symbol as it is.** `(`, `)`, `[`, `.`, `*`, `+`, `?`, and `\` have special meanings. To find one as an ordinary character, put `\` in front of it, as in `\(Ltd\)`. When you search for the value of a variable, pass it through "Escape text for regular expression", which adds the `\` for you. (our note)
3. **A repeat symbol is at the start.** `*` and `+` need something in front of them to repeat. Write it like `.*`. (our note)
4. **You want to write `%`.** In PAD, `%` marks a variable, so write two: `%%`. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation))
5. **You didn't mean to use a regular expression.** Turn off "Is regular expression" or the similar option in the action. (our note)

## How to check

Shorten the expression and run it, then add the parts back one at a time. That shows you where it fails. (our note)

## Related errors

- [Start index or length is out of range]({{ '/en/errors/subtext-range/' | relative_url }})
- [Syntax error]({{ '/en/errors/syntax-error/' | relative_url }})
- [Can't select from a drop-down list, or extract web data]({{ '/en/errors/web-dropdown-extract/' | relative_url }})

## Related recipes

- [Pick phone numbers and invoice numbers out of text]({{ '/en/recipes/text-regex-extract/' | relative_url }})

## Related feature articles

- [PAD actions: Text and date time]({{ '/en/features/pad-actions-text-datetime/' | relative_url }})
