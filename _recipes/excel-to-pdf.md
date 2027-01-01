---
layout: post
title: "Excel を PDF にする"
date: 2026-12-25 16:09:00 +0900
group: excel
categories: [recipes]
summary: "PAD には Excel を PDF で保存する選択肢がありません。PowerShell から Excel の機能を呼び出します。"
sources:
  - title: "変数のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "スクリプトのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/scripting"
  - title: "ファイルのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "VBScript で Excel を PDF にする（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/convert-excel-pdf-vbscript"
  - title: "VBScript の廃止について（Windows IT Pro Blog・英語）"
    url: "https://techcommunity.microsoft.com/blog/windows-itpro-blog/vbscript-deprecation-frequently-asked-questions/4581478"
---

「Excel の保存」で選べる形式に、PDF はありません。そこで、Excel がもともと持っている PDF 書き出しの機能を、PowerShell から呼び出します。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **変数の設定**：変数 `ExcelFile` に、元のブックのフル パスを入れます。例：`C:\報告\月報.xlsx`
2. **変数の設定**：変数 `PdfFile` に、作る PDF のフル パスを入れます。例：`C:\報告\月報.pdf`
3. **PowerShell スクリプトの実行**：「実行する PowerShell コード」に、次のコードを入れます。
   {% include shot.html file="features/scripting/04-run-powershell-script.webp" alt="「PowerShell スクリプトの実行」の設定画面" w="618" h="518" %}

   ```powershell
   $excel = New-Object -ComObject Excel.Application
   $excel.DisplayAlerts = $false
   try {
     $book = $excel.Workbooks.Open('%ExcelFile%')
     $book.ActiveSheet.ExportAsFixedFormat(0, '%PdfFile%')
     $book.Close($false)
   }
   finally {
     $excel.Quit()
     [void][System.Runtime.InteropServices.Marshal]::ReleaseComObject($excel)
   }
   ```

4. **ファイルが存在する場合**：「ファイル パス」に `%PdfFile%` を入れ、PDF ができたかを確かめます。
   {% include shot.html file="features/file/01-if-file-exists.webp" alt="「ファイルが存在する場合」の設定画面" w="658" h="318" %}

## 設定のポイント

- `%ExcelFile%` と `%PdfFile%` は、スクリプトが動く前に PAD が中身に置き換えます。
- 全部のシートを1つの PDF にするときは、`$book.ActiveSheet` を `$book` に変えます。
- 改ページや余白は、Excel の印刷設定がそのまま使われます。1ページに収める設定は、ブックの側でしておきます。

## つまずきやすいところ

- **PAD の中で開いたままのブックは、先に閉じます**。書き込んだ内容を保存してから、このスクリプトを動かします。
- **PDF を開いたまま上書きすると失敗します**。同じ名前で作り直すときは、PDF を閉じておきます。
- **失敗しても、アクション自体はエラーにならないことがあります**。PowerShell の設定画面で「生成された変数」を開き、`ScriptError` をオンにします（最初はオフです）。その中身と、4の確認の両方を見ます。
- **前に作った PDF が残っていると、失敗しても4の確認を通ってしまいます**。スクリプトの前に「ファイルが存在する場合」と「ファイルの削除」を置き、古い PDF を消しておきます。
- 公式のハウツー記事では VBScript を使っていますが、VBScript は Windows での廃止が決まっています。ここでは同じ処理を PowerShell に書き直しました。

Word の文書なら、スクリプトは要りません。「Word を保存」で PDF を選べます。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　変数]({{ '/features/pad-actions-variables/' | relative_url }})
- [PADのアクション一覧　スクリプト]({{ '/features/pad-actions-scripting/' | relative_url }})
- [PADのアクション一覧　ファイルとフォルダー]({{ '/features/pad-actions-file-folder/' | relative_url }})

## 関連するレシピ

- [Word のひな形に名前や金額を差し込む]({{ '/recipes/word-template/' | relative_url }})
- [PDF を1つにまとめる・必要なページだけ取り出す]({{ '/recipes/pdf-merge-split/' | relative_url }})
- [ファイル名に今日の日付を付ける]({{ '/recipes/file-add-date/' | relative_url }})

## 関連するエラー

- [PowerShell スクリプトを実行できませんでした]({{ '/errors/powershell-failed/' | relative_url }})
- [VBScript を実行できない]({{ '/errors/vbscript-failed/' | relative_url }})
