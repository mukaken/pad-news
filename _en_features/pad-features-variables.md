---
layout: post
title: "PAD features: Variables, data types, expressions, and Power Fx"
date: 2026-12-24 11:32:00 +0900
group: functions
categories: [features]
summary: "The kinds of variables and how to manage them, data types, how to write expressions between % signs, the properties you can use, Power Fx, and reserved keywords."
sources:
  - title: "Manage variables and the variables pane (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/manage-variables"
  - title: "Variable data types (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
  - title: "Variable data type properties (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
  - title: "Use variables and the % notation (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation"
  - title: "Scoped variables in Power Automate for desktop (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/scoped-variables"
  - title: "Power Fx in desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/power-fx"
  - title: "Natural language to Power Fx (preview) (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/natural-language-powerfx"
  - title: "Reserved keywords in desktop flows (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/reserved-keywords"
  - title: "Power Automate for desktop 2612 release notes (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2612"
  - title: "Use conditionals (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/use-conditionals"
---

The screenshots come from version 2612 in the Japanese version of the app. Select an image to enlarge it.

## Kinds of variables

- **Flow variables**: Variables that you use only inside the flow.
- **Input variables**: Receive values from outside when the flow runs.
- **Output variables**: Return results to a cloud flow or parent flow.
- **Global variables and local variables**: If you select "Local" when you create a subflow, it can have variables that are used only inside it. You can't change this choice after you create the subflow. When you use a global variable from a local subflow, it gets the prefix `global.`. You can't use this in Power Fx flows.

Create input and output variables with the plus button in the variables pane.

{% include shot.html file="features/screens/variables-add-menu.webp" alt="The plus button in the variables pane, with a choice of input or output" w="336" h="455" max="336" %}

## Variables pane

{% include shot.html file="features/screens/variables-pane.webp" alt="The variables pane, divided into input, output, and flow variables, with seven flow variables listed" w="337" h="460" max="337" %}

- You can search, rename variables, find where they're used, pin them, and filter by type.
- Mark a variable as **sensitive** to hide its value during debugging. The mark isn't carried over when you move the value to another variable (credential variables are an exception and always stay sensitive). A password typed directly into an action stays visible in the action's settings and the flow definition even if the variable is marked, so don't hardcode one.
- If you set a **default value** for a flow variable, it's used when no other value is set. This was added in 2606. You can also run from an action partway through the flow by using default values (Alt + F5).
- You can change values while the flow is paused in debugging.
- Double-click a value to open and view the contents of tables and custom objects.

## Data types

**Basic types**

- **Text**: Characters.
- **Number**: Values you can calculate with.
- **Boolean**: Either `%True%` or `%False%`.
- **Datetime**: You can write it like `%d"2026-12-24"%`.

**Types that hold a set of values**

- **List**: Values lined up in a single column. `%List[0]%` gets the first item, and `%List[2:4]%` gets the third and fourth items. Numbering starts from 0, and the item at the end number isn't included.
- **Data table**: A table. You get a value like this: `%Table[0]['ColumnName']%`.
- **Data row**: One row of a table.
- **Custom object**: Pairs of property names and values. You can convert it to and from JSON.
- **Connector object**: The result of a cloud connector. You use it the same way as a custom object.
- **List of PDF table info**: Information about tables extracted from a PDF.

**Types that represent an app or connection you're working with**

- **Instances**: Web browser, window, Excel, Word, PowerPoint, Outlook, Access
- **Connections**: SQL, Exchange, FTP
- **Sessions and others**: CMD, terminal, Active Directory entry, EC2 client, Azure client

**Types used for action results**

- **Files**: File, folder, file system object, FTP file, FTP directory
- **Email**: Mail message, Exchange mail message, Outlook mail message
- **Active Directory**: Group info, group member, user info
- **AWS**: EC2 instance, instances info, state change, EBS snapshot, EBS volume
- **Azure**: Resource group, managed disk, snapshot, virtual machine, virtual machine info, subscription
- **Others**: XML node, OCR engine, credential, sensitive value, error, general value (a value whose type isn't decided when you build the flow)

## Commonly used properties

Use `%VariableName.PropertyName%` to get detailed information.

| Type | Properties |
|---|---|
| Text | Length, IsEmpty, ToUpper, ToLower, Trimmed |
| Datetime | Year, Month, Day, DayOfWeek, DayOfYear, Hour, Minute, Second |
| List | Count |
| Data table | RowsCount, Columns, IsEmpty, ColumnHeadersRow |
| Data row | ColumnsCount, ColumnsNames |
| File | FullName, Name, NameWithoutExtension, Extension, Directory, Size, CreationTime, LastModified, Exists, and others |
| Folder | FullName, Name, Parent, FilesCount, FoldersCount, CreationTime, LastModified, Exists, and others |
| Email | From, To, Cc, Date, Subject, Body, BodyText, Attachments, and others |
| Error | Message, ActionName, ActionIndex, SubflowName, Location, ErrorDetails |
| Credential | Username, Password |

## How to write expressions

Enclose calculations and conditions in `%`. To use the `%` character itself, write `%%`.

- **Arithmetic**: `+` `-` `*` `/`. Between text values, `+` joins them. Example: `%'The total is ' + Total%`
- **Comparison**: `=` `<>` `<` `<=` `>` `>=`. You can only compare values of the same type. According to Microsoft, if you compare values of different types in "If", the condition is always false.
- **Logical**: `AND` `OR` `NOT`. Example: `%Index = 1 OR Index = 2%`
- **Functions**: `StartsWith`, `NotStartsWith`, `EndsWith`, `NotEndsWith`, `Contains`, `NotContains`, `IsEmpty`, `IsNotEmpty`. For the first six, the third value sets whether to ignore case.
- **Custom object functions**: `GetKeys` returns the property names as a list, and `GetValues` returns the values as a list. They were added in 2612.

## Power Fx

Power Fx is the expression language shared across Power Platform, and it's similar to Excel formulas. To use it, turn on "Enable Power Fx" when you create a flow. From 2612, even in flows where it isn't turned on, you can evaluate Power Fx expressions with the "Evaluate Power Fx expression" action. It differs from the usual expressions in these ways.

- Expressions start with `=`.
- List numbering starts from 1.
- Variable names are case-sensitive.
- You have to assign a value to a variable before you use it.
- You can't use the Switch, Case, and Default case actions.

There's also a Copilot feature (preview) that creates a Power Fx expression from a written description of what you want to do. It's available only in environments located in the United States, with a work or school account, and in flows where Power Fx is turned on.

## Reserved keywords

You can't use the following words as variable names or as property names of custom objects. They aren't case-sensitive.

ACTION, AND, AS, BLOCK, CALL, CASE, DEFAULT, DISABLE, ELSE, END, ERROR, EXIT, FALSE, FOR, FOREACH, FROM, FUNCTION, GLOBAL, GOTO, IF, IMPORT, IN, INPUT, LABEL, LOOP, MAIN, MOD, NEXT, NO, NOT, ON, OR, OUTPUT, REPEAT, SET, STEP, SWITCH, THEN, THROW, TIMES, TO, TRUE, WAIT, WHILE, XOR, YES

The actions that work with variables are in the [list of variable actions]({{ '/en/features/pad-actions-variables/' | relative_url }}).

## Related errors

- [Syntax error]({{ '/en/errors/syntax-error/' | relative_url }})
- [A variable doesn't exist or isn't initialized]({{ '/en/errors/variable-not-found/' | relative_url }})
- [The types don't match, or an operator can't be applied]({{ '/en/errors/type-mismatch/' | relative_url }})
- [Expression couldn't be evaluated, or division by 0]({{ '/en/errors/expression-failed/' | relative_url }})
