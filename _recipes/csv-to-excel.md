---
layout: post
title: "CSV を文字化けさせずに Excel に入れる"
date: 2026-12-25 16:11:00 +0900
group: file
categories: [recipes]
summary: "CSV の文字コードを選んで読み取り、Excel に書き込みます。先頭の 0 が消えるのを防ぐ方法も紹介します。"
sources:
  - title: "ファイルのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "Excelのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

文字化けの原因は、ほとんどが文字コードの選び違いです。読み取るときに合わせれば、あとは Excel に書くだけです。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **CSV ファイルから読み取る**：「ファイル パス」に CSV を指定し、「エンコード」を選びます。
   {% include shot.html file="features/file/09-read-from-csv-file.webp" alt="「CSV ファイルから読み取る」の設定画面" w="618" h="418" %}
   - 「詳細」を開き、「最初の行に列名が含まれています」をオンにします。
   - 同じ「詳細」の「区切り記号」を「コンマ」にします。
2. **Excel の起動**：書き込むブックを開きます。1行目に見出しを入れておきます。
3. **Excel ワークシートに書き込む**：「書き込む値」に `%CSVTable%`、「列」に `A`、「行」に `2` を入れます。
   {% include shot.html file="features/excel/14-write-to-excel-worksheet.webp" alt="「Excel ワークシートに書き込む」の設定画面" w="618" h="468" %}
4. **Excel を閉じる**：「ドキュメントを保存」で閉じます。

## エンコードの選び方

| 選択肢 | 試す場面 |
|---|---|
| UTF-8（既定） | Web サービスや新しいシステムから出した CSV |
| システムの既定値 | 日本語の Windows で昔から使っている業務システムの CSV（Shift_JIS のことが多い） |

どちらか分からないときは、メモ帳で開きます。右下に `UTF-8` や `ANSI` と出ます。日本語の Windows の `ANSI` は Shift_JIS です。「システムの既定値」で Shift_JIS が正しく読めるかは、お使いの PC で確かめてください。

## つまずきやすいところ

- **`00123` のような番号の 0 が消えることがあります**。Excel が数値と見なすためです。書き込む前に、列の書式を「文字列」にしたひな形のブックを使います。
- **「最初の行に列名が含まれています」は、最初はオフです**。オフのままだと、見出しの行がデータとして入ります。
- **「区切り記号」の既定は「システムの既定値」です**。PC の地域の設定で変わるので、カンマ区切りと決まっているなら「コンマ」にしておくと安全です。
- セルの前後の空白は、自動で取り除かれます。残したいときは「詳細」の「フィールドを整える」をオフにします。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　ファイルとフォルダー]({{ '/features/pad-actions-file-folder/' | relative_url }})
- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})

## 関連するレシピ

- [Excel を1行ずつ処理する]({{ '/recipes/excel-loop-rows/' | relative_url }})
- [番号を0で埋める・金額をコンマ区切りにする]({{ '/recipes/text-number-format/' | relative_url }})
- [Web からファイルをダウンロードして決まった場所に保存する]({{ '/recipes/web-download-file/' | relative_url }})

## 関連するエラー

- [CSV を読み取れない、文字化けする]({{ '/errors/csv-read-failed/' | relative_url }})
