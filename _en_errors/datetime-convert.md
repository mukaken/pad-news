---
layout: post
title: "Provided text value can't be converted into a valid datetime"
date: 2026-12-25 16:44:00 +0900
group: data
categories: [errors]
summary: "When text such as December 25, 2026 or 20261225 can't be turned into a datetime. How to write a custom format, and how to handle Japanese era years."
messages:
  - "Provided text value can't be converted into a valid datetime"
sources:
  - title: "Convert a text value to datetime (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/convert-text-datetime"
  - title: "The working folder for an EXE, and converting Japanese era dates (note, by keitafukui, April 2025, in Japanese)"
    url: "https://note.com/keitafukui/n/n5c72ef17d5e0"
---

This error appears when "Convert text to datetime" can't read the text it was given as a date and time.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- Provided text value can't be converted into a valid datetime

## Possible causes and fixes

1. **The text isn't in a standard form.** Text such as `20261225` sometimes can't be read as it is. Turn on "Date is represented in custom format", and describe how the text is arranged in "Custom format". ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/convert-text-datetime))
   - `20261225`: `yyyyMMdd`
   - `December 25, 2026`: `MMMM d, yyyy`
   - `2026/12/25 9:05`: `yyyy/MM/dd H:mm`
2. **Uppercase and lowercase are mixed up.** The month is `MM`, minutes are `mm`, and hours on the 24-hour clock are `HH`. If you swap `mm` and `MM`, the text can't be read, or you get the wrong date and time. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/convert-text-datetime))
3. **The number of digits doesn't match.** For `1/5`, use a single `M` and a single `d`. `MM` and `dd` are for two-digit numbers such as `01` and `05`. (our note)
4. **The value is empty or has extra characters.** Remove spaces before and after the text, and days of the week such as "(Fri)". Use "If" to skip the conversion when the value is empty. (our note)
5. **The year is a Japanese era year.** If you work with Japanese text, you might see years such as `令和8年` (Reiwa 8, which is 2026). Microsoft's documentation doesn't say whether text with an era name can be converted as it is. One user post describes changing full-width digits to half-width, and then getting the Western year with "Convert text to datetime". If you don't want the result to depend on the PC's settings, take out the number, add 2018 for a Reiwa year to get the Western year, and then convert it. ([user post](https://note.com/keitafukui/n/n5c72ef17d5e0), our note)
6. **The PC's regional settings are different.** If you don't specify a format, the text is read according to the Windows settings. Depending on the PC's region, `01/02/2026` can become February 1 instead of January 2. Always specify the format. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/convert-text-datetime), our note)

## Related errors

- [The types don't match, or an operator can't be applied]({{ '/en/errors/type-mismatch/' | relative_url }})
- [Can't convert text into a valid number]({{ '/en/errors/number-convert/' | relative_url }})
- [File or folder not found]({{ '/en/errors/file-not-found/' | relative_url }})

## Related recipes

- [Turn text such as "December 25, 2026" into a date]({{ '/en/recipes/date-from-text/' | relative_url }})

## Related feature articles

- [PAD actions: Text and date time]({{ '/en/features/pad-actions-text-datetime/' | relative_url }})
