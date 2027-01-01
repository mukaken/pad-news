---
layout: post
title: "今月の月初と月末の日付を求める"
date: 2026-12-25 16:21:00 +0900
group: text
categories: [recipes]
summary: "今日の日付から日数を引いて月初を出し、1か月足して1日戻すと月末になります。先月や来月にも使えます。"
sources:
  - title: "日時のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/datetime"
  - title: "テキストのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "データ型のプロパティ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

月末は28日から31日まで変わるので、直接は決められません。「来月の月初の前の日」として計算すると、どの月でも合います。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **現在の日時を取得**：「取得」を「現在の日付のみ」に変えます。時刻が 0:00 になります。
   {% include shot.html file="features/date-time/03-get-current-date-and-time.webp" alt="「現在の日時を取得」の設定画面" w="582" h="393" %}
2. **加算する日時**（月初）：「日時」に `%CurrentDateTime%`、「加算」に `%1 - CurrentDateTime.Day%`、「時間単位」に「日」を指定します。変数名を `FirstDay` に変えます。
   {% include shot.html file="features/date-time/01-add-to-datetime.webp" alt="「加算する日時」の設定画面" w="582" h="393" %}
3. **加算する日時**（来月の月初）：「日時」に `%FirstDay%`、「加算」に `1`、「時間単位」に「月」を指定します。変数名を `NextMonth` に変えます。
4. **加算する日時**（月末）：「日時」に `%NextMonth%`、「加算」に `-1`、「時間単位」に「日」を指定します。変数名を `LastDay` に変えます。
5. **日時の値をテキスト値に変換**：`%FirstDay%` と `%LastDay%` を、`yyyy/MM/dd` などの形の文字にします。
   {% include shot.html file="features/text/11-convert-datetime-to-text.webp" alt="「日時の値をテキスト値に変換」の設定画面" w="620" h="401" %}

12月25日に動かすと、2は `1 - 25` で24日戻り、12月1日になります。

## ほかの月に使う

| 求めたい日 | 計算 |
|---|---|
| 先月の月初 | 今月の月初に `-1` か月 |
| 先月の月末 | 今月の月初に `-1` 日 |
| 来月の月末 | 今月の月初に `2` か月足し、`-1` 日 |
| 来月10日 | 来月の月初に `9` 日 |

## つまずきやすいところ

- **「時間単位」の既定は「秒」です**。3回とも確かめます。
- **順番を変えないでください**。今日の日付に先に1か月を足すと、1月31日のような日で、月末の日付に丸められることがあります。先に月初を出しておけば、その心配がありません。
- **月末の値は「31日の 0:00」です**。時刻の付いたデータを「月末以前」で絞り込むと、31日の分がほとんど漏れます。範囲で比べるときは「月初以上、来月の月初（`%NextMonth%`）より小さい」とします。
- **1を「現在の日時」のままにすると、月初にも時刻が残ります**。1日の朝のデータが漏れます。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　テキストと日時]({{ '/features/pad-actions-text-datetime/' | relative_url }})

## 関連するレシピ

- [「2026年12月25日」のような文字を日付に変える]({{ '/recipes/date-from-text/' | relative_url }})
- [ひな形のシートをコピーして今月のシートを作る]({{ '/recipes/excel-month-sheet/' | relative_url }})
- [土日と祝日にはフローを動かさない]({{ '/recipes/date-skip-holiday/' | relative_url }})
