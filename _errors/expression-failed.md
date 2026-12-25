---
layout: post
title: "式を評価できません、0 で割る演算は許可されません"
date: 2026-12-25 16:08:00 +0900
group: design
categories: [errors]
summary: "ほかのパソコンでだけ出るなら、直接入力したパスワードが原因かもしれません。割り算の前の確認もここで扱います。"
messages:
  - "式を評価できません。"
  - "0 で割る演算は許可されません"
  - "Failed with error: Expression couldn't be evaluated"
sources:
  - title: "暗号化したテキストで式を評価できない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/error-expression-could-not-be-evaluated"
  - title: "エラーの処理（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors"
---

書き方は正しいのに、動かしたときに計算できなかったエラーです。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。

- 式を評価できません。
- 0 で割る演算は許可されません

公式ページに載っている英語の文です。

- `Failed with error: Expression couldn't be evaluated`

## 「式を評価できません」のとき

1. **作ったパソコンと、動かしたパソコンが違う。** パスワードなどの欄に直接入力した値は、そのパソコンでしか元に戻せない形で保存されます。ほかのパソコンで動かすと、このエラーになります。機密の印を付けた変数か、資格情報を使う形に変えます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/error-expression-could-not-be-evaluated)〕
2. **変数の中身が、想像と違う。** エラーの出た行の手前で実行を止め、式に使っている変数を1つずつ見ます。〔補足〕

## 「0 で割る演算は許可されません」のとき

1. **割る数が 0 だった。** 件数や合計で割る前に、「If」で 0 でないことを確かめます。〔補足〕
2. **エラー処理で拾いたい。** この誤りは、アクションの「エラー発生時」では拾えません。「ブロック エラー発生時」で囲み、「フロー終了エラーを処理する」をオンにします。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors)〕

## 関連するエラー

- [型が合わない、演算子を適用できない]({{ '/errors/type-mismatch/' | relative_url }})
- [エラーの文の読み方と、詳しい内容の取り出し方]({{ '/errors/how-to-read/' | relative_url }})
- [インデックスは範囲外です]({{ '/errors/index-out-of-range/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　変数]({{ '/features/pad-actions-variables/' | relative_url }})
- [PADのアクション一覧　暗号化・資格情報・環境変数]({{ '/features/pad-actions-security-environment/' | relative_url }})
