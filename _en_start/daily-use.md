---
layout: start
title: "PAD for beginners 8: Use your flow every day, and choose what to build next"
short: "Use your flow every day, and choose what to build next"
date: 2027-01-01 08:07:00 +0900
step: 8
categories: [start]
summary: "Run your flow every day from the console or a shortcut. Also covers the difference between saving a draft and publishing, and how to choose what to build next."
sources:
  - title: "Power Automate console (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/console"
  - title: "Version control in Power Automate for desktop (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/version-control"
  - title: "Run desktop flows via keyboard shortcuts (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-desktop-flows-via-keyboard-shortcuts"
  - title: "Run desktop flows via URL or desktop shortcuts (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-desktop-flows-url-shortcuts"
  - title: "Record desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/recording-flow"
  - title: "Take your first steps with Power Automate desktop app (free Microsoft Learn training)"
    url: "https://learn.microsoft.com/en-us/training/modules/pad-first-steps/"
  - title: "Build your first Power Automate for desktop flow (free Microsoft Learn training)"
    url: "https://learn.microsoft.com/en-us/training/modules/build-first-desktop-flow/"
---

A flow is only useful when you run it. In this last part, you put your flow to work and choose what to build next.

## Saving and publishing

When you select "Save" in the flow designer and close it, the flow appears under "My flows" in the console.

In some work or school environments, you see a "Publish" button as well. It works like this:

- **Save draft** (or "Save"): Keeps a draft. A draft doesn't run outside the flow designer.
- **Publish**: The published version is the one that runs from the console.

If you've changed a flow but it still does the old thing, check whether you forgot to publish it. Publishing doesn't make the flow visible to other people. Giving it to someone else is a separate feature called sharing.

## Ways to run it every day

- **From the console**: Select the run button in the flow's row.
- **From the keyboard**: Right-click the flow, open "Properties", and set the keys. Use one function key, or a key such as Ctrl, Shift, or Alt together with another key.
- **From a desktop icon**: Right-click the flow and select "Create desktop shortcut". A confirmation appears before the flow runs. It keeps flows from being run without your knowledge, so leave it on.

In every case, you need to be signed in to the PC and to PAD. While a flow is running, it's safer not to touch the mouse or keyboard.

## Before you use it for real

- Try it on copied files first.
- Add actions that delete, overwrite, or send something last of all.
- Don't type passwords directly into a flow.

These are this site's own suggestions.

## You can also record what you do

The recorder in the flow designer records your mouse and keyboard and turns what you do into actions. It's good for a first draft of a flow that works with an app or a web page. It can't record conditions or loops, so add those afterward, the way you did in parts 5 and 6.

- [Recorder, and app, web, and virtual desktop automation]({{ '/en/features/pad-features-recorder/' | relative_url }})

## Choose what to build next

Pick the one closest to your own work, and build it just as it's written.

| What you want to do | Recipe to read next |
|---|---|
| Add a row to Excel every time | {% include en-link.html to="/recipes/excel-append-row/" text="Add a row below the last row in Excel" %} |
| Work through an Excel table from the top | {% include en-link.html to="/recipes/excel-loop-rows/" text="Process Excel one row at a time" %} |
| Tidy up files automatically | {% include en-link.html to="/recipes/file-sort-folder/" text="Sort files into folders by name" %} |
| Put a web table into Excel | {% include en-link.html to="/recipes/web-table-to-excel/" text="Export a table on a web page to Excel" %} |
| Save email attachments | {% include en-link.html to="/recipes/mail-save-attachments/" text="Save Outlook attachments in bulk" %} |
| Combine PDFs | {% include en-link.html to="/recipes/pdf-merge-split/" text="Merge PDFs, or take out only the pages you need" %} |

For anything else, see {% include en-link.html to="/recipes/" text="all the recipes" %}.

## Test yourself, and official training

- {% include en-link.html to="/quiz/" text="PAD practice questions" %}: 70 of them are for beginners.
- [Take your first steps with Power Automate desktop app](https://learn.microsoft.com/en-us/training/modules/pad-first-steps/): Free training from Microsoft. It goes from a tour of the screens to building a simple flow.
- [Build your first Power Automate for desktop flow](https://learn.microsoft.com/en-us/training/modules/build-first-desktop-flow/): Also free. It includes practice with recording.
