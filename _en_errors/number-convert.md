---
layout: post
title: "Can't convert text into a valid number"
date: 2026-12-25 16:45:00 +0900
group: data
categories: [errors]
summary: "Currency signs, units, spaces, full-width digits. Remove the extra characters before you convert the text to a number."
messages:
  - "Can't convert text '…' into a valid number (text provided is either in a non-recognizable format or contains too many characters)."
sources:
  - title: "Convert text to number (samurai-emblem.com, May 2023, in Japanese)"
    url: "https://samurai-emblem.com/2023/05/05/power-automate-desktop-tonumber-text/"
---

You get this error when "Convert text to number" can't read the text it was given as a number. The text it was given appears in place of "…".

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts. "…" stands for a name or a value:

- Can't convert text '…' into a valid number (text provided is either in a non-recognizable format or contains too many characters).

## Possible causes and fixes

1. **The text has characters other than digits.** Examples are `$1,200`, `1200kg`, and `about 50`. Use "Replace text" to replace `$` or `kg` with nothing, and then convert the text. If you work with Japanese text, [change full-width digits to half-width]({{ '/en/recipes/text-cleanup/' | relative_url }}) first. One user reports that the comma in `1,234` converted without a problem, but it's safer to remove it. ([user post](https://samurai-emblem.com/2023/05/05/power-automate-desktop-tonumber-text/), our note)
2. **The text was empty.** This happens with a cell that has no value, or a field that couldn't be read. Use "If" to decide whether to use `0` or skip the item when the text is empty. (our note)
3. **There are characters you can't see that aren't ordinary spaces.** The action's description says that it ignores ordinary spaces. Text taken from the web can contain spaces that aren't ordinary ones. If "Trim text" doesn't fix the problem, remove them with "Replace text". (our note)
4. **A negative number is written in a different style.** Change `(500)`, or `▲500` in Japanese accounting data, to `-500`. (our note)
5. **The value didn't need to be a number.** Employee numbers, phone numbers, and postal codes lose the `0` at the beginning when you turn them into numbers. Keep them as text. (our note)

## Related errors

- [The types don't match, or an operator can't be applied]({{ '/en/errors/type-mismatch/' | relative_url }})
- [Provided text value can't be converted into a valid datetime]({{ '/en/errors/datetime-convert/' | relative_url }})
- [Can't read a CSV file, or the text is garbled]({{ '/en/errors/csv-read-failed/' | relative_url }})

## Related recipes

- [Pad numbers with zeros and add thousands separators]({{ '/en/recipes/text-number-format/' | relative_url }})

## Related feature articles

- [PAD actions: Text and date time]({{ '/en/features/pad-actions-text-datetime/' | relative_url }})
