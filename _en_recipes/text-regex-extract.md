---
layout: post
title: "Pick phone numbers and invoice numbers out of text"
date: 2026-12-25 16:18:00 +0900
group: text
categories: [recipes]
summary: "Use regular expressions to find text that follows a set pattern. Includes a table of patterns you'll use often."
sources:
  - title: "Text actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "Conditional actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

To find things that follow a set pattern, such as ZIP codes, amounts, and invoice numbers, you use a notation called regular expressions. It finds them even when their position changes every time.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. **Parse text**: Enter the variable that holds the original text in "Text to Parse" and the pattern you're looking for in "Text to Find". Example: `[0-9]{3}-[0-9]{3}-[0-9]{4}`
   {% include shot.html file="features/text/15-parse-text.webp" alt="Settings dialog of the Parse text action, in Japanese" w="582" h="523" %}
2. Turn on "Is regular expression".
3. If you need only one match, leave "First occurrence only" on. The result goes into `%Match%`. If you want all the matches, turn it off. The results go into the list `%Matches%`.
4. **If**: Add a branch for when nothing is found. Enter `%Position%` in "First operand", set "Operator" to "Equal to (=)", and enter `-1` in "Second operand". When you turn off "First occurrence only", `%Position%` isn't created, so check whether `%Matches.Count%` is `0` instead.
   {% include shot.html file="features/conditionals/05-if.webp" alt="Settings dialog of the If action, in Japanese" w="658" h="388" %}

## Common patterns

| What to find | Text to Find |
|---|---|
| US ZIP code | `(?<![0-9-])[0-9]{5}(-[0-9]{4})?(?![0-9-])` |
| US phone number (555-123-4567) | `[0-9]{3}-[0-9]{3}-[0-9]{4}` |
| Date (12/25/2026) | `[0-9]{1,2}/[0-9]{1,2}/[0-9]{4}` |
| Amount (12,300 yen) | `[0-9,]+ yen` |
| Email address | `[A-Za-z0-9._+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+` |
| Only what comes after "Invoice number:" | `(?<=Invoice number:\s*)[A-Za-z0-9-]+` |

- In the ZIP code pattern, `(?<![0-9-])` at the start and `(?![0-9-])` at the end keep it from picking up part of a longer number, such as a phone number.
- The last pattern leaves the marker "Invoice number:" out of the result and extracts only the letters, digits, and hyphens after it.

## Without regular expressions

If there are clear markers, **Crop text** is easier. Change "Mode" to "Get text between the two specified flags", then enter `Name:` in "Start flag" and the next item, `Address:`, in "End flag". `%IsFlagFound%` tells you whether the text was found. The result can have a line break left at the end, so follow it with "Trim text".

## Watch out for

- **You don't get an error when nothing is found**. The flow carries on with an empty value, so include the branch in step 4.
- **`\d` also matches full-width digits, the wide digits used in Japanese text**. To find only regular digits, write `[0-9]` as in the table.
- **In Japanese text, a colon can be full-width or half-width, and the two are different characters**. If either one is possible, write `Invoice number[：:]`.
- To include `%` in the text to find, write `%%`.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Text and date time]({{ '/en/features/pad-actions-text-datetime/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})

## Related recipes

- [Save Outlook attachments in bulk]({{ '/en/recipes/mail-save-attachments/' | relative_url }})
- [Get the invoice number and amount from a PDF]({{ '/en/recipes/pdf-extract-fields/' | relative_url }})
- [Remove extra spaces and line breaks]({{ '/en/recipes/text-cleanup/' | relative_url }})

## Related errors

- [The regular expression isn't valid]({{ '/en/errors/regex-invalid/' | relative_url }})
