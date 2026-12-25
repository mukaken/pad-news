---
layout: post
title: "型が合わない、演算子を適用できない"
date: 2026-12-25 16:04:00 +0900
group: design
categories: [errors]
summary: "数字に見える文字、日付と文字の比較、表を1つの値として使う間違い。計算や条件で止まるときの直し方です。"
messages:
  - "演算子 '…' を '…' と '…' に適用できません。"
  - "'…' と '…' は互換性のない型です。"
  - "引数 '…' は '…' である必要があります。"
  - "引数 '…'は整数値である必要があります。"
sources:
  - title: "変数の操作と % の書き方（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

PAD の変数には、テキスト、数値、日時、リスト、データ テーブルなどの種類（型）があります。種類の違うものどうしを計算したり、比べたりしたときのエラーです。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。「…」のところには、そのときの名前や値が入ります。

- 演算子 '…' を '…' と '…' に適用できません。
- '…' と '…' は互換性のない型です。
- 引数 '…' は '…' である必要があります。
- 引数 '…'は整数値である必要があります。

## 考えられる原因と直し方

1. **数字に見える文字だった。** 入力の画面、ファイル、Web から取った値は、数字でもテキストのことがあります。引き算や大小の比較の前に「テキストを数値に変換」を使います。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation)〕
2. **`+` で文字がつながってしまう。** エラーにならず、`10 + 5` が `105` になることもあります。テキストと数値を足すと、文字としてつながるためです。先に数値に変えます。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation)〕
3. **日付と文字を比べている。** 「テキスト値を日時の値に変換」で、両方を日時にそろえます。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation)・補足〕
4. **表を1つの値として使っている。** `%ExcelData%` はデータ テーブルです。1つの値を使うなら `%ExcelData[0]['金額']%` のように、行と列を指定します。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types)〕
5. **整数の欄に、別のものが入っている。** 行の番号などの欄に、空の値や小数、文字が入っていないかを、実行を止めて変数の中身で見ます。〔補足〕

## 調べ方

変数の一覧で、変数の種類を確かめられます。値を開くと、中身と種類が出ます。見た目が同じ `100` でも、テキストか数値かがここで分かります。〔補足〕

## 関連するエラー

- [テキストを有効な数値に変換できません]({{ '/errors/number-convert/' | relative_url }})
- [指定されたテキスト値を有効な datetime に変換できません]({{ '/errors/datetime-convert/' | relative_url }})
- [式は list、datatable、または datarow である必要があります]({{ '/errors/foreach-type/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　変数]({{ '/features/pad-actions-variables/' | relative_url }})
- [PADのアクション一覧　テキストと日時]({{ '/features/pad-actions-text-datetime/' | relative_url }})
