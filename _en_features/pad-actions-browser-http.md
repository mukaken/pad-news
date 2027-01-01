---
layout: post
title: "PAD actions: Browser automation and HTTP"
date: 2026-12-24 11:47:00 +0900
group: actions
categories: [features]
summary: "Covers 23 actions that open, fill in, and read web pages, and 3 actions that call APIs and download files."
sources:
  - title: "Browser automation actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/webautomation"
  - title: "HTTP actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/web"
  - title: "Migration to Manifest V3 (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/manifest"
---

You first open a browser with one of the "Launch" actions, then pass the resulting browser variable to the actions that follow. There are two ways to control the browser: the Power Automate extension (the default) and WebDriver. The one you choose must be installed on the PC (see the [article on installation]({{ '/en/features/pad-features-install/' | relative_url }}) for how to set them up). WebDriver doesn't work with Internet Explorer, and it can connect only to browsers that the flow launched.

The screenshots show each action's settings dialog just after you open the action in version 2612, in the Japanese version of the app. Select an image to enlarge it.

## Open, close, and navigate the browser

- **Launch new Microsoft Edge**: Opens Edge, or attaches to an Edge window that's already open.
  {% include shot.html file="features/browser-automation/06-launch-new-microsoft-edge.webp" alt="Settings dialog of the Launch new Microsoft Edge action, in Japanese" w="582" h="471" %}
- **Launch new Chrome**: Opens Chrome, or attaches to a Chrome window that's already open.
  {% include shot.html file="features/browser-automation/05-launch-new-chrome.webp" alt="Settings dialog of the Launch new Chrome action, in Japanese" w="582" h="471" %}
- **Launch new Firefox**: Opens Firefox, or attaches to a Firefox window that's already open.
  {% include shot.html file="features/browser-automation/04-launch-new-firefox.webp" alt="Settings dialog of the Launch new Firefox action, in Japanese" w="582" h="471" %}
- **Launch new Internet Explorer**: Opens Internet Explorer or the built-in "automation browser". The automation browser is planned for deprecation. In March 2026, Microsoft announced plans to remove it in a release 12 to 18 months later, though the timing might change. After that, flows that still use it stop working. Don't use it in new flows, and move existing flows to an alternative such as Edge in IE mode.
  {% include shot.html file="features/browser-automation/03-launch-new-internet-explorer.webp" alt="Settings dialog of the Launch new Internet Explorer action, in Japanese" w="582" h="423" %}
- **Create new tab**: Adds a tab with the URL you specify to an open browser. It works in Edge, Chrome, and Firefox. The new tab gets its own variable, so use that variable to work with the tab.
  {% include shot.html file="features/browser-automation/07-create-new-tab.webp" alt="Settings dialog of the Create new tab action, in Japanese" w="582" h="394" %}
- **Go to web page**: Goes to the URL you specify. It can also go back, go forward, and reload.
  {% include shot.html file="features/browser-automation/08-go-to-web-page.webp" alt="Settings dialog of the Go to web page action, in Japanese" w="582" h="393" %}
- **Close web browser**: Closes the browser.
  {% include shot.html file="features/browser-automation/13-close-web-browser.webp" alt="Settings dialog of the Close web browser action, in Japanese" w="582" h="393" %}

## Interact with a page

- **Click link on web page**: Clicks a link or another element. You can also choose a right-click, a double-click, or a click that uses the physical mouse.
  {% include shot.html file="features/browser-automation/09-click-link-on-web-page.webp" alt="Settings dialog of the Click link on web page action, in Japanese" w="582" h="393" %}
- **Click download link on web page**: Clicks a link and saves the file. It works only in Internet Explorer, which is no longer supported, so use the HTTP actions now.
  {% include shot.html file="features/browser-automation/10-click-download-link-on-web-page.webp" alt="Settings dialog of the Click download link on web page action, in Japanese" w="582" h="393" %}
- **Press button on web page**: Presses a button.
  {% include shot.html file="features/browser-automation-web-form-filling/06-press-button-on-web-page.webp" alt="Settings dialog of the Press button on web page action, in Japanese" w="582" h="393" %}
- **Populate text field on web page**: Enters text in an input field. By default, it enters the text one character at a time, as if you were typing.
  {% include shot.html file="features/browser-automation-web-form-filling/02-populate-text-field-on-web-page.webp" alt="Settings dialog of the Populate text field on web page action, in Japanese" w="582" h="481" %}
- **Focus text field on web page**: Puts the cursor in an input field and scrolls the page until the field is visible.
  {% include shot.html file="features/browser-automation-web-form-filling/01-focus-text-field-on-web-page.webp" alt="Settings dialog of the Focus text field on web page action, in Japanese" w="582" h="393" %}
- **Set check box state on web page**: Selects or clears a check box.
  {% include shot.html file="features/browser-automation-web-form-filling/03-set-check-box-state-on-web-page.webp" alt="Settings dialog of the Set check box state on web page action, in Japanese" w="582" h="393" %}
- **Select radio button on web page**: Selects a radio button.
  {% include shot.html file="features/browser-automation-web-form-filling/04-select-radio-button-on-web-page.webp" alt="Settings dialog of the Select radio button on web page action, in Japanese" w="582" h="393" %}
- **Set drop-down list value on web page**: Selects an item from a list by name or number.
  {% include shot.html file="features/browser-automation-web-form-filling/05-set-drop-down-list-value-on-web-page.webp" alt="Settings dialog of the Set drop-down list value on web page action, in Japanese" w="582" h="393" %}
- **Hover mouse over element on web page**: Moves the mouse over an element.
  {% include shot.html file="features/browser-automation/12-hover-mouse-over-element-on-web-page.webp" alt="Settings dialog of the Hover mouse over element on web page action, in Japanese" w="582" h="393" %}
- **Run JavaScript function on web page**: Runs a JavaScript function in the page and receives its return value. It doesn't work in Firefox. It also doesn't work if the browser's developer tools are disabled, for example by a company policy.
  {% include shot.html file="features/browser-automation/11-run-javascript-function-on-web-page.webp" alt="Settings dialog of the Run JavaScript function on web page action, in Japanese" w="582" h="398" %}

## Read a page and wait for it

- **Extract data from web page**: Extracts values, lists, and tables, and puts them in a variable or in Excel. It can also move through paged results and collect data from several pages at once.
  {% include shot.html file="features/browser-automation-web-data-extraction/01-extract-data-from-web-page.webp" alt="Settings dialog of the Extract data from web page action, in Japanese" w="582" h="408" %}
- **Get details of web page**: Gets the title, text, source, current URL, and so on.
  {% include shot.html file="features/browser-automation-web-data-extraction/02-get-details-of-web-page.webp" alt="Settings dialog of the Get details of web page action, in Japanese" w="582" h="393" %}
- **Get details of element on web page**: Gets the text or attribute values of an element.
  {% include shot.html file="features/browser-automation-web-data-extraction/03-get-details-of-element-on-web-page.webp" alt="Settings dialog of the Get details of element on web page action, in Japanese" w="582" h="393" %}
- **Take screenshot of web page**: Captures the whole page or a single element as an image and saves it to the clipboard (default) or a file.
  {% include shot.html file="features/browser-automation-web-data-extraction/04-take-screenshot-of-web-page.webp" alt="Settings dialog of the Take screenshot of web page action, in Japanese" w="582" h="393" %}
- **If web page contains**: Branches the flow depending on whether specific text or a specific element is on the page.
  {% include shot.html file="features/browser-automation/01-if-web-page-contains.webp" alt="Settings dialog of the If web page contains action, in Japanese" w="582" h="395" %}
- **Wait for web page content**: Waits until text or an element appears or disappears.
  {% include shot.html file="features/browser-automation/02-wait-for-web-page-content.webp" alt="Settings dialog of the Wait for web page content action, in Japanese" w="582" h="442" %}

## HTTP

These actions exchange data with the web and with APIs without using a browser. They don't support NTLM authentication.

- **Download from web**: Gets a file or text from a URL.
  {% include shot.html file="features/http/02-download-from-web.webp" alt="Settings dialog of the Download from web action, in Japanese" w="582" h="417" %}
- **Invoke web service**: Calls REST and other APIs. You can specify the method (such as GET or POST), the headers, and the body, and you can attach files with POST and PUT. It returns the response and the status code. By default, the action continues as if it succeeded even when the service returns an error response. To stop on errors, turn on "Fail on error status" or branch on the status code.
  {% include shot.html file="features/http/03-invoke-web-service.webp" alt="Settings dialog of the Invoke web service action, in Japanese" w="582" h="689" %}
- **Invoke SOAP web service**: Calls a SOAP web service. It has a screen for building the request body from a WSDL.
  {% include shot.html file="features/http/01-invoke-soap-web-service.webp" alt="Settings dialog of the Invoke SOAP web service action, in Japanese" w="582" h="549" %}

## An action not yet in the official reference

{% include plan-line.html plan="unclear" text="Not in the official list yet, so we couldn't confirm the terms." %}

- **Get web control**: Stores in a variable a web element whose target changes based on runtime values. Added in 2606.
  {% include shot.html file="features/browser-automation-web-data-extraction/05-get-web-control.webp" alt="Settings dialog of the Get web control action, in Japanese" w="620" h="295" %}

## Related recipes

- [Wait for a web page to appear before you act]({{ '/en/recipes/web-wait-load/' | relative_url }})
- [Fill in a web form from an Excel list, one row at a time]({{ '/en/recipes/web-form-from-excel/' | relative_url }})
- [Export a table on a web page to Excel]({{ '/en/recipes/web-table-to-excel/' | relative_url }})
- [Sign in to a website without writing the password in the flow]({{ '/en/recipes/web-login/' | relative_url }})
- [Work in a browser tab that's already open]({{ '/en/recipes/web-attach-tab/' | relative_url }})
- [Download a file from the web to a set folder]({{ '/en/recipes/web-download-file/' | relative_url }})
- [Call a web API and read values from the JSON]({{ '/en/recipes/web-api-json/' | relative_url }})

## Related errors

- [Element with the selector not found]({{ '/en/errors/web-element-not-found/' | relative_url }})
- [Can't click a link or press a button on a web page]({{ '/en/errors/web-click-failed/' | relative_url }})
- [Failed to assume control of the browser]({{ '/en/errors/browser-control-failed/' | relative_url }})
- [Communication with the browser failed (browser extension errors)]({{ '/en/errors/browser-extension/' | relative_url }})
- [Can't select from a drop-down list, or extract web data]({{ '/en/errors/web-dropdown-extract/' | relative_url }})
- [Failed to invoke web service]({{ '/en/errors/web-service-failed/' | relative_url }})
- [See all browser and web errors]({{ '/en/errors/#web' | relative_url }})
