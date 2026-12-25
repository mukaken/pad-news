---
layout: post
title: "SQL ステートメントでエラーが発生しました"
date: 2026-12-25 16:58:00 +0900
group: office
categories: [errors]
summary: "値の中の ' と %、シート名の書き方。データベースの画面では動く SQL が、PAD で動かないときに見る場所です。"
messages:
  - "SQL ステートメント … でエラーが発生しました"
  - "SQL 接続が初期化されていません。正しい SQL 接続が指定されてており、'SQL 接続を開く' の後、閉じられる前に使用されていることを再確認してください"
sources:
  - title: "SQL のアクションのヒント（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshooting-tips-sql-queries"
  - title: "Excel のファイルに SQL を実行する（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/sql-queries-excel"
---

つながったものの、送った SQL が正しく動かなかったときのエラーです。「…」に、実際に送った SQL が入ります。そのままデータベースの管理ツールに貼って動かすと、原因が早く分かります。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。「…」のところには、そのときの名前や値が入ります。

- SQL ステートメント … でエラーが発生しました
- SQL 接続が初期化されていません。正しい SQL 接続が指定されてており、'SQL 接続を開く' の後、閉じられる前に使用されていることを再確認してください

## 考えられる原因と直し方

1. **`LIKE '%東京%'` の `%` が消えている。** PAD では `%` が変数の印です。`LIKE '%%東京%%'` と、2つずつ書きます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshooting-tips-sql-queries)〕
2. **値の中に `'` がある。** `O'Brien` のような値で、文字の終わりと間違われます。`'` を `''` に置き換えてから SQL に入れます。〔補足〕
3. **文字を `'` で囲んでいない。** 変数を入れるときも、文字と日付は `'%Name%'` のように囲みます。〔補足〕
4. **Excel のシートの書き方が違う。** 表の名前は `[Sheet1$]` の形です。シートの名前の後ろに `$` を付け、`[ ]` で囲みます。〔[公式1](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshooting-tips-sql-queries)・[公式2](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/sql-queries-excel)〕
5. **Excel に対して DELETE を使っている。** Excel のファイルでは行を消せません。空の値で更新する方法が、公式ページで紹介されています。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/sql-queries-excel)〕
6. **時間切れになる。** 「タイムアウト」の秒数を延ばします。〔補足〕
7. **「SQL 接続が初期化されていません」と出る。** 「SQL 接続を閉じる」のあとで使っていないかを見ます。〔アプリの案内〕

## 関連するエラー

- [データ ソースに接続できません]({{ '/errors/db-connect-failed/' | relative_url }})
- [構文エラーです]({{ '/errors/syntax-error/' | relative_url }})
- [列またはプロパティが見つかりません]({{ '/errors/column-not-found/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　Word・Access・データベース]({{ '/features/pad-actions-word-access-database/' | relative_url }})
- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
