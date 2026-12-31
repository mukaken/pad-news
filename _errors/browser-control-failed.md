---
layout: post
title: "ブラウザーを制御することができませんでした"
date: 2026-12-25 16:21:00 +0900
group: web
categories: [errors]
summary: "「新しい Microsoft Edge を起動」などで、いちばんよく見るエラーです。トラブルシューティング機能、拡張機能、待ち時間、ユーザーの順に見ます。"
messages:
  - "… を制御することができませんでした (内部エラーまたは通信エラー)。"
  - "… を制御することができませんでした (指定された URL への移動が失敗しました)。"
  - "Failed to assume control of Microsoft Edge (Internal error or communication failure)."
sources:
  - title: "ブラウザーを制御できないエラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error"
  - title: "ブラウザーを制御できないときの確認（Qiita・maekawawawa さん、2022年12月）"
    url: "https://qiita.com/maekawawawa/items/4eaaec0d542fdd383c60"
---

PAD からブラウザーにつなげなかったときのエラーです。「…」には Microsoft Edge や Chrome の名前が入ります。公式の日本語ページは機械翻訳のため、「制御を想定できませんでした」と少し違う言葉で載っています。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。「…」のところには、そのときの名前や値が入ります。

- … を制御することができませんでした (内部エラーまたは通信エラー)。
- … を制御することができませんでした (指定された URL への移動が失敗しました)。

公式ページに載っている英語の文です。

- `Failed to assume control of Microsoft Edge (Internal error or communication failure).`

## 考えられる原因と直し方

1. **まずトラブルシューティング機能を動かす。** PAD の「ヘルプ」から「トラブルシューティング」を開き、UI と Web の自動化の診断を選びます。問題が見つかると、直すためのボタンが出ます。公式ページは、最初にこれを試すように書いています。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error)〕
2. **拡張機能が入っていない、オフになっている。** フロー デザイナーの「ツール」にある「ブラウザー拡張機能」から入れ、ブラウザー側でオンにします。入っているように見えても、いったん削除して入れ直し、ブラウザーを起動し直します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error)〕
3. **ブラウザーの起動に時間がかかっている。** 動いたり止まったりするなら、これを疑います。起動のアクションの「詳細」にある「Web ページの読み込み中にタイムアウト」と「タイムアウト」を、たとえば 120 秒に延ばします。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error)〕
4. **PAD とブラウザーで、Windows のユーザーが違う。** 2.38 以降では、同じユーザーで動かす必要があります。「管理者として実行」で片方だけ起動していないかも見ます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error)・補足〕
5. **キャッシュや Cookie が悪さをしている。** ブラウザーの設定から消し、起動し直します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error)〕
6. **閉じたはずのブラウザーが裏で動いている。** ブラウザーの設定で、閉じたあとも裏で動き続ける機能をオフにすると避けられた、という報告が投稿で紹介されています。ほかの拡張機能に影響することがあるので、まず試しに変えてみます。〔[投稿](https://qiita.com/maekawawawa/items/4eaaec0d542fdd383c60)〕
7. **コマンド プロンプトが使えない。** PAD の Web の操作には、コマンド プロンプト（`cmd.exe`）が必要です。環境変数 `ComSpec` があり、値が `C:\WINDOWS\system32\cmd.exe` になっているかを見ます。会社の設定で禁止されているなら、管理者に相談します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error)・アプリの案内〕

## 直らないとき

- 起動と接続を分けます。1つ目のアクションでブラウザーを起動し、エラー処理を「次のアクションに移動」にします。2つ目のアクションは「起動モード」を「実行中のインスタンスに接続する」、つなぎ方を「URL を使用」にします。作られる変数の名前は、1つ目と同じにします。5秒おきに20回やり直す設定にして、つながるまで待ちます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error)〕
- 2.62 以降では、「ブラウザーの操作方法」で「WebDriver」を選べます。拡張機能を使わない方法です。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error)〕

## 関連するエラー

- [ブラウザーとの通信が失敗しました（拡張機能のエラー）]({{ '/errors/browser-extension/' | relative_url }})
- [ブラウザーが開始後に終了する、起動できない]({{ '/errors/browser-process-exited/' | relative_url }})
- [セレクターを含む要素が見つかりません]({{ '/errors/web-element-not-found/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　ブラウザーと HTTP]({{ '/features/pad-actions-browser-http/' | relative_url }})
- [PADの機能一覧　インストール・更新・ブラウザー拡張機能]({{ '/features/pad-features-install/' | relative_url }})
