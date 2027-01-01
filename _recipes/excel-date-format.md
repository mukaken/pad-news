---
layout: post
title: "Excel の日付や金額を思ったとおりの形で読み取る"
date: 2026-12-25 16:07:00 +0900
group: excel
categories: [recipes]
summary: "日付に時刻が付く、金額のコンマが消える、といったときに見る「セルの内容を取得する形式」の選び方です。"
sources:
  - title: "Excelのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "テキストのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

セルには「入っている値」と「画面に見えている形」があります。PAD がどちらを受け取るかは、読み取りの設定で決まります。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **Excel ワークシートから読み取る**：「詳細」を開き、「セルの内容を取得する形式」を選びます。

   | 選択肢 | 受け取るもの | 向いている使い方 |
   |---|---|---|
   | 入力された値（既定） | 日付は日時、金額は数値 | 計算する、比べる |
   | プレーン テキスト | 画面に見えているとおりの文字 | 入力欄にそのまま入れる |
   | 書式設定されたテキスト値 | 値を文字に直したもの。範囲で読むと文字、1つのセルだと元の型のまま | 動きを確かめたうえで使う |

2. 日付を決まった形にしたいときは、「入力された値」で読み取り、**日時の値をテキスト値に変換** を使います。「使用する形式」を「カスタム」、「カスタム形式」を `yyyy/MM/dd` にします。
   {% include shot.html file="features/text/11-convert-datetime-to-text.webp" alt="「日時の値をテキスト値に変換」の設定画面" w="620" h="401" %}
3. 金額にコンマを付けたいときは、**数値をテキストに変換** を使います。「小数点以下の桁数」を `0` にし、「桁区切り記号を使う」はオンのままにします。
   {% include shot.html file="features/text/09-convert-number-to-text.webp" alt="「数値をテキストに変換」の設定画面" w="620" h="382" %}

## 設定のポイント

- 計算や比較に使う列は「入力された値」、画面に入力するだけの列は「プレーン テキスト」が扱いやすい形です。両方要るときは、2回読み取って変数を分けます。
- 形をそろえる作業は、Excel の表示に頼らず、2や3のように PAD の側で決めておくと、誰かが書式を変えても影響を受けません。

## つまずきやすいところ

- **「###」がそのまま読み取られることがあります**。列の幅が足りないと、「プレーン テキスト」では見えているとおりに `###` が入ります。先に「Excel ワークシートが含む列/行のサイズを変更する」で幅を自動調整するか、「入力された値」で読み取ります。
- **日付に時刻が付きます**。「入力された値」の日付は日時の型なので、`2026/12/25 0:00:00` のように時刻が付いて見えます。壊れているわけではなく、2で消せます。
- **`MM` と `mm` は意味が違います**。大文字が月、小文字が分です。
- 2.58 より前に作ったフローには、「セルの内容を取得する形式」の代わりに、オンとオフだけの古い設定がありました。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
- [PADのアクション一覧　テキストと日時]({{ '/features/pad-actions-text-datetime/' | relative_url }})

## 関連するレシピ

- [「2026年12月25日」のような文字を日付に変える]({{ '/recipes/date-from-text/' | relative_url }})
- [番号を0で埋める・金額をコンマ区切りにする]({{ '/recipes/text-number-format/' | relative_url }})
- [Excel を1行ずつ処理する]({{ '/recipes/excel-loop-rows/' | relative_url }})

## 関連するエラー

- [型が合わない、演算子を適用できない]({{ '/errors/type-mismatch/' | relative_url }})
- [テキストを有効な数値に変換できません]({{ '/errors/number-convert/' | relative_url }})
