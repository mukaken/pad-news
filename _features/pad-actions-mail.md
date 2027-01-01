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
  - title: "SMTP AUTH の基本認証がまもなく既定で無効になる（Exchange チーム ブログ・英語）"
    url: "https://techcommunity.microsoft.com/blog/exchange/reminder-smtp-auth-basic-authentication-will-be-disabled-by-default-soon/4583078"
---

メールを扱うグループは3つあります。どのメールを使うかで選びます。

- **メール**：ユーザー名とパスワードで IMAP・SMTP サーバーにつなげるメール。Microsoft 365（Exchange Online）は、パスワードだけでの IMAP の利用を廃止しています。送信（SMTP）のパスワード認証も、2027年1月末ごろから順に、既定で使えなくなります。管理者が診断ツールで申し込んだメールボックス（最大50個）は、2027年3月31日まで続けて使えます。
- **Outlook**：PC に入っている従来の Outlook アプリ
- **Exchange Server**：社内に置いた Exchange サーバー

メールを取得するアクションは、どのグループでも、既定では取得したメールを既読にします。未読のまま残すときは、「開封済みにする」や「既読としてマークします」をオフにします。

クラウドの Microsoft 365 のメールを直接使うなら、[クラウドコネクタ]({{ '/features/pad-actions-cloud-custom/' | relative_url }})の Office 365 Outlook もあります。

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。押すと大きく表示できます。

## メール（Email）

- **メール メッセージの取得**（Retrieve email messages）：IMAP サーバーからメールを取り出します。未読だけ、差出人、件名、本文などで絞り込め、添付ファイルも保存できます。
  {% include shot.html file="features/email/01-retrieve-email-messages.webp" alt="「メール メッセージの取得」の設定画面" w="582" h="559" %}
- **メール メッセージの処理**（Process email messages）：取り出したメールを、移動、削除、未読に戻します。
  {% include shot.html file="features/email/02-process-email-messages.webp" alt="「メール メッセージの処理」の設定画面" w="582" h="523" %}
- **メールの送信**（Send email）：SMTP サーバーからメールを送ります。CC、BCC、HTML の本文、添付ファイルに対応しています。
  {% include shot.html file="features/email/03-send-email.webp" alt="「メールの送信」の設定画面" w="582" h="476" %}

## Outlook

従来の Outlook アプリが必要で、新しい Outlook for Windows には対応していません。

- **Outlook を起動します**（Launch Outlook）：Outlook を起動してつかみます。
  {% include shot.html file="features/outlook/01-launch-outlook.webp" alt="「Outlook を起動します」の設定画面" w="582" h="393" %}
- **Outlook からメール メッセージを取得**（Retrieve email messages from Outlook）：アカウントとフォルダーを指定してメールを取り出します。サブフォルダーは `Inbox\Work` のように書きます。差出人や宛先で絞り込むとき、アドレスが x.500 形式で保存されているメールは、普通のメールアドレスを入れても見つかりません。
  {% include shot.html file="features/outlook/02-retrieve-email-messages-from-outlook.webp" alt="「Outlook からメール メッセージを取得」の設定画面" w="582" h="758" %}
- **Outlook からのメール メッセージの送信**（Send email through Outlook）：メールを送ります。共有メールボックスからも送れます。
  {% include shot.html file="features/outlook/03-send-email-message-through-outlook.webp" alt="「Outlook からのメール メッセージの送信」の設定画面" w="582" h="785" %}
- **Outlook メッセージに応答**（Respond to Outlook mail message）：返信、全員に返信、転送をします。
  {% include shot.html file="features/outlook/06-respond-to-outlook-message.webp" alt="「Outlook メッセージに応答」の設定画面" w="582" h="550" %}
- **Outlook でメール メッセージを処理**（Process email messages in Outlook）：メールを移動、削除、未読に戻します。
  {% include shot.html file="features/outlook/04-process-email-messages-in-outlook.webp" alt="「Outlook でメール メッセージを処理」の設定画面" w="582" h="440" %}
- **Outlook メール メッセージを保存**（Save Outlook email messages）：メールを .msg、.txt、.html などの形式でファイルに保存します。
  {% include shot.html file="features/outlook/05-save-outlook-email-messages.webp" alt="「Outlook メール メッセージを保存」の設定画面" w="582" h="523" %}
- **Outlook を閉じます**（Close Outlook）：起動した Outlook を閉じます。
  {% include shot.html file="features/outlook/07-close-outlook.webp" alt="「Outlook を閉じます」の設定画面" w="582" h="393" %}

## Exchange Server

対応しているのは Exchange 2010 から 2013 SP1 までです。Exchange Online では、クラウドフローの Office 365 のコネクタを使うよう案内されています。

- **Exchange Server に接続**（Connect to Exchange server）：サーバーにつなぎます。ほかのアクションより先に実行します。
  {% include shot.html file="features/exchange-server/01-connect-to-exchange-server.webp" alt="「Exchange Server に接続」の設定画面" w="582" h="465" %}
- **Exchange メール メッセージを取得**（Retrieve Exchange email messages）：個人か共有のメールボックスからメールを取り出します。既定では未読のメールだけを取り出します。
  {% include shot.html file="features/exchange-server/02-retrieve-exchange-email-messages.webp" alt="「Exchange メール メッセージを取得」の設定画面" w="582" h="760" %}
- **Exchange メール メッセージを送信**（Send Exchange email message）：メールを送ります。
  {% include shot.html file="features/exchange-server/03-send-exchange-email-message.webp" alt="「Exchange メール メッセージを送信」の設定画面" w="582" h="675" %}
- **Exchange メール メッセージを処理**（Process Exchange email messages）：メールを移動、削除、未読に戻します。
  {% include shot.html file="features/exchange-server/04-process-exchange-email-messages.webp" alt="「Exchange メール メッセージを処理」の設定画面" w="582" h="487" %}

## 関連するレシピ

- [Outlook の添付ファイルをまとめて保存する]({{ '/recipes/mail-save-attachments/' | relative_url }})
- [未読メールだけを処理して、終わったらフォルダーに移す]({{ '/recipes/mail-unread-move/' | relative_url }})
- [Excel の宛先一覧に1通ずつメールを送る]({{ '/recipes/mail-send-list/' | relative_url }})
- [Excel の表をメールの本文に入れて送る]({{ '/recipes/mail-html-table/' | relative_url }})

## 関連するエラー

- [Outlook を起動できませんでした]({{ '/errors/outlook-launch-failed/' | relative_url }})
- [Outlook のアカウントやメール フォルダーが見つからない]({{ '/errors/outlook-folder-not-found/' | relative_url }})
- [メールがあるのに 0 件になる]({{ '/errors/outlook-no-mail/' | relative_url }})
- [IMAP サーバーで認証できない、接続できない]({{ '/errors/mail-auth-failed/' | relative_url }})
- [メール メッセージを送信できませんでした]({{ '/errors/mail-send-failed/' | relative_url }})
