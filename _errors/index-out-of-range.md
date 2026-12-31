---
layout: post
title: "インデックスは範囲外です"
date: 2026-12-25 16:06:00 +0900
group: design
categories: [errors]
summary: "PAD のリストと表は 0 から数えます。件数と最後の番号のずれ、0件のときの動きを確かめます。"
messages:
  - "インデックス '…' は範囲外です。"
  - "項目インデックスが範囲外です: 項目インデックス (…) を 0 未満、またはリストの項目数 (…) 以上にすることはできません"
  - "列インデックス … が範囲外です"
sources:
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
  - title: "エラーの処理（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors"
---

リストや表の中で、ない番号を指定したときのエラーです。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。「…」のところには、そのときの名前や値が入ります。

- インデックス '…' は範囲外です。
- 項目インデックスが範囲外です: 項目インデックス (…) を 0 未満、またはリストの項目数 (…) 以上にすることはできません
- 列インデックス … が範囲外です

## 考えられる原因と直し方

1. **1 から数えている。** PAD の番号は 0 から始まります。5件あるリストの最後は `[4]` です。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types)〕
2. **Loop の終わりが1つ多い。** `0` から始めるなら、終わりは `%List.Count - 1%` です。`%List.Count%` にすると、最後の1回で止まります。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types)・補足〕
3. **0件だった。** 検索の結果やメールが1件もないと、`[0]` でも止まります。先に「If」で `%Files.Count%` が `0` より大きいかを調べます。〔補足〕
4. **途中で消している。** ループの中で項目を消すと、残りの番号がずれます。後ろから順に消すか、残したいものだけを新しいリストに入れます。〔補足〕
5. **列の数が思ったより少ない。** CSV や「テキストの分割」の結果は、行によって数が違うことがあります。1行ずつ数を確かめます。〔補足〕

## 起きにくくする工夫

- 番号で回す必要がなければ、「For each」を使います。番号の間違いが起きません。〔補足〕
- `%List[5]%` のような式で番号を間違えたときの誤りは、アクションの「エラー発生時」では拾えません。「ブロック エラー発生時」で囲み、「フロー終了エラーを処理する」をオンにします。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors)〕
- 「リストから項目を削除」のように、アクションの設定に入れた番号が範囲外だったときは、そのアクションの「エラー発生時」で拾えます。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables#removeitemfromlist)〕

## 関連するエラー

- [列またはプロパティが見つかりません]({{ '/errors/column-not-found/' | relative_url }})
- [式は list、datatable、または datarow である必要があります]({{ '/errors/foreach-type/' | relative_url }})
- [止まらないフローにする（エラー処理の基本）]({{ '/errors/error-handling/' | relative_url }})

## 関連するレシピ

- [1件失敗しても、残りの処理を続ける]({{ '/recipes/flow-skip-error/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　変数]({{ '/features/pad-actions-variables/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})
