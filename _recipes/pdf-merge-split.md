---
layout: post
title: "PDF を1つにまとめる・必要なページだけ取り出す"
date: 2026-12-25 16:36:00 +0900
group: doc
categories: [recipes]
summary: "フォルダーの PDF を名前の順につなげる方法と、決まったページだけを別の PDF にする方法です。"
sources:
  - title: "フォルダーのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/folder"
  - title: "PDFのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/pdf"
  - title: "ループのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "データ型のプロパティ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

どちらも、専用のアクションが1つずつあります。順番と保存先の決め方が大事です。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 1つにまとめる

1. **フォルダー内のファイルを取得**：「ファイル フィルター」に `*.pdf` を入れます。「詳細」の「並べ替え基準」を「名前」にします。
2. **PDF ファイルを統合**：
   {% include shot.html file="features/pdf/05-merge-pdf-files.webp" alt="「PDF ファイルを統合」の設定画面" w="582" h="417" %}
   - 「PDF ファイル」に `%Files%` を入れます。
   - 「統合された PDF のパス」に、元のファイルとは別のフォルダーのフル パスを入れます。

結果は `%MergedPDF%` に入ります。

## 必要なページだけ取り出す

1. **新しい PDF ファイルへの PDF ファイル ページの抽出**：
   {% include shot.html file="features/pdf/04-extract-pdf-file-pages-to-new-pdf-file.webp" alt="「新しい PDF ファイルへの PDF ファイル ページの抽出」の設定画面" w="582" h="465" %}
   - 「PDF ファイル」に元のファイルを指定します。
   - 「ページ選択」に、残すページを書きます。`1` なら表紙だけ、`1,3,17-24` なら離れたページと続いたページをまとめて指定できます。
   - 「抽出された PDF ファイルのパス」に、新しいファイルのフル パスを入れます。

1ページずつ別のファイルにするときは、**Loop** の中にこのアクションを置き、「ページ選択」に `%LoopIndex%`、ファイル名に `明細_%LoopIndex%.pdf` を使います。「終了」には、分けたいページの数を入れます。

## 設定のポイント

- 同じ名前のファイルがあると、既定では連番の付いた別の名前になります。いつも同じ名前で作り直すなら、「ファイルが存在する場合」を「上書き」にします。
- パスワード付きの PDF は、「詳細」でパスワードを指定します。

## つまずきやすいところ

- **まとめた PDF の保存先に、元のファイルを指定してはいけません**。公式の説明に、失敗したり元のファイルが消えたりするとあります。
- **保存先を元と同じフォルダーにすると、次に動かしたときに、まとめた PDF まで材料に入ります**。
- **名前の順では、`10.pdf` が `2.pdf` より前に来ることがあります**。`02.pdf` のように、桁をそろえておきます。
- **しおり（ブックマーク）は引き継がれません**。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　ファイルとフォルダー]({{ '/features/pad-actions-file-folder/' | relative_url }})
- [PADのアクション一覧　PDF と OCR]({{ '/features/pad-actions-pdf-ocr/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})

## 関連するレシピ

- [フォルダーの中のファイルを順に処理する]({{ '/recipes/file-loop-folder/' | relative_url }})
- [Excel を PDF にする]({{ '/recipes/excel-to-pdf/' | relative_url }})
- [ファイル名に今日の日付を付ける]({{ '/recipes/file-add-date/' | relative_url }})

## 関連するエラー

- [PDF からテキストやテーブルを抽出できない]({{ '/errors/pdf-extract-failed/' | relative_url }})
