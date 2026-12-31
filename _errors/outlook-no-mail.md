---
layout: post
title: "メールがあるのに 0 件になる"
date: 2026-12-25 16:52:00 +0900
group: office
categories: [errors]
summary: "エラーは出ないのに取得できないとき。送信者の条件は、社内の人のアドレスだと合わないことがあります。"
sources:
  - title: "Outlook のメール取得で送信者の条件が合わない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/outlook/retrieve-emails-filtering"
---

「Outlook からメール メッセージを取得」がエラーなしで終わったのに、結果が 0 件のときの見方です。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## 考えられる原因と直し方

1. **社内の人からのメールを、アドレスで絞っている。** Exchange を使う会社では、社内の送信者のアドレスが、ふつうの形ではなく `/o=…/cn=…` という形で入っていることがあります。「送信者が次を含む」にメール アドレスを書いても、合いません。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/outlook/retrieve-emails-filtering)〕
   - 条件を使い続けるなら、「送信者が次を含む」に `/o=…/cn=…` の形のアドレスを入れます。この形は、管理者が Exchange の `legacyExchangeDN` で調べられます。
   - 形が分からないときは、条件を外して取得し、「For each」と「If」で送信者の名前などを見て選びます。
2. **もう既読になっている。** 「未読のメール メッセージのみ」で取ると、手で開いたメールは入りません。前の実行で既読にしたものも同じです。〔補足〕
3. **条件が多すぎる。** 件名、本文、送信者の条件を1つずつ外し、どれで 0 件になるかを見ます。〔補足〕
4. **まだ届いていない。** Outlook を起動した直後は、受信が終わっていないことがあります。少し待ってから取得します。〔補足〕
5. **別のフォルダーに移されている。** 受信トレイの仕分けのルールを見ます。〔補足〕

## 関連するエラー

- [Outlook のアカウントやメール フォルダーが見つからない]({{ '/errors/outlook-folder-not-found/' | relative_url }})
- [インデックスは範囲外です]({{ '/errors/index-out-of-range/' | relative_url }})
- [IMAP サーバーで認証できない、接続できない]({{ '/errors/mail-auth-failed/' | relative_url }})

## 関連するレシピ

- [未読メールだけを処理して、終わったらフォルダーに移す]({{ '/recipes/mail-unread-move/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　メール]({{ '/features/pad-actions-mail/' | relative_url }})
