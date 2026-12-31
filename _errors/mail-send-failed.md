---
layout: post
title: "メール メッセージを送信できませんでした"
date: 2026-12-25 16:53:00 +0900
group: office
categories: [errors]
summary: "SMTP で送る「メールの送信」のエラー。サーバー名とポート、認証、そして基本認証の廃止の予定を確かめます。"
messages:
  - "メール メッセージを送信できませんでした。"
  - "… フィールド内のメール アドレス … が無効です。"
  - "添付ファイル … が見つかりません。"
sources:
  - title: "SMTP の基本認証の廃止の予定（Exchange Team Blog・英語、2026年12月）"
    url: "https://techcommunity.microsoft.com/blog/exchange/reminder-smtp-auth-basic-authentication-will-be-disabled-by-default-soon/4583078"
  - title: "メールの送信のエラー（Microsoft Q&A の質問と回答・英語、2026年2月）"
    url: "https://learn.microsoft.com/en-us/answers/questions/5786855/error-sending-email-using-power-automate"
---

「メールの送信」（SMTP）で送れなかったときのエラーです。Outlook から送るアクションとは、仕組みが違います。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。「…」のところには、そのときの名前や値が入ります。

- メール メッセージを送信できませんでした。
- … フィールド内のメール アドレス … が無効です。
- 添付ファイル … が見つかりません。

## 考えられる原因と直し方

1. **サーバーの名前やポートが違う。** メールの提供元の案内を見ます。Microsoft 365 なら `smtp.office365.com` とポート `587`、「SSL を有効にする」をオン、が基本です。「SMTP サーバーには認証が必要」も、最初はオフなのでオンにし、ユーザー名とパスワードを入れます。〔補足〕
2. **パスワードが違う、ふつうのパスワードでは入れない。** 2段階認証を使うメールでは、アプリ用のパスワードが必要なことがあります。〔補足〕
3. **Microsoft 365 で、SMTP の基本認証が止められている。** Microsoft は、SMTP の基本認証（ユーザー名とパスワードで送る方法）を、2027 年 1 月末から少しずつ止めると発表しています。管理者が例外を申し込んだメールボックス（50 個まで）も、使えるのは 2027 年 3 月 31 日までです。〔[公式](https://techcommunity.microsoft.com/blog/exchange/reminder-smtp-auth-basic-authentication-will-be-disabled-by-default-soon/4583078)〕 これから作るなら、Outlook のアクションか、Office 365 Outlook のコネクタを使います。コネクタには、試用版かプレミアムのライセンスが要ります。〔アプリの案内・補足〕
4. **通信が止められている。** 接続の途中で時間切れになるなら、会社のファイアウォールやウイルス対策ソフトが SMTP を止めていることがあります。質問した人は、Outlook のコネクタに変えて解決しています。〔[投稿](https://learn.microsoft.com/en-us/answers/questions/5786855/error-sending-email-using-power-automate)〕
5. **宛先の形が違う。** 複数の宛先は `;`（半角のセミコロン）で区切ります。空の値、全角の文字、前後の空白も見ます。〔アプリの案内・補足〕
6. **添付ファイルがない。** 添付の欄のパスを確かめます。[ファイルが見つからないとき]({{ '/errors/file-not-found/' | relative_url }})と同じ見方です。〔アプリの案内〕

## 関連するエラー

- [IMAP サーバーで認証できない、接続できない]({{ '/errors/mail-auth-failed/' | relative_url }})
- [Outlook を起動できませんでした]({{ '/errors/outlook-launch-failed/' | relative_url }})
- [SSL の信頼関係とプロキシ（407）のエラー]({{ '/errors/web-ssl-proxy/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　メール]({{ '/features/pad-actions-mail/' | relative_url }})
