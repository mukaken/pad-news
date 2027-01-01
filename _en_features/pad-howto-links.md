---
layout: post
title: "Browse by task: a roundup of official PAD how-to articles"
date: 2026-12-24 11:40:00 +0900
group: howto
categories: [features]
summary: "A collection of links to all the PAD how-to articles on Microsoft Learn, arranged by purpose, such as variables, Excel, web, and images."
sources:
  - title: "Introduction to desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction"
  - title: "VBScript deprecation: Frequently asked questions (Windows IT Pro Blog)"
    url: "https://techcommunity.microsoft.com/blog/windows-itpro-blog/vbscript-deprecation-frequently-asked-questions/4581478"
  - title: "Deprecation of Basic authentication in Exchange Online (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/deprecation-of-basic-authentication-exchange-online"
  - title: "Modern authentication methods now needed to continue syncing Outlook email in non-Microsoft email apps (Microsoft Support)"
    url: "https://support.microsoft.com/en-us/topic/c5d65390-9676-4763-b41f-d7986499a90d"
---

Besides the descriptions of features and actions, Microsoft Learn has articles that explain how to do specific tasks. This page lists all of them by purpose. The linked articles are on Microsoft Learn.

## Variables

- [Check whether a variable is numeric](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/check-if-variable-numeric)
- [Delete a column from a data table](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/delete-column-datatable) (This is an old method that uses Excel. You can now delete a column directly with the "Delete column from data table" action.)
- [Convert text to a date and time](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/convert-text-datetime)
- [Pass a data table from a cloud flow](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/passing-datatable)
- [Use AND and OR in conditions](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/logical-operations-conditional-statements)

## Email

- [Add images to the body of an email](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/add-images-email-messages)
- [Use a shared mailbox](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/outlook-shared-mailbox)
- [Use email with an account that has two-step verification](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/automate-emails-accounts-two-step-verification) (This method uses an app password. It no longer works for sending or receiving Outlook.com email or for receiving Microsoft 365 email. It's also set to stop working for sending from Microsoft 365.)

## Excel and Word

VBScript is set to be retired from Windows. It will be off by default in Windows versions released in 2027 or later, and it is planned to be removed after that. If you're building something new, you can use the "Resize columns or rows in Excel worksheet" action for column widths and the "Read from Word document" action for text in Word.

- [Convert a CSV file to Excel](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/convert-csv-excel)
- [Run an Excel macro](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/run-macros-excel)
- [Run SQL queries on an Excel file](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/sql-queries-excel)
- [Autofit column widths with VBScript](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/autofit-excel-columns-vbscript)
- [Unhide hidden worksheets with VBScript](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/unhide-excel-worksheets-vbscript)
- [Convert Excel to PDF with VBScript](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/convert-excel-pdf-vbscript)
- [Extract text from Word with VBScript](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/extract-text-word-document)
- [Extract data from a Word table](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/extract-data-from-word-table)

## Images and OCR

- [Use image recognition on PCs with different screen resolutions](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/image-recognition-screen-resolution)
- [Read documents that mix several languages with OCR](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/ocr-multilingual-documents)
- [Print an image](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/print-images)

## Windows and desktop apps

- [Identify a window by its handle](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/identify-window-handle)
- [Close a window by its process ID](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/close-window-process-id)
- [Extract the attributes of elements in a window](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/extract-attributes-window-elements)
- [Make sure a window comes to the front](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/ensure-windows-become-focused)
- [Get the position and size of a window](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/get-position-size-window)
- [Control apps with keyboard shortcuts](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/automate-applications-keyboard-shortcuts)
- [Automate with the mouse, keyboard, and OCR](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/automate-using-mouse-keyboard-ocr)
- [Work with elements that depend on how the window is displayed](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/access-elements-depend-window)
- [Automate Java apps](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/java)
- [Enable SAP GUI scripting](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/sap-gui-scripting-configuration)
- [What to do when PAD freezes with remote control software such as TeamViewer](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/handle-issues-when-using-remote-desktop-applications)
- [Set up opening a terminal session](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/terminal-emulation-open-new-session)
- [Change the timeout for UI and browser automation](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/ui-automation-change-timeout-configuration)

## Web pages

- [Handle links that open in a new tab](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/links-open-new-tabs) (The automation browser, which comes up first in the article, is to be deprecated, so use the other methods.)
- [Get information from a web page](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/retrieve-details-web-page)
- [Get the position and size of a web element](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/get-coordinates-size-web-element)
- [Click a web element with the physical mouse](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/send-physical-clicks-web-element)
- [Click every link in a list, one after another](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/click-elements-list-links)
- [Work with the browser's save, open, and upload dialogs](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/automate-browser-prompts)
- [Scroll a web page](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/scroll-web-page)
- [Work with elements inside an iframe](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/handle-iframes)
- [Enter text and click with JavaScript](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/populate-text-fields-click-links-javascript)

## Data conversion

- [Convert data with PowerShell](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/convert-data-powershell)
- [Convert Base64 to hexadecimal](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/convert-base64-hexadecimal-format)

## Databases

- [Run SQL queries on Access](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/sql-queries-microsoft-access)
- [Troubleshoot SQL queries](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/troubleshoot-sql-queries)
- [Configure connection strings](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/configure-connection-strings-for-db-actions)

## Running and managing flows

- [Run a flow from another flow](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/run-desktop-flow-action)
- [Handle custom forms](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/handle-custom-forms)
- [Use passwords](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/use-passwords)
- [Share and export flows](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/share-export-desktop-flows)
- [Use connector actions](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/use-connector-actions)
- [Share flows that contain connectors](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/share-desktop-flows-that-contain-connector-actions)
- [Set the run owner on a connection](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/set-runowner-desktopflowconnection)
- [Reduce the size of flows in a solution](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/reduce-flow-size)
- [Restore a deleted flow](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/restore-deleted-desktop-flow)
- [Delete run history data](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/delete-desktop-flow-run-history)

## Unattended runs and environment setup

- [Set the screen resolution for unattended runs](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/set-screen-resolution-unattended-mode)
- [Use the troubleshooter in unattended runs](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/run-troubleshooter-unattended)
- [Investigate unattended run failures](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/troubleshoot-unattended-execution-failures)
- [Run Power Automate as an administrator](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/run-power-automate-elevated-rights) (This is for flows you start on the PC. It has no effect when a cloud flow starts the desktop flow.)
- [Make it possible to automate apps that run with administrator rights (UI access, 2.68 and later)](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/enable-ui-access)
- [Update Power Automate (going back to an earlier version isn't supported)](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/update_power_automate)
- [Configure a proxy](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/proxy-settings)
- [Allow the tenants used for "connect with sign-in" connections](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/allowlist-tenant-for-connect-with-sign-in-and-registration)

## Related recipes

- [All PAD recipes]({{ '/en/recipes/' | relative_url }})
