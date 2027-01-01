---
layout: post
title: "PDF の請求書から番号と金額を取り出す"
date: 2026-12-25 16:35:00 +0900
group: doc
categories: [recipes]
summary: "PDF の文字を全部取り出し、「請求番号」などの目印を使って必要なところだけを抜き出します。"
sources:
  - title: "PDFのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/pdf"
  - title: "テキストのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "条件のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

同じ書式の PDF が何枚も届くときに使えます。先に1枚だけ文字を取り出し、どう並んでいるかを見てから、抜き出し方を決めます。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **PDF からテキストを抽出**：「PDF ファイル」を指定します。1ページ目だけでよければ、「抽出するページ」を「単一」に変え、「単一ページ番号」に `1` を入れます。
   {% include shot.html file="features/pdf/01-extract-text-from-pdf.webp" alt="「PDF からテキストを抽出」の設定画面" w="582" h="394" %}
2. ここで一度動かし、変数 `%ExtractedPDFText%` の中身を開いて、文字の並びを確かめます。
3. **テキストの解析**：「解析するテキスト」に `%ExtractedPDFText%`、「検索するテキスト」に次のような形を入れ、「正規表現である」をオンにします。項目の数だけ置き、結果の変数名を `InvoiceNo` と `InvoiceNoPos` のように、項目ごとに変えます。
   {% include shot.html file="features/text/15-parse-text.webp" alt="「テキストの解析」の設定画面" w="582" h="523" %}

   | 取り出すもの | 検索するテキスト |
   |---|---|
   | 請求番号 | `(?<=請求番号[：:]\s*)\S+` |
   | 請求日 | `(?<=請求日[：:]?\s*)[0-9]{4}年[0-9]{1,2}月[0-9]{1,2}日` |
   | 請求金額 | `(?<=ご請求金額[：:]?\s*[¥￥]?\s*)[0-9,]+` |

4. **If**：項目ごとの位置の変数（`%InvoiceNoPos%` など）を調べます。どれか1つでも `-1` なら見つかっていないので、「要確認」として記録します。
5. 結果を Excel に書き込みます。

## 設定のポイント

- 表の中の文字の順番が崩れるときは、「詳細」の「構造化データに最適化」をオンにして、2をやり直します。
- フォルダーの PDF を全部処理するときは、「フォルダーの中のファイルを順に処理する」の中に、この手順を入れます。
- 会社ごとに書式が違うなら、差出人やファイル名で **Switch** を使って分けます。書式が多すぎるときは、[AI に読ませる方法]({{ '/examples/invoice-to-excel/' | relative_url }})もあります。

## つまずきやすいところ

- **紙をスキャンした PDF からは、文字が取れません**。結果が空なら、PDF を開いて文字を選べるかを確かめます。選べない PDF は、OCR を使います。
- **見た目では隣にある文字が、取り出すと離れていることがあります**。目印は、実際に取り出した文字を見て決めます。
- **金額は文字のままです**。計算する前に、コンマを消して「テキストを数値に変換」を使います。
- 金額を間違えると困る処理では、合計や件数を人が見る手順を残しておきます。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　PDF と OCR]({{ '/features/pad-actions-pdf-ocr/' | relative_url }})
- [PADのアクション一覧　テキストと日時]({{ '/features/pad-actions-text-datetime/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})

## 関連するレシピ

- [文章の中から電話番号や請求番号を抜き出す]({{ '/recipes/text-regex-extract/' | relative_url }})
- [画面や画像の文字を OCR で読み取る]({{ '/recipes/app-ocr-read/' | relative_url }})
- [Outlook の添付ファイルをまとめて保存する]({{ '/recipes/mail-save-attachments/' | relative_url }})

## 関連するエラー

- [PDF からテキストやテーブルを抽出できない]({{ '/errors/pdf-extract-failed/' | relative_url }})
- [テキストを有効な数値に変換できません]({{ '/errors/number-convert/' | relative_url }})
