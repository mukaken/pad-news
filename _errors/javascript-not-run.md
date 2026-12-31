---
layout: post
title: "Web ページで JavaScript 関数を実行できない"
date: 2026-12-25 16:27:00 +0900
group: web
categories: [errors]
summary: "エラーになる場合と、エラーが出ないのに何も起きない場合があります。ほかの拡張機能の影響も調べます。"
messages:
  - "Web ページで JavaScript 関数を実行できませんでした。"
  - "Firefox ではこの操作はサポートされていません。Microsoft Edge または Google Chrome を使用してください。"
  - "Web ページで Javascript 関数を実行できませんでした (ブラウザーとの通信でエラーが発生しました)。"
sources:
  - title: "JavaScript 関数が実行されない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/js-not-executed"
---

「Web ページで JavaScript 関数を実行」で出るエラーです。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。

- Web ページで JavaScript 関数を実行できませんでした。
- Firefox ではこの操作はサポートされていません。Microsoft Edge または Google Chrome を使用してください。
- Web ページで Javascript 関数を実行できませんでした (ブラウザーとの通信でエラーが発生しました)。

## 考えられる原因と直し方

1. **エラーは出ないのに、何も起きない。** ほかの会社の拡張機能が、PAD からの JavaScript を止めていることがあります。Power Automate 以外の拡張機能をいったん全部オフにして、試します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/js-not-executed)〕
2. **拡張機能を切れない。** 会社の決まりなどで切れないときは、JavaScript をやめて、「Web ページのリンクをクリック」の「物理クリックを送信」に置き換えます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/js-not-executed)〕
3. **Firefox で使っている。** Edge か Chrome に変えます。〔アプリの案内〕
4. **コードの中で部品が見つかっていない。** 同じコードをブラウザーの開発者ツールで動かし、エラーが出ないかを見ます。`getElementById` の相手がまだ画面にないなら、先に待つアクションを入れます。〔補足〕
5. **関数の形になっていない。** 設定画面に最初から入っている `function ExecuteScript() { … }` の形を残し、その中に書きます。値を返したいときは `return` を付けます。〔補足〕
6. **Edge の画面の取り込みが、会社のポリシーで止められている。** この制限が、JavaScript の実行の妨げになることがあります。2612 からは、「ヘルプ」の「トラブルシューティング」にある Web の自動化の診断で調べられます。見つかったら、管理者に相談します。〔[公式](https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2612)〕

## 関連するエラー

- [Web ページのリンクやボタンを押せない]({{ '/errors/web-click-failed/' | relative_url }})
- [ブラウザーとの通信が失敗しました（拡張機能のエラー）]({{ '/errors/browser-extension/' | relative_url }})
- [セレクターを含む要素が見つかりません]({{ '/errors/web-element-not-found/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　ブラウザーと HTTP]({{ '/features/pad-actions-browser-http/' | relative_url }})
- [PADのアクション一覧　スクリプト]({{ '/features/pad-actions-scripting/' | relative_url }})
