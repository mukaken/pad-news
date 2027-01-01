---
layout: post
title: "Syntax error"
date: 2026-12-25 16:02:00 +0900
group: design
categories: [errors]
summary: "A missing % sign, quotation marks around text, the number of brackets. What to check when a value field is marked in red and you can't save or run the flow."
messages:
  - "Syntax error."
  - "Can't be empty"
  - "The flow can't be saved because it contains syntax errors."
sources:
  - title: "Use variables and the % notation (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation"
  - title: "An error caused by nesting % signs (note, by yasufumi_nakata, September 2024, in Japanese)"
    url: "https://note.com/yasufumi_nakata/n/nb855f3ae29e8"
  - title: "How to write flows that use Power Fx (Qiita, by urax, May 2025, in Japanese)"
    url: "https://qiita.com/urax/items/1fdc73b54b7331e093d4"
---

You get this error when PAD can't read an expression that you entered in a value field. The action is marked in red before you run the flow.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- Syntax error.
- Can't be empty

Our translation of messages in the Japanese app. The English app may word them differently:

- The flow can't be saved because it contains syntax errors.

## Possible causes and fixes

1. **The `%` signs don't pair up.** Enclose an expression in one `%` at the start and one at the end, as in `%Name%` or `%Count + 1%`. Check that you don't have a `%` on only one side, or another pair in the middle. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation))
   - One user reported an error from putting `%` inside `%`, as in `%ExcelData[%Index%][4]%`, and fixed it by changing the expression to `%ExcelData[Index][4]%`. ([user post](https://note.com/yasufumi_nakata/n/nb855f3ae29e8))
2. **Text isn't in quotation marks.** When you write text inside `%`, enclose it in `'`, as in `%Name = 'Smith'%`. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation))
3. **You want a plain `%`.** To use it as a symbol, as in "50%", double it: `50%%`. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation))
4. **A bracket or parenthesis isn't closed.** Count the `[` and `]`, and the `(` and `)`. (our note)
5. **Full-width symbols are mixed in.** If you type Japanese, symbols such as `％`, `＋`, `（`, and the curly apostrophe can slip in, and they don't work in expressions. Turn off Japanese input and type them again. (our note)
6. **A required field is empty.** "Can't be empty" is the message for a required field that has nothing in it. (our note)
7. **The flow uses Power Fx.** The syntax is different. You don't enclose expressions in `%`. You start them with `=`, as in `=VariableName`. In one reported case, an expression written with `%` gave an error saying that the argument must be an integer value. ([user post](https://qiita.com/urax/items/1fdc73b54b7331e093d4))

## Related errors

- [A variable doesn't exist or isn't initialized]({{ '/en/errors/variable-not-found/' | relative_url }})
- [The types don't match, or an operator can't be applied]({{ '/en/errors/type-mismatch/' | relative_url }})
- [The End statement is missing]({{ '/en/errors/block-end-missing/' | relative_url }})

## Related feature articles

- [PAD actions: Variables (numbers, lists, data tables, and JSON)]({{ '/en/features/pad-actions-variables/' | relative_url }})
