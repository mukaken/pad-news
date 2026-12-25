---
layout: post
title: "構文エラーです"
date: 2026-12-25 16:02:00 +0900
group: design
categories: [errors]
summary: "% の付け忘れ、文字を囲む記号、かっこの数。値の欄に赤い印が付いて、フローを保存や実行できないときの見方です。"
messages:
  - "構文エラーです。"
  - "構文エラーがあるため、フローを保存できません。"
  - "空にできません。"
sources:
  - title: "変数の操作と % の書き方（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation"
  - title: "% を重ねて書いたエラー（note・yasufumi_nakata さん、2024年9月）"
    url: "https://note.com/yasufumi_nakata/n/nb855f3ae29e8"
  - title: "Power Fx を使うフローの書き方（Qiita・urax さん、2025年5月）"
    url: "https://qiita.com/urax/items/1fdc73b54b7331e093d4"
---

値の欄に書いた式を、PAD が読み取れなかったときのエラーです。実行する前に、アクションに赤い印が付きます。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。

- 構文エラーです。
- 構文エラーがあるため、フローを保存できません。
- 空にできません。

## 考えられる原因と直し方

1. **`%` の数が合わない。** 式は、前後を1つずつの `%` で囲みます。`%Name%` や `%Count + 1%` の形です。片方だけ、または途中にもう1組ある形になっていないかを見ます。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation)〕
   - `%ExcelData[%Index%][4]%` のように `%` の中に `%` を入れてエラーになり、`%ExcelData[Index][4]%` に直した、という投稿があります。〔[投稿](https://note.com/yasufumi_nakata/n/nb855f3ae29e8)〕
2. **文字を囲んでいない。** `%` の中に文字を書くときは、`'` で囲みます。`%Name = '佐藤'%` の形です。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation)〕
3. **ただの `%` を書きたい。** 「50%」のように記号として使うときは、`50%%` と2つ重ねます。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation)〕
4. **かっこが閉じていない。** `[` と `]`、`(` と `)` の数を数えます。〔補足〕
5. **全角の記号が混ざっている。** `％`、`＋`、`（`、`’` は使えません。日本語入力をオフにして打ち直します。〔補足〕
6. **必要な欄が空いている。** 「空にできません。」は、必ず入れる欄が空のときの文です。〔補足〕
7. **Power Fx を使うフローだった。** 書き方が違います。式は `%` で囲まず、`=変数名` のように `=` で始めます。`%` で書いて「引数は整数値である必要があります」と出た例があります。〔[投稿](https://qiita.com/urax/items/1fdc73b54b7331e093d4)〕

## 関連するエラー

- [変数が存在しません、初期化されていません]({{ '/errors/variable-not-found/' | relative_url }})
- [型が合わない、演算子を適用できない]({{ '/errors/type-mismatch/' | relative_url }})
- [End ステートメントがありません]({{ '/errors/block-end-missing/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　変数]({{ '/features/pad-actions-variables/' | relative_url }})
