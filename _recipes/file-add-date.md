---
layout: post
title: "ファイル名に今日の日付を付ける"
date: 2026-12-25 16:13:00 +0900
group: file
categories: [recipes]
summary: "今あるファイルの名前に日付を足す方法と、日付入りの名前で新しく保存する方法です。"
sources:
  - title: "ファイルのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "日時のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/datetime"
  - title: "テキストのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "データ型のプロパティ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

毎日作る報告書を `売上_20261225.xlsx` のような名前で残します。名前を変えるだけなら、アクションは1つで済みます。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 今あるファイルに日付を足す

1. **ファイルの名前を変更する**：「名前を変更するファイル」に対象のファイルを指定します。
   {% include shot.html file="features/file/06-rename-file.webp" alt="「ファイルの名前を変更する」の設定画面" w="582" h="476" %}
   - 「名前の変更の方法」を「日時を追加する」に変えます。
   - 「追加する日時」は「現在の日時」、「区切り記号」は「アンダースコア」にします。
   - 「日時の形式」は `yyyyMMdd` のままで、`20261225` になります。

付ける場所は、元の名前の前と後ろから選べます。画面の日本語では、前が「操作前の名前」、後ろが「操作後の名前」と表示されます。

## 日付入りの名前で新しく保存する

1. **現在の日時を取得**：既定のまま使います。
2. **日時の値をテキスト値に変換**：「変換する datetime」に `%CurrentDateTime%` を入れ、「使用する形式」を「カスタム」、「カスタム形式」を `yyyyMMdd` にします。
   {% include shot.html file="features/text/11-convert-datetime-to-text.webp" alt="「日時の値をテキスト値に変換」の設定画面" w="620" h="401" %}
3. 保存するアクションの「ドキュメント パス」に、`C:\報告\売上_%FormattedDateTime%.xlsx` のように入れます。「Excel の保存」なら、「保存モード」を「名前を付けてドキュメントを保存」に変えると、この欄が出ます。

## カスタム形式の書き方

| 書き方 | 結果の例 |
|---|---|
| `yyyyMMdd` | 20261225 |
| `yyyy-MM-dd` | 2026-12-25 |
| `yyyyMMdd_HHmmss` | 20261225_093005 |
| `yyyy年MM月` | 2026年12月 |

## つまずきやすいところ

- **大文字と小文字で意味が変わります**。`MM` は月、`mm` は分、`HH` は24時間の時、`hh` は12時間の時です。
- **ファイル名に `/` と `:` は使えません**。`2026/12/25` や `9:30` の形は避けます。
- **同じ名前のファイルがあると、名前の変更は行われません**。1日に何度も動かすなら、時刻まで付けます。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　ファイルとフォルダー]({{ '/features/pad-actions-file-folder/' | relative_url }})
- [PADのアクション一覧　テキストと日時]({{ '/features/pad-actions-text-datetime/' | relative_url }})

## 関連するレシピ

- [ひな形のシートをコピーして今月のシートを作る]({{ '/recipes/excel-month-sheet/' | relative_url }})
- [30日より古いファイルを片付ける]({{ '/recipes/file-delete-old/' | relative_url }})
- [いちばん新しいファイルを1つだけ使う]({{ '/recipes/file-latest/' | relative_url }})

## 関連するエラー

- [ファイルの移動、コピー、削除ができない]({{ '/errors/file-operation-failed/' | relative_url }})
- [ファイルやフォルダーが見つからない]({{ '/errors/file-not-found/' | relative_url }})
