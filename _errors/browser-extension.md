---
layout: post
title: "ブラウザーとの通信が失敗しました（拡張機能のエラー）"
date: 2026-12-25 16:22:00 +0900
group: web
categories: [errors]
summary: "拡張機能の版が古い、アプリと版が合わない、2種類の PAD が入っているなど、かっこの中の説明ごとに直し方を分けます。"
messages:
  - "… を制御することができませんでした (ブラウザーとの通信が失敗しました。アドオンがインストールされていることを確認してください)。"
  - "… を制御することができませんでした (ブラウザーとの通信が失敗しました。拡張機能の再読み込みを行ってください)。"
  - "… を制御することができませんでした (Power Automate の Web 機能拡張との通信が失敗しました)"
  - "… を制御することができませんでした (ブラウザーとの通信に失敗しました。旧バージョンの Web 機能拡張が使用されています)"
  - "Web ブラウザーと通信できません。使用している Web 機能拡張のメッセージ ホストが Power Automate と一致しません。"
  - "Failed to assume control of Microsoft Edge/ Chrome / Firefox (communication with Power Automate web extension failed)"
  - "Negotiation failed"
sources:
  - title: "ブラウザーを制御できないエラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error"
  - title: "Store 版とランタイムの版が違うときのエラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/machine-runtime-msix-errors"
  - title: "無人実行で Web の操作が失敗する（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/web-automation-unattended-failures"
  - title: "ブラウザーを制御できないときの確認（Qiita・maekawawawa さん、2022年12月）"
    url: "https://qiita.com/maekawawawa/items/4eaaec0d542fdd383c60"
---

ブラウザーは動いているのに、拡張機能と話ができないときのエラーです。かっこの中の文が、どこを直すかのヒントになります。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。「…」のところには、そのときの名前や値が入ります。

- … を制御することができませんでした (ブラウザーとの通信が失敗しました。アドオンがインストールされていることを確認してください)。
- … を制御することができませんでした (ブラウザーとの通信が失敗しました。拡張機能の再読み込みを行ってください)。
- … を制御することができませんでした (Power Automate の Web 機能拡張との通信が失敗しました)
- … を制御することができませんでした (ブラウザーとの通信に失敗しました。旧バージョンの Web 機能拡張が使用されています)
- Web ブラウザーと通信できません。使用している Web 機能拡張のメッセージ ホストが Power Automate と一致しません。

公式ページに載っている英語の文です。

- `Failed to assume control of Microsoft Edge/ Chrome / Firefox (communication with Power Automate web extension failed)`
- `Negotiation failed`

## 考えられる原因と直し方

1. **「アドオンがインストールされていることを確認」と出る。** 使っているブラウザーに拡張機能が入り、オンになっているかを見ます。ブラウザーのプロファイルを切り替えていると、別のプロファイルにだけ入っていることがあります。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error)・補足〕
2. **「再読み込み」と出る。** ブラウザーの拡張機能の画面で、Power Automate の拡張機能をオフにしてからオンに戻すか、ブラウザーを起動し直します。だめなら削除して入れ直します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/failed-to-assume-control-of-edge-chrome-firefox-error)・補足〕
3. **「旧バージョン」と出る。** 拡張機能を最新の版に更新します。ブラウザーの拡張機能の画面に、更新のボタンがあります。〔アプリの案内〕
4. **「一致しません」や `Negotiation failed` と出る。** Microsoft Store 版と MSI 版の PAD が両方入っていて、版が違うと起きます。公式ページは、両方を入れることを勧めていません。片方をアンインストールするか、版をそろえます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/machine-runtime-msix-errors)〕
5. **「Power Automate の Web 機能拡張との通信が失敗しました」と出る。** 拡張機能が入っていて、オンになっているかを見ます。起動のアクションの「詳細」にある「タイムアウト」を延ばし、途中でブラウザーが閉じられていないかも確かめます。「ヘルプ」の「トラブルシューティング」で UI/Web オートメーションの診断を動かす方法と、「ブラウザーの操作方法」を「WebDriver」に変える方法もあります。〔アプリの案内〕
6. **無人実行のときだけ出る。** 実行に使うユーザーでサインインし、そのユーザーのブラウザーにも拡張機能を入れます。パソコンの CPU が 100% になっていて、拡張機能が起動できないこともあります。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/web-automation-unattended-failures)〕
7. **ほかの拡張機能がじゃまをしている。** Power Automate 以外の拡張機能を、いったんオフにして試します。〔[投稿](https://qiita.com/maekawawawa/items/4eaaec0d542fdd383c60)〕

## 関連するエラー

- [ブラウザーを制御することができませんでした]({{ '/errors/browser-control-failed/' | relative_url }})
- [Power Automate が起動しない、通信エラーになる]({{ '/errors/app-communication-error/' | relative_url }})
- [セレクターを含む要素が見つかりません]({{ '/errors/web-element-not-found/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　ブラウザーと HTTP]({{ '/features/pad-actions-browser-http/' | relative_url }})
- [PADの機能一覧　インストール・更新・ブラウザー拡張機能]({{ '/features/pad-features-install/' | relative_url }})
