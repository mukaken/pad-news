---
layout: post
title: "PADのアクション一覧　メール（IMAP/SMTP・Outlook・Exchange Server）"
date: 2026-12-24 11:50:00 +0900
group: actions
categories: [features]
summary: "メールの取得、送信、返信、整理をするアクション14個を、使うメールの種類ごとに紹介します。"
sources:
  - title: "メールのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/email"
  - title: "Outlookのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook"
  - title: "Exchange Serverのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/exchange"
  - title: "Exchange Online の基本認証の廃止（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/deprecation-of-basic-authentication-exchange-online"
---

メールを扱うグループは3つあります。どのメールを使うかで選びます。

- **メール**：ユーザー名とパスワードで IMAP・SMTP サーバーにつなげるメール。Microsoft 365（Exchange Online）は、パスワードだけでの IMAP の利用を廃止しています。
- **Outlook**：PC に入っている従来の Outlook アプリ
- **Exchange Server**：社内に置いた Exchange サーバー

クラウドの Microsoft 365 のメールを直接使うなら、[クラウドコネクタ]({{ '/features/pad-actions-cloud-custom/' | relative_url }})の Office 365 Outlook もあります。

## メール（Email）

- **メール メッセージの取得**（Retrieve email messages）：IMAP サーバーからメールを取り出します。未読だけ、差出人、件名、本文などで絞り込め、添付ファイルも保存できます。
- **メール メッセージの処理**（Process email messages）：取り出したメールを、移動、削除、未読に戻します。
- **メールの送信**（Send email）：SMTP サーバーからメールを送ります。CC、BCC、HTML の本文、添付ファイルに対応しています。

## Outlook

従来の Outlook アプリが必要で、新しい Outlook for Windows には対応していません。

- **Outlook を起動します**（Launch Outlook）：Outlook を起動してつかみます。
- **Outlook からメール メッセージを取得**（Retrieve email messages from Outlook）：アカウントとフォルダーを指定してメールを取り出します。サブフォルダーは `Inbox\Work` のように書きます。
- **Outlook からのメール メッセージの送信**（Send email through Outlook）：メールを送ります。共有メールボックスからも送れます。
- **Outlook メッセージに応答**（Respond to Outlook mail message）：返信、全員に返信、転送をします。
- **Outlook でメール メッセージを処理**（Process email messages in Outlook）：メールを移動、削除、未読に戻します。
- **Outlook メール メッセージを保存**（Save Outlook email messages）：メールを .msg、.txt、.html などの形式でファイルに保存します。
- **Outlook を閉じます**（Close Outlook）：起動した Outlook を閉じます。

## Exchange Server

対応しているのは Exchange 2010 から 2013 SP1 までです。Exchange Online では、クラウドフローの Office 365 のコネクタを使うよう案内されています。

- **Exchange Server に接続**（Connect to Exchange server）：サーバーにつなぎます。ほかのアクションより先に実行します。
- **Exchange メール メッセージを取得**（Retrieve Exchange email messages）：個人か共有のメールボックスからメールを取り出します。
- **Exchange メール メッセージを送信**（Send Exchange email message）：メールを送ります。
- **Exchange メール メッセージを処理**（Process Exchange email messages）：メールを移動、削除、未読に戻します。
