---
layout: post
title: "Can't connect to data source"
date: 2026-12-25 16:57:00 +0900
group: office
categories: [errors]
summary: "Connection strings, 64-bit drivers, and server permissions. With Access and Excel, a missing driver is an especially common cause."
messages:
  - "Can't connect to data source"
  - "Invalid connection string"
  - "The connection string isn't valid"
  - "The 'Microsoft.ACE.OLEDB.1x.0.' provider is not registered on the local machine."
sources:
  - title: "Cannot establish connection to Access Database Engine OLE DB (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-connect-access-database-engine-ole-db"
  - title: "Work with SharePoint lists in SQL, including how to install the provider if it's missing (Qiita, by MiyakeMito, in Japanese)"
    url: "https://qiita.com/MiyakeMito/items/4c9408744d7ed3486770"
  - title: "Tips on working with SQL queries (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshooting-tips-sql-queries"
---

This error appears when "Open SQL connection" can't connect to the database.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- Can't connect to data source

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- Invalid connection string

Our translation of messages in the Japanese app. The English app may word them differently:

- The connection string isn't valid

English text quoted on Microsoft's pages:

- `The 'Microsoft.ACE.OLEDB.1x.0.' provider is not registered on the local machine.`

## Possible causes and fixes

1. **There's no 64-bit driver.** This is the most common cause when you connect to an Access or Excel file. PAD can use only 64-bit drivers. Open "ODBC Data Source Administrator (64-bit)" and check whether "Microsoft Access Driver" is on the "Drivers" tab. If it isn't, install the 64-bit version of the Microsoft Access Database Engine. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-connect-access-database-engine-ole-db), [user post](https://qiita.com/MiyakeMito/items/4c9408744d7ed3486770))
2. **32-bit Office is installed, so you can't install the 64-bit version.** Microsoft's page has steps for having both. They involve changing the registry, so work with your admin. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-connect-access-database-engine-ole-db))
3. **The connection string is wrong.** First check that "Connection type" matches the database you connect to. The choices are "OLE DB/ODBC" (the default), "Microsoft SQL Server", and "Oracle", and the connection string has to be written for the type you choose. For Access or Excel, use "OLE DB/ODBC". Then create the string from "Build connections string" in the settings dialog, and test the connection in the window that opens. If you wrote it by hand, check the server name, the database name, and the `;` separators. (our note)
4. **You can't reach the server.** Check whether a firewall is blocking the connection, whether your PC's IP address is allowed, and whether you're connected to the VPN. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshooting-tips-sql-queries), our note)
5. **The file can't be found.** For Access or Excel, check the path in `Data Source=`. (our note)

## Related errors

- [Error in SQL statement]({{ '/en/errors/sql-statement-error/' | relative_url }})
- [File or folder not found]({{ '/en/errors/file-not-found/' | relative_url }})
- [The app runs with different permissions, or the screen is locked (UIPI)]({{ '/en/errors/app-elevated/' | relative_url }})

## Related feature articles

- [PAD actions: Word, PowerPoint, Access, and databases]({{ '/en/features/pad-actions-word-access-database/' | relative_url }})
