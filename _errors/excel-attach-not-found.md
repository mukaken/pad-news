---
layout: post
title: "Excel ドキュメントが見つからない、添付できない"
date: 2026-12-25 16:16:00 +0900
group: excel
categories: [errors]
summary: "「実行中の Excel に添付」で止まるとき。名前の書き方、保護ビュー、開き終わる前の添付を確かめます。"
messages:
  - "Excel ドキュメント '…' が見つ かりません。"
  - "Excel ドキュメント '…' に添付できませんでした。"
  - "実行している Excel ドキュメントの名前を現在取得できません。Excel ドキュメントを編集しておらず、ポップアップ ダイアログがブロックしていないことを確認してください。"
  - "Excel document '<Excel_file_name>' not found."
  - "Unknown name. (Exception from HRESULT: 0x80020006 (DISP_E_UNKNOWNNAME))"
sources:
  - title: "Excel ドキュメントが見つからない（teratail の質問と回答、2024年2月）"
    url: "https://teratail.com/questions/3npry9job4jbax"
  - title: "Excel のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
---

すでに開いているブックに、PAD からつなげなかったときのエラーです。1つ目の文は、アプリの文字データでも「見つ」と「かりません」のあいだに空白があります。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。「…」のところには、そのときの名前や値が入ります。

- Excel ドキュメント '…' が見つ かりません。
- Excel ドキュメント '…' に添付できませんでした。
- 実行している Excel ドキュメントの名前を現在取得できません。Excel ドキュメントを編集しておらず、ポップアップ ダイアログがブロックしていないことを確認してください。

公式ページに載っている英語の文です。

- `Excel document '<Excel_file_name>' not found.`
- `Unknown name. (Exception from HRESULT: 0x80020006 (DISP_E_UNKNOWNNAME))`

## 考えられる原因と直し方

1. **名前が違う。** 「ドキュメント名」には、開いているブックの名前かパスを、拡張子まで入れます。設定画面の一覧から選ぶと、書き間違いを防げます。〔アプリの案内〕
2. **ウィンドウの題名をそのまま入れている。** 画面の題名には「 - Excel」が付いています。付いたままでは見つからず、ファイルの名前だけにすると動いた、という質問があります。〔[投稿](https://teratail.com/questions/3npry9job4jbax)〕
3. **保護ビューで開いている。** メールの添付やダウンロードしたブックは、黄色い帯の付いた保護ビューで開くことがあります。「編集を有効にする」を押した状態にしてから添付します。〔アプリの案内〕
4. **ブックがまだ開き終わっていない。** 「アプリケーションの実行」やボタンのクリックで開いた直後なら、ウィンドウが出るのを待つアクションをあいだに入れます。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel)・補足〕
5. **セルの編集中か、確認の画面が出ている。** 編集を終え、出ている画面を閉じます。〔アプリの案内〕

## 起きにくくする工夫

- 名前に日付が入るブックは、「フォルダー内のファイルを取得」で実際の名前を取り、その値を「ドキュメント名」に渡します。〔補足〕

## 関連するエラー

- [OneDrive や SharePoint のブックで Excel のエラーが出る]({{ '/errors/excel-onedrive/' | relative_url }})
- [Excel の読み書きに失敗する]({{ '/errors/excel-busy/' | relative_url }})
- [ウィンドウを取得できません]({{ '/errors/window-not-found/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
