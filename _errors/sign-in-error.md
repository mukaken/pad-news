---
layout: post
title: "サインイン中にエラーが発生しました"
date: 2026-12-25 17:05:00 +0900
group: run
categories: [errors]
summary: "PAD にサインインできない、何度も画面が出る。残っている情報の削除、リージョン、ネットワークの順に調べます。"
messages:
  - "サインイン中に問題が発生しました。後で再度サインインするか、管理者にお問い合わせください。"
  - "サインイン中にエラーが発生しました。再度実行し、問題が解決しない場合は、管理者にお問い合わせください。"
  - "サインイン中に認証の問題が発生しました。トラブルシューティング機能を実行し、問題が解決しない場合は、ネットワーク管理者に問い合わせてください。"
  - "We can't sign you in. Your browser is currently set to block cookies. You need to allow cookies to use this service."
sources:
  - title: "PAD にサインインできない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-sign-in-to-power-automate-for-desktop"
---

PAD を開いたあとの、サインインで止まるときの記事です。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。

- サインイン中に問題が発生しました。後で再度サインインするか、管理者にお問い合わせください。
- サインイン中にエラーが発生しました。再度実行し、問題が解決しない場合は、管理者にお問い合わせください。
- サインイン中に認証の問題が発生しました。トラブルシューティング機能を実行し、問題が解決しない場合は、ネットワーク管理者に問い合わせてください。

公式ページに載っている英語の文です。

- `We can't sign you in. Your browser is currently set to block cookies. You need to allow cookies to use this service.`

## 考えられる原因と直し方

1. **自分のアカウントか、パソコンかを分ける。** 同じパソコンのブラウザーで、Power Automate のサイトにサインインしてみます。サイトに入れて PAD だけ入れないなら、パソコンやネットワークの設定が原因です。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-sign-in-to-power-automate-for-desktop)〕
2. **残っているサインインの情報が壊れている。** PAD を終了し（画面右下の通知領域のアイコンからも終了します）、`msalcache.bin3` というファイルを消してから開き直します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-sign-in-to-power-automate-for-desktop)〕
   - MSI 版：`%localappdata%\Microsoft\Power Automate Desktop\Cache\MSI`
   - Store 版：`%localappdata%\Microsoft\Power Automate Desktop\Cache\Store`
3. **リージョンが違う。** サインインの画面の、地域を変える項目を見ます。ふつうの会社や個人なら、最初の設定のままで使います。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-sign-in-to-power-automate-for-desktop)・補足〕
4. **Cookie が止められている。** Cookie（クッキー）という言葉の入った、英語の文のときです。コントロール パネルの「インターネット オプション」で、`login.microsoftonline.com` などのサインインのアドレスを信頼済みサイトに入れます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-sign-in-to-power-automate-for-desktop)〕
5. **会社のプロキシやファイアウォールで止められている。** 「トラブルシューティング」の診断を動かし、結果を管理者に渡します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-sign-in-to-power-automate-for-desktop)・アプリの案内〕
6. **資格情報を入れても、サインインの画面が何度も出る。** ほかのソフトが、PAD と同じ通信の口（名前付きパイプ）を使っていることがあります。[Power Automate が起動しないとき]({{ '/errors/app-communication-error/' | relative_url }})を見てください。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-sign-in-to-power-automate-for-desktop)〕

## 関連するエラー

- [Power Automate が起動しない、通信エラーになる]({{ '/errors/app-communication-error/' | relative_url }})
- [フローを保存できない、作れない、一覧に出ない]({{ '/errors/save-create-error/' | relative_url }})
- [SSL の信頼関係とプロキシ（407）のエラー]({{ '/errors/web-ssl-proxy/' | relative_url }})

## 関連する機能の記事

- [PADの機能一覧　インストール・更新・ブラウザー拡張機能]({{ '/features/pad-features-install/' | relative_url }})
- [PADの機能一覧　管理者向けの設定]({{ '/features/pad-features-admin/' | relative_url }})
