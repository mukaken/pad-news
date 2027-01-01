---
layout: post
title: "Error parsing the JSON"
date: 2026-12-25 16:48:00 +0900
group: data
categories: [errors]
summary: "Split the problem in two: the response was an error page instead of JSON, or the text you put together yourself was malformed."
messages:
  - "Error parsing the JSON"
  - "Error parsing the custom object"
  - "Error creating the custom object"
  - "Error converting the custom object to JSON"
sources:
  - title: "How to handle null in JSON (Qiita, by sys_zero, December 2021, in Japanese)"
    url: "https://qiita.com/sys_zero/items/b866b4d76ec2d34d1d10"
---

"Convert JSON to custom object" gives this error when it can't read the text you passed as JSON. Start by opening the variable you're passing and looking at its contents.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- Error parsing the JSON

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- Error parsing the custom object

Our translation of messages in the Japanese app. The English app may word them differently:

- Error creating the custom object
- Error converting the custom object to JSON

## Possible causes and fixes

1. **The content isn't JSON.** If it starts with `<html>`, it's a sign-in page or an error page. Fix the API call instead. The content can also be empty. (our note)
2. **There's extra text around it.** Generative AI responses sometimes have explanations or ` ``` ` before and after the JSON. Use "Parse text" to extract the part from `{` to `}`. (our note)
3. **The text you put together yourself is malformed.** Look for a `,` after the last item, a `"` that isn't closed, and a `"` or line break inside a value. Instead of joining values as text, create a custom object and pass it to "Convert custom object to JSON", which takes care of the special characters for you. (our note)
4. **A value was `null`.** Even if the conversion works, a later comparison or write can stop the flow. A user post looks into how to handle `null` items. Use "If" to check whether the value is empty before you use it. ([user post](https://qiita.com/sys_zero/items/b866b4d76ec2d34d1d10), our note)

## Related errors

- [Failed to invoke web service]({{ '/en/errors/web-service-failed/' | relative_url }})
- [Column or property not found]({{ '/en/errors/column-not-found/' | relative_url }})
- [Expression must be a list, datatable, or datarow]({{ '/en/errors/foreach-type/' | relative_url }})

## Related recipes

- [Call a web API and read values from the JSON]({{ '/en/recipes/web-api-json/' | relative_url }})

## Related feature articles

- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})
- [PAD actions: Browser automation and HTTP]({{ '/en/features/pad-actions-browser-http/' | relative_url }})
