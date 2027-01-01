---
layout: post
title: "PAD actions: Word, PowerPoint, Access, and databases"
date: 2026-12-24 11:49:00 +0900
group: actions
categories: [features]
summary: "Covers 16 actions for Word documents, Access databases, and running SQL, plus the PowerPoint actions added in 2607."
sources:
  - title: "Word actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/word"
  - title: "Access actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/access"
  - title: "Database actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/database"
  - title: "Power Automate for desktop 2607 release notes (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2607"
  - title: "Power Automate for desktop 2609 release notes (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2609"
  - title: "Power Automate for desktop 2611 release notes (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2611"
---

In every group, you first connect to the target with a "Launch" or "Open" action, and you close it at the end.

The screenshots show each action's settings dialog just after you open the action in version 2612, in the Japanese version of the app. Select an image to enlarge it.

## Word

Word 2013 or later is required. Files in folders synced with OneDrive or SharePoint can cause a "not found" error. The official guidance is to make a local copy and work on that.

- **Launch Word**: Opens a blank document or an existing one.
  {% include shot.html file="features/word/01-launch-word.webp" alt="Settings dialog of the Launch Word action, in Japanese" w="582" h="393" %}
- **Attach to running Word**: Attaches to a document that's already open.
  {% include shot.html file="features/word/02-attach-to-running-word.webp" alt="Settings dialog of the Attach to running Word action, in Japanese" w="582" h="393" %}
- **Read from Word document**: Reads the text of the whole document, the pages you specify, or a bookmark. Formatting isn't kept.
  {% include shot.html file="features/word/05-read-from-word-document.webp" alt="Settings dialog of the Read from Word document action, in Japanese" w="582" h="393" %}
- **Write to Word document**: Adds text at the beginning or end of a document, or before or after a bookmark.
  {% include shot.html file="features/word/06-write-to-word-document.webp" alt="Settings dialog of the Write to Word document action, in Japanese" w="582" h="456" %}
- **Insert image in Word document**: Inserts an image from a file or the clipboard at the beginning, at the end, or before or after a bookmark or the text you specify.
  {% include shot.html file="features/word/07-insert-image-in-word-document.webp" alt="Settings dialog of the Insert image in Word document action, in Japanese" w="582" h="393" %}
- **Find and replace words in Word document**: Finds text and replaces it. By default, it replaces only the first match, so turn on "All matches" to replace them all. This is handy for filling in names and dates in a template.
  {% include shot.html file="features/word/08-find-and-replace-words-in-word-document.webp" alt="Settings dialog of the Find and replace words in Word document action, in Japanese" w="582" h="535" %}
- **Save Word**: Overwrites the existing file, or saves under a different name in the format you choose.
  {% include shot.html file="features/word/03-save-word.webp" alt="Settings dialog of the Save Word action, in Japanese" w="582" h="393" %}
- **Close Word**: Closes a document. By default, it doesn't save.
  {% include shot.html file="features/word/04-close-word.webp" alt="Settings dialog of the Close Word action, in Japanese" w="582" h="393" %}

## Access

Access 2013 or later is required. The table, query, and macro names you enter must exactly match the names in the database. When you read a table or run a query, attachment and binary columns can't be retrieved.

- **Launch Access**: Opens a database. You can also specify a password and exclusive mode.
  {% include shot.html file="features/access/01-launch-access.webp" alt="Settings dialog of the Launch Access action, in Japanese" w="582" h="417" %}
- **Read Access table**: Reads the contents of a table.
  {% include shot.html file="features/access/02-read-access-table.webp" alt="Settings dialog of the Read Access table action, in Japanese" w="582" h="393" %}
- **Run Access query**: Runs a stored select query or action query, and returns the results or the number of rows changed.
  {% include shot.html file="features/access/03-run-access-query.webp" alt="Settings dialog of the Run Access query action, in Japanese" w="582" h="403" %}
- **Run Access macro**: Runs a stored macro. VBA macros are supported too.
  {% include shot.html file="features/access/04-run-access-macro.webp" alt="Settings dialog of the Run Access macro action, in Japanese" w="582" h="393" %}
- **Close Access**: Closes a database. By default, it doesn't save changes, so choose "Save changes" if you want to keep them.
  {% include shot.html file="features/access/05-close-access.webp" alt="Settings dialog of the Close Access action, in Japanese" w="582" h="393" %}

## Database

- **Open SQL connection**: Connects to a database. The connection type can be OLE DB/ODBC (default), Oracle, or SQL Server. Oracle was added in 2609 and SQL Server in 2611. OLE DB and ODBC require a 64-bit driver, and Oracle requires a client library that you provide yourself.
  {% include shot.html file="features/database/01-open-sql-connection.webp" alt="Settings dialog of the Open SQL connection action, in Japanese" w="582" h="393" %}
- **Execute SQL statement**: Runs SQL and returns the results as a data table. The default timeout is 30 seconds. The feature that has Copilot write SQL (preview) is available only in US environments and only to users with a work or school account.
  {% include shot.html file="features/database/02-execute-sql-statement.webp" alt="Settings dialog of the Execute SQL statement action, in Japanese" w="582" h="543" %}
- **Close SQL connection**: Closes a connection.
  {% include shot.html file="features/database/03-close-sql-connection.webp" alt="Settings dialog of the Close SQL connection action, in Japanese" w="620" h="295" %}

If you specify a connection string, you can also run SQL against Excel and Access files.

## PowerPoint (a group not yet in the official reference)

{% include plan-line.html plan="unclear" text="Not in the official list yet, so we couldn't confirm the terms." %}

This group was added in 2607. The list of actions on Learn doesn't have a page for it yet, so we describe the actions by what they can do. The app includes 10 PowerPoint actions.

- **Launch PowerPoint**: Starts PowerPoint and opens a new file or an existing one.
  {% include shot.html file="features/powerpoint/01-launch-powerpoint.webp" alt="Settings dialog of the Launch PowerPoint action, in Japanese" w="582" h="393" %}
- **Attach to running PowerPoint**: Attaches to an open presentation.
  {% include shot.html file="features/powerpoint/07-attach-to-running-powerpoint.webp" alt="Settings dialog of the Attach to running PowerPoint action, in Japanese" w="582" h="393" %}
- **Add slide to PowerPoint**: Adds a slide.
  {% include shot.html file="features/powerpoint/02-add-slide-to-powerpoint.webp" alt="Settings dialog of the Add slide to PowerPoint action, in Japanese" w="582" h="393" %}
- **Delete slide from PowerPoint**: Deletes a slide.
  {% include shot.html file="features/powerpoint/05-delete-slide-from-powerpoint.webp" alt="Settings dialog of the Delete slide from PowerPoint action, in Japanese" w="582" h="393" %}
- **Copy and paste slide in PowerPoint**: Copies a slide. You can also copy it to another file.
  {% include shot.html file="features/powerpoint/06-copy-and-paste-slide-in-powerpoint.webp" alt="Settings dialog of the Copy and paste slide in PowerPoint action, in Japanese" w="582" h="393" %}
- **Move PowerPoint slide**: Moves a slide.
  {% include shot.html file="features/powerpoint/08-move-powerpoint-slide.webp" alt="Settings dialog of the Move PowerPoint slide action, in Japanese" w="582" h="393" %}
- **Read from PowerPoint**: Reads the contents of a slide.
  {% include shot.html file="features/powerpoint/09-read-from-powerpoint.webp" alt="Settings dialog of the Read from PowerPoint action, in Japanese" w="582" h="393" %}
- **Write to PowerPoint**: Writes text to a slide.
  {% include shot.html file="features/powerpoint/10-write-to-powerpoint.webp" alt="Settings dialog of the Write to PowerPoint action, in Japanese" w="582" h="456" %}
- **Save PowerPoint**: Saves the presentation.
  {% include shot.html file="features/powerpoint/03-save-powerpoint.webp" alt="Settings dialog of the Save PowerPoint action, in Japanese" w="582" h="393" %}
- **Close PowerPoint**: Closes PowerPoint.
  {% include shot.html file="features/powerpoint/04-close-powerpoint.webp" alt="Settings dialog of the Close PowerPoint action, in Japanese" w="582" h="393" %}

The PowerPoint actions appear under these English names even in the Japanese version of the app.

## Related recipes

- [Fill in names and amounts in a Word template]({{ '/en/recipes/word-template/' | relative_url }})

## Related errors

- [Can't connect to data source]({{ '/en/errors/db-connect-failed/' | relative_url }})
- [Error in SQL statement]({{ '/en/errors/sql-statement-error/' | relative_url }})
