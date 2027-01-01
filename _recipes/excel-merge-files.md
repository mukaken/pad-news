---
layout: post
title: "フォルダーの中の Excel を1つのシートにまとめる"
date: 2026-12-25 16:02:00 +0900
group: excel
categories: [recipes]
summary: "ブックを1つずつ開いて読み取り、まとめ用のブックの空いている行へ続けて書き込みます。"
sources:
  - title: "Excelのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "フォルダーのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/folder"
  - title: "ループのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "条件のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
  - title: "データ型のプロパティ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

支店ごと、月ごとに分かれた同じ形のブックを、1つの一覧にします。まとめ用のブックを開いたまま、元のブックを順に開いて閉じます。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 準備

まとめ用のブックを作り、1行目に見出しを入れておきます。元のブックとは別のフォルダーに置きます。

## 作り方

1. **Excel の起動**：まとめ用のブックを開きます。「生成された変数」の名前を `SummaryExcel` に変えます。
2. **フォルダー内のファイルを取得**：「フォルダー」に元のブックがある場所、「ファイル フィルター」に `*.xlsx` を入れます。
   {% include shot.html file="features/folder/03-get-files-in-folder.webp" alt="「フォルダー内のファイルを取得」の設定画面" w="582" h="417" %}
3. **For each**：「反復処理を行う値」に `%Files%` を入れます。
   1. **If**：「最初のオペランド」に `%StartsWith(CurrentItem.Name, '~$', False)%`、「演算子」は「と等しい (=)」、「2 番目のオペランド」に `%True%` を入れ、中に **次のループ** を置きます。
      {% include shot.html file="features/conditionals/05-if.webp" alt="「If」の設定画面" w="658" h="388" %}
   2. **Excel の起動**：「次のドキュメントを開く」で `%CurrentItem.FullName%` を開きます。「読み取り専用として開く」をオンにし、変数名を `SourceExcel` に変えます。
   3. **Excel ワークシートから読み取る**：`%SourceExcel%` から「ワークシートに含まれる使用可能なすべての値」を読み取ります。「範囲の最初の行に列名が含まれています」をオンにします。
   4. **Excel を閉じる**：`%SourceExcel%` を閉じます。
   5. **Excel ワークシートから最初の空の列や行を取得**：「Excel インスタンス」は `%SummaryExcel%` です。
      {% include shot.html file="features/excel/37-get-first-free-column-or-row.webp" alt="「Excel ワークシートから最初の空の列や行を取得」の設定画面" w="618" h="418" %}
   6. **Excel ワークシートに書き込む**：`%SummaryExcel%` の「列」`A`、「行」`%FirstFreeRow%` に、`%ExcelData%` を書き込みます。
      {% include shot.html file="features/excel/14-write-to-excel-worksheet.webp" alt="「Excel ワークシートに書き込む」の設定画面" w="618" h="468" %}
4. **Excel を閉じる**：`%SummaryExcel%` を「ドキュメントを保存」で閉じます。

## 設定のポイント

- 見出しの設定をオンにして読むと、元のブックの見出しはデータに入りません。2件目からの見出しが途中に混ざるのを防げます。
- どのファイルの行かを残したいときは、書き込む前に「列をデータ テーブルに挿入する」で列を足し、「データ テーブル項目を更新する」で各行にファイル名を入れます。

## つまずきやすいところ

- **`~$` で始まるファイルは、開いている間に Excel が作る作業用のファイルです**。3-1 で飛ばさないと、開けずに止まることがあります。
- **2つのブックを同時に開くときは、変数名を必ず分けます**。既定の名前は `ExcelInstance` と `ExcelInstance2` のように似ているので、読み取る側と書き込む側を取り違えやすくなります。
- **列の順番が違うブックは、違う列に入ります**。書き込みは見出しの名前ではなく、左からの順番で行われます。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
- [PADのアクション一覧　ファイルとフォルダー]({{ '/features/pad-actions-file-folder/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})

## 関連するレシピ

- [フォルダーの中のファイルを順に処理する]({{ '/recipes/file-loop-folder/' | relative_url }})
- [Excel の最後の行の下に1行追記する]({{ '/recipes/excel-append-row/' | relative_url }})
- [Excel の重複した行を取り除く]({{ '/recipes/excel-remove-duplicates/' | relative_url }})

## 関連するエラー

- [Excel ドキュメントを開くことができませんでした]({{ '/errors/excel-file-open-error/' | relative_url }})
- [Excel インスタンスが初期化されていません]({{ '/errors/excel-instance-lost/' | relative_url }})
