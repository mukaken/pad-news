---
layout: post
title: "PAD actions: SAP automation"
date: 2026-12-24 11:58:00 +0900
group: actions
categories: [features]
summary: "Covers 11 actions that log in to SAP GUI, start transactions, and enter text and click on screens."
sources:
  - title: "SAP automation actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/sap"
---

You need SAP GUI 7.50 or later. If the actions don't work, check [the official steps for enabling SAP GUI scripting](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/sap-gui-scripting-configuration). You specify screen elements by the IDs that SAP assigns to them. If you don't know an ID, you can point to the element on the SAP screen from the action's settings dialog to capture it. You can have up to 6 sessions open at the same time on one SAP system.

The screenshots show each action's settings dialog just after you open the action in version 2612, in the Japanese version of the app. Select an image to enlarge it.

## Connect and close

- **Launch SAP**: Opens SAP GUI and logs in. It supports manual login and single sign-on. If the user is already logged in, by default the login made by this action is ended. You can change this with "Multiple logon options".
  {% include shot.html file="features/sap-automation/01-launch-sap.webp" alt="Settings dialog of the Launch SAP action, in Japanese" w="582" h="606" %}
- **Attach**: Attaches to an SAP window that's already open.
  {% include shot.html file="features/sap-automation-advanced/01-attach-to-running-sap.webp" alt="Settings dialog of the Attach action, in Japanese" w="582" h="393" %}
- **Create new SAP session**: Opens another session on the same system.
  {% include shot.html file="features/sap-automation/02-create-new-sap-session.webp" alt="Settings dialog of the Create new SAP session action, in Japanese" w="582" h="393" %}
- **Close SAP connection**: Closes the connection and also closes the windows connected through it.
  {% include shot.html file="features/sap-automation/07-close-sap-connection.webp" alt="Settings dialog of the Close SAP connection action, in Japanese" w="582" h="393" %}

## Navigate

- **Start SAP transaction**: Opens a screen by its transaction code.
  {% include shot.html file="features/sap-automation/05-start-sap-transaction.webp" alt="Settings dialog of the Start SAP transaction action, in Japanese" w="582" h="393" %}
- **End SAP transaction**: Ends the current transaction and returns to the initial menu.
  {% include shot.html file="features/sap-automation/06-end-sap-transaction.webp" alt="Settings dialog of the End SAP transaction action, in Japanese" w="582" h="393" %}
- **Select SAP menu item**: Selects a menu item. The name must exactly match what SAP shows in its display language.
  {% include shot.html file="features/sap-automation/04-select-sap-menu-item.webp" alt="Settings dialog of the Select SAP menu item action, in Japanese" w="582" h="393" %}
- **Select SAP navigation item**: Selects an item on the application toolbar.
  {% include shot.html file="features/sap-automation/03-select-sap-navigation-item.webp" alt="Settings dialog of the Select SAP navigation item action, in Japanese" w="582" h="393" %}

## Work with screen elements

- **Click SAP UI element**: Clicks an element such as a button, check box, list, or table cell.
  {% include shot.html file="features/sap-automation/08-click-sap-ui-element.webp" alt="Settings dialog of the Click SAP UI element action, in Japanese" w="582" h="393" %}
- **Populate SAP text field in element**: Enters text in an input field.
  {% include shot.html file="features/sap-automation/10-populate-sap-text-field-element.webp" alt="Settings dialog of the Populate SAP text field in element action, in Japanese" w="582" h="427" %}
- **Get details of SAP UI element**: Gets the text or an attribute value of an element.
  {% include shot.html file="features/sap-automation/09-get-details-of-sap-ui-element.webp" alt="Settings dialog of the Get details of SAP UI element action, in Japanese" w="582" h="416" %}

Screens that open in SAP's embedded browser (Web Dynpro) can't be operated with these actions or with the UI automation or browser automation actions. The official documentation suggests opening the page directly in a regular browser and using the [browser automation]({{ '/en/features/pad-actions-browser-http/' | relative_url }}) actions.
