---
layout: post
title: "エラーの文の読み方と、詳しい内容の取り出し方"
date: 2026-12-25 16:00:00 +0900
group: first
categories: [errors]
summary: "どのアクションの、何が悪かったのか。エラー ペイン、エラーの詳細、「最後のエラーを取得」の使い方です。"
sources:
  - title: "エラーの処理（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors"
---

エラーが出たら、直し方を探す前に「どこで」「何が」「いつから」の3つを押さえます。これだけで、原因がかなり絞れます。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## どこで止まったかを見る

- **編集中に出るエラー。** フロー デザイナーの下に、サブフローの名前、行の番号、内容が並びます。行をダブルクリックすると、場所（サブフロー、行、アクション）と内容が開きます。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors)〕
- **動かしたときに出るエラー。** 下に出たエラーの行をダブルクリックすると、エラーの詳細の画面が開きます。場所や長い説明のほかに、直すための案内が出ることもあります。この記事集で〔アプリの案内〕と書いているのは、その文です。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors)〕

「エラーの詳細をコピー」を押すと、全文をコピーできます。かっこの中や、`HRESULT: 0x…` のような番号が、調べるときの手がかりになります。〔アプリの案内〕

## いつから出るようになったかを考える

- **初めて動かした。** 設定か、書き方の問題です。値の入れ忘れや、パスの間違いから見ます。
- **昨日まで動いていた。** 相手のアプリやサイト、パスワード、ファイルの名前など、外側の変化を疑います。
- **ときどき出る。** 待ち時間が足りない、ほかの処理とぶつかっている、のどちらかが多いです。
- **ほかのパソコンでだけ出る。** 画面の拡大率、入っているアプリ、権限、直接入力したパスワードの違いを見ます。

〔補足〕

## 実行のたびに、エラーの内容を残す

「最後のエラーを取得」を使うと、エラーの内容が変数 `%LastError%` に入ります。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors)〕

- `%LastError.Message%`：エラーの文
- `%LastError.ActionName%`：止まったアクションの名前
- `%LastError.SubflowName%` と `%LastError.ActionIndex%`：サブフローの名前と、行の番号
- `%LastError.ErrorDetails%`：詳しい内容

ログ ファイルに書き出しておくと、人が見ていない時間の失敗も、あとから調べられます。〔補足〕

## 関連するエラー

- [止まらないフローにする（エラー処理の基本）]({{ '/errors/error-handling/' | relative_url }})
- [Power Automate が起動しない、通信エラーになる]({{ '/errors/app-communication-error/' | relative_url }})
- [クラウドから動かしたときの英語のエラー コード一覧]({{ '/errors/desktop-flow-codes/' | relative_url }})

## 関連する機能の記事

- [PADの機能一覧　エラー処理・デバッグ・テスト]({{ '/features/pad-features-debug-test/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})
