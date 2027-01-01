---
layout: post
title: "Failed to invoke web service"
date: 2026-12-25 16:28:00 +0900
group: web
categories: [errors]
summary: "An API call returns a status code in the 400s or 500s, or doesn't connect. Start by reading the text of the response."
messages:
  - "Failed to invoke web service: …"
  - "Invalid header in custom headers"
  - "Directory doesn't exist"
  - "Invalid header in line '…' of custom headers."
  - "The directory to save the file to doesn't exist."
sources:
  - title: "Invoking a web service returns 400 (question and answers on teratail, in Japanese)"
    url: "https://teratail.com/questions/339100"
---

This error appears when "Invoke web service" doesn't get a successful response from the service.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts. "…" stands for a name or a value:

- Failed to invoke web service: …

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- Invalid header in custom headers
- Directory doesn't exist

Our translation of messages in the Japanese app. The English app may word them differently:

- Invalid header in line '…' of custom headers.
- The directory to save the file to doesn't exist.

## Possible causes and fixes

1. **First, read what the service says.** "Fail on error status" under "Advanced" is off by default. When it's off, the flow doesn't stop even if the service returns 400 or 500, and the result goes into `%StatusCode%` and `%WebServiceResponse%`. If you turned it on, turn it off for now and read the text of the response. (in-app help, our note)
   - If you leave it off, check `%StatusCode%` with "If" in the next action. Otherwise, the flow carries on without you noticing the failure.
2. **The service returns 400.** When you send JSON, turn off "Encode request body" under "Advanced", and change "Content type" to `application/json`. (our note) In one user's question, which didn't involve JSON, the service returned "message: must not be empty" while the setting was on, and turning it off fixed the problem. ([user post](https://teratail.com/questions/339100))
3. **The service returns 401 or 403.** Check whether the key or token has expired, and how the headers are written. In "Custom headers", write one header per line in the form `name: value`. (our note) This action doesn't work with services that use NTLM authentication, one of the ways to verify Windows users. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/web#invokewebservicebase))
4. **The service returns 404.** Check for typing mistakes if you copied the URL by hand, and check that no variable in it is empty. (our note)
5. **The call times out.** If the service is slow to respond, increase "Connection timeout". (our note)
6. **The service returns 407, or you get a certificate error.** See [SSL trust and proxy (407) errors]({{ '/en/errors/web-ssl-proxy/' | relative_url }}).

## Related errors

- [SSL trust and proxy (407) errors]({{ '/en/errors/web-ssl-proxy/' | relative_url }})
- [Error parsing the JSON]({{ '/en/errors/json-error/' | relative_url }})
- [Failed to download from the web]({{ '/en/errors/web-download-failed/' | relative_url }})

## Related recipes

- [Call a web API and read values from the JSON]({{ '/en/recipes/web-api-json/' | relative_url }})

## Related feature articles

- [PAD actions: Browser automation and HTTP]({{ '/en/features/pad-actions-browser-http/' | relative_url }})
