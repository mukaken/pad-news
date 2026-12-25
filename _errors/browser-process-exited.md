---
layout: post
title: "ブラウザーが開始後に終了する、起動できない"
date: 2026-12-25 16:23:00 +0900
group: web
categories: [errors]
summary: "同じプロファイルのブラウザーが別の場所で動いている、ブラウザーや Web ドライバーがないときのエラーです。"
messages:
  - "… の制御を想定できませんでした (開始後にプロセスが終了しました)。終了コード: …。"
  - "… を起動できませんでした。コンピューターに正しくインストールされていることを確認してください。"
  - "… ブラウザーの制御を開始できません。必須の Web ドライバーが見つからないか、またはバージョンが古すぎます。"
sources:
  - title: "ブラウザーを制御できないエラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error"
---

ブラウザーの画面が出ない、または一瞬出てすぐ消えるときのエラーです。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。「…」のところには、そのときの名前や値が入ります。

- … の制御を想定できませんでした (開始後にプロセスが終了しました)。終了コード: …。
- … を起動できませんでした。コンピューターに正しくインストールされていることを確認してください。
- … ブラウザーの制御を開始できません。必須の Web ドライバーが見つからないか、またはバージョンが古すぎます。

## 考えられる原因と直し方

1. **同じプロファイルのブラウザーが、別のセッションで動いている。** Edge と Chrome は、同じプロファイルを2か所で同時には使えません。Picture-in-Picture と手元の画面、2つのリモート接続など、同じユーザーの別のセッションでブラウザーが開いていないかを見て、閉じます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error)・アプリの案内〕
2. **別のプロファイルで起動したい。** ピクチャ イン ピクチャで動かすなら、起動のアクションの「ユーザー データ フォルダー」を「Picture-in-Picture の既定」か「カスタム」にします。〔アプリの案内〕 それ以外で同時に使うなら、「アプリケーションの実行」で `--user-data-dir` を付けて別のプロファイルで起動し、「実行中のインスタンスに接続する」でつなぎます。新しいプロファイルには拡張機能が入っていないので、入れ直しが要ります。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error)・補足〕
3. **ブラウザーが入っていない。** Firefox や Chrome のアクションを使っているなら、フローを動かすパソコンにそのブラウザーがあるかを確かめます。〔アプリの案内〕
4. **Web ドライバーがない、古い。** 「ブラウザーの操作方法」を「WebDriver」にしているときのエラーです。`%localappdata%\Microsoft\Power Automate Desktop\WebDrivers` か、自分で指定した場所に、ブラウザーの版に合ったドライバーがあるかを見ます。「ヘルプ」の「トラブルシューティング」からも診断できます。〔アプリの案内〕

## 関連するエラー

- [ブラウザーを制御することができませんでした]({{ '/errors/browser-control-failed/' | relative_url }})
- [ブラウザーとの通信が失敗しました（拡張機能のエラー）]({{ '/errors/browser-extension/' | relative_url }})
- [仮想デスクトップ、ピクチャ イン ピクチャでの操作エラー]({{ '/errors/virtual-desktop/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　ブラウザーと HTTP]({{ '/features/pad-actions-browser-http/' | relative_url }})
