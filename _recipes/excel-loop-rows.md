---
layout: post
title: "Excel を1行ずつ処理する"
date: 2026-12-25 16:00:00 +0900
group: excel
categories: [recipes]
summary: "表をまとめて読み取り、For each で1行ずつ取り出します。列は番号ではなく見出しの名前で指定できます。"
sources:
  - title: "Excelのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "ループのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

表をまとめて1回だけ読み取り、あとは PAD の中で1行ずつ取り出します。セルを1つずつ読みに行くより、フローが短くなります。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **Excel の起動**：「Excel の起動」を「次のドキュメントを開く」に変え、「ドキュメント パス」にブックを指定します。
   {% include shot.html file="features/excel/01-launch-excel.webp" alt="「Excel の起動」の設定画面" w="618" h="418" %}
2. **Excel ワークシートから読み取る**：「取得」を「ワークシートに含まれる使用可能なすべての値」に変えます。「詳細」を開き、「範囲の最初の行に列名が含まれています」をオンにします。
   {% include shot.html file="features/excel/13-read-from-excel-worksheet.webp" alt="「Excel ワークシートから読み取る」の設定画面" w="618" h="494" %}
3. **Excel を閉じる**：読み取った値は変数 `%ExcelData%` に残るので、ここで閉じてかまいません。
4. **For each**：「反復処理を行う値」に `%ExcelData%` を入れます。1行分が `%CurrentItem%` に入ります。
   {% include shot.html file="features/loops/01-for-each.webp" alt="「For each」の設定画面" w="658" h="314" %}
   - ループの中では `%CurrentItem['氏名']%` のように、見出しの名前で値を取り出します。

## 設定のポイント

- 2の設定をオンにすると、1行目はデータに入りません。オフのままだと、見出しの行も1件目として処理されます。
- 見出しを使わないときは、`%CurrentItem[0]%` のように番号で指定します。番号は 0 から始まり、0 が左端の列です。
- 途中の行だけを処理したいときは、「反復処理を行う値」を `%ExcelData[0:10]%` のように書きます。この例は最初の10行です。

## つまずきやすいところ

- **見出しの文字が少しでも違うと、エラーになります**。前後の空白、全角と半角、セル内の改行を確かめます。
- **「取得」の既定は「単一セルの値」です**。変え忘れると表ではなく1つの値になり、ループで回せません。
- **表の下に空の行が付いてくることがあります**。「詳細」の「右側の空の列と末尾の空の行を削除する」をオンにするか、ループの最初に、必須の列が空なら「次のループ」に進む If を置きます。
- 読み取るのは、ブックを開いたときに表示されるシートです。別のシートを読むときは、先に「アクティブな Excel ワークシートの設定」で切り替えます。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})

## 関連するレシピ

- [処理の結果を Excel の同じ行に書き戻す]({{ '/recipes/excel-write-status/' | relative_url }})
- [1件失敗しても、残りの処理を続ける]({{ '/recipes/flow-skip-error/' | relative_url }})
- [Excel の一覧を Web の入力フォームに1件ずつ入れる]({{ '/recipes/web-form-from-excel/' | relative_url }})

## 関連するエラー

- [列またはプロパティが見つかりません]({{ '/errors/column-not-found/' | relative_url }})
- [式は list、datatable、または datarow である必要があります]({{ '/errors/foreach-type/' | relative_url }})
- [Excel ドキュメントを開くことができませんでした]({{ '/errors/excel-file-open-error/' | relative_url }})
