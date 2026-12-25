---
layout: post
title: "Web ページのリンクやボタンを押せない"
date: 2026-12-25 16:25:00 +0900
group: web
categories: [errors]
summary: "要素は見つかるのに、クリックが効かないとき。物理クリック、アップロードのボタン、保存の画面の扱い方です。"
messages:
  - "Web ページでリンクをクリックできませんでした。"
  - "ボタンを押せませんでした。"
  - "Web ページでリンクをクリックできませんでした (ブラウザーとの通信でエラーが発生しました)。"
  - "ボタンを押すことができませんでした (ブラウザーとの通信でエラーが発生しました)。"
sources:
  - title: "Web の要素に物理クリックを送る（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/send-physical-clicks-web-element"
  - title: "ファイルのアップロードのボタンを押せない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/file-uploader-click-issues"
  - title: "ブラウザーの保存や開くの画面を操作できない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/automate-save-as-open-upload-dialog-box-web-browser"
  - title: "クリックしても反応しないとき（note・king_pyramid さん、2021年12月）"
    url: "https://note.com/king_pyramid/n/ne602de2016df"
---

エラーが出るときと、エラーは出ないのに何も起きないときがあります。どちらも調べ方は同じです。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。

- Web ページでリンクをクリックできませんでした。
- ボタンを押せませんでした。
- Web ページでリンクをクリックできませんでした (ブラウザーとの通信でエラーが発生しました)。
- ボタンを押すことができませんでした (ブラウザーとの通信でエラーが発生しました)。

## 考えられる原因と直し方

1. **ページが、本物のマウス操作でないと反応しない。** 「Web ページのリンクをクリック」の「詳細」で、「物理クリックを送信」をオンにします。実行するとブラウザーが手前に出て、マウスが実際に動きます。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/send-physical-clicks-web-element)〕
   - 「Web ページのボタンを押します」にはこの設定がないので、「Web ページのリンクをクリック」に置き換えます。〔アプリの案内〕
2. **ファイルを選ぶボタンだった。** ブラウザーは安全のため、ファイル選択のボタンを、スクリプトによるクリックでは開かせないことがあります。「物理クリックを送信」を使うか、「ウィンドウ内のボタンを押す」に変え、デスクトップの UI 要素として取り直します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/file-uploader-click-issues)〕
3. **保存や「開く」の画面を押そうとしている。** この画面は Web ページの一部ではないので、Web のアクションでは触れません。デスクトップ レコーダーか、UI オートメーションのアクションを使います。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/automate-save-as-open-upload-dialog-box-web-browser)〕
4. **上に別のものが重なっている。** お知らせや Cookie の同意の画面が出ていたら、先に閉じます。〔補足〕
5. **それでも反応しない。** 画像を目印にしたクリック、`Tab` と `Enter` のキー操作、JavaScript のどれかに変えて動いた、という投稿があります。〔[投稿](https://note.com/king_pyramid/n/ne602de2016df)〕
6. **「ブラウザーとの通信でエラー」と出る。** クリックではなく、接続の問題です。タブが閉じられていないかを見て、[ブラウザーを制御することができませんでした]({{ '/errors/browser-control-failed/' | relative_url }})の手順を試します。〔補足〕

## 関連するエラー

- [セレクターを含む要素が見つかりません]({{ '/errors/web-element-not-found/' | relative_url }})
- [ブラウザーを制御することができませんでした]({{ '/errors/browser-control-failed/' | relative_url }})
- [Web ページで JavaScript 関数を実行できない]({{ '/errors/javascript-not-run/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　ブラウザーと HTTP]({{ '/features/pad-actions-browser-http/' | relative_url }})
- [PADのアクション一覧　UI オートメーション]({{ '/features/pad-actions-ui-automation/' | relative_url }})
