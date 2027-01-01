---
layout: post
title: "データ ソースに接続できません"
date: 2026-12-25 16:57:00 +0900
group: office
categories: [errors]
summary: "接続文字列、64ビットのドライバー、サーバーの許可。Access と Excel では、ドライバーの不足が特に多い原因です。"
messages:
  - "データ ソースに接続できません"
  - "データ ソース … に接続できません"
  - "接続文字列が無効ではありません"
  - "The 'Microsoft.ACE.OLEDB.1x.0.' provider is not registered on the local machine."
sources:
  - title: "Access データベース エンジンに接続できない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-connect-access-database-engine-ole-db"
  - title: "SharePoint のリストを SQL で操作する方法。プロバイダーがないときの入れ方もあり（Qiita・MiyakeMito さん）"
    url: "https://qiita.com/MiyakeMito/items/4c9408744d7ed3486770"
  - title: "SQL のアクションのヒント（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshooting-tips-sql-queries"
---

「SQL 接続を開く」で、データベースにつなげなかったときのエラーです。3つ目の文は、アプリの文字データにこのまま入っています。英語の文に合わせて読むと、「接続文字列が無効です」という意味のようです。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。「…」のところには、そのときの名前や値が入ります。

- データ ソースに接続できません
- データ ソース … に接続できません
- 接続文字列が無効ではありません

公式ページに載っている英語の文です。

- `The 'Microsoft.ACE.OLEDB.1x.0.' provider is not registered on the local machine.`

## 考えられる原因と直し方

1. **64ビットのドライバーがない。** Access や Excel のファイルにつなぐときの、いちばん多い原因です。PAD は64ビットのドライバーだけを使えます。「ODBC データ ソース アドミニストレーター (64 ビット)」の［ドライバー］タブに、Microsoft Access Driver があるかを見ます。なければ、Microsoft の Access データベース エンジンの64ビット版を入れます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-connect-access-database-engine-ole-db)・[投稿](https://qiita.com/MiyakeMito/items/4c9408744d7ed3486770)〕
2. **32ビットの Office が入っていて、64ビット版を入れられない。** 両方を入れる手順が公式ページにあります。レジストリを変えるので、管理者と行います。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-connect-access-database-engine-ole-db)〕
3. **接続文字列が違う。** まず「接続の種類」が、つなぐデータベースと合っているかを見ます。「OLE DB/ODBC」（既定）、「Microsoft SQL Server」、「Oracle」の3つがあり、接続文字列の書き方もそれに合わせます。Access や Excel なら「OLE DB/ODBC」です。そのうえで、設定画面の「接続文字列の作成」から作り、開いた画面で接続を試します。手で書いたなら、サーバー名、データベース名、`;` の区切りを見ます。〔補足〕
4. **サーバーに届いていない。** ファイアウォールなどのセキュリティの仕組みが、PAD とデータベースの間の通信を止めていないかを確かめます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshooting-tips-sql-queries)〕 自分のパソコンの IP アドレスが許可されているか、VPN につながっているかも見ます。〔補足〕
5. **ファイルが見つからない。** Access や Excel なら、`Data Source=` のパスを確かめます。〔補足〕

## 関連するエラー

- [SQL ステートメントでエラーが発生しました]({{ '/errors/sql-statement-error/' | relative_url }})
- [ファイルやフォルダーが見つからない]({{ '/errors/file-not-found/' | relative_url }})
- [アプリの権限が違うとき、画面がロックされているとき（UIPI）]({{ '/errors/app-elevated/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　Word・Access・データベース]({{ '/features/pad-actions-word-access-database/' | relative_url }})
