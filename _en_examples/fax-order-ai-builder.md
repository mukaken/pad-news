---
layout: post
title: "Read faxed order forms with AI Builder and add them to an order list"
date: 2027-01-01 11:42:00 +0900
ai: "AI Builder"
categories: [examples]
summary: "Teach AI your own order form, and have it read handwritten product codes and quantities. Uncertain readings and codes that aren't in your product list go to a person."
sources:
  - title: "AI Builder actions reference (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/aibuilder"
  - title: "Create a document processing custom model in AI Builder (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/ai-builder/create-form-processing-model"
  - title: "Requirements and limitations for document processing models (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/ai-builder/form-processing-model-requirements"
  - title: "FAQ for document processing (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/ai-builder/form-processing-faq"
  - title: "Use the document processing model in Power Automate (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/ai-builder/form-processing-model-in-flow"
  - title: "Use predict action in Power Automate (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/ai-builder/predict-action-pwr-automate"
  - title: "Overview of licensing in AI Builder (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/ai-builder/administer-licensing"
  - title: "End of AI Builder credits (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/ai-builder/endofaibcredits"
  - title: "Feature availability by region (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/ai-builder/availability-region"
  - title: "Power Automate pricing (Microsoft)"
    url: "https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing"
---

Many companies still give customers an order form and get it back by fax. Because the layout is fixed, it's a good job for AI: you can teach it what is written where. Microsoft's AI Builder also tells you how confident it is in each reading, so a person only has to correct the uncertain ones.

{% include example-note.html %}

## How the work is done today

1. Collect the faxes, or open the PDFs that the copier delivers.
2. Read the handwritten product codes, quantities, and requested dates, and type them into an order list.
3. Check that each code is in the product list, and call the customer about anything that can't be read.

## The finished flow

<ol class="flow">
<li>Read from Excel worksheet<small>Read the product list</small></li>
<li>Get files in folder<small>Collect the fax PDFs</small></li>
<li>For each<small>Repeat for every PDF</small></li>
<li class="in">Convert file to Base64<small>Turn the PDF into text characters</small></li>
<li class="in">Process documents (preview)<small>AI Builder reads the fields</small></li>
<li class="in">Loop<small>Check the order lines one by one and write them to the list</small></li>
<li class="in">Move file(s)<small>Move the PDF to Done or Needs review</small></li>
</ol>

## The AI and what it costs

This example uses a document processing model that you create in AI Builder. **Process documents (preview)** is a PAD action added in 2611. **It's in preview, and Microsoft doesn't intend it for production use.** For real work, see "For production use" near the end of this article.

| What you pay for | Price (checked on the official pages on January 1, 2027) |
|---|---|
| Power Automate Premium | $15 per user per month, paid yearly |
| Reading | 8 Copilot Credits per page. At the pay-as-you-go rate of $0.01 per credit, that's $0.08 per page |

- If you still have AI Builder credits under an existing contract, they're used first, at 100 AI Builder credits per page.
- If you have neither kind of credit, the reading is blocked.
- Creating a model and testing it while you build it don't use credits.

Document processing models for fixed templates are generally available in every region in Microsoft's list. They support many languages, and handwriting too.

## Before you start

- **A Premium account**: An administrator also has to enable Copilot.
- **Five or more sample forms**: They should have the same layout and be filled in for real. If the scans are poor, Microsoft recommends 15 to 20.
- **A fixed layout**: It's easier to define the fields if you limit the number of order lines, for example to five.
- **Folders**: `C:\Orders\New`, `C:\Orders\Done`, and `C:\Orders\Needs review`
- **Excel**: `C:\Orders\Products.xlsx` (headings: Product code, Product name) and `C:\Orders\Order list.xlsx` (headings: File name, Order number, Customer, Requested date, Product code, Quantity, Flag, Checked by). In the order list, format columns B and E (Order number and Product code) as text first, so that leading zeros aren't lost.

## Steps

### 1. Teach the AI your form

You do this on the Power Automate website.

1. Open "AI hub" from "More" in the left menu, then select "AI models" and "Extract custom information from documents".
2. For the document type, choose "Fixed template documents".
3. Define the fields to read. Plain names with letters and digits are easy to use from PAD.

   | Field | Name |
   |---|---|
   | Order number | `OrderNo` |
   | Customer | `Customer` |
   | Requested date | `DueDate` |
   | Product code (lines 1 to 5) | `Item1` to `Item5` |
   | Quantity (lines 1 to 5) | `Qty1` to `Qty5` |

4. Upload at least five samples, and mark where each field is.
5. Train the model, try one form with the quick test, and **publish** it.

If customers use different layouts, create a collection for each layout, with at least five samples in each.

### 2. Read the forms with PAD

1. Read the product list with **Launch Excel** and **Read from Excel worksheet**, and name the result `Products`. Turn on "First line of range contains column names". Get the cell contents as "Plain text" so that the codes stay as text. Open the order list too, in a separate instance.
2. **Get files in folder**: Collect `*.pdf` from `C:\Orders\New`.
3. **For each**: Go through `%Files%`, with the loop variable renamed to `OrderFile`.
4. **Convert file to Base64**: Enter `%OrderFile.FullName%`.
5. **Process documents (preview)**: Select your published model in "AI Builder model", choose PDF for "Form type", and enter `%Base64Text%` in "Form".

   {% include shot.html file="features/ai-builder/05-process-documents.webp" alt="Settings dialog of the Process documents (preview) action, in Japanese, with three fields: model, form type, and form" w="582" h="393" %}

6. **Run the flow once at this point, and open the variable `%ProcessDocumentsResponse%`.** When handwritten forms were read with PAD 2.74, the value of a field was here.

   ```text
   %ProcessDocumentsResponse['responsev2']['predictionOutput']['labels']['OrderNo']['text']%
   ```

   In Microsoft's example for cloud flows, the last part is `['value']`. Try that if `['text']` is empty. The confidence score should be in the same field under `confidence`. The official pages don't give the exact place in PAD. **Also run it with a form that has empty order lines**, and see what comes back for a blank field. If the field is missing altogether, the expressions below fail on that line.

7. **Set variable**: Set `Labels` to `%ProcessDocumentsResponse['responsev2']['predictionOutput']['labels']%`. This keeps the later expressions short.

### 3. Check and write the order lines

Add these before the loop.

1. Three **Set variable** actions: Set `NeedCheck` to `0`, `RowCount` to `0`, and `HeadNote` to empty (`%""%`).
2. **If**: When the `confidence` of `OrderNo`, `Customer`, or `DueDate` in `Labels` is less than `0.8`, set `HeadNote` to `Check the order number, customer, and date. `.

Next, add **Loop**. Start from `1`, end at `5`, and increment by `1`. The variable is `%LoopIndex%`. Put these steps inside it.

1. Two **Set variable** actions: Set `ItemKey` to `Item%LoopIndex%` and `QtyKey` to `Qty%LoopIndex%`.
2. Two **Set variable** actions: Set `ItemCode` to `%Labels[ItemKey]['text']%` and `Qty` to `%Labels[QtyKey]['text']%`.
3. Nest two **If** actions. When both `%ItemCode%` and `%Qty%` are empty, the line wasn't filled in, so go to **Next loop**. When only one is empty, something wasn't read, so carry on.
4. **Set variable**: Set `Note` to `%HeadNote%`.
5. **If**: When `%Labels[ItemKey]['confidence']%` or `%Labels[QtyKey]['confidence']%` is less than `0.8`, add `Low confidence. ` to `Note`.
6. **If**: When `%ItemCode%` is empty, add `Product code not read. ` to `Note`. Otherwise (**Else**), use **Find or replace in data table** to look for `%ItemCode%` in the "Product code" column of `%Products%`, with "Match entire cell contents" turned on. The number of matches is `%DataTableMatches.RowsCount%`. If it's `0`, add `Code not in the product list. ` to `Note`.
7. **If**: When `%Qty%` is empty, add `Quantity not read. ` to `Note`.
8. **Write to Excel worksheet**: Write this row to the first free row of the order list.

   ```text
   %{[OrderFile.Name, Labels['OrderNo']['text'], Labels['Customer']['text'], Labels['DueDate']['text'], ItemCode, Qty, Note]}%
   ```

9. **Increase variable**: Increase `RowCount` by `1`.
10. **If**: When `%Note%` isn't empty, set `NeedCheck` to `1`.

After the Loop, add these.

1. **If**: When `%RowCount%` is `0`, write one row with the file name and `Order lines not read.` in the Flag column, and set `NeedCheck` to `1`. This keeps an unreadable fax from going to Done without a trace.

   ```text
   %{[OrderFile.Name, '', '', '', '', '', 'Order lines not read.']}%
   ```

2. **Save Excel**: Save before you move the file.
3. **Move file(s)**: Move the PDF to `Needs review` if `NeedCheck` is `1`, and to `Done` if it isn't. With the default setting, the file isn't moved if the destination already has one with the same name. If your copier can give two files the same name, add the date and time to the name first, as in [the invoice article]({{ '/en/examples/invoice-to-excel/' | relative_url }}).

When all the PDFs are done, close both Excel files.

We chose `0.8` only as a starting point. According to Microsoft, the score runs from 0 to 1, and values close to 1 mean greater confidence. Raise it if mistakes slip through, and lower it if you get too many to review.

## What a person checks

- **Correct the flagged rows while looking at the fax.** Call the customer about anything you can't read, as before.
- **Look at every quantity, flagged or not.** A "1" read as a "7" can still come with high confidence. Microsoft's FAQ also says that the model can confuse characters such as 0 and O, or 1 and l.
- **Ship only the rows with a name in "Checked by".**
- For the first month, check every row and note which fields go wrong most. Adding samples and training again can improve the results.

## What data goes to the AI

Images of the order forms go to AI Builder in your company's Power Platform environment. Models are deployed in the same region as the environment. An advantage of this approach is that you don't need a new contract with an outside AI company.

## For production use

The PAD action is in preview, but document processing models themselves are generally available, and cloud flows can use them through the **Process documents** action. You can use the same model and split the work like this.

1. A cloud flow reads the PDFs that the copier saves to SharePoint or OneDrive.
2. It writes the results to Excel or a SharePoint list.
3. PAD handles only the parts that need a screen, such as entering orders in your sales software.

## Watch out for

- **If your model isn't in the list, check whether you published it.** Training alone isn't enough. Also check that the flow and the model are in the same environment.
- **If one PDF holds two order forms, they aren't read correctly.** Microsoft's FAQ also says to put each form in its own file.
- **Quantities come back as text.** Use "Convert text to number" before you calculate with them.
- **If you change the form, add samples of the new one and train again.**

## Related articles

- [PAD actions: AI Builder, local LLM, and cognitive services]({{ '/en/features/pad-actions-ai/' | relative_url }})
- [Match up two tables (instead of VLOOKUP)]({{ '/en/recipes/excel-lookup/' | relative_url }})
- [Add a row below the last row in Excel]({{ '/en/recipes/excel-append-row/' | relative_url }})
- [Read text from the screen or an image with OCR]({{ '/en/recipes/app-ocr-read/' | relative_url }})
- [Fill in a web form from an Excel list, one row at a time]({{ '/en/recipes/web-form-from-excel/' | relative_url }})
