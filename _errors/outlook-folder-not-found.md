---
layout: post
title: "Outlook のアカウントやメール フォルダーが見つからない"
date: 2026-12-25 16:51:00 +0900
group: office
categories: [errors]
summary: "アカウントの名前の書き方と、サブフォルダーのパスの書き方。どちらも、Outlook に出ている名前をそのまま使います。"
messages:
  - "Outlook アカウント … が見つかりませんでした"
  - "メール フォルダー … が Outlook に存在しません"
  - "Outlook でメール フォルダー … が見つかりませんでした"
  - "Outlook からメール メッセージを取得できませんでした"
sources:
  - title: "Outlook のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook"
  - title: "Outlook のアカウントのエラー（Microsoft Q&A の質問と回答・英語、2026年5月）"
    url: "https://learn.microsoft.com/en-us/answers/questions/5905016/outlook-account-error"
---

Outlook は動いたものの、「アカウント」や「メール フォルダー」に書いた名前が合わなかったときのエラーです。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。「…」のところには、そのときの名前や値が入ります。

- Outlook アカウント … が見つかりませんでした
- メール フォルダー … が Outlook に存在しません
- Outlook でメール フォルダー … が見つかりませんでした
- Outlook からメール メッセージを取得できませんでした

## 考えられる原因と直し方

1. **アカウントの名前が違う。** Outlook の左の一覧に出ている、いちばん上の名前を、そのまま入れます。公式の説明では、アカウントの名前とはデータ ファイルの名前のことです。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook)・補足〕
   - 質問への回答では、［アカウント設定］の［データ ファイル］タブに出ている名前を使うように案内されています。〔[投稿](https://learn.microsoft.com/en-us/answers/questions/5905016/outlook-account-error)〕
2. **フォルダーの名前が違う。** 日本語の Outlook なら、受信トレイは `受信トレイ` です。`Inbox` では見つからないことがあります。〔補足〕
3. **サブフォルダーの書き方が違う。** 受信トレイの中の「請求書」なら、`受信トレイ\請求書` のように `\` でつなぎます。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook)〕
4. **共有のメールボックスだった。** そのメールボックスが Outlook の左の一覧に出ていて、手で開けるかを先に確かめます。〔補足〕

## 関連するエラー

- [Outlook を起動できませんでした]({{ '/errors/outlook-launch-failed/' | relative_url }})
- [メールがあるのに 0 件になる]({{ '/errors/outlook-no-mail/' | relative_url }})
- [メール メッセージを送信できませんでした]({{ '/errors/mail-send-failed/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　メール]({{ '/features/pad-actions-mail/' | relative_url }})
