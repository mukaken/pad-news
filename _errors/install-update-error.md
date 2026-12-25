---
layout: post
title: "インストールや更新ができない"
date: 2026-12-25 17:16:00 +0900
group: run
categories: [errors]
summary: "「更新が必要ですが、適用できません」と、サービスが始まらないエラー。Store 版と MSI 版で見る場所が違います。"
messages:
  - "Power Automate needs an update, but we're unable to apply the update right now."
  - "Unable to load DLL 'uiflowsclient.dll'"
  - "Service 'Power Automate service' (UIFlowService) failed to start. Verify that you have sufficient privileges to start system services."
sources:
  - title: "PAD を更新できない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-update-power-automate-for-desktop"
  - title: "PAD のインストールの問題（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/power-automate-desktop-installation-issues"
  - title: "PAD の部品どうしの接続エラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/failed-connection-between-power-automate-components"
---

PAD を入れるとき、更新するときのエラーです。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

公式ページに載っている英語の文です。

- `Power Automate needs an update, but we're unable to apply the update right now.`
- `Unable to load DLL 'uiflowsclient.dll'`
- `Service 'Power Automate service' (UIFlowService) failed to start. Verify that you have sufficient privileges to start system services.`

## 更新できないとき（Store 版）

1. **Windows Update のサービスが止まっている。** Windows の「サービス」で「Windows Update」を有効にし、PAD を開き直します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-update-power-automate-for-desktop)〕
2. **Windows Update の調子が悪い。** ［設定］→［システム］→［トラブルシューティング］→［その他のトラブルシューティング ツール］で、Windows Update を選びます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-update-power-automate-for-desktop)〕
3. **それでも進まない。** PAD をアンインストールし、Microsoft Store から入れ直します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-update-power-automate-for-desktop)〕
4. **会社のパソコンだった。** 更新が管理者の手で止められていることがあります。〔補足〕

## インストールの途中で止まるとき（MSI 版）

1. **管理者の権限がない、古いインストーラーを使っている。** MSI 版を入れるには、管理者の権限が要ります。最新のインストーラーをダウンロードし、パソコンを再起動してから入れます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/power-automate-desktop-installation-issues)〕
2. **`uiflowsclient.dll` を読み込めない。** 「Microsoft Visual C++ 2015-2022 Redistributable」をアンインストールしてから、PAD を入れ直します。必要な部品は、PAD のインストーラーが入れ直します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/power-automate-desktop-installation-issues)〕
3. **サービスを始める権限がない。** 会社の決まりで、サービス用のアカウントが止められていることがあります。管理者に、公式ページのこの部分を見せます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/power-automate-desktop-installation-issues)〕

## 更新のあとに動かなくなったとき

- Store 版と MSI 版が両方入っていないかを見ます。[Power Automate が起動しないとき]({{ '/errors/app-communication-error/' | relative_url }})に手順があります。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/failed-connection-between-power-automate-components)〕
- ブラウザーの拡張機能も、最新の版にします。〔アプリの案内〕

## 関連するエラー

- [Power Automate が起動しない、通信エラーになる]({{ '/errors/app-communication-error/' | relative_url }})
- [より新しい Power Automate で生成されたフローです]({{ '/errors/newer-version-flow/' | relative_url }})
- [コンピューターの登録中にエラーが発生しました]({{ '/errors/machine-registration-failed/' | relative_url }})

## 関連する機能の記事

- [PADの機能一覧　インストール・更新・ブラウザー拡張機能]({{ '/features/pad-features-install/' | relative_url }})
