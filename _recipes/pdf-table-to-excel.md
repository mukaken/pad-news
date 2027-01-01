---
layout: post
title: "PDF の中の表を Excel に入れる"
date: 2026-12-25 16:37:00 +0900
group: doc
categories: [recipes]
summary: "PDF の表を全部取り出し、1つずつ Excel に続けて書き込みます。"
sources:
  - title: "PDFのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/pdf"
  - title: "Excelのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "ループのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "データ型のプロパティ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

明細や価格表のように、表の形になっている PDF に使います。見つかった表はリストで返るので、順に書き込みます。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **PDF からテーブルを抽出する**：「PDF ファイル」を指定します。結果は `%ExtractedPDFTables%` に入ります。
   {% include shot.html file="features/pdf/02-extract-tables-from-pdf.webp" alt="「PDF からテーブルを抽出する」の設定画面" w="582" h="394" %}
2. **Excel の起動**：書き込むブックを開きます。
3. **For each**：`%ExtractedPDFTables%` を1つずつ処理します。
   1. **Excel ワークシートから最初の空の列や行を取得**：空いている行を調べます。
      {% include shot.html file="features/excel/37-get-first-free-column-or-row.webp" alt="「Excel ワークシートから最初の空の列や行を取得」の設定画面" w="618" h="418" %}
   2. **Excel ワークシートに書き込む**：「書き込む値」に `%CurrentItem.DataTable%`、「列」に `A`、「行」に `%FirstFreeRow%` を入れます。
      {% include shot.html file="features/excel/14-write-to-excel-worksheet.webp" alt="「Excel ワークシートに書き込む」の設定画面" w="618" h="468" %}
4. **Excel を閉じる**：「ドキュメントを保存」で閉じます。

## 表についての情報

1つの表から、次の情報も取り出せます。

| 書き方 | 意味 |
|---|---|
| `%CurrentItem.DataTable%` | 表の中身 |
| `%CurrentItem.TableStartingPage%` | 表が始まるページ |
| `%CurrentItem.TableOrderInPage%` | そのページの何番目の表か |

欲しい表が決まっているなら、これらを If で調べ、合うものだけを書き込みます。

## 設定のポイント

- 「詳細」の「最初の行に列名が含まれています」は、最初からオンです。オンのままだと、表の1行目は列の名前になり、Excel には書き込まれないものと考えておきます。見出しも Excel に入れたいときや、見出しのない表では、オフにします。
- 「ページの余白を超えるテーブルをマージする」もオンです。ページをまたぐ表が、1つにつながります。

## つまずきやすいところ

- **スキャンした PDF の表は取り出せません**。このアクションは OCR を使わないためです。
- **表ではない部分が混ざることがあります**。罫線で囲まれた住所などです。`%CurrentItem.DataTable.RowsCount%` で行数を調べ、小さすぎるものを飛ばします。
- **セルの結合が多い表は、列がずれることがあります**。先に数枚で試し、合わないときは「PDF からテキストを抽出」で文字として取り出します。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　PDF と OCR]({{ '/features/pad-actions-pdf-ocr/' | relative_url }})
- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})

## 関連するレシピ

- [PDF の請求書から番号と金額を取り出す]({{ '/recipes/pdf-extract-fields/' | relative_url }})
- [Excel の最後の行の下に1行追記する]({{ '/recipes/excel-append-row/' | relative_url }})
- [Web ページの表を Excel に書き出す]({{ '/recipes/web-table-to-excel/' | relative_url }})

## 関連するエラー

- [PDF からテキストやテーブルを抽出できない]({{ '/errors/pdf-extract-failed/' | relative_url }})
