---
layout: post
title: "PAD actions: XML and FTP"
date: 2026-12-24 11:55:00 +0900
group: actions
categories: [features]
summary: "Covers 25 actions that read and write XML and exchange files with FTP servers."
sources:
  - title: "XML actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/xml"
  - title: "FTP (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/ftp"
---

Use these groups to pass data between systems.

The screenshots show each action's settings dialog just after you open the action in version 2612, in the Japanese version of the app. Select an image to enlarge it.

## XML

You use XPath to specify locations.

- **Read XML from file**: Reads an XML file.
  {% include shot.html file="features/xml/01-read-xml-from-file.webp" alt="Settings dialog of the Read XML from file action, in Japanese" w="582" h="393" %}
- **Write XML to file**: Saves XML to a file. You can indent it to make it easier to read.
  {% include shot.html file="features/xml/02-write-xml-to-file.webp" alt="Settings dialog of the Write XML to file action, in Japanese" w="582" h="503" %}
- **Execute XPath expression**: Uses XPath to extract values that match a condition.
  {% include shot.html file="features/xml/03-execute-xpath-expression.webp" alt="Settings dialog of the Execute XPath expression action, in Japanese" w="582" h="393" %}
- **Get XML element value**: Gets the value of an element as text, a number, a date and time, or a Boolean value.
  {% include shot.html file="features/xml/07-get-xml-element-value.webp" alt="Settings dialog of the Get XML element value action, in Japanese" w="582" h="393" %}
- **Set XML element value**: Changes the value of an element.
  {% include shot.html file="features/xml/08-set-xml-element-value.webp" alt="Settings dialog of the Set XML element value action, in Japanese" w="582" h="393" %}
- **Get XML element attribute**: Gets the value of an element's attribute.
  {% include shot.html file="features/xml/04-get-xml-element-attribute.webp" alt="Settings dialog of the Get XML element attribute action, in Japanese" w="582" h="429" %}
- **Set XML element attribute**: Changes the value of an attribute.
  {% include shot.html file="features/xml/05-set-xml-element-attribute.webp" alt="Settings dialog of the Set XML element attribute action, in Japanese" w="582" h="393" %}
- **Remove XML element attribute**: Removes an attribute.
  {% include shot.html file="features/xml/06-remove-xml-element-attribute.webp" alt="Settings dialog of the Remove XML element attribute action, in Japanese" w="582" h="393" %}
- **Insert XML element**: Adds a new element inside a parent element.
  {% include shot.html file="features/xml/09-insert-xml-element.webp" alt="Settings dialog of the Insert XML element action, in Japanese" w="582" h="409" %}
- **Remove XML element**: Removes one or more elements.
  {% include shot.html file="features/xml/10-remove-xml-element.webp" alt="Settings dialog of the Remove XML element action, in Japanese" w="582" h="393" %}

## FTP

Unencrypted FTP, SFTP, and FTPS are supported. Old encryption methods were removed as of 2.56, so you might not be able to connect to old SFTP servers.

- **Open FTP connection**: Connects to an unencrypted FTP server.
  {% include shot.html file="features/ftp/01-open-ftp-connection.webp" alt="Settings dialog of the Open FTP connection action, in Japanese" w="582" h="523" %}
- **Open secure FTP connection**: Connects over SFTP or FTPS. Besides a password, you can also authenticate with a private key.
  {% include shot.html file="features/ftp/03-open-secure-ftp-connection.webp" alt="Settings dialog of the Open secure FTP connection action, in Japanese" w="582" h="570" %}
- **Close connection**: Closes a connection.
  {% include shot.html file="features/ftp/04-close-connection.webp" alt="Settings dialog of the Close connection action, in Japanese" w="582" h="393" %}
- **List FTP directory**: Gets a list of the folders and files in the current location or in the location you specify in "Path".
  {% include shot.html file="features/ftp/02-list-ftp-directory.webp" alt="Settings dialog of the List FTP directory action, in Japanese" w="582" h="393" %}
- **Change working directory**: Moves to a different working location.
  {% include shot.html file="features/ftp/05-change-working-directory.webp" alt="Settings dialog of the Change working directory action, in Japanese" w="582" h="393" %}
- **Download file(s) from FTP**: Downloads files. If a file with the same name already exists, it's overwritten by default and can't be recovered. You can also choose not to download the file or to save it under a different name.
  {% include shot.html file="features/ftp/06-download-files-from-ftp.webp" alt="Settings dialog of the Download file(s) from FTP action, in Japanese" w="582" h="440" %}
- **Download folder(s) from FTP**: Downloads entire folders.
  {% include shot.html file="features/ftp/07-download-folders-from-ftp.webp" alt="Settings dialog of the Download folder(s) from FTP action, in Japanese" w="582" h="393" %}
- **Upload File(s) to FTP**: Uploads files. Here too, files with the same name are overwritten by default.
  {% include shot.html file="features/ftp/08-upload-files-to-ftp.webp" alt="Settings dialog of the Upload File(s) to FTP action, in Japanese" w="582" h="440" %}
- **Upload folder(s) to FTP**: Uploads entire folders. The folders you upload shouldn't already exist in the current directory on the server.
  {% include shot.html file="features/ftp/09-upload-folders-to-ftp.webp" alt="Settings dialog of the Upload folder(s) to FTP action, in Japanese" w="582" h="393" %}
- **Delete FTP file**: Deletes a file on the server.
  {% include shot.html file="features/ftp/10-delete-ftp-file.webp" alt="Settings dialog of the Delete FTP file action, in Japanese" w="582" h="393" %}
- **Rename FTP File**: Renames a file. If you include a path, you can also move it.
  {% include shot.html file="features/ftp/11-rename-ftp-file.webp" alt="Settings dialog of the Rename FTP File action, in Japanese" w="582" h="393" %}
- **Create FTP directory**: Creates a folder. If folders along the path don't exist, it creates them too.
  {% include shot.html file="features/ftp/12-create-ftp-directory.webp" alt="Settings dialog of the Create FTP directory action, in Japanese" w="582" h="393" %}
- **Delete FTP directory**: Deletes a folder and everything in it.
  {% include shot.html file="features/ftp/13-delete-ftp-directory.webp" alt="Settings dialog of the Delete FTP directory action, in Japanese" w="582" h="393" %}
- **Invoke FTP command**: Sends an FTP command as is.
  {% include shot.html file="features/ftp/14-invoke-ftp-command.webp" alt="Settings dialog of the Invoke FTP command action, in Japanese" w="582" h="393" %}
- **Synchronize directories**: Makes a folder on the PC and a folder on the server match. You choose the direction, and the default is from the server to the PC. If you turn on "Delete if source is absent", files and folders that the source doesn't have are deleted from the target. It's off by default.
  {% include shot.html file="features/ftp/15-synchronize-directories.webp" alt="Settings dialog of the Synchronize directories action, in Japanese" w="582" h="711" %}
