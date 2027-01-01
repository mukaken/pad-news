---
layout: post
title: "Call a web API and read values from the JSON"
date: 2026-12-25 16:30:00 +0900
group: web
categories: [recipes]
summary: "Get data such as weather or stock levels directly, without opening a web page. Convert the JSON to a custom object to read it."
sources:
  - title: "HTTP actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/web"
  - title: "Conditional actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "Variable actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "Loop actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

If a service offers an API (a way for other programs to get its data), using it is faster than working through the web pages, and changes to how the pages look don't affect it.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

1. **Invoke web service**:
   {% include shot.html file="features/http/03-invoke-web-service.webp" alt="Settings dialog of the Invoke web service action, in Japanese" w="582" h="689" %}
   - Enter the address of the API in "URL". If you're only reading data, leave "Method" set to "GET".
   - Change both "Accept" and "Content type" to `application/json`.
   - If the API needs a key, enter a name and value separated by a colon in "Custom headers", such as `Authorization: Bearer %ApiKey%`.
2. **If**: When `%StatusCode%` is "Not equal to (<>)" `200`, log it and stop the flow.
3. **Convert JSON to custom object**: Enter `%WebServiceResponse%` in "JSON". The result goes into `%JsonAsCustomObject%`.
   {% include shot.html file="features/variables/13-convert-json-to-custom-object.webp" alt="Settings dialog of the Convert JSON to custom object action, in Japanese" w="618" h="418" %}
4. From here, get each value by its name.

## How to get the values

This example assumes that you received the following JSON.

```json
{ "city": "Yokohama", "items": [ { "name": "Apples", "stock": 12 }, { "name": "Oranges", "stock": 0 } ] }
```

| Expression | Value |
|---|---|
| `%JsonAsCustomObject['city']%` | Yokohama |
| `%JsonAsCustomObject['items'][0]['name']%` | Apples |
| `%JsonAsCustomObject['items'].Count%` | 2 |

To process `items` in order, enter `%JsonAsCustomObject['items']%` in "Value to iterate" in **For each**.

## When you send data

Set "Method" to "POST" and write the JSON in "Request body". Turn off "Encode request body" under "Advanced". If you leave it on, the symbols in the JSON are changed to other characters before they arrive.

When data is added successfully, `%StatusCode%` can also be another value, such as `201`. Match the check in step 2 to the value given in the API's documentation.

## Watch out for

- **"Accept" and "Content type" are both set to `application/xml` by default**. For a JSON API, change both.
- **The action doesn't raise an error even when the response reports a failure**. Check `%StatusCode%` as in step 2, or turn on "Fail on error status" under "Advanced".
- **Don't write the key directly in the flow**. Retrieve it with "Get credential".
- **If an item doesn't exist, you get an error when you try to read it**. For items that might be missing, you can use `GetKeys` to list the names and check first (2612 and later).
- APIs that use NTLM authentication aren't supported. If your traffic goes through a company proxy, you might get an authentication error.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Browser automation and HTTP]({{ '/en/features/pad-actions-browser-http/' | relative_url }})
- [PAD actions: Conditionals, loops, flow control, and Run flow]({{ '/en/features/pad-actions-flow-control/' | relative_url }})
- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})

## Related recipes

- [Export a table on a web page to Excel]({{ '/en/recipes/web-table-to-excel/' | relative_url }})
- [Keep folders and recipients in a file outside the flow]({{ '/en/recipes/flow-settings-file/' | relative_url }})
- [Try again a few times until it works]({{ '/en/recipes/flow-retry/' | relative_url }})

## Related errors

- [Failed to invoke web service]({{ '/en/errors/web-service-failed/' | relative_url }})
- [Error parsing the JSON]({{ '/en/errors/json-error/' | relative_url }})
- [SSL trust and proxy (407) errors]({{ '/en/errors/web-ssl-proxy/' | relative_url }})
- [Column or property not found]({{ '/en/errors/column-not-found/' | relative_url }})
