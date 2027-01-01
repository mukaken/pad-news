---
layout: post
title: "30日より古いファイルを片付ける"
date: 2026-12-25 16:14:00 +0900
group: file
categories: [recipes]
summary: "今日から30日前の日時を計算し、それより前に更新されたファイルだけを移すか削除します。"
sources:
  - title: "日時のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/datetime"
  - title: "フォルダーのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/folder"
  - title: "ループのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "条件のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "ファイルのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "データ型のプロパティ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

ログやバックアップがたまり続けるフォルダーを、定期的に片付けます。消す前に別の場所へ移す形にしておくと、間違えても戻せます。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **現在の日時を取得**：既定のまま使います。
2. **加算する日時**：「日時」に `%CurrentDateTime%`、「加算」に `-30`、「時間単位」に「日」を指定します。結果は `%ResultedDate%` に入ります。
   {% include shot.html file="features/date-time/01-add-to-datetime.webp" alt="「加算する日時」の設定画面" w="582" h="393" %}
3. **フォルダー内のファイルを取得**：「フォルダー」と、`*.log` などの「ファイル フィルター」を指定します。
   {% include shot.html file="features/folder/03-get-files-in-folder.webp" alt="「フォルダー内のファイルを取得」の設定画面" w="582" h="417" %}
4. **For each**：`%Files%` を1つずつ処理します。
   1. **If**：「最初のオペランド」に `%CurrentItem.LastModified%`、「演算子」に「より小さい (<)」、「2 番目のオペランド」に `%ResultedDate%` を入れます。
      {% include shot.html file="features/conditionals/05-if.webp" alt="「If」の設定画面" w="658" h="388" %}
   2. If の中に **ファイルの移動** を置き、退避用のフォルダーを指定します。
      {% include shot.html file="features/file/04-move-file.webp" alt="「ファイルの移動」の設定画面" w="582" h="393" %}

動きを何日か見て問題がなければ、4-2 を **ファイルの削除** に変えます。

## 設定のポイント

- 日付は小さいほど古い日です。「より小さい (<)」で「30日前より古い」という意味になります。
- 作った日で判断したいときは、`LastModified` の代わりに `CreationTime` を使います。ファイルをコピーすると、作成日時はコピーした日になることがあります。
- 最初は 4-2 の代わりに「メッセージを表示」や「テキストをファイルに書き込む」で、対象のファイル名だけを出してみると安心です。

## つまずきやすいところ

- **「時間単位」の既定は「秒」です**。そのままだと30秒前になり、ほとんど全部のファイルが対象になります。必ず「日」に変えます。
- **「ファイルの削除」で消したものがごみ箱に入るかどうかは、公式の説明にありません**。戻せないものとして扱います。
- **ほかのアプリが使用中のファイルは、移動や削除に失敗することがあります**。「エラー発生時」で「フロー実行を続行する」を選び、飛ばすようにします。
- **移す先のフォルダーは、先に作っておきます**。ないとエラーになります。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　テキストと日時]({{ '/features/pad-actions-text-datetime/' | relative_url }})
- [PADのアクション一覧　ファイルとフォルダー]({{ '/features/pad-actions-file-folder/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})

## 関連するレシピ

- [フォルダーの中のファイルを順に処理する]({{ '/recipes/file-loop-folder/' | relative_url }})
- [ファイル名に今日の日付を付ける]({{ '/recipes/file-add-date/' | relative_url }})
- [今月の月初と月末の日付を求める]({{ '/recipes/date-month-range/' | relative_url }})

## 関連するエラー

- [ファイルの移動、コピー、削除ができない]({{ '/errors/file-operation-failed/' | relative_url }})
- [ファイルやフォルダーが見つからない]({{ '/errors/file-not-found/' | relative_url }})
