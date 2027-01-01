---
layout: post
title: "Start index or length is out of range"
date: 2026-12-25 16:46:00 +0900
group: data
categories: [errors]
summary: "Get subtext tried to take characters past the end of the text. How to prepare for values of different lengths."
messages:
  - "Start index or length are out of range: start index and length add up to …, but the text is only … characters long."
  - "Start index or length are out of range: start index is …, but the text is only … characters long."
  - "Start index or length are out of range: start index can't be less than 0."
---

This error means that when you cut out part of a text, you pointed to a place beyond its actual length. The message shows the position you specified and the actual number of characters.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Our translation of messages in the Japanese app. The English app may word them differently. "…" stands for a name or a value:

- Start index or length are out of range: start index and length add up to …, but the text is only … characters long.
- Start index or length are out of range: start index is …, but the text is only … characters long.
- Start index or length are out of range: start index can't be less than 0.

## Possible causes and fixes

1. **You're counting from 1.** The first character is number 0. To start from the fourth character, set "Character position" to `3`. (our note)
2. **Some of the values are short.** You're trying to take a fixed number of characters from values of different lengths. Check `%Text.Length%` with "If" first. (our note)
3. **You only wanted everything up to the end.** Set "Length" to "End of text", and you don't have to count characters. (our note)
4. **You want to take characters from the end.** For the last four characters, set "Character position" to `%Text.Length - 4%`. For a value shorter than four characters, this gives a negative number, so check the length first. (our note)
5. **Counting by position isn't a good fit for the value.** If the parts of the value are separated by "-" or "_", "Split text" is safer. (our note)

## Related errors

- [Index is out of range]({{ '/en/errors/index-out-of-range/' | relative_url }})
- [The regular expression isn't valid]({{ '/en/errors/regex-invalid/' | relative_url }})
- [Can't convert text into a valid number]({{ '/en/errors/number-convert/' | relative_url }})

## Related feature articles

- [PAD actions: Text and date time]({{ '/en/features/pad-actions-text-datetime/' | relative_url }})
