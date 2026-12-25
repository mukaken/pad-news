---
layout: post
title: "列またはプロパティが見つかりません"
date: 2026-12-25 16:07:00 +0900
group: design
categories: [errors]
summary: "見出しの読み取り方、見出しの文字のわずかな違い、変数の種類の取り違えを調べます。"
messages:
  - "列 '…' が見つかりません。"
  - "列またはプロパティ '…' が見つかりません。"
  - "変数 '…' にプロパティ '…' がありません。"
  - "列名 '…' が存在しません"
  - "見出しの名前 '…' が指定された範囲に見つかりません。"
sources:
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

`%CurrentItem['氏名']%` や `%File.Name%` のように、名前で中身を取り出すときのエラーです。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。「…」のところには、そのときの名前や値が入ります。

- 列 '…' が見つかりません。
- 列またはプロパティ '…' が見つかりません。
- 変数 '…' にプロパティ '…' がありません。
- 列名 '…' が存在しません
- 見出しの名前 '…' が指定された範囲に見つかりません。

## 考えられる原因と直し方

1. **見出しを見出しとして読んでいない。** 「Excel ワークシートから読み取る」や「CSV ファイルから読み取る」の設定で、最初の行を列名として使う項目をオンにします。オフのままだと、列の名前は `Column1` のようになります。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types)・補足〕
2. **見出しの文字が少し違う。** 前後の空白、全角と半角、セルの中の改行を見ます。変数の中身を開き、列の名前をそのままコピーして使うと確実です。〔補足〕
3. **見出しが1行目にない。** 表の上に題名の行があるなら、「セル範囲の値」で見出しの行から読みます。〔アプリの案内・補足〕
4. **変数の種類を間違えている。** リスト全体の `%Files%` に `.Name` を付けていないかを見ます。`.Name` があるのは、その中の1件です。`%Files[0].Name%` か、「For each」の `%CurrentItem.Name%` にします。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types)・補足〕
5. **JSON に、その項目がない。** 値がないときに、項目ごと省かれる API があります。〔補足〕

## 関連するエラー

- [インデックスは範囲外です]({{ '/errors/index-out-of-range/' | relative_url }})
- [型が合わない、演算子を適用できない]({{ '/errors/type-mismatch/' | relative_url }})
- [ワークシートが見つからない、追加や名前の変更ができない]({{ '/errors/excel-worksheet-error/' | relative_url }})

## 関連するレシピ

- [Excel を1行ずつ処理する]({{ '/recipes/excel-loop-rows/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　変数]({{ '/features/pad-actions-variables/' | relative_url }})
- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
