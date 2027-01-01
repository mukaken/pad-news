---
layout: post
title: "Sign in to a website without writing the password in the flow"
date: 2026-12-25 16:27:00 +0900
group: web
categories: [recipes]
summary: "Store the user name and password separately as a credential, and retrieve them only when the flow runs."
sources:
  - title: "Power Automate secret variables actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/powerautomatesecretvariables"
  - title: "Browser automation actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/webautomation"
  - title: "Use passwords (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/use-passwords"
  - title: "Automate webpages (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/automation-web"
---

If you write a password in "Set variable", anyone who opens the flow can see it. Keep it in a Power Automate credential instead, and retrieve it only when you use it.

Action and setting names follow Microsoft's English documentation for the actions. These steps were put together from the official documentation and haven't been run from start to finish yet. Try them on copied files or test data before you use them for real.
{: .muted}

The screenshots come from the Japanese version of the app (2612). They show each settings dialog just after the action is opened, so the values from the steps aren't filled in yet. The fields can change depending on what you choose. Select an image to enlarge it.
{: .muted}

## Steps

{% include plan-line.html plan="paid" %}

1. In the Power Automate portal, create a credential with the user name and password for the site.
2. **Get credential**: Select the credential you created. The result goes into `%Credential%`.
3. **Launch new Microsoft Edge**: Enter the address of the sign-in page in "Initial URL".
   {% include shot.html file="features/browser-automation/06-launch-new-microsoft-edge.webp" alt="Settings dialog of the Launch new Microsoft Edge action, in Japanese" w="582" h="471" %}
4. **Populate text field on web page**: Enter `%Credential.Username%` in the user name box.
   {% include shot.html file="features/browser-automation-web-form-filling/02-populate-text-field-on-web-page.webp" alt="Settings dialog of the Populate text field on web page action, in Japanese" w="582" h="481" %}
5. **Populate text field on web page**: Enter `%Credential.Password%` in the password box.
6. **Press button on web page**: Press the sign-in button.
7. **Wait for web page content**: Wait until something that only signed-in users see (their name or a sign-out button) appears.
   {% include shot.html file="features/browser-automation/02-wait-for-web-page-content.webp" alt="Settings dialog of the Wait for web page content action, in Japanese" w="582" h="442" %}

## When you can't use credentials

{% include plan-line.html plan="free" %}

To use credentials, you need Power Automate Premium or a trial. If you don't have one, you have these two options.

- **Have someone type it in every time the flow runs**: Set "Input type" in "Display input dialog" to "Password". The characters they type aren't shown on the screen. However, the result, `%UserInput%`, is ordinary text. Right-click it in the variables pane and select "Mark as sensitive".
- **Enter it directly in the action's field**: With the toggle to the left of "Text" in the action that fills in the box, you can choose "Direct encrypted input", the input method that stores the value encrypted. The value works only on the PC where you saved it.

## Watch out for

- **Marking a variable as "sensitive" doesn't protect a password that's written directly in the flow**. Microsoft's documentation also tells you not to write one in "Set variable" and similar places.
- **Don't automate two-factor authentication, such as codes sent to a phone**. Instead, have a person finish signing in, and then attach to that browser.
- **If the wrong password is entered repeatedly, the account can be locked**. Don't set an automatic retry on the sign-in actions.
- If you're already signed in, the text boxes don't appear. Start with "If web page contains", and run steps 4 to 6 only when the text boxes are there.

## See the settings screens

These articles show and explain the settings of the actions used here.

- [PAD actions: Cryptography, credentials, and environment variables]({{ '/en/features/pad-actions-security-environment/' | relative_url }})
- [PAD actions: Browser automation and HTTP]({{ '/en/features/pad-actions-browser-http/' | relative_url }})

## Related recipes

- [Work in a browser tab that's already open]({{ '/en/recipes/web-attach-tab/' | relative_url }})
- [Wait for a web page to appear before you act]({{ '/en/recipes/web-wait-load/' | relative_url }})
- [Ask the user to choose before the flow runs]({{ '/en/recipes/flow-ask-user/' | relative_url }})

## Related errors

- [Failed to get credential]({{ '/en/errors/credential-get-failed/' | relative_url }})
- [Element with the selector not found]({{ '/en/errors/web-element-not-found/' | relative_url }})
