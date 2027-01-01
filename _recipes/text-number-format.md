---
layout: post
title: "番号を0で埋める・金額をコンマ区切りにする"
date: 2026-12-25 16:20:00 +0900
group: text
categories: [recipes]
summary: "「7」を「007」に、「12300」を「12,300」に変えます。見た目をそろえてから入力や出力に使います。"
sources:
  - title: "テキストのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

社員番号の桁をそろえる、金額を読みやすくする、という2つの作業です。どちらも結果は文字になります。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 番号を0で埋める

1. **テキストをパディング**：
   {% include shot.html file="features/text/03-pad-text.webp" alt="「テキストをパディング」の設定画面" w="620" h="429" %}
   - 1つ目の「パディングするテキスト」に、元の番号を入れます。
   - 「パディング」は「左」のままにします。
   - 2つ目の「パディングするテキスト」に `0` を入れます。
   - 「合計長」に、完成したときの文字数を入れます。3桁なら `3` です。

結果は `%PaddedText%` に入ります。`7` は `007`、`42` は `042` になります。

## 金額をコンマ区切りにする

1. **数値をテキストに変換**：「変換する数値」に金額の変数を入れます。
   {% include shot.html file="features/text/09-convert-number-to-text.webp" alt="「数値をテキストに変換」の設定画面" w="620" h="382" %}
   - 「小数点以下の桁数」を `0` に変えます。
   - 「桁区切り記号を使う」はオンのままです。

結果は `%FormattedNumber%` に入ります。「円」を付けるときは `%FormattedNumber%円` と続けて書きます。

## コンマ付きの文字を数値に戻す

1. **テキストを置換する**：「検索するテキスト」に `,`、「置き換え先のテキスト」に `%""%` を入れます。
   {% include shot.html file="features/text/16-replace-text.webp" alt="「テキストを置換する」の設定画面" w="620" h="570" %}
2. **テキストを数値に変換**：`%Replaced%` を渡します。
   {% include shot.html file="features/text/08-convert-text-to-number.webp" alt="「テキストを数値に変換」の設定画面" w="582" h="393" %}

## つまずきやすいところ

- **「合計長」は、足す文字数ではありません**。できあがりの長さです。元の文字がそれより長いときに、切り取られることを期待しないでください。
- **「小数点以下の桁数」の既定は `2` です**。そのままだと `12,300.00` になります。
- **「テキストを数値に変換」は、数字以外の文字があるとエラーになります**。「円」や「¥」も先に取り除きます。
- **`007` を Excel に書くと `7` に戻ることがあります**。Excel の列の書式を「文字列」にしておきます。
- 同じ「パディングするテキスト」という欄が2つ並んでいます。上が元の文字、下が埋める文字です。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　テキストと日時]({{ '/features/pad-actions-text-datetime/' | relative_url }})

## 関連するレシピ

- [Excel の日付や金額を思ったとおりの形で読み取る]({{ '/recipes/excel-date-format/' | relative_url }})
- [CSV を文字化けさせずに Excel に入れる]({{ '/recipes/csv-to-excel/' | relative_url }})
- [余分な空白や改行を取り除く]({{ '/recipes/text-cleanup/' | relative_url }})

## 関連するエラー

- [テキストを有効な数値に変換できません]({{ '/errors/number-convert/' | relative_url }})
