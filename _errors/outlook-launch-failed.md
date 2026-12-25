---
layout: post
title: "Outlook を起動できませんでした"
date: 2026-12-25 16:50:00 +0900
group: office
categories: [errors]
summary: "新しい Outlook を使っている、前の Outlook が残っている、初期設定が済んでいない。この3つから調べます。"
messages:
  - "Outlook を起動できませんでした"
  - "Outlook インスタンスが初期化されていません。適切な Outlook インスタンスが指定されていること、「Outlook を起動します」の後、Outlook インスタンスが閉じられる前に使用されていることを再確認してください"
sources:
  - title: "Outlook のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook"
  - title: "残った Excel と Outlook のプロセス、新しい Outlook（Qiita・spc_nmurata さん、2024年8月）"
    url: "https://qiita.com/spc_nmurata/items/a0d7d35d2bf0ba007082"
  - title: "Outlook を開けない（Microsoft Q&A の質問と回答・英語）"
    url: "https://learn.microsoft.com/en-us/answers/questions/1189383/power-automate-desktop-fail-to-open-outlook"
---

「Outlook を起動します」で、Outlook を動かせなかったときのエラーです。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。

- Outlook を起動できませんでした
- Outlook インスタンスが初期化されていません。適切な Outlook インスタンスが指定されていること、「Outlook を起動します」の後、Outlook インスタンスが閉じられる前に使用されていることを再確認してください

## 考えられる原因と直し方

1. **新しい Outlook を使っている。** Outlook のアクションは、新しい Outlook には対応していません。画面の右上にある「新しい Outlook」の切り替えをオフにして、従来の Outlook（classic）に戻します。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook)・[投稿](https://qiita.com/spc_nmurata/items/a0d7d35d2bf0ba007082)〕
2. **従来の Outlook が入っていない。** Windows に最初から入っている Outlook は、新しいほうです。Microsoft 365 などの Office に含まれる、従来の Outlook が必要です。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook)・補足〕
3. **前の実行の Outlook が残っている。** タスク マネージャーで `OUTLOOK.EXE` を見て、画面がないのに残っていれば終了します。すでに動いていると起動できないことがあり、先に終了してから起動する方法が紹介されています。書きかけのメールがないかを確かめてから終了します。〔[投稿1](https://learn.microsoft.com/en-us/answers/questions/1189383/power-automate-desktop-fail-to-open-outlook)・[投稿2](https://qiita.com/spc_nmurata/items/a0d7d35d2bf0ba007082)〕
4. **初めて使うユーザーだった。** 無人実行用のユーザーなどでは、一度手で開いて、アカウントの設定や最初の案内を終わらせます。〔補足〕
5. **「初期化されていません」と出る。** 「Outlook を閉じます」のあとで使っていないか、起動を通らない道がないかを見ます。考え方は [Excel インスタンスのとき]({{ '/errors/excel-instance-lost/' | relative_url }})と同じです。〔アプリの案内〕

## 関連するエラー

- [Outlook のアカウントやメール フォルダーが見つからない]({{ '/errors/outlook-folder-not-found/' | relative_url }})
- [メール メッセージを送信できませんでした]({{ '/errors/mail-send-failed/' | relative_url }})
- [Excel を起動できませんでした]({{ '/errors/excel-launch-failed/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　メール]({{ '/features/pad-actions-mail/' | relative_url }})
