---
layout: post
title: "止まらないフローにする（エラー処理の基本）"
date: 2026-12-25 16:01:00 +0900
group: first
categories: [errors]
summary: "1つのアクションに付ける方法と、まとまりごと囲む方法。やり直し、次へ進む、別の処理に移る、の使い分けです。"
sources:
  - title: "エラーの処理（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors"
---

エラーをなくすことはできなくても、エラーが出たあとの動きは決められます。原因を直したうえで、残りの「たまに起きる失敗」に備えるのがエラー処理です。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## 1つのアクションに付ける

1. アクションの設定画面で「エラー発生時」を押します。
2. 「エラーが発生した場合にアクションを再試行する」をオンにすると、決めた回数だけやり直します。最初の値は、2秒おきに1回です。
3. それでもだめだったときの動きを、「フロー実行を続行する」から選びます。次のアクションに進む、同じアクションをくり返す、ラベルに移る、の3つがあります。

〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors)〕

## まとまりごと囲む

「ブロック エラー発生時」で囲むと、中のどのアクションが失敗しても同じ処理に移れます。0 で割った、リストの範囲を超えた、のような誤りは、「フロー終了エラーを処理する」をオンにしないと拾えません。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors)〕

## 使い分けの目安

- **待てば直る失敗**（通信、画面の表示待ち）は、やり直します。
- **やり直すと困る操作**（送信、登録、支払い）は、やり直しません。1回目が実は成功していると、二重になります。
- **1件だけの失敗**は、記録して次の件に進みます。
- **続けても意味がない失敗**は、知らせてから止めます。

〔補足〕

## 気をつけること

- 原因を調べずに「次のアクションに移動」を付けると、失敗に気づけなくなります。付けるときは、同時に記録も残します。〔補足〕
- アクションに付けた「エラー発生時」と、囲んだブロックの両方があるときは、アクションの設定が先に使われます。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors)〕

## 関連するエラー

- [エラーの文の読み方と、詳しい内容の取り出し方]({{ '/errors/how-to-read/' | relative_url }})
- [インデックスは範囲外です]({{ '/errors/index-out-of-range/' | relative_url }})
- [ブラウザーを制御することができませんでした]({{ '/errors/browser-control-failed/' | relative_url }})

## 関連するレシピ

- [1件失敗しても、残りの処理を続ける]({{ '/recipes/flow-skip-error/' | relative_url }})
- [うまくいくまで何回かやり直す]({{ '/recipes/flow-retry/' | relative_url }})
- [エラーのときに画面の画像を付けてメールで知らせる]({{ '/recipes/flow-notify-error/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})
- [PADの機能一覧　エラー処理・デバッグ・テスト]({{ '/features/pad-features-debug-test/' | relative_url }})
