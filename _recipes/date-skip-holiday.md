---
layout: post
title: "土日と祝日にはフローを動かさない"
date: 2026-12-25 16:23:00 +0900
group: text
categories: [recipes]
summary: "フローの最初で今日の曜日と休日の一覧を調べ、休みの日ならそこで終わらせます。"
sources:
  - title: "日時のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/datetime"
  - title: "テキストのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "条件のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "フロー コントロールのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "ファイルのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "ループのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "データ型のプロパティ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

毎日決まった時刻に動かすフローで、休みの日だけ止めたいときの作りです。祝日は PAD が知っているわけではないので、一覧を自分で用意します。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 準備

メモ帳で、休みの日を1行に1つずつ `2027/01/01` の形で書き、`休日.txt` として UTF-8 で保存します。会社の休業日もここに足せます。

## 作り方

1. **現在の日時を取得**：既定のまま使います。
2. **日時の値をテキスト値に変換**：「使用する形式」を「カスタム」、「カスタム形式」を `yyyy/MM/dd` にします。
   {% include shot.html file="features/text/11-convert-datetime-to-text.webp" alt="「日時の値をテキスト値に変換」の設定画面" w="620" h="401" %}
3. **Switch**：「チェックする値」に `%CurrentDateTime.DayOfWeek%` を入れます。
   {% include shot.html file="features/conditionals/06-switch.webp" alt="「Switch」の設定画面" w="658" h="314" %}
   1. **Case**：「比較する値」に土曜日の値を入れ、中に **フローを停止する** を置きます。「フローの終了」は「成功」のままです。
      {% include shot.html file="features/conditionals/01-case.webp" alt="「Case」の設定画面" w="658" h="330" %}
   2. 日曜日の **Case** も同じように作ります。
4. **ファイルからテキストを読み取る**：`休日.txt` を指定し、「内容の保存方法」を「リスト (それぞれがリスト アイテム)」に変えます。
   {% include shot.html file="features/file/07-read-text-from-file.webp" alt="「ファイルからテキストを読み取る」の設定画面" w="618" h="418" %}
5. **For each**：`%FileContents%` を1つずつ調べます。
   1. **If**：`%CurrentItem%` が「と等しい (=)」`%FormattedDateTime%` のとき、**フローを停止する** で終わります。

このあとに、本来の処理を置きます。

## 設定のポイント

- 曜日の値は文字です。公式の説明では `Sunday` や `Monday` のような英語の名前が例に出ていますが、日本語の PC で同じになるかは書かれていません。先に「メッセージを表示」で `%CurrentDateTime.DayOfWeek%` を出し、実際の文字を3の「比較する値」に使ってください。
- 止めた記録を残したいときは、「フローを停止する」の前に、休みなので終わったことをログに書いておきます。

## つまずきやすいところ

- **日付は、文字にそろえてから比べます**。1の値には時刻が入っているので、そのまま比べても一致しません。
- **`2027/1/1` と `2027/01/01` は、文字としては別のものです**。一覧の書き方を、2のカスタム形式に合わせます。
- **一覧は毎年足す必要があります**。足し忘れると、祝日にも動きます。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　テキストと日時]({{ '/features/pad-actions-text-datetime/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})
- [PADのアクション一覧　ファイルとフォルダー]({{ '/features/pad-actions-file-folder/' | relative_url }})

## 関連するレシピ

- [今月の月初と月末の日付を求める]({{ '/recipes/date-month-range/' | relative_url }})
- [フォルダーや宛先をフローの外のファイルに書いておく]({{ '/recipes/flow-settings-file/' | relative_url }})
- [いつ何をしたかをテキスト ファイルに残す]({{ '/recipes/flow-log-file/' | relative_url }})
