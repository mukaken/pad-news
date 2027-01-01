---
layout: post
title: "PAD actions: Text and date time"
date: 2026-12-24 11:52:00 +0900
group: actions
categories: [features]
summary: "Covers 22 actions that extract, replace, split, and convert text, and calculate dates."
sources:
  - title: "Text actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "Date time actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/datetime"
---

These groups are essential when you clean up data. Regular expressions follow .NET syntax. Character positions are counted from 0.

The screenshots show each action's settings dialog just after you open the action in version 2612, in the Japanese version of the app. Select an image to enlarge it.

## Extract and find text (Text)

- **Get subtext**: Extracts part of the text by position and length.
  {% include shot.html file="features/text/02-get-subtext.webp" alt="Settings dialog of the Get subtext action, in Japanese" w="582" h="476" %}
- **Crop text**: Extracts the text before a marker, after a marker, or between two markers.
  {% include shot.html file="features/text/04-crop-text.webp" alt="Settings dialog of the Crop text action, in Japanese" w="620" h="429" %}
- **Parse text**: Searches for places that match specific text or a regular expression, and returns the position and the matching text. If nothing is found, the position is -1.
  {% include shot.html file="features/text/15-parse-text.webp" alt="Settings dialog of the Parse text action, in Japanese" w="582" h="523" %}
- **Recognize entities in text**: Finds entities of the type you select, such as dates, amounts of money, email addresses, or URLs, in text and puts them in a table. It supports 14 languages, but some types aren't available in every language.
  {% include shot.html file="features/text/18-recognize-entities-in-text.webp" alt="Settings dialog of the Recognize entities in text action, in Japanese" w="620" h="445" %}

## Clean up and change text

- **Trim text**: Removes extra whitespace from the beginning and end.
  {% include shot.html file="features/text/05-trim-text.webp" alt="Settings dialog of the Trim text action, in Japanese" w="620" h="335" %}
- **Pad text**: Adds characters until the text reaches a set length. Use it, for example, to turn "1" into "001".
  {% include shot.html file="features/text/03-pad-text.webp" alt="Settings dialog of the Pad text action, in Japanese" w="620" h="429" %}
- **Replace text**: Replaces every occurrence of the text it finds. You can also use regular expressions.
  {% include shot.html file="features/text/16-replace-text.webp" alt="Settings dialog of the Replace text action, in Japanese" w="620" h="570" %}
- **Change text case**: Changes the text to uppercase, lowercase, title case (only the first letter of each word capitalized), or sentence case (only the first letter of each sentence capitalized).
  {% include shot.html file="features/text/07-change-text-case.webp" alt="Settings dialog of the Change text case action, in Japanese" w="620" h="335" %}
- **Reverse text**: Reverses the order of the characters.
  {% include shot.html file="features/text/06-reverse-text.webp" alt="Settings dialog of the Reverse text action, in Japanese" w="620" h="295" %}
- **Append line to text**: Adds a new line at the end of the text.
  {% include shot.html file="features/text/01-append-line-to-text.webp" alt="Settings dialog of the Append line to text action, in Japanese" w="620" h="335" %}
- **Join text**: Joins the items of a list into a single piece of text, with a delimiter between them.
  {% include shot.html file="features/text/13-join-text.webp" alt="Settings dialog of the Join text action, in Japanese" w="582" h="393" %}
- **Split text**: Splits text into a list by a delimiter or regular expression.
  {% include shot.html file="features/text/14-split-text.webp" alt="Settings dialog of the Split text action, in Japanese" w="582" h="429" %}
- **Escape text for regular expression**: Lets symbols that have a special meaning in regular expressions be treated as plain characters.
  {% include shot.html file="features/text/17-escape-text-for-regular-expression.webp" alt="Settings dialog of the Escape text for regular expression action, in Japanese" w="620" h="295" %}
- **Create random text**: Creates text from a combination of uppercase letters, lowercase letters, numbers, and symbols. You can use it to create temporary passwords, for example.
  {% include shot.html file="features/text/12-create-random-text.webp" alt="Settings dialog of the Create random text action, in Japanese" w="620" h="523" %}
- **Create HTML content**: Lets you create HTML with formatting, images, and tables on screen. Its main purpose is to create the body of an email.
  {% include shot.html file="features/text/19-create-html-content.webp" alt="Settings dialog of the Create HTML content action, in Japanese" w="619" h="528" %}

## Convert to and from numbers and dates

- **Convert text to number**: Converts text made up of digits to a number you can calculate with.
  {% include shot.html file="features/text/08-convert-text-to-number.webp" alt="Settings dialog of the Convert text to number action, in Japanese" w="582" h="393" %}
- **Convert number to text**: Converts a number to text. You choose the number of decimal places and whether to use a thousands separator. The defaults are 2 decimal places and a thousands separator, so change them when you want to convert something like an ID number as is.
  {% include shot.html file="features/text/09-convert-number-to-text.webp" alt="Settings dialog of the Convert number to text action, in Japanese" w="620" h="382" %}
- **Convert text to datetime**: Converts text to a date and time. You can specify the original format, such as `yyyyMMdd`.
  {% include shot.html file="features/text/10-convert-text-to-datetime.webp" alt="Settings dialog of the Convert text to datetime action, in Japanese" w="582" h="393" %}
- **Convert datetime to text**: Converts a date and time to text in the format you want. It's the standard choice when you add a date to a file name.
  {% include shot.html file="features/text/11-convert-datetime-to-text.webp" alt="Settings dialog of the Convert datetime to text action, in Japanese" w="620" h="401" %}

## Date time

- **Get current date and time**: Gets the current date and time, or only today's date. You can also select the time zone.
  {% include shot.html file="features/date-time/03-get-current-date-and-time.webp" alt="Settings dialog of the Get current date and time action, in Japanese" w="582" h="393" %}
- **Add to datetime**: Adds seconds, minutes, hours, days, months, or years to a date and time. Use a negative number to subtract.
  {% include shot.html file="features/date-time/01-add-to-datetime.webp" alt="Settings dialog of the Add to datetime action, in Japanese" w="582" h="393" %}
- **Subtract dates**: Finds the difference between two dates and times in days, hours, minutes, or seconds. It subtracts "Subtract date" from "From date", so you generally put the later date and time in "From date".
  {% include shot.html file="features/date-time/02-subtract-dates.webp" alt="Settings dialog of the Subtract dates action, in Japanese" w="620" h="382" %}

## Related recipes

- [Pick phone numbers and invoice numbers out of text]({{ '/en/recipes/text-regex-extract/' | relative_url }})
- [Remove extra spaces and line breaks]({{ '/en/recipes/text-cleanup/' | relative_url }})
- [Pad numbers with zeros and add thousands separators]({{ '/en/recipes/text-number-format/' | relative_url }})
- [Turn text such as "December 25, 2026" into a date]({{ '/en/recipes/date-from-text/' | relative_url }})
- [Get the first and last day of this month]({{ '/en/recipes/date-month-range/' | relative_url }})
- [Don't run the flow on weekends and holidays]({{ '/en/recipes/date-skip-holiday/' | relative_url }})

## Related errors

- [Can't convert text into a valid number]({{ '/en/errors/number-convert/' | relative_url }})
- [Provided text value can't be converted into a valid datetime]({{ '/en/errors/datetime-convert/' | relative_url }})
- [The regular expression isn't valid]({{ '/en/errors/regex-invalid/' | relative_url }})
- [Start index or length is out of range]({{ '/en/errors/subtext-range/' | relative_url }})
- [The types don't match, or an operator can't be applied]({{ '/en/errors/type-mismatch/' | relative_url }})
